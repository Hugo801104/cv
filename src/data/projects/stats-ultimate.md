---
title: Stats Ultimate
order: 3
year: "2026"
summary: Saisie des statistiques en direct pendant les matchs d'ultimate, puis analyse par joueur, ligne et saison.
problem: >-
  Au bord du terrain, il faut noter chaque point très vite, souvent sans
  réseau ; les feuilles papier ne permettent ensuite aucune analyse.
goal: >-
  Une saisie en quelques gestes qui fonctionne hors ligne, des statistiques
  utiles à l'entraîneur, et une synchronisation facultative entre appareils.
features:
  - Saisie rapide point par point, tournois et feuilles de match.
  - Tableaux de bord par joueur, par ligne et par saison, exports CSV.
  - Fonctionnement « local d'abord » et hors connexion (service worker).
  - Compte facultatif avec synchronisation PostgreSQL (Supabase, règles RLS) et gestion des conflits entre appareils.
  - Prévision météo pour les entraînements.
stack: [TypeScript, Vite, PWA, Supabase, PostgreSQL, Vitest]
image: ./images/stats-ultimate.png
imageAlt: Tableau de bord des statistiques de Stats Ultimate, avec classements des buteurs, passeurs et défenseurs (données d'exemple).
links:
  demo: https://hugo801104.github.io/stats-ultimate/
  code: https://github.com/Hugo801104/stats-ultimate
---

Né de ma pratique de l'ultimate en club. La seule dépendance d'exécution est le
client Supabase, chargé uniquement si l'utilisateur se connecte.
