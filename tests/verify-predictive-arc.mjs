import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 720 } });

const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);

const info = await page.evaluate(() => {
  const canvases = [...document.querySelectorAll("canvas")].map((c) => {
    const r = c.getBoundingClientRect();
    return { w: r.width, h: r.height, gl: !!c.getContext("webgl") };
  });
  const heroText = [...document.querySelectorAll("h1, h2, p")].filter((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.top < window.innerHeight;
  }).length;
  return { canvasCount: canvases.length, canvases, heroTextElements: heroText };
});

console.log(JSON.stringify(info, null, 2));
console.log("CONSOLE ERRORS:", errors.length ? errors : "none");

await page.screenshot({ path: "tests/hero-predictive-arc.png" });
await browser.close();
