/**
 * Prints the /resume page to public/cv/Sanni_Olanrewaju_Resume.pdf.
 *
 * Usage (with the site running locally, e.g. `npm run build && npm start`):
 *   node scripts/generate-resume-pdf.mjs [baseUrl]
 *
 * Needs Playwright with Chromium. It isn't a project dependency, so either
 * `npx -y playwright install chromium` + `npm i -D playwright`, or point
 * PLAYWRIGHT_MODULE at an existing install (path to its index.mjs/index.js).
 */
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const baseUrl = process.argv[2] ?? 'http://localhost:3000';
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'cv', 'Sanni_Olanrewaju_Resume.pdf');

const mod = process.env.PLAYWRIGHT_MODULE
  ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href)
  : await import('playwright');
const { chromium } = mod.default ?? mod;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.goto(`${baseUrl}/resume`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: out,
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    tagged: true,
    outline: true,
  });
  console.log(`Wrote ${out}`);
} finally {
  await browser.close();
}
