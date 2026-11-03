---
title: Fuel Price Alert
order: 4
year: "2026"
summary: Trouver chaque matin la station-service la moins chère autour de soi et recevoir une alerte.
problem: >-
  Les prix des carburants changent tous les jours et comparer les stations à
  proximité prend du temps.
goal: >-
  Automatiser entièrement la veille à partir des données ouvertes de l'État,
  sans serveur permanent.
features:
  - Récupération quotidienne des prix via l'API Open Data du ministère de l'Économie.
  - Calcul de distance (haversine), filtrage des prix récents et classement des trois meilleures stations.
  - Alerte automatique chaque matin (Telegram, Discord, Slack ou e-mail) grâce à une tâche planifiée GitHub Actions.
  - Interface Streamlit avec carte OpenStreetMap pour configurer et tester.
stack: [Python, Streamlit, GitHub Actions, Docker, Supabase, pytest]
imageAlt: ""
links:
  code: https://github.com/Hugo801104/fuel-alert
---

Le projet est conteneurisé (Docker) et testé avec pytest ; la tâche planifiée
tourne gratuitement dans GitHub Actions.
