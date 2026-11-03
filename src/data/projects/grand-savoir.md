---
title: Le Grand Savoir
order: 2
year: "2026"
summary: Jeu de culture générale installable sur téléphone, conçu pour retenir durablement grâce à la répétition espacée.
problem: >-
  Les quiz classiques font jouer mais n'aident pas à retenir : les questions
  oubliées ne reviennent pas au bon moment, et une erreur dans une question
  n'est jamais corrigée.
goal: >-
  Un jeu agréable qui adapte les révisions à la mémoire de chacun, avec un
  contenu sourcé et une chaîne d'amélioration continue, sans base de données
  externe ni compte à créer.
features:
  - Six modes de jeu et cinq formats de questions (QCM, vrai/faux, réponse libre tolérante, classement, association).
  - Répétition espacée calculée à partir d'un journal de réponses, niveau par thème de type Elo.
  - Application installable (PWA), utilisable hors connexion, progression stockée sur l'appareil.
  - Signalements transformés en tickets GitHub, avec une chaîne d'agents IA (Claude Code) conçue pour les analyser et les traiter.
  - Contrôles qualité automatiques des questions (doublons, sources, cohérence).
stack: [React, TypeScript, Vite, PWA, IndexedDB, GitHub Actions, Claude Code]
image: ./images/grand-savoir.png
imageAlt: Écran d'accueil du Grand Savoir avec le bouton Jouer et les modes de jeu.
links:
  demo: https://hugo801104.github.io/grand-savoir/
  code: https://github.com/Hugo801104/grand-savoir
---

Les questions sont des **données**, séparées du code : chacune est versionnée,
sourcée et validée automatiquement avant publication. GitHub sert à la fois
d'hébergement, d'historique du contenu, de système de tickets et
d'automatisation.
