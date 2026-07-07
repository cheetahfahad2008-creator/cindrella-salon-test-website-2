const puppeteer = require('puppeteer');
const path = require('path');

async function takeScreenshot(options = {}) {
  const {
    url = `file://${path.resolve(__dirname, '..', 'index.html')}`,
    outputPath = 'screenshot.png',
    width = 1280,
    height = 800,
    fullPage = true,
  } = options;

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.setViewport({ width, height });
  await page.goto(url, { waitUntil: 'networkidle0' });
  await page.screenshot({ path: outputPath, fullPage });

  await browser.close();
  console.log(`Screenshot saved to: ${outputPath}`);
}

// Run with optional CLI args: node screenshot.js [url] [outputPath]
const [,, url, outputPath] = process.argv;
takeScreenshot({
  url: url || undefined,
  outputPath: outputPath || 'screenshot.png',
});
