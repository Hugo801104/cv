import { getCollection, getEntry } from 'astro:content';

const MONTHS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

/** "2025-09" → "sept. 2025" ; "2025" → "2025" */
export function formatMonth(value: string | null, short = false): string {
  if (!value) return "aujourd'hui";
  const [y, m] = value.split('-');
  if (!m) return y;
  return short ? `${m}/${y}` : `${MONTHS[Number(m) - 1]} ${y}`;
}

export function formatRange(start: string, end: string | null, short = false): string {
  const a = formatMonth(start, short);
  const b = formatMonth(end, short);
  return a === b ? a : `${a} – ${b}`;
}

/** Année décimale (2025-09 → 2025.67) pour placer un élément sur le graphe de parcours. */
export function toYear(value: string | null, now = new Date()): number {
  if (!value) return now.getFullYear() + now.getMonth() / 12;
  const [y, m] = value.split('-').map(Number);
  return y + ((m ?? 1) - 1) / 12;
}

/** Durée lisible : "1 an 3 mois" */
export function duration(start: string, end: string | null): string {
  const s = toYear(start);
  const e = toYear(end) + 1 / 12;
  const months = Math.max(1, Math.round((e - s) * 12));
  const y = Math.floor(months / 12);
  const mo = months % 12;
  const parts = [];
  if (y) parts.push(`${y} an${y > 1 ? 's' : ''}`);
  if (mo) parts.push(`${mo} mois`);
  return parts.join(' ');
}

export async function loadSite() {
  const profileEntry = await getEntry('profile', 'main');
  if (!profileEntry) throw new Error('src/data/profile.yaml introuvable');
  const profile = profileEntry.data;

  // Les fichiers YAML sont rangés du plus récent au plus ancien : on garde cet ordre.
  const byOrder = (a: { order: number }, b: { order: number }) => a.order - b.order;
  const experiences = (await getCollection('experiences')).map((e) => e.data).sort(byOrder);
  const education = (await getCollection('education')).map((e) => e.data).sort(byOrder);
  const skills = (await getCollection('skills')).map((e) => e.data).sort(byOrder);
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

  return { profile, experiences, education, skills, projects };
}

export type Site = Awaited<ReturnType<typeof loadSite>>;
