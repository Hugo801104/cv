// Schémas des données du site. Si un fichier de src/data/ ne respecte pas
// ces règles, la compilation échoue avec un message indiquant le champ fautif :
// une version invalide n'est donc jamais publiée.
import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

const month = z.string().regex(/^\d{4}(-\d{2})?$/, 'Format attendu : "AAAA" ou "AAAA-MM"');
const url = z.url();

// Charge un fichier YAML (liste) en conservant l'ordre du fichier :
// l'ordre d'affichage sur le site est celui des fichiers de données.
const ordered = (path: string) =>
  file(path, {
    parser: (text) => (parse(text) as Record<string, unknown>[]).map((entry, i) => ({ ...entry, order: i })),
  });
const order = z.number();

const profile = defineCollection({
  // Un seul profil : on l'enveloppe pour en faire l'entrée « main ».
  loader: file('src/data/profile.yaml', { parser: (text) => ({ main: parse(text) }) }),
  schema: z.strictObject({
    firstName: z.string(),
    lastName: z.string(),
    title: z.string(),
    currentRole: z.string(),
    location: z.string(),
    tagline: z.string(),
    intro: z.string(),
    availability: z.string().optional().default(''),
    about: z.array(z.string()).min(1),
    focus: z.array(z.strictObject({ label: z.string(), text: z.string() })),
    goal: z.string().optional(),
    email: z.email(),
    phone: z.string().optional(),
    links: z.array(z.strictObject({ label: z.string(), url, handle: z.string() })),
    contactForm: z.strictObject({ endpoint: url }),
    languages: z.array(
      z.strictObject({ name: z.string(), level: z.string(), detail: z.string().optional() }),
    ),
    certifications: z.array(z.strictObject({ name: z.string(), url: url.optional() })),
    interests: z.array(z.strictObject({ label: z.string(), text: z.string() })),
    seo: z.strictObject({ description: z.string().max(300), keywords: z.array(z.string()) }),
  }),
});

const experiences = defineCollection({
  loader: ordered('src/data/experiences.yaml'),
  schema: z.strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/, 'id : minuscules, chiffres et tirets uniquement'),
    order,
    kind: z.enum(['work', 'engagement', 'other']),
    organization: z.string(),
    url: url.optional(),
    location: z.string(),
    context: z.string().optional(),
    roles: z
      .array(z.strictObject({ title: z.string(), start: month, end: month.nullable() }))
      .min(1),
    summary: z.string(),
    missions: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
  }),
});

const education = defineCollection({
  loader: ordered('src/data/education.yaml'),
  schema: z.strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/, 'id : minuscules, chiffres et tirets uniquement'),
    order,
    school: z.string(),
    url: url.optional(),
    location: z.string(),
    degree: z.string(),
    field: z.string().optional(),
    start: month,
    end: month,
    details: z.array(z.string()).default([]),
    highlights: z.array(z.strictObject({ title: z.string(), text: z.string() })).default([]),
  }),
});

const skills = defineCollection({
  loader: ordered('src/data/skills.yaml'),
  schema: z.strictObject({
    id: z.string().regex(/^[a-z0-9-]+$/, 'id : minuscules, chiffres et tirets uniquement'),
    order,
    label: z.string(),
    exploring: z.boolean().default(false),
    items: z.array(
      z.strictObject({
        name: z.string(),
        where: z.string().optional(),
        core: z.boolean().default(false),
      }),
    ),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/data/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      order: z.number().default(99),
      year: z.string(),
      summary: z.string(),
      problem: z.string(),
      goal: z.string(),
      features: z.array(z.string()).min(1),
      stack: z.array(z.string()),
      image: image().optional(),
      imageAlt: z.string().default(''),
      links: z
        .strictObject({ demo: url.optional(), code: url.optional() })
        .default({}),
    }),
});

export const collections = { profile, experiences, education, skills, projects };
