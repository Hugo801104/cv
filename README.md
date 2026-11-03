# Portfolio · Hugo Jasmin

Portfolio professionnel et CV interactif, publié automatiquement sur GitHub Pages.

**En ligne : https://hugo801104.github.io/cv/**  
CV PDF : https://hugo801104.github.io/cv/hugo-jasmin-cv.pdf · CV en ligne : https://hugo801104.github.io/cv/resume/

---

## En bref

- **Tout le contenu est dans `src/data/`** (fichiers YAML et Markdown). Pour mettre le site à jour, on ne modifie que ces fichiers.
- **Le CV PDF est généré automatiquement** à partir des mêmes données : il n'y a jamais de PDF à refaire à la main.
- **Chaque modification poussée sur `main` est publiée automatiquement** (GitHub Actions → GitHub Pages) en 2 à 3 minutes.
- **Une erreur ne casse jamais le site en ligne** : si un fichier est mal rempli, la publication s'arrête avec un message clair et la version précédente reste en ligne.

## Modifier le contenu

Le plus simple : ouvrir le fichier sur github.com, cliquer sur le crayon ✏️, modifier, puis « Commit changes » sur `main`. La publication démarre toute seule (onglet **Actions**).

| Je veux… | Fichier |
|---|---|
| Changer l'accroche, la présentation, l'e-mail, les liens, les langues, les certifications | `src/data/profile.yaml` |
| Ajouter ou modifier une expérience | `src/data/experiences.yaml` |
| Ajouter un diplôme | `src/data/education.yaml` |
| Ajouter une compétence | `src/data/skills.yaml` |
| Ajouter un projet | `src/data/projects/<nom>.md` (+ image dans `src/data/projects/images/`) |
| Changer les couleurs ou les polices | `src/styles/tokens.css` |

Chaque fichier commence par un commentaire qui rappelle les règles. L'ordre des éléments dans les fichiers est l'ordre d'affichage (du plus récent au plus ancien).

### Ajouter une expérience

Dans `src/data/experiences.yaml`, copier un bloc existant **en haut du fichier** et l'adapter :

```yaml
- id: nouvelle-entreprise        # unique, minuscules et tirets
  kind: work                     # work | engagement | other
  organization: Nom de l'entreprise
  url: https://www.exemple.fr    # facultatif
  location: Nantes
  context: Secteur ou activité   # facultatif
  roles:                         # du plus récent au plus ancien
    - title: Intitulé du poste
      start: "2027-01"
      end: null                  # null = poste en cours
  summary: Une phrase qui résume le rôle.
  missions:
    - Mission ou réalisation 1.
    - Mission ou réalisation 2.
  stack: [Technologie 1, Technologie 2]
```

Une nouvelle fonction dans la même entreprise ? Ajouter simplement un élément en tête de `roles` : les missions ne sont pas répétées.

Le graphe de parcours, la timeline, la carte « profil » de l'accueil et le CV PDF se mettent à jour tout seuls.

### Ajouter un projet

1. Créer `src/data/projects/mon-projet.md` en copiant un projet existant :

   ```markdown
   ---
   title: Mon projet
   order: 5                      # position dans la liste
   year: "2027"
   summary: Une phrase qui dit ce que fait le projet.
   problem: Le problème traité.
   goal: L'objectif visé.
   features:
     - Fonctionnalité principale 1.
     - Fonctionnalité principale 2.
   stack: [Python, FastAPI, Docker]
   image: ./images/mon-projet.png  # facultatif
   imageAlt: Description de la capture pour les lecteurs d'écran.
   links:
     demo: https://...             # facultatif
     code: https://github.com/Hugo801104/mon-projet
   ---

   Paragraphe libre (choix techniques, résultats…), affiché dans
   « Fonctionnalités et choix techniques ».
   ```

2. Facultatif : ajouter une capture (PNG ou JPG, environ 1280 × 800) dans `src/data/projects/images/`. Elle est optimisée automatiquement (WebP, plusieurs tailles). Sans image, une illustration typographique est affichée.
   Pour recapturer automatiquement les démos en ligne : `npm run capture:projects` (liste dans `scripts/capture-projects.mjs`).

### Mettre à jour le CV

Il n'y a rien à faire : `hugo-jasmin-cv.pdf` est régénéré à chaque publication à partir des fichiers de données (même contenu que le site). Il est mis en page sur une page A4 ; la vérification automatique signale s'il dépasse.

Pour le voir avant publication : `npm run build`, puis ouvrir `dist/hugo-jasmin-cv.pdf`.

### Afficher le téléphone

Dans `src/data/profile.yaml`, décommenter la ligne `phone:`. Il apparaît alors sur le site et le CV.

## Formulaire de contact

Le formulaire envoie les messages par **FormSubmit** (service gratuit, sans compte) à l'adresse indiquée dans `profile.yaml` → `contactForm.endpoint`.

> **Activation (une seule fois)** : au premier message envoyé depuis le site, FormSubmit envoie un e-mail « Activate Form » à cette adresse. Il faut cliquer sur le lien ; les messages suivants arrivent directement.

Pour changer l'adresse de réception, modifier la fin de `endpoint` (puis réactiver).

## Travailler en local (facultatif)

Prérequis : Node.js 22.23 ou plus récent.

```bash
npm install
npx playwright install chromium   # une fois, pour générer le PDF
npm run dev                       # http://localhost:4321/cv/
npm test                          # vérifications + compilation + contrôle du site
```

## Comment ça marche

- **[Astro](https://astro.build)** génère un site 100 % statique : HTML et CSS, avec seulement quelques lignes de JavaScript (thème, menu, filtres, formulaire). Aucun serveur.
- **Données validées** : `src/content.config.ts` décrit le format attendu de chaque fichier. Une date mal écrite ou un champ inconnu bloque la compilation avec un message précis.
- **Après la compilation**, `scripts/postbuild.mjs` imprime la page `/resume/` en PDF et capture l'image de partage (`og.png`) avec Chromium.
- **Contrôles** (`scripts/check-dist.mjs`) : liens et ressources internes, ancres, textes alternatifs des images, fichiers indispensables, nombre de pages du CV.
- **Publication** (`.github/workflows/deploy.yml`) : installation → vérification → compilation → contrôle → déploiement. Le déploiement n'a lieu que si toutes les étapes précédentes réussissent.
- **SEO** : balises meta et Open Graph, données structurées `Person` (schema.org), `sitemap-index.xml`, `robots.txt`, favicon, URL canonique.
- **Accessibilité** : structure sémantique, lien d'évitement, navigation au clavier, focus visible, contrastes AA, `prefers-reduced-motion` respecté.

```
src/
  data/                ← CONTENU (à modifier)
    profile.yaml
    experiences.yaml
    education.yaml
    skills.yaml
    projects/*.md + images/
  styles/tokens.css    ← couleurs, polices
  components/          ← sections du site
  pages/               ← index (portfolio), resume (CV), og (image de partage), 404
scripts/               ← génération du PDF, contrôles, captures
.github/workflows/     ← publication automatique
```

Si le dépôt est renommé, changer `base` dans `astro.config.mjs` et l'URL dans `public/robots.txt`.

## Référencement

Le site est hébergé dans un sous-dossier (`/cv/`) : les moteurs ne lisent `robots.txt` qu'à la racine du domaine. Pour accélérer l'indexation, ajouter le site dans [Google Search Console](https://search.google.com/search-console) (propriété « préfixe d'URL » `https://hugo801104.github.io/cv/`) et y soumettre `sitemap-index.xml`. Ajouter aussi le lien du portfolio dans la section « Coordonnées » ou « Sélection » du profil LinkedIn.
