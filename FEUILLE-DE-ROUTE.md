# Mathéria — feuille de route V1.2.7.3d

Architecture : dix fichiers, moteur WebGL isolé avec interface create/move/draw/dispose. Les autres moteurs restent couplés. Syntaxe validée ; tests navigateur bloqués par la politique de Chromium.

| Version | Chantier | État |
|---|---|---|
| 1.2.7.3 | Architecture | Partiel : découpage et cache, interfaces et tests complets restants |
| 1.2.7.4 | Moteur WebGL | Partiel : rendu triangulaire, profondeur, collisions simples, secours CSS ; validation graphique restante |
| 1.2.7.5 | Avatars 3D animés | Partiel : avatars CSS |
| 1.2.7.6 | Carte et déplacements 3D | Partiel : carte et déplacements CSS |
| 1.2.7.7 | Royaume | Partiel |
| 1.2.7.8 | 15 villes | Partiel |
| 1.2.7.9 | École 3D | Partiel |
| 1.2.8 | Donjons et combats | Partiel |
| 1.2.9 | Aventures scénarisées | Partiel |
| 1.3 | Programme CP | À vérifier et compléter |
| 1.3.1 | Programme CE1 | À vérifier et compléter |
| 1.3.2 | Programme CE2 | À vérifier et compléter |
| 1.3.3 | Programme CM1 | À vérifier et compléter |
| 1.3.4 | Programme CM2 | À vérifier et compléter |
| 1.4 | Cours et manipulations | Partiel |
| 1.4.1 | Adaptation pédagogique | Partiel |
| 1.4.2 | 139 mini-jeux / 695 niveaux visés | Partiel |
| 1.5 | Économie et gestion | Partiel |
| 1.5.1 | Artisans et équipements | Partiel |
| 1.5.2 | Succès et durée de vie | Partiel |
| 1.6 | Wi-Fi | À faire |
| 1.6.1 | Multijoueur privé | À faire |
| 1.6.2 | Synchronisation | À faire |
| 1.7 | Son | Partiel |
| 1.7.1 | Accessibilité | Partiel |
| 1.8 | Tableau parental | Partiel |
| 1.9 | Optimisation et tests | Partiel |
| 1.9.1 | Bêta familiale | À faire |
| 1.9.2 | Corrections et équilibrage | À faire |
| 2.0 | Version complète | À faire |

## Critères architecture restants
- Interfaces explicites entre moteurs, suppression des dépendances globales et surcharges historiques.
- Tests de non-régression des profils, exercices, économie, aventures et navigation.
- Tests PWA hors ligne et migration sur Android.
- Conserver les sauvegardes et exporter les profils avant mise à jour.

## Consolidation 3b
- WebGL natif sans bibliothèque distante, projection isométrique, couleurs du profil.
- Tests navigateur fournis, exécution bloquée (ERR_BLOCKED_BY_ADMINISTRATOR).
- Restent : indépendance des moteurs historiques, tests exhaustifs, validation Android, caméra et animations avancées.

## Recette Android
1 échec sur 39 : création de profil bloquée ; 38 non testés. Correctif de compatibilité et messages visibles, validation Android en attente. Aucun chantier complet supplémentaire.

## Correctif d
Android : prénom et classe OK, création échoue en c. Bouton lié explicitement et diagnostic visible ; document HTML normalisé. Cause Android non confirmée. Aucun chantier complet supplémentaire.
