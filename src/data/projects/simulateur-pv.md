---
title: Simulateur PV
order: 1
year: "2026"
summary: Simuler et dimensionner une installation photovoltaïque en autoconsommation, entièrement dans le navigateur.
problem: >-
  Avant d'acheter des panneaux, un particulier n'a ni les outils ni les
  données pour savoir quelle puissance installer, si une batterie est utile
  et quel prix de devis est raisonnable.
goal: >-
  Produire un conseil chiffré et sourcé à partir de la seule description de la
  maison, sans serveur à administrer : le moteur de calcul Python tourne
  directement dans le navigateur.
features:
  - Production heure par heure avec la chaîne physique pvlib (position du soleil, transposition Perez, température, onduleur).
  - Météo réelle de l'adresse (Open-Meteo, NASA POWER) ou fichier PVGIS importé.
  - Bilan économique complet (VAN, TRI, temps de retour, LCOE) et optimisation puissance × batterie.
  - Mode conseil pour le grand public, mode expert avec tous les paramètres.
stack: [Python, pvlib, pandas, Pyodide, TypeScript, Vite, Vitest]
image: ./images/simulateur-pv.png
imageAlt: Écran du Simulateur PV en mode conseil, avec le formulaire de description du toit.
links:
  demo: https://hugo801104.github.io/simulateur-pv/
  code: https://github.com/Hugo801104/simulateur-pv
---

Le choix technique central est **Pyodide** : Python compilé en WebAssembly. Le
moteur reste écrit en Python, avec les bibliothèques de référence du domaine
(pvlib), tout en étant publié comme un site 100 % statique. Une fois chargé,
le simulateur fonctionne même hors connexion.

Chaque conseil affiché cite sa source, et les hypothèses de modélisation ainsi
que la validation des résultats sont documentées dans le dépôt.
