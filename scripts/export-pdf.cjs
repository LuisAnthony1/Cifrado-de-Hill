const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

(async () => {
  const url = process.env.EXPORT_URL || 'http://localhost:4173/?print=1';
  const outPath = path.resolve(
    __dirname,
    '..',
    'public',
    'docs',
    'Presentacion_Cifrado_de_Hill_UNSAAC.pdf',
  );

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 2,
    });

    await page.emulateMedia({ media: 'screen' });
    await page.goto(url, { waitUntil: 'networkidle' });

    // Wait for Google Fonts & every image across all 35 slides to finish decoding
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const imgs = Array.from(document.querySelectorAll('img'));
      await Promise.all(
        imgs.map((img) => {
          if (img.complete && img.naturalWidth > 0) return Promise.resolve();
          return new Promise((res) => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
          });
        }),
      );
    });

    await page.waitForTimeout(500);

    const slideCount = await page.locator('.print-slide-page').count();
    console.log(`Rendering ${slideCount} slides at exact 1280x720 into PDF...`);

    await page.pdf({
      path: outPath,
      width: '1280px',
      height: '720px',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0px', right: '0px', bottom: '0px', left: '0px' },
    });

    const stat = fs.statSync(outPath);
    console.log(
      `PDF exported successfully: ${outPath} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`,
    );
  } finally {
    await browser.close();
  }
})();
