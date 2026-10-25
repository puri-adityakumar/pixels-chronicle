// scenes/tools/harness.mjs — parameterized headless render harness.
//
// Runs a page's real inline <script> inside a node:vm sandbox backed by
// headless-gl (same shim pattern as /tmp/gltest/harness.mjs: fake DOM
// elements, host-realm typed arrays, setTimeout/requestAnimationFrame stubs,
// classList with add/remove/toggle), drives the page's deterministic
// window.__* hooks, and writes PNG frames into an output directory.
//
// Usage:   node scenes/tools/harness.mjs <page.html> <outdir> <scenario>
// Example: node scenes/tools/harness.mjs predators-fight.html /tmp/frames idle
//
// Scenarios:
//   idle — 2 frames at fixed times, no interactions.
//   full — 6-8 frames exercising whatever hooks the page actually has:
//          __renderAt always; __hover / __poke / __vision / __fire only when
//          typeof them === "function" (introspected; missing hooks are skipped
//          gracefully and the timeline falls back to plain __renderAt frames).
//
// gl / pngjs are resolved from /tmp/gltest/node_modules by absolute path so
// the harness works from the workspace without its own npm install.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const GLTEST_NM = '/tmp/gltest/node_modules';
const require = createRequire(import.meta.url);
let createGL, PNG;
try {
  createGL = require(path.join(GLTEST_NM, 'gl'));
  PNG = require(path.join(GLTEST_NM, 'pngjs')).PNG;
} catch (e) {
  console.error(`cannot load gl/pngjs from ${GLTEST_NM}: ${e.message}`);
  console.error('recreate it with: cd /tmp/gltest && npm init -y && npm i gl pngjs');
  process.exit(1);
}

const [pageArg, outArg, scenarioArg = 'full'] = process.argv.slice(2);
if (!pageArg || !outArg) {
  console.error('Usage: node scenes/tools/harness.mjs <page.html> <outdir> <scenario>');
  console.error('  scenario: "idle" | "full"  (default: "full")');
  process.exit(1);
}

const pagePath = path.resolve(pageArg);
const outdir = path.resolve(outArg);
fs.mkdirSync(outdir, { recursive: true }); // mkdir -p

const HTML = fs.readFileSync(pagePath, 'utf8');
const scriptMatch = HTML.match(/<script>([\s\S]*)<\/script>/);
if (!scriptMatch) {
  console.error(`no inline <script> found in ${pagePath}`);
  process.exit(1);
}
const script = scriptMatch[1];

const W = 760, H = 600;
let glRef = null;
function makeEl(id) {
  return {
    id, width: W, height: H, style: {}, textContent: '',
    addEventListener() {},
    classList: { add() {}, remove() {}, toggle() {} },
    getBoundingClientRect() { return { width: W, height: H, left: 0, top: 0 }; },
    getContext() {
      if (glRef) return glRef;
      glRef = createGL(W, H, { preserveDrawingBuffer: true, antialias: false });
      return glRef;
    },
  };
}
const canvasEl = makeEl('c');
const sandbox = {
  console, performance, devicePixelRatio: 1,
  requestAnimationFrame() { return 0; },
  setTimeout() { return 0; },
  addEventListener() {},
  document: {
    getElementById(id) { return id === 'c' ? canvasEl : makeEl(id); },
    querySelector() { return makeEl('q'); },
    body: { classList: { add() {}, remove() {}, toggle() {} } },
  },
};
sandbox.window = sandbox;
sandbox.globalThis = sandbox;
sandbox.Float32Array = Float32Array;  // host-realm typed arrays so headless-gl
sandbox.Uint8Array = Uint8Array;      // accepts the buffers the page creates
sandbox.Int32Array = Int32Array;
sandbox.ArrayBuffer = ArrayBuffer;
vm.createContext(sandbox);

