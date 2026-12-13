import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { launch, verifyFrame } from '../../tools/chromium.mjs';

const [pageArg, outArg, scenarioArg = 'full'] = process.argv.slice(2);
if (!pageArg || !outArg) {
  console.error('Usage: node scenes/tools/harness.mjs <page.html> <outdir> <scenario>');
  console.error('  scenario: "idle" | "full"  (default: "full")');
  process.exit(1);
}

const outdir = path.resolve(outArg);
const browser = await launch();
try {
  const page = await browser.newPage({ viewport: { width: 880, height: 1080 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  await page.addInitScript(() => {
    performance.now = () => 0;
    window.requestAnimationFrame = () => 0;
  });
  await page.goto(pathToFileURL(pageArg).href);
  if (errors.length) throw errors[0];
  const hooks = await page.evaluate(() => Object.keys(window).filter(name =>
    name.startsWith('__') && typeof window[name] === 'function'));
  const hasHook = name => hooks.includes(name);
  if (!hasHook('__renderAt')) throw new Error('Expected window.__renderAt(t)');
  const useHook = (name, ...args) => page.evaluate(([key, values]) => window[key](...values), [name, args]);
  const R = t => useHook('__renderAt', t);
  fs.mkdirSync(outdir, { recursive: true });
  let frameNo = 0;
  async function shot(label) {
    await page.evaluate(verifyFrame);
    const data = await page.evaluate(() => document.querySelector('canvas').toDataURL('image/png'));
    const file = path.join(outdir, `${String(++frameNo).padStart(2, '0')}_${label}.png`);
    fs.writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'));
    console.log('wrote', file);
  }

  const SCENARIOS = {
    async idle() {
      await R(1.0); await shot('idle');
      await R(2.5); await shot('idle');
    },

    async full() {
      await R(1.0); await shot('warmup');

      if (hasHook('__hover')) {
        await R(10.0); await useHook('__hover', true, 0.2, 0.6); await R(10.4); await shot('hover');
      } else { await R(3.0); await shot('idle'); }

      if (hasHook('__poke')) {
        await useHook('__poke', 0.3, 0.6, 14.3, 1); await R(14.44); await shot('poke');
      } else { await R(4.5); await shot('idle'); }

      if (hasHook('__fire')) {
        let fx = 0.3, fz = 0.2;
        if (hasHook('__predPos')) { const P = await useHook('__predPos', 20.3); fx = P.x; fz = P.z; }
        await R(20.0); await useHook('__fire', fx, fz, 20.3);
        await R(20.36); await shot('fire');
        await R(21.5); await shot('aftermath');
      } else { await R(6.0); await shot('idle'); }

      if (hasHook('__vision')) {
        await useHook('__vision', true);
        for (const t of [21.6, 22.0, 22.4]) await R(t);
        await shot('vision');
        await useHook('__vision', false);
        await R(23.2); await shot('vision_off');
      } else { await R(8.0); await shot('idle'); }

      await R(24.0); await shot('final');
      while (frameNo < 6) { await R(26.0 + frameNo); await shot('idle'); }
    },
  };
  if (!Object.hasOwn(SCENARIOS, scenarioArg)) throw new Error('Expected scenario idle or full');
  await SCENARIOS[scenarioArg]();
  if (errors.length) throw errors[0];
  console.log(`[${scenarioArg}] ${frameNo} frame(s) -> ${outdir}`);
} finally {
  await browser.close();
}
