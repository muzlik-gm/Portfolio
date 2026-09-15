import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
page.on("console", (m) => {
  if (m.type() === "error") console.log("[console.error]", m.text());
});

await page.goto(url, { waitUntil: "commit" });

// Capture several frames so we catch the loader while hydrated (dev hydration is slow)
for (const t of [800, 1800, 2800]) {
  await page.waitForTimeout(t === 800 ? 800 : 1000);
  await page.screenshot({ path: `shot-loader-${t}.png` });
}

// Capture after it should have faded out (load + 1400ms min + 750ms fade)
await page.waitForLoadState("load");
await page.waitForTimeout(3000);
await page.screenshot({ path: "shot-after-loader.png" });

const remaining = await page
  .locator("div.fixed.inset-0.z-\\[100\\]")
  .count();
console.log("loader overlay elements still in DOM:", remaining);

await browser.close();
console.log("done");
