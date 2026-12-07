/**
 * Regenerates the favicon set and the link-preview (Open Graph) images from
 * scripts/brand/mark.svg and scripts/brand/og.html.
 *
 * Usage: node scripts/generate-brand-assets.mjs
 *
 * Needs Playwright with Chromium (see scripts/generate-resume-pdf.mjs for how to
 * point PLAYWRIGHT_MODULE at an existing install).
 *
 * Share cards are JPEGs kept under ~300 KB: WhatsApp silently drops larger images.
 */
import { fileURLToPath, pathToFileURL } from 'node:url';
import { copyFileSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const brand = path.join(root, 'scripts', 'brand');
const markSvg = readFileSync(path.join(brand, 'mark.svg'), 'utf8');

const mod = process.env.PLAYWRIGHT_MODULE
  ? await import(pathToFileURL(process.env.PLAYWRIGHT_MODULE).href)
  : await import('playwright');
const { chromium } = mod.default ?? mod;

/** The mark on a full-bleed gradient with the glyph inside the maskable safe zone. */
const fullBleed = (scale) => `
  <div style="width:100%;height:100%;background:linear-gradient(135deg,#4f8cff,#7c3aed);display:flex;align-items:center;justify-content:center">
    <svg viewBox="0 0 64 64" style="width:${scale}%;height:${scale}%">
      <path d="M17 14.5a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3V40h16a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3z" fill="#fff"/>
      <circle cx="43" cy="20.5" r="6" fill="#fff"/>
    </svg>
  </div>`;
const rounded = `<div style="width:100%;height:100%">${markSvg.replace('<svg ', '<svg style="width:100%;height:100%;display:block" ')}</div>`;

const ICONS = [
  { out: 'public/favicon-48.png', size: 48, html: rounded },
  { out: 'public/favicon.png', size: 64, html: rounded },
  { out: 'public/icon-192.png', size: 192, html: rounded },
  { out: 'public/icon-512.png', size: 512, html: rounded },
  { out: 'public/icon-maskable-512.png', size: 512, html: fullBleed(78) },
  { out: 'app/apple-icon.png', size: 180, html: fullBleed(100) },
];
const ICO_SIZES = [16, 32, 48];

const browser = await chromium.launch();
try {
  const page = await browser.newPage();

  for (const { out, size, html } of ICONS) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0;background:transparent">${html}</body></html>`);
    await page.screenshot({ path: path.join(root, out), omitBackground: true });
    console.log('wrote', out);
  }

  // favicon.ico with embedded PNGs (supported by every current browser).
  const pngs = [];
  for (const size of ICO_SIZES) {
    await page.setViewportSize({ width: size, height: size });
    await page.setContent(`<html><body style="margin:0;background:transparent">${rounded}</body></html>`);
    pngs.push({ size, data: await page.screenshot({ omitBackground: true }) });
  }
  const header = Buffer.alloc(6 + 16 * pngs.length);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  let offset = header.length;
  pngs.forEach(({ size, data }, i) => {
    const e = 6 + i * 16;
    header.writeUInt8(size, e);
    header.writeUInt8(size, e + 1);
    header.writeUInt16LE(1, e + 4); // colour planes
    header.writeUInt16LE(32, e + 6); // bits per pixel
    header.writeUInt32LE(data.length, e + 8);
    header.writeUInt32LE(offset, e + 12);
    offset += data.length;
  });
  writeFileSync(path.join(root, 'app', 'favicon.ico'), Buffer.concat([header, ...pngs.map((p) => p.data)]));
  console.log('wrote app/favicon.ico');
  copyFileSync(path.join(brand, 'mark.svg'), path.join(root, 'app', 'icon.svg'));
  console.log('wrote app/icon.svg');

  // Link-preview cards.
  const cards = [
    { query: '', outs: ['app/opengraph-image.jpg', 'app/twitter-image.jpg'] },
    { query: '?page=resume', outs: ['app/resume/opengraph-image.jpg', 'app/resume/twitter-image.jpg'] },
  ];
  await page.setViewportSize({ width: 1200, height: 630 });
  for (const { query, outs } of cards) {
    await page.goto(pathToFileURL(path.join(brand, 'og.html')).href + query);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(300);
    for (const out of outs) {
      await page.screenshot({ path: path.join(root, out), type: 'jpeg', quality: 86 });
      console.log('wrote', out, `${Math.round(statSync(path.join(root, out)).size / 1024)} KB`);
    }
  }
} finally {
  await browser.close();
}
