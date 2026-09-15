import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 60000 });
await page.waitForTimeout(2500);

const geo = await page.evaluate(() => {
  const wrapper = document.querySelector('[aria-label="Technology stack"]');
  const track = wrapper?.querySelector(':scope > div');
  if (!track) return { found: false };

  const cs = getComputedStyle(track);
  const rect = track.getBoundingClientRect();
  const kids = Array.from(track.children).map((k) => k.getBoundingClientRect().width);
  const count = kids.length;

  // How many logos are in one "set" (a copy of the list).
  const setSize = count / 8;
  const setWidth = kids.slice(0, setSize).reduce((a, b) => a + b, 0);

  return {
    found: true,
    animationName: cs.animationName,
    animationDuration: cs.animationDuration,
    animationTimingFunction: cs.animationTimingFunction,
    trackRectWidth: rect.width,
    trackScrollWidth: track.scrollWidth,
    trackOffsetWidth: track.offsetWidth,
    widthCss: cs.width,
    childCount: count,
    setSize,
    childWidths: kids.slice(0, 3),
    setWidth,
    // translateX(-50%) moves the track by half its own box width.
    loopDistance: rect.width / 2,
    loopDistanceInSets: rect.width / 2 / setWidth,
  };
});

console.log('GEOMETRY:', JSON.stringify(geo, null, 2));
if (geo.found) {
  const seamless = Math.abs(geo.loopDistanceInSets - Math.round(geo.loopDistanceInSets)) < 0.01;
  console.log(seamless ? 'PASS: -50% lands exactly on a set boundary' : 'FAIL: loop is not seamless');
}
await browser.close();