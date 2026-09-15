import { chromium } from "playwright";

const url = process.argv[2] || "http://localhost:3000";
const out = process.argv[3] || "shot.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1366, height: 768 } });
page.on("pageerror", (e) => console.log("[pageerror]", e.message));
page.on("console", (m) => { if (m.type() === "error") console.log("[console.error]", m.text()); });
await page.goto(url, { waitUntil: "networkidle" });
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") console.log("[page]", m.type(), m.text());
});
await page.waitForTimeout(7000);
await page.screenshot({ path: out });
await browser.close();
console.log("saved", out);
