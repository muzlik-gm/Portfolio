import { chromium } from 'playwright';

const browser = await chromium.launch();

// Simulate the exact OS setting that used to make the marquee fly: Windows
// "Show animations" turned off, i.e. prefers-reduced-motion: reduce.
const context = await browser.newContext({
  viewport: { width: 1366, height: 768 },
  reducedMotion: 'reduce',
});
const page = await context.newPage();
const errors = [];
page.on('console', (m) => {
  if (m.type() === 'error' || m.type() === 'warning') errors.push(`[${m.type()}] ${m.text().slice(0, 200)}`);
});
page.on('pageerror', (e) => errors.push(`[pageerror] ${String(e).slice(0, 200)}`));

await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2500);

const info = await page.evaluate(() => {
  const el = document.querySelector('.logo-loop-animate');
  if (!el) return { animatedTrackPresent: false };
  const cs = getComputedStyle(el);
  return {
    animatedTrackPresent: true,
    animationName: cs.animationName,
    animationDuration: cs.animationDuration,
    animationIterationCount: cs.animationIterationCount,
    animationPlayState: cs.animationPlayState,
  };
});
console.log('REDUCED MOTION INFO:', JSON.stringify(info, null, 2));

const readX = () =>
  page.evaluate(() => {
    const track = document.querySelector('[aria-label="Technology stack"] > div');
    return track ? track.children[0].getBoundingClientRect().left : null;
  });

const x1 = await readX();
await page.waitForTimeout(2000);
const x2 = await readX();
const moved = x1 === null ? 0 : Math.abs(x2 - x1);
const pxPerSec = moved / 2;

console.log('MOVEMENT over 2s (px):', moved.toFixed(2), '=>', pxPerSec.toFixed(2), 'px/s');

const tooFast = pxPerSec > 200;
const isStatic = moved < 1;
if (isStatic) console.log('FAIL: marquee is frozen');
else if (tooFast) console.log('FAIL: marquee is still flying');
else console.log('PASS: marquee loops endlessly at a readable speed');

console.log('CONSOLE ISSUES (' + errors.length + '):');
errors.slice(0, 10).forEach((e) => console.log(e));

await page.screenshot({ path: 'tests/hero-reduced-motion.png' });
await browser.close();