import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
const errors = [];
page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') errors.push(`[${msg.type()}] ${msg.text().slice(0, 300)}`); });
page.on('pageerror', (err) => errors.push(`[pageerror] ${String(err).slice(0, 300)}`));

await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(3000);

const info = await page.evaluate(() => {
  const el = document.querySelector('.logo-loop-animate');
  if (!el) return { found: false };
  const cs = getComputedStyle(el);
  const first = el.children[0]?.getBoundingClientRect();
  return {
    found: true,
    duration: cs.animationDuration,
    name: cs.animationName,
    playState: cs.animationPlayState,
    elWidth: el.getBoundingClientRect().width,
    scrollWidth: el.scrollWidth,
    childWidth: first?.width,
    childCount: el.children.length,
  };
});
console.log('MARQUEE INFO:', JSON.stringify(info, null, 2));

// measure actual px/s of first logo
if (info.found) {
  const x1 = await page.evaluate(() => document.querySelector('.logo-loop-animate').children[0].getBoundingClientRect().left);
  await page.waitForTimeout(2000);
  const x2 = await page.evaluate(() => document.querySelector('.logo-loop-animate').children[0].getBoundingClientRect().left);
  console.log('SPEED px/s:', (x1 - x2) / 2);
}

// screenshot of hero
await page.screenshot({ path: 'tests/hero-after.png', fullPage: false });
console.log('CONSOLE ISSUES (' + errors.length + '):');
errors.slice(0, 20).forEach((e) => console.log(e));
await browser.close();
