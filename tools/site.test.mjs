import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { launch, verifyFrame } from './chromium.mjs';

const root = new URL('../dist/', import.meta.url);
const home = new URL('index.html', root).href;
let browser;

before(async () => { browser = await launch(); });
after(async () => { await browser?.close(); });

async function open(t, href = home) {
  const page = await browser.newPage({
    viewport: { width: 320, height: 720 },
    reducedMotion: 'reduce'
  });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  await page.goto(href);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
  return page;
}

test('gallery paths, genre filters, bookmarks and keyboard controls', async t => {
  const page = await open(t);
  assert.ok(await page.evaluate(() => [...document.images].every(img => img.naturalWidth > 0)));
  const cards = page.locator('article');
  assert.equal(await cards.count(), 13);
  const links = await cards.locator('a').evaluateAll(nodes => nodes.map(a => a.href));
  assert.equal(new Set(links).size, links.length);
  assert.ok(links.every(link => link.startsWith(root.href)));
  await page.locator('#about').click();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('dialog').isVisible(), false);
  await page.locator('#next').click();
  assert.equal(await page.locator('h1').textContent(), 'The Great Wave');
  await page.locator('#saveFeature').press('Enter');
  assert.equal(await page.locator('#wave .save').getAttribute('aria-pressed'), 'true');
  await page.locator('#savedLink').click();
  await page.reload();
  assert.equal(await cards.count(), 1);
  await page.locator('#wave .save').click();
  assert.equal(await page.locator('.empty').isVisible(), true);
  await page.locator('.empty a').click();
  await page.getByRole('button', { name: 'Classics', exact: true }).click();
  assert.equal(await cards.count(), 3);
});

test('each classic has two playable paths and a replay', async t => {
  const page = await open(t);
  const links = await page.locator('article a[href^="tale.html"]').evaluateAll(nodes => nodes.map(a => a.href));
  assert.equal(links.length, 3);
  for (const link of links) {
    await page.goto(link);
    assert.ok(await page.evaluate(() => [...document.images].every(img => img.naturalWidth > 0)));
    const outcomes = new Set();
    const buttons = page.locator('.actions button');
    for (const choice of [0, 1]) {
      await buttons.nth(choice).press('Enter');
      await buttons.first().press('Enter');
      assert.equal(await page.locator('#ending').getAttribute('aria-hidden'), 'false');
      outcomes.add(await page.locator('#narration').textContent());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 320);
      await page.getByRole('button', { name: 'Play again' }).click();
    }
    assert.equal(outcomes.size, 2);
  }
});

test('all dioramas render and respond to keyboard actions', async t => {
  const gallery = await open(t);
  const links = await gallery.locator('article a[href$=".html"]').evaluateAll(nodes => nodes.map(a => a.href));
  assert.equal(links.length, 10);
  for (const href of links) {
    await t.test(new URL(href).pathname.split('/').pop(), async sub => {
      const page = await open(sub, href);
      await page.evaluate(() => window.__renderAt(1));
      await page.evaluate(verifyFrame);
      const action = page.locator('.btns button').first();
      assert.notEqual(await action.getAttribute('id'), 'bSound');
      await action.press('Enter');
      await page.keyboard.press('s');
      assert.equal(await page.locator('#bSound').getAttribute('aria-pressed'), 'true');
      await page.keyboard.press('s');
      assert.equal(await page.locator('#bSound').getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator('.back').evaluate(a => a.href), home);
    });
  }
});
