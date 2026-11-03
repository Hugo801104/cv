// Vérifications du site compilé avant publication :
// liens et ressources internes, textes alternatifs, fichiers indispensables, CV PDF.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = 'dist';
const BASE = '/cv/';
const errors = [];
const warn = [];

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    out.push(...(e.isDirectory() ? await walk(p) : [p]));
  }
  return out;
}
const exists = async (p) => stat(p).then(() => true, () => false);

for (const f of ['index.html', 'resume/index.html', '404.html', 'hugo-jasmin-cv.pdf', 'og.png',
  'sitemap-index.xml', 'robots.txt', 'favicon.svg', 'favicon.png', 'apple-touch-icon.png']) {
  if (!(await exists(join(DIST, f)))) errors.push(`Fichier manquant : ${f}`);
}

const htmlFiles = (await walk(DIST)).filter((f) => f.endsWith('.html'));
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, attr, raw] of html.matchAll(/\s(href|src|srcset)="([^"]+)"/g)) {
    for (const value of attr === 'srcset' ? raw.split(',').map((s) => s.trim().split(' ')[0]) : [raw]) {
      if (/^(https?:|mailto:|tel:|data:|javascript:)/.test(value)) continue;
      if (value.startsWith('#')) {
        if (value.length > 1 && !ids.has(value.slice(1))) errors.push(`${file} : ancre introuvable ${value}`);
        continue;
      }
      if (!value.startsWith(BASE)) { errors.push(`${file} : chemin hors du site ${value}`); continue; }
      let target = join(DIST, value.slice(BASE.length).split(/[?#]/)[0]);
      if (value.endsWith('/')) target = join(target, 'index.html');
      if (!(await exists(target))) errors.push(`${file} : ressource introuvable ${value}`);
    }
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="/.test(tag)) errors.push(`${file} : image sans attribut alt`);
  }
  if (!/<html lang="fr"/.test(html)) errors.push(`${file} : attribut lang manquant`);
  if ((html.match(/<h1\b/g) ?? []).length !== 1) warn.push(`${file} : nombre de <h1> différent de 1`);
}

const pdf = await readFile(join(DIST, 'hugo-jasmin-cv.pdf')).catch(() => null);
if (pdf) {
  const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
  if (pages > 2) errors.push(`CV PDF : ${pages} pages (2 maximum)`);
  else if (pages > 1) warn.push(`CV PDF : ${pages} pages (idéalement 1)`);
  console.log(`CV PDF : ${pages} page(s)`);
}

warn.forEach((w) => console.warn('⚠', w));
if (errors.length) {
  errors.forEach((e) => console.error('✗', e));
  console.error(`\n${errors.length} erreur(s) : publication bloquée.`);
  process.exit(1);
}
console.log(`✓ ${htmlFiles.length} pages vérifiées, aucune erreur.`);
