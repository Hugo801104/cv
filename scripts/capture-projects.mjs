// Capture des sites de démonstration des projets (à relancer si un projet change).
// Usage : node scripts/capture-projects.mjs
import { chromium } from 'playwright';
const shots = [
  ['simulateur-pv', 'https://hugo801104.github.io/simulateur-pv/'],
  ['grand-savoir', 'https://hugo801104.github.io/grand-savoir/'],
  ['stats-ultimate', 'https://hugo801104.github.io/stats-ultimate/'],
];
const browser = await chromium.launch();
for (const [name, url] of shots) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `src/data/projects/images/${name}.png` });
    console.log('ok', name);
  } catch (e) { console.log('FAIL', name, e.message); }
  await page.close();
}
await browser.close();