const tBoot = performance.now();
try {
  vm.runInContext(script, sandbox, { filename: 'page.js' });
  console.log(`boot OK: ${path.basename(pagePath)} (${(performance.now() - tBoot).toFixed(0)} ms)`);
} catch (e) {
  console.error('BOOT ERROR:', e.stack || e.message);
  process.exit(1);
}

if (typeof sandbox.__renderAt !== 'function') {
  console.error('page does not expose window.__renderAt(t) — cannot render deterministic frames');
  process.exit(1);
}

let frameNo = 0;
function shot(label) {
  frameNo++;
  const name = String(frameNo).padStart(2, '0') + '_' + label + '.png';
  const gl = glRef || canvasEl.getContext('webgl');
  const buf = new Uint8Array(W * H * 4);
  gl.readPixels(0, 0, W, H, gl.RGBA, gl.UNSIGNED_BYTE, buf);
  const png = new PNG({ width: W, height: H });
  for (let y = 0; y < H; y++) {  // GL origin is bottom-left, PNG is top-down
    png.data.set(buf.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
  }
  const file = path.join(outdir, name);
  return new Promise((resolve, reject) => {
    png.pack().pipe(fs.createWriteStream(file))
      .on('finish', () => { console.log('wrote', file); resolve(file); })
      .on('error', reject);
  });
}

const R = t => sandbox.__renderAt(t);
const hasHook = name => typeof sandbox[name] === 'function';
// Call a hook only when the page actually defines it; skip gracefully otherwise.
function useHook(name, ...args) {
  if (!hasHook(name)) return false;
  try { sandbox[name](...args); return true; }
  catch (e) { console.error(`  [warn] ${name}() threw: ${e.message}`); return false; }
}

const SCENARIOS = {
  // 2 frames at fixed times, no interactions.
  async idle() {
    R(1.0); await shot('idle');
    R(2.5); await shot('idle');
  },

  // 6-8 frames exercising whatever hooks the page actually has.
  async full() {
    R(1.0); await shot('warmup');                       // 01: untouched scene

    if (hasHook('__hover')) {                           // 02: pointer engaged (laser sight / fish follow)
      R(10.0); useHook('__hover', true, 0.2, 0.6); R(10.4); await shot('hover');
    } else { R(3.0); await shot('idle'); }

    if (hasHook('__poke')) {                            // 03: poke → plasma bolt / ripple in flight
      useHook('__poke', 0.3, 0.6, 14.3, 1); R(14.44); await shot('poke');
    } else { R(4.5); await shot('idle'); }

    if (hasHook('__fire')) {                            // 04+05: rifle tracer, then aftermath
      let fx = 0.3, fz = 0.2;
      if (hasHook('__predPos')) { const P = sandbox.__predPos(20.3); fx = P.x; fz = P.z; }
      R(20.0); useHook('__fire', fx, fz, 20.3);
      R(20.36); await shot('fire');
      R(21.5); await shot('aftermath');
    } else { R(6.0); await shot('idle'); }

    if (hasHook('__vision')) {                          // 06+07: thermal vision on, then off
      useHook('__vision', true);
      for (const t of [21.6, 22.0, 22.4]) R(t);
      await shot('vision');
      useHook('__vision', false);
      R(23.2); await shot('vision_off');
    } else { R(8.0); await shot('idle'); }

    R(24.0); await shot('final');                       // 08: late-time frame

    // pad up to 6 frames if the page exposed few or no interaction hooks
    while (frameNo < 6) { R(26.0 + frameNo); await shot('idle'); }
  },
};

const scenario = SCENARIOS[scenarioArg];
if (!scenario) {
  console.error(`unknown scenario "${scenarioArg}" — expected one of: ${Object.keys(SCENARIOS).join(', ')}`);
  process.exit(1);
}

const t0 = performance.now();
try {
  await scenario();
} catch (e) {
  console.error('RENDER ERROR:', e.stack || e.message);
  process.exit(1);
}
console.log(`[${scenarioArg}] ${frameNo} frame(s) -> ${outdir} (${(performance.now() - t0).toFixed(0)} ms)`);
