// Après la compilation : génère le CV PDF et l'image de partage à partir des pages
// /resume/ et /og/. Le CV PDF est donc toujours identique aux données du site.
import { chromium } from 'playwright';
import { rm } from 'node:fs/promises';
import { serveDist } from './serve-dist.mjs';

const server = await serveDist();
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(`${server.url}resume/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: 'print' });
  await page.pdf({ path: 'dist/hugo-jasmin-cv.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('✓ dist/hugo-jasmin-cv.pdf');

  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(`${server.url}og/`, { waitUntil: 'networkidle' });
  await og.evaluate(() => document.fonts.ready);
  await og.screenshot({ path: 'dist/og.png' });
  console.log('✓ dist/og.png');
} finally {
  await browser.close();
  server.close();
}
// La page /og/ ne sert qu'à produire l'image : on ne la publie pas.
await rm('dist/og', { recursive: true, force: true });
