import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
await page.waitForTimeout(2500);

const canvas = page.locator("section#home canvas").first();
const canvasCount = await canvas.count();
const canvasBox = canvasCount ? await canvas.boundingBox() : null;
const heroText = page.locator("section#home h1, section#home [class*='text-5xl']").first();
const textVisible = heroText ? await heroText.isVisible() : false;
console.log(JSON.stringify({ canvasCount, canvasBox, textVisible, errors }, null, 2));

await page.screenshot({ path: "tests/hero-wave-arcs.png" });
await browser.close();
