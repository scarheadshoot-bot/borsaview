
import { chromium } from "playwright";
import fs from "node:fs";
import path from "node:path";

const url = process.env.SITE_URL || process.argv[2];

if (!url) {
  throw new Error("SITE_URL is not configured");
}

const outputDir = path.resolve("screenshots");
fs.mkdirSync(outputDir, { recursive: true });

const screenshotPath = path.join(outputDir, "website.png");

const browser = await chromium.launch({
  headless: true
});

try {
  const page = await browser.newPage({
    viewport: {
      width: 1440,
      height: 1000
    },
    deviceScaleFactor: 1
  });

  page.on("pageerror", error => {
    console.error("PAGE ERROR:", error.message);
  });

  page.on("console", message => {
    if (message.type() === "error") {
      console.error("CONSOLE ERROR:", message.text());
    }
  });

  console.log("Opening website:", url);

  const response = await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 60000
  });

  if (!response || !response.ok()) {
    throw new Error(
      `Website returned HTTP ${response?.status()}`
    );
  }

  await page.locator("body").waitFor({
    state: "visible",
    timeout: 30000
  });

  await page.waitForLoadState("networkidle", {
    timeout: 20000
  }).catch(() => {
    console.log("Network idle timeout.");
  });

  await page.evaluate(async () => {
    await document.fonts.ready;

    const images = Array.from(document.images);

    await Promise.all(
      images.map(image => {
        if (image.complete) return Promise.resolve();

        return new Promise(resolve => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        });
      })
    );
  });

  await page.waitForTimeout(3000);

  const pageInfo = await page.evaluate(() => ({
    title: document.title,
    text: document.body.innerText.slice(0, 1500),
    width: document.documentElement.scrollWidth,
    height: document.documentElement.scrollHeight
  }));

  console.log("PAGE INFO:", JSON.stringify(pageInfo, null, 2));

  if (!pageInfo.text.trim()) {
    throw new Error("Website appears empty.");
  }

  await page.screenshot({
    path: screenshotPath,
    fullPage: true,
    animations: "disabled",
    type: "png"
  });

  const fileBuffer = fs.readFileSync(screenshotPath);

  const pngSignature = Buffer.from([
    0x89, 0x50, 0x4E, 0x47,
    0x0D, 0x0A, 0x1A, 0x0A
  ]);

  if (
    fileBuffer.length < 1000 ||
    !fileBuffer.subarray(0, 8).equals(pngSignature)
  ) {
    throw new Error("Generated PNG file is invalid.");
  }

  console.log("Screenshot successfully verified.");
  console.log("Screenshot size:", fileBuffer.length, "bytes");
  console.log("Screenshot saved:", screenshotPath);

} finally {
  await browser.close();
}
