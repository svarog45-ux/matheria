# Mathéria — feuille de route V1.3 (09/12/2026)

## Recette utilisateur V1.2.7.7a — 08/12/2026

| Domaine | Réussis | Échecs | Non testés |
|---|---:|---:|---:|
| Installation | 2 | 0 | 0 |
| Capitale et villes | 5 | 0 | 0 |
| Capture et évolution (préparation) | 6 | 0 | 0 |
| Donjon | 4 | 0 | 1 |
| École | 1 | 0 | 4 |
| Sauvegardes et performances | 4 | 0 | 0 |
| Total | 22 | 0 | 5 |

Note graphique : **4/10**, inchangée depuis la V1.2.7.6. Aucun défaut fonctionnel remonté. En attente : versement du butin à chaque profil en coopération, compteur du Sceau du savoir, attribution après trois évaluations autonomes, absence de gain en exercice accompagné, absence de double gain après maîtrise. Le testeur demande également une interface d'école et des autres pages plus colorée, avec une identité de jeu reconnaissable.

Décision : priorité à la direction artistique et à l'interface, sans réécrire les économies sauvegardées ni les règles pédagogiques validées. Une identité « Mathéria — Les royaumes du savoir » et des ambiances par page, 15 décors et plans de rues régionaux seront introduits dans la V1.2.7.8.

## Recette utilisateur V1.2.7.6 — 08/12/2026

| Domaine | Réussis | Échecs | Non testés |
|---|---:|---:|---:|
| Installation et sauvegardes | 2 | 0 | 0 |
| Capitale et quartiers | 6 | 0 | 0 |
| Villes | 2 | 0 | 1 |
| École | 2 | 0 | 0 |
| Interactions | 4 | 0 | 0 |
| Performances | 3 | 0 | 0 |
| Total | 19 | 0 | 1 |

Note graphique : **4/10**. Le testeur note que les commerces ne sont pas identifiables sur la carte : accès par un bouton plutôt que par un bâtiment clairement associé aux produits. Il demande des forges, boutiques de potions et autres artisans reconnaissables, et une explication de l'utilité des ressources. Les profils, constructions, extensions, gestes, interactions habitants et animaux et contenus pédagogiques sont validés.

## Décision de conception — collection de créatures (future version)

Demande du 08/12/2026 : remplacer le concept de compagnons évolutifs par une **collection de créatures hébergées dans un ranch ou un zoo**, sans créature suiveuse ni aide au combat. À développer ultérieurement ; seuls les objets préparatoires, leurs achats, leurs recettes et le butin de donjon sont mis en place dans la V1.2.7.7a.

- Capture de boss, mini-boss et créatures rares rencontrées pendant les aventures, les donjons et les événements. Réussite d'un défi mathématique et conditions de capture à définir ; aucune capture automatique annoncée.
- Ranch/zoo aménageable : enclos, habitats adaptés, capacité, bâtiments de soins et espaces de nourriture ; la créature capturée reste au ranch.
- Nourrir et soigner avec les ressources récoltées et les objets artisanaux : stock, besoins propres aux espèces, exemples futurs blé/fruits/rations/potions. Prévoir des activités mathématiques adaptées à la classe de l'enfant.
- Progression et évolution visuelle par les soins, l'alimentation et des objectifs. Pas de punition liée à l'absence de connexion ni de perte d'animal par négligence.
- Fusion de plusieurs créatures compatibles pour découvrir une espèce ou une forme nouvelle. Afficher avant validation les créatures et ressources engagées et le résultat attendu ; confirmation explicite si une fusion consomme des spécimens.
- Collection et bestiaire : espèces, variantes, rareté, provenance, formes d'évolution et succès ; pas d'escorte, de bonus de combat ou de créature active en aventure.
- Préparation prévue au chantier 1.2.8 (rencontres et capture), collection/ranch/soins/fusion dans un chantier dédié à planifier après les bases d'économie et de donjons (proposition 1.5.3). Équilibrage et tests de sauvegarde indispensables. Les options historiques du jeu restent compatibles en attendant cette refonte.

## Recette utilisateur V1.2.7.5 — 08/12/2026

| Domaine | Réussis | Échecs | Non testés |
|---|---:|---:|---:|
| Installation et sauvegardes | 2 | 0 | 0 |
| Population et graphismes | 6 | 0 | 0 |
| Interactions et apprentissage | 6 | 0 | 2 |
| Navigation et performances | 7 | 0 | 0 |
| Total | 21 | 0 | 2 |

Note graphique : **3/10**. Sauvegardes et fonctionnement général validés en mode portable. Les deux tests non effectués concernent le toucher direct sur les habitants et sur les animaux. Le testeur précise que le problème graphique vient surtout d'une disposition compacte, trop linéaire et sans personnalité, plutôt que de la taille seule. Il demande des bâtiments reconnaissables, des villes qui contiennent de vrais sites et une école dont l'architecture correspond aux disciplines.

Décision : traiter simultanément le tracé des cartes et les premières étapes de l'identité des lieux. Ne pas considérer le chantier graphique comme terminé.

## Recette utilisateur précédente V1.2.7.4 (07/12/2026)

| Domaine | Réussis | Échecs | Total |
|---|---:|---:|---:|
| Installation et sauvegardes | 1 | 3 | 4 |
| Graphismes | 6 | 0 | 6 |
| Déplacements | 5 | 0 | 5 |
| Performances | 6 | 0 | 6 |
| Non-régression | 5 | 0 | 5 |
| Total | 23 | 3 | 26 |

Note graphique : 5/10. Les anciens profils, acquis, cristaux, constructions et avatar ne sont pas retrouvés après la mise à jour ; les nouveaux profils et leur sauvegarde fonctionnent. Cause réelle non confirmée (origine ou contexte du navigateur, effacement ou autre problème). L’ancien code utilisait déjà la même clé localStorage `matheria`. La récupération est conditionnée à la présence d’une sauvegarde ; aucun ancien profil disparu ne peut être recréé de façon certaine sans données.

La vue 3D de la capitale était un décor fixe indépendant de la sauvegarde des parcelles ; le testeur souhaite toucher la carte pour construire et gérer les bâtiments, sans longue page. Le rendu 3D et les fonctions de la V1.2.7.4 ont par ailleurs été testés avec succès. Recette V1.2.7.3d : 41/41.

## Retour utilisateur V1.2.7.4a

Le déplacement/cartes fonctionnait en mode ordinateur mais pas en mode portable. Demande : glissement tactile, zoom, rotation, interface plus courte, menus à onglets sur les bâtiments. Les sauvegardes après mise à jour 4a ne disposent pas encore d'une recette utilisateur complète. 4b conserve exactement ce mécanisme.

## Retour utilisateur V1.2.7.4b

Le testeur indique « Tous fonctionne correctement a ce stade » : validation générale de la nouvelle ergonomie tactile en mode portable. Aucun relevé détaillé des 15 contrôles n'a été communiqué, donc pas de score chiffré inventé. Il approuve la direction artistique 3D cartoon chaleureuse et demande la version suivante. La planche illustrative générée exprime un objectif à long terme ; le rendu actuel est un premier moteur procédural stylisé, non une reproduction de l'illustration.

## Les 30 chantiers (état actualisé)

| Version | Chantier | État |
|---|---|---|
| 1.2.7.3 | Architecture | Partiel : moteurs graphique, stockage, reconnaissance de gestes et population/trajectoires découplés ; adaptation DOM, navigation et autres moteurs encore liés. Tests unitaires partiels. |
| 1.2.7.4 | Moteur WebGL | Rendu et interactions validés sur Samsung en 4 (note 5/10). 4a : capitale 3D dynamique. 4b : caméra panoramique/zoom/rotation et mode portrait, tests simulés et rendu GLES réussis. 4b validée globalement par le testeur sur Samsung ; sauvegardes personnelles à continuer de surveiller. |
| 1.2.7.5 | Monde vivant, avatars et PNJ | Livré : avatars affinés, habitants et six espèces animés en 3D, PNJ interactifs, missions adaptatives persistantes, cycle jour/nuit et cinq niveaux de bâtiments. Tests Android : 21 réussis, deux interactions directes non testées ; note graphique 3/10. Animation avancée et finition artistique à poursuivre. |
| 1.2.7.6 | Carte et déplacements 3D | Livré et validé sur smartphone : extensions 12/20/30, quartiers, gestion des bâtiments, gestes, sauvegardes. Rendu 4/10 ; continuité géographique et finition à poursuivre. |
| 1.2.7.7 | Royaume | V7a validée par le testeur : sept commerces constructibles et accès direct, recettes, guide des ressources, travailleurs et revenus, objets préparatoires du ranch. Gestion avancée des habitants et décoration à poursuivre. |
| 1.2.7.8 | 15 villes | V8 livrée : 15 réseaux de rues distincts, décors et silhouettes régionaux, cinq choix de caméra par ville, sept sites stables et 45 accès commerciaux. Boutiques et ateliers améliorés, signalétique, introduction régionale. Rendu procédural, intérieurs et finition avancée à développer ; recette mobile à faire. |
| 1.2.7.9 | École 3D | Partiel : une cour avec quatre bâtiments thématiques, Cours/Défis, Grimoire/Exercices et sceaux. V8 : quatre salles colorées, grimoire parchemin, navigation des sous-chapitres, compteurs de maîtrise ; règles conservées. Intérieurs visitables et contenus exhaustifs à développer. |
| 1.2.8 | Donjons et combats | Partiel : donjon d’initiation testé ; salles, pièges, combats et boss variés à enrichir. Prévoir les points de capture lors des rencontres ; les créatures seront collectionnées au ranch, jamais suiveuses. |
| 1.2.9 | Aventures scénarisées | Partiel : aventures et choix testés en 3d ; davantage de rebondissements et de branches à développer. |
| 1.3 | Programme CP | À vérifier et compléter |
| 1.3.1 | Programme CE1 | À vérifier et compléter |
| 1.3.2 | Programme CE2 | À vérifier et compléter |
| 1.3.3 | Programme CM1 | À vérifier et compléter |
| 1.3.4 | Programme CM2 | À vérifier et compléter |
| 1.4 | Cours et manipulations | Partiel : neuf contrôles pédagogiques réussis en 3d ; manipulations propres à chaque notion à approfondir. |
| 1.4.1 | Adaptation pédagogique | Partiel : adaptation testée sur Android en 3d et en simulation en 4 ; missions de rencontre adaptatives ajoutées en 5 ; prérequis, personnalisation et diagnostic plus fin à développer. |
| 1.4.2 | 139 mini-jeux / 695 niveaux visés | Partiel |
| 1.5 | Économie et gestion | V7a : marché, commandes, stocks, récoltes et chaînes artisanales validés sur mobile, réserve du ranch. Équilibrage et gestion avancée encore à poursuivre. |
| 1.5.1 | Artisans et équipements | V7a validée pour les 6 objets préparatoires achetables/fabricables et les 45 recettes uniques, matériaux de donjon et sceau scolaire (obtention du sceau non testée sur téléphone). Effets de capture et fusion réservés à une future version. |
| 1.5.2 | Succès et durée de vie | Partiel : prévoir succès du bestiaire et de l’élevage. Future 1.5.3 proposée : collection de créatures, ranch/zoo, capture, soins, alimentation, fusion et évolution (pas de compagnons suiveurs). Les objets de capture, d’évolution et de fusion peuvent déjà être acquis en V7a ; leurs usages restent à développer. |
| 1.6 | Wi-Fi | À faire : réseau Wi-Fi ; coopération actuelle locale sur un appareil, validée en 3d. |
| 1.6.1 | Multijoueur privé | À faire |
| 1.6.2 | Synchronisation | À faire |
| 1.7 | Son | Partiel |
| 1.7.1 | Accessibilité | Partiel : gestes séparés, boutons de caméra, raccourcis fixes, panneaux courts, clavier conservé ; audits accessibilité et Android à faire. |
| 1.8 | Tableau parental | Partiel : suivi parental validé en 3d ; analyses et export à enrichir. |
| 1.9 | Optimisation et tests | Partiel : recette V7a 22/27, zéro échec et cinq non testés, note 4/10. V8 tests automatisés et rendu natif ; recette réelle Android restante. |
| 1.9.1 | Bêta familiale | À faire |
| 1.9.2 | Corrections et équilibrage | À faire |
| 2.0 | Version complète | À faire |

## V1.2.7.4a — travaux réalisés

### Sauvegardes
- Conservation du format JSON et de la clé historique `matheria`, lecture des profils existants avec toutes leurs données intactes, y compris les champs de royaume, d’avatar et de compétences.
- Copie locale de secours, conservation d’une sauvegarde précédente, copie du dernier état dans IndexedDB sur la même origine lorsque disponible. Récupération si l’état principal est absent/illisible. Conservation séparée d’une copie récupérée, y compris si un profil a été recréé avant récupération.
- Indication de l’état du stockage, avertissement en cas de stockage inaccessible. L’export JSON reste l’unique solution portable et doit être effectué avant les futures mises à jour.
- Import de sauvegarde avec conflit de prénom : conserver les deux (par défaut, renommer la copie restaurée), garder l’actuel ou remplacer explicitement le profil de même nom. Aucun autre profil supprimé. L’ancien import ignorait les doublons.
- Service worker versionné, pas d’effacement du localStorage, navigation réseau puis secours en cache. Pas de synchronisation entre appareils, origines ou navigation privée ; pas de récupération après suppression intégrale des données sans export.

### Capitale interactive
- Vue unique du royaume, construite à partir des 12 parcelles sauvegardées. Une nouvelle partie commence avec la maison initiale ; chaque bâtiment est représenté à son emplacement et son niveau. Plus de décor fixe superposé.
- Appuyer sur un terrain libre (+) ouvre un panneau de choix des huit bâtiments et de leurs coûts. L'achat déduit les cristaux selon les règles existantes. Appuyer sur un bâtiment permet de l’améliorer (jusqu'au niveau 3), de le déplacer ou de lancer une aventure depuis les bâtiments concernés. Une parcelle occupée ne peut pas être écrasée.
- Sélecteur Construire / Se déplacer, commandes de marche conservées, 12 marqueurs accessibles, reconnaissance du bâtiment réellement touché par la géométrie projetée. Secours SVG de la véritable carte si WebGL indisponible.
- Onglets Carte, Marché, Atelier, Jeux, Inventaire, Cœur. Seul le panneau sélectionné est affiché. Population calculée selon les parcelles et les niveaux ; les habitants et animaux 3D mobiles ne sont pas encore intégrés.

## Vérification 4a
- Syntaxe de 12 scripts et SW : réussie ; construction reproductible du fichier autonome.
- Tests JS de sauvegarde : migration historique, données complètes, copie locale, récupération IndexedDB simulée, conflit de prénom, stockage inaccessible : réussis.
- 12 scripts exécutés, profils, avatar, carte, 3 000 exercices, adaptation (DOM simulé) : réussis.
- Construction, coût, amélioration, déplacement, parcelle occupée refusée, population, sauvegarde ; panneau ouvert par marqueur, actualisation de la scène, onglets (DOM et rendu simulés) : réussis.
- 17 thèmes de l'ancien moteur, déplacement, collisions ; nouveau royaume 12 parcelles, clic géométrique et croissance : réussis avec WebGL simulé. Trois états de la capitale rendus en OpenGL ES logiciel, shaders et GL sans erreurs.
- Cache hors ligne simulé : réussi. Navigateur réel/Android non exécuté dans le build (exécutable Chromium indisponible), donc recette tactile et migration réelle restent à faire.

## Recette ciblée 4a sur Android
1. Dans la 4, exporter le profil actuel (et garder tout ancien JSON). Prendre note du prénom, cristaux, avatar, deux constructions et niveaux. Utiliser Chrome normal à la même adresse GitHub Pages.
2. Mettre à jour à la 4a, vérifier version, retrouver profil, constructions, avatar et acquis. Si manque, vérifier le panneau sauvegardes ; tester import en conservant les deux profils. Ne pas effacer les données du site.
3. Transformer une parcelle libre, observer l'apparition 3D et la déduction exacte. Améliorer, déplacer, vérifier invalidité d'une parcelle occupée, fermer/rouvrir et constater persistance. Vérifier mode déplacement et accès aux onglets, atelier, marché, jeux, inventaire et cœur ; tester offline puis reprise en ligne.
4. Effectuer un cours et une aventure, vérifier 10 minutes de fluidité. Donner un avis sur la lisibilité et la qualité.

## V1.2.7.4b — travaux réalisés

- Reconnaisseur de gestes indépendant du rendu : toucher validé au relâchement, seuil de glissement, capture des pointeurs, annulation et fin de pincement sans fausse action. Un doigt déplace la caméra 3D ; deux doigts zooment et tournent autour du point touché ; la molette reste disponible sur ordinateur. Contrôles de secours visibles : +/−, rotation, recentrage, vue entière. Les flèches suivent l'orientation de la caméra.
- Coordonnées de la caméra, projection, picking géométrique et marqueurs utilisent la même transformation. Limites de zoom et de déplacement ; caméra mémorisée dans la session par profil/lieu. Ratio portrait et redimensionnement de la résolution graphique, pas de nouveau téléchargement d'assets. Réutilisation du tampon avatar si immobile.
- Atlas 2D et secours SVG : zoom et glissement après zoom, aucune sélection au cours du glissement. L'atlas reste entièrement visible par défaut.
- Capitale : toucher le terrain libre (+) pour construire ; toucher bâtiment pour son panneau à onglets. Infos (population réelle par type/niveau), production toutes les 10 minutes et stock commun, amélioration et déplacement, mini-jeux cohérents avec le bâtiment, accès aventure pour portail/hangar/école des héros. Aucune nouvelle ressource fictive. Le mode Marcher désactive l'ouverture de parcelles.
- Villes : carte seule et sections Marché/Atelier/Sac/Quêtes sur demande. Les bâtiments sélectionnés ouvrent un panneau court et donnent accès aux services existants de la ville, non à des intérieurs nouveaux.
- École : Cour/Grimoire/Exercices, suppression de la carte ancienne en double, panneaux des salles Cours/Défis. Tous les exercices, le suivi et les règles existants maintenus.
- Barre basse Carte/Sac/Quêtes/École/Profil ; masquée au cours d'une activité pour éviter une sortie involontaire. Aide graphique repliable, choix du propriétaire masqué en solo. 
- Aucun changement du schéma des profils ni de la clé de stockage. SW 4b, export avant mise à jour.

## Recette ciblée 4b — résultats à renseigner sur smartphone

Utiliser Chrome normal, même URL GitHub Pages et **mode portable** (pas site ordinateur), puis vérifier V1.2.7.4b. Ne pas effacer les données. Exporter le JSON avant déploiement.

| N° | Vérification | Résultat |
|---:|---|---|
| 1 | Profils, avatar, cristaux, acquis et bâtiments préservés | À tester |
| 2 | Atlas entier, zoomer puis glisser à un doigt | À tester |
| 3 | Capitale : glisser à un doigt sans déplacer le héros ni ouvrir de menu | À tester |
| 4 | Pincer pour zoomer/dézoomer ; tourner deux doigts pour pivoter | À tester |
| 5 | Boutons +, −, rotation, recentrer, vue entière | À tester |
| 6 | Flèches et toucher sol pour marcher, collisions, mode Marcher | À tester |
| 7 | Repères et bâtiments cliquables après zoom, déplacement et rotation | À tester |
| 8 | Parcelle libre : construire, coût, véritable modèle, fermer puis rouvrir | À tester |
| 9 | Ferme : onglets Infos, Production, Améliorer et Mini-jeux | À tester |
| 10 | Amélioration et déplacement, persistance après relance | À tester |
| 11 | Ville découverte : glisser/zoom, bâtiment, marché/atelier | À tester |
| 12 | École : cour unique, salle Cours/Défis, grimoire et exercices | À tester |
| 13 | Barre du bas : cinq destinations, pas de sortie accidentelle d'exercice | À tester |
| 14 | Écran portrait et paysage ; qualité, fluidité pendant 10 minutes | À tester |
| 15 | Hors connexion, reprise, export/import JSON | À tester |

## V1.2.7.5 — travaux réalisés

1. Population et animation : nouveau module indépendant MatheriaLife, un enregistrement déterministe par habitant/animal issu des parcelles réelles. Deux personnes pour la maison initiale ; six espèces animales (poule, mouton, vache, cheval, oiseau, lapin). Les niveaux 1 à 5 augmentent les effectifs et la production. Les passants parcourent des tronçons d'allées sûrs près des bâtiments (certains parcourent des allées plus longues) ; mouvements de pas, balancement et ailes des oiseaux. Pas encore d'emploi du temps, interactions entre PNJ complexes ou simulation complète d'intérieurs.
2. Visuel : costumes selon métier, visages/couleurs, animaux identifiables, lanternes et ornements, pavage léger, fleurs, clôtures et variantes des niveaux 4–5 ; amélioration incrémentale, pas la qualité de la planche d'ambiance. Cycle jour/nuit automatique de 8 minutes et modes forcés ; coloration progressive et lanternes lumineuses, non éclairage physique avancé.
3. Budget : une géométrie groupée des acteurs, animation dans un shader GPU (pas de recréation de chaque modèle à chaque image), environ 20 images/s lorsque seul le monde bouge et 12 en économique ; animation suspendue hors écran/onglet masqué/rencontre, libération lors du changement de lieu. Maximum de 30/64/96 acteurs rendus selon qualité ; le compteur réel reste exact, sélection répartie entre parcelles et espèces. Un royaume théorique de 12 fermes niv.5 contient 540 personnes/animaux et n'affiche au plus que le budget choisi. Pas de mesure réelle de la batterie.
4. Interactions : toucher un PNJ/animal ou utiliser Rencontres. Panneau de dialogue et mission mathématique adaptée à la maîtrise actuelle et orientée par métier/territoire. Clavier numérique intégré, indice gratuit, correction détaillée après deux erreurs, adaptation existante. Récompense 2 cristaux autonome, 1 aidée ; pas de double gain, même défi conservé après fermeture, délai de 10 min par rôle/lieu. Missions également dans les 15 villes et l'école.
5. Sauvegardes : stockage historique inchangé ; ajout optionnel de kingdom.life75 (missions et comptage), aucun reset des anciens avatars ni parcelles. Les tests des profils ne remplacent pas la recette de migration réelle. Version Service Worker 1.2.7.5.
6. Hors périmètre : cartes extensibles (1.2.7.6), besoins avancés des habitants (1.2.7.7), bâtiments et commerces plus distincts (1.2.7.8), intérieurs visitables détaillés (1.2.7.9), donjons et future collection de créatures (1.2.8 et chantier ranch distinct), diagnostic complet/école exhaustive (chantiers pédagogiques).

## Recette ciblée 5 — Smartphone

Avant installation, exporter le JSON. Utiliser Chrome normal sur la même URL, en mode portable. Ne pas effacer les données.

| N° | Vérification | Résultat |
|---:|---|---|
| 1 | Version 1.2.7.5 ; anciens profils, avatar, cristaux, acquis et bâtiments préservés | À tester |
| 2 | Maison : deux habitants par niveau, personnages visibles et en mouvement | À tester |
| 3 | Ferme : fermiers, poules, moutons, vaches ; quantité selon niveau | À tester |
| 4 | Jardin : oiseaux et lapins ; château : chevaux ; métiers différenciés | À tester |
| 5 | Amélioration niveau 4 et 5 : coût, modèle, effectifs et production ; niveau 5 maximum | À tester |
| 6 | Marcher et caméra tactile : aucun déplacement/zoom involontaire | À tester |
| 7 | Toucher PNJ et animal, dialogue ; bouton Rencontres | À tester |
| 8 | Mission, indice, clavier, bonne réponse, correction après 2 erreurs | À tester |
| 9 | Cristaux gagnés une seule fois ; mission sauvegardée après relance | À tester |
| 10 | Jour/Nuit/Auto et lanternes ; essai rotation et zoom | À tester |
| 11 | PNJ dans une ville découverte et école ; cours, mini-jeux, coopération locale | À tester |
| 12 | Qualités éco/standard/fine ; population réelle distincte du nombre affiché | À tester |
| 13 | Tester 10–15 minutes avec gros royaume, chauffe, fluidité, passage aux menus | À tester |
| 14 | Hors ligne, relancer et retrouver les profils ; export/import JSON | À tester |
| 15 | Note graphique et facilité à rencontrer les habitants (sur 10) | À renseigner |

## V1.2.7.6 — travaux réalisés

- Capitale : nouvelle implantation aérée et asymétrique dès les 12 parcelles initiales. Les bâtiments gardent leur numéro de parcelle et leur niveau, mais leurs coordonnées visuelles sont redisposées. Allées sinueuses, place centrale paysagée, arbres, canal en bordure, cheminements vers chaque parcelle. Les plans sont stables à partir de cette version.
- Expansion optionnelle : 60 cristaux pour Est/Ouest (20 parcelles), puis 140 pour Nord/Sud (30 parcelles). Aucun achat automatique, aucune suppression de construction. Le sélecteur Quartiers recentre la caméra ; les nouveaux terrains se construisent, s'améliorent, se déplacent et produisent comme les anciens. Les profils et le format de stockage sont conservés.
- Les quinze villes déjà révélées et les territoires à découvrir utilisent quinze implantations différentes (routes en étoile, places et sites décalés). Chaque ville possède 5 sites thématiques plus un marché et un atelier de la région, 7 sites par ville. Les silhouettes, objets de décoration et paysages sont adaptés : port, phare, château, observatoire, hangar, laboratoire, pyramide, forge, etc. Les sites ouvrent les menus existants, le marché et l'atelier directement leurs services. L'atlas ajoute des silhouettes aux régions révélées ; les autres restent cachées jusqu'à l'aventure.
- École : quatre bâtiments pédagogiques identifiables, boulier pour les nombres et calculs, solides et règle pour géométrie/mesures, disque fractionné pour partages et décimaux, livres pour énigmes et problèmes. Leurs marqueurs et menus ouvrent réellement les cours et défis correspondants, et non une salle générique. Les intérieurs sont encore à créer.
- Affichage : caméra adaptée aux nouveaux terrains, sélection géométrique et zoom, marqueurs avec icônes et appellations, hauteur de carte mobile accrue, mode Marcher également dans les villes et l'école. Secours accessible sans WebGL. Les trois qualités, cycle jour/nuit, population adaptative et sauvegardes sont maintenus.
- Performance : budgets d'acteurs 30/64/96 inchangés. Un maximum théorique de 30 fermes niveau 5 représente 1 350 habitants et animaux logiques, sans en imposer le rendu simultané. Profils déjà existants gardés. Le jeu reste autonome, sans dépendance d'assets en ligne.
- Limites : ce sont des scènes 3D procédurales, encore assez simples. Pas de terrain sculpté avancé, de bâtiments texturés à haute définition, d'intérieurs visitables ou de liaison à pied entre les territoires. Les images d'aperçu proviennent du rendu réel du moteur. La qualité subjective et les performances Samsung doivent être mesurées pendant la recette.

## Recette ciblée 6 — smartphone

Avant tout : exporter les profils, garder les données du même Chrome normal et du même site. Le profil de test déjà importé dans la V1.2.7.5 est réutilisable (10 000 cristaux initiaux, 15 villes découvertes).

| N° | Vérification | Résultat |
|---:|---|---|
| 1 | Version 1.2.7.6 | À tester |
| 2 | Profils, cristaux, acquis, avatars, types et niveaux de construction conservés avant achat | À tester |
| 3 | Capitale aérée, place centrale, chemins et espaces verts ; architecture reconnaissable | À tester |
| 4 | Agrandir 12 → 20 : 60 cristaux, parcelles et constructions initiales conservées | À tester |
| 5 | Agrandir 20 → 30 : 140 cristaux, quartiers Nord/Sud et limite atteinte | À tester |
| 6 | Sélecteur de quartier, zoom, rotation et retour à la vue entière, sans site ordinateur | À tester |
| 7 | Construire dans une nouvelle parcelle ; coût, modèle, production et population | À tester |
| 8 | Améliorer/déplacer un bâtiment dans un nouveau quartier ; persister après fermeture | À tester |
| 9 | Entrer dans Fééria, Port-Cristal, Astralia et Solaris ; plans et silhouettes différents | À tester |
| 10 | Dans chacune de ces villes : 7 sites, sélection, marché et atelier par la carte | À tester |
| 11 | École : quatre bâtiments identifiables et repères Nombres, Formes, Partages, Énigmes | À tester |
| 12 | Toucher chaque bâtiment de l'école : cours et défis correspondants | À tester |
| 13 | Toucher directement un habitant et obtenir un dialogue | À tester |
| 14 | Toucher directement un animal et obtenir une interaction | À tester |
| 15 | Marcher et contourner les bâtiments dans chaque lieu | À tester |
| 16 | Cours, mission, aventure, achat et récompenses continuent de fonctionner | À tester |
| 17 | Trois qualités graphiques, cycle jour/nuit, 15 minutes sans chauffe excessive | À tester |
| 18 | Fermer, mode avion, retrouver parcelles agrandies et constructions | À tester |
| 19 | Note graphique sur 10, avis sur la personnalité et la disposition des lieux | À renseigner |

## Suite après recette 6

V1.2.7.7 : pousser la personnalité des bâtiments et du royaume, relief et décors plus travaillés, vie autour des commerces, premières fonctions de gestion des habitants et des métiers. Prioriser la critique visuelle du testeur avant de considérer les cartes terminées. Les V1.2.7.8 et 1.2.7.9 approfondiront les villes et intérieurs, puis donjons et programme scolaire.

## V1.2.7.7 — travaux réalisés

- Marchés et ateliers réels sur les cartes des 15 villes, avec 3 accès commerciaux par ville (boutique, artisan, lieu historique artisanal), 45 accès vérifiés en simulation ; le bâtiment et son repère ouvrent le service. 7 lieux par ville conservés.
- Modèles procéduraux dédiés aux produits : ailes, épée, bouclier, marteau, potion, boussole, casque, fossile, perle, robot, amulette, selle, lasso, calculateur, vêtements, etc. Formes différentes pour les boutiques et les ateliers.
- Capitale : marché couvert, forge, boutique de potions, boulangerie, couture, menuiserie et atelier énergétique constructibles ; onglet de service depuis le bâtiment, travailleurs et revenus par niveau.
- Guide des ressources : provenance, quantité, usages, recettes, ingrédients manquants et lieu où fabriquer. Distinction or/cristaux. 9 recettes communes et 30 régionales ; transformation du bois, laine et métal en planches, tissu et lingots ; consommation exacte des ingrédients. Les recettes ont été rééquilibrées, les stocks anciens conservés.
- Fabrication via défi adapté, clavier et aides gratuites ; coût débité seulement après réussite, validation unique. Goûter d'expédition : +1 cristal à une réussite autonome d'une question d'aventure après activation ; potion et équipement conservés, balise d'aide ajoutée.
- Pas de nouveaux intérieurs visitables : le bâtiment ouvre un panneau commercial. Le rendu reste procédural.
- Sauvegardes compatibles : même clé et même schéma antérieur, nouveaux types de bâtiments et objets acceptés. Profil de test V1.2.7.5 réutilisable.
- La capture et le ranch/zoo restent un chantier futur, conformément à la décision de conception ci-dessus.

## Recette V1.2.7.7 à effectuer sur smartphone

1. Avant mise à jour, exporter les profils. Afficher V1.2.7.7 et vérifier anciens profils, stock et constructions.
2. En capitale, bâtir forge, boutique de potions, boulangerie et marché ; toucher chaque bâtiment pour ouvrir le bon atelier/commerce. Améliorer un bâtiment et vérifier population et production.
3. Depuis chaque ville déjà découverte, toucher la boutique et l'atelier directement sur la carte ; contrôler les enseignes et l'objet représenté. Vérifier le retour à la ville.
4. Acheter et vendre une potion à Magicolia ; vérifier l'or et le stock. Vérifier également l'achat/vente de matériaux régionaux.
5. Ouvrir le sac et consulter la provenance/utilité du bois, de la laine, du métal, du blé, des œufs, du lait, des fruits, de l'essence, de l'énergie, de la poussière magique et de l'or.
6. Fabriquer une planche, un lingot, un tissu, une potion, un goûter, une balise et un objet régional. Vérifier les coûts/ingrédients, le défi adapté, le clavier, les aides et le refus sans ressources. Pas de gain doublé.
7. Utiliser un goûter en aventure : une réponse autonome rapporte un cristal de plus ; une réponse aidée ne consomme pas le goûter. Équiper une balise et vérifier son aide. Vérifier les anciens équipements.
8. Tester gestes tactiles, 15 minutes sans chauffe excessive, mode avion, sauvegarde après fermeture ; évaluer le graphisme sur 10.

## Prochaine étape proposée

V1.2.7.8 : enrichir les identités visuelles des villes et la lisibilité de leurs rues, détailler les boutiques et bâtiments, puis mettre en place des intérieurs. Prioriser la recette V7. Ne pas considérer le rendu procédural comme l'objectif graphique final. Les chantiers de collection de créatures feront l'objet d'une version distincte après les systèmes de rencontres et d'économie.

## V1.2.7.7a — complément avant recette (08/12/2026)

Le testeur demande de préparer les objets de capture, d'évolution et de fusion avant de tester V7, pour donner plus d'utilité aux récoltes des villes et aux donjons. Version corrective intermédiaire, compatible avec les mêmes profils, ne remplace pas le chantier du ranch futur.

| Objet | Ingrédients | Cristaux | Prix d'achat (or) | Artisan de la capitale / ville |
|---|---|---:|---:|---|
| Capsule de capture | 3 bois, 2 métal, 2 laine | 0 | 50 | Forge / Casteloria |
| Sceau de capture renforcé | 1 capsule, 3 poussières magiques, 2 essences, 2 éclats | 10 | 140 | Atelier énergétique / Mécanopolis |
| Orbe de capture du gardien | 1 sceau, 3 éclats, 1 noyau, 4 énergies | 25 | 400 | Forge / Draconia |
| Élixir d'évolution | 5 fruits, 2 laits, 3 essences | 5 | 100 | Boutique de potions / Magicolia |
| Cristal d'évolution | 2 cristaux cosmiques d'Astralia, 4 poussières magiques, 2 essences, 2 éclats, 1 sceau du savoir | 15 | 200 | Atelier énergétique / Astralia |
| Prisme de fusion | 2 noyaux, 4 éclats, 1 élixir concentré de Magicolia, 4 énergies, 1 sceau du savoir | 30 | 450 | Boutique de potions / Magicolia |

- Achat des six objets au marché de la capitale, ou objet(s) spécialisé(s) dans les villes indiquées. Revente à 40 % du prix d'achat. Prix d'équilibrage provisoires.
- Les recettes sont disponibles auprès des artisans de la capitale et des artisans des villes de la dernière colonne. 45 recettes uniques au total ; défi mathématique et débit après réussite.
- Le donjon d'initiation donne 3 éclats des profondeurs et 1 noyau du gardien à chaque aventurier dès la victoire du dragon (plus les récompenses déjà existantes), une seule fois par combat. Pas de butin en cas d'abandon ni dans les autres défis classiques. Chaque nouvelle victoire est rémunérée.
- Le guide des ressources montre les ingrédients nécessaires, leur provenance et leurs usages, y compris les ressources à zéro. Le sac possède une rubrique « Réserve du futur ranch » ; les six objets, deux matériaux du donjon et le sceau scolaire sont sauvegardés par profil, même si les créatures ne sont pas encore jouables.
- Aucun compagnon actif ni bonus de combat ajouté. Les captures, soins, évolutions et fusions réelles ne sont pas implémentés. Les catégories annoncées sont des usages futurs ; probabilités et règles définitives restent à concevoir.
- Tests automatisés : transactions, six fabrications, refus si ressources manquantes, accès dans capitale/5 villes, sauvegarde, victoire solo/coopération, absence de double gain et attribution immédiate après dernière bonne réponse. Tests en navigateur mobile à faire.

### Recette supplémentaire V1.2.7.7a

Effectuer les contrôles V7, puis les suivants :
1. Le numéro 1.2.7.7a apparaît ; anciens profils et inventaires conservés.
2. Le comptoir du futur ranch au marché de la capitale propose les 6 objets ; achat, revente et solde exact.
3. Les objets sont accessibles dans leurs villes désignées depuis la boutique et l'atelier.
4. Fabriquer une capsule avec le bois, métal et laine ; vérifier le débit exact.
5. Le sceau renforcé, l'orbe du gardien, le cristal d'évolution et le prisme de fusion réclament les ingrédients de donjon indiqués ; refus si insuffisants.
6. Vaincre le dragon : +3 éclats et +1 noyau immédiatement par profil ; relancer une victoire, ne pas obtenir deux récompenses sur la même.
7. Coopération à 2 profils : chacun reçoit les matériaux. Abandon avant victoire : aucun nouveau matériau du donjon.
8. Fabriquer un élixir, une orbe et un prisme, vérifier le sac, l'aide pédagogique, la conservation en quittant et en mode avion.
9. Les objets sont explicitement réservés à une future version ; ne peuvent pas être équipés comme armes ni capturer une créature actuellement.

### Objet exclusif à l'école : Sceau du savoir

Ajout demandé avant la recette V7a. Ce septième objet préparatoire est un ingrédient non achetable et non revendable au marché : il est attribué au troisième exercice réussi sans aide en évaluation autonome d'un sous-chapitre du grimoire. Un seul sceau par sous-chapitre et par classe ; les sous-chapitres déjà maîtrisés sont crédités une fois, les stocks et marqueurs d'attribution sont sauvegardés. Les exercices accompagnés, les erreurs, les tentatives répétées et la répétition d'un sous-chapitre déjà récompensé ne donnent pas de nouveau sceau. Chaque enfant peut avancer à son rythme avec les aides gratuites de l'école. Le cristal d'évolution et le prisme de fusion demandent chacun un sceau en fabrication ; les anciens prix d'achat direct restent une alternative. Dans le futur, prévoir des moyens renouvelables d'obtenir des sceaux lorsque de nouveaux défis scolaires seront développés.

Recette complémentaire : vérifier le compteur dans la cour et le grimoire, réussir un exercice accompagné sans gain, puis trois évaluations autonomes pour gagner un sceau ; vérifier l'absence de second gain, les crédits des anciens acquis, le sac, la recette du cristal et du prisme, le débit et la sauvegarde après fermeture.

V1.2.7.8 reste la prochaine étape principale ; le ranch complet demeure un chantier séparé.

## V1.2.7.8 — identité graphique et ergonomie de Mathéria

### Réalisations

- Nouveau blason de cristal facetté, nom et signature « Les royaumes du savoir », icône PWA actualisée, en-tête et barre de navigation cohérents.
- Ambiances distinctes : atlas bleu, capitale verte, académie violette et parchemin, aventures pourpres, profils bleus, bilan parental bleu-vert, bandeau propre à chaque région. Fonds colorés, motifs discrets, typographie fantasy pour les titres, commandes lisibles.
- Académie : quatre cartes colorées par matière ; grimoire sur papier clair, sous-chapitres placés avant le cours et sélection active, compteurs mis à jour en temps réel, panneaux pédagogiques et exercices différenciés. Même stockage et même règle d'attribution des sceaux.
- 15 villes : réseau de routes avec jonctions, rues à textures et bordures distinctes ; place centrale à motif ; arrière-plan en géométrie 3D propre à la région (champignons de Fééria, remparts de Casteloria, quais de Port-Cristal, skyline de Héroville, fusée et panneaux solaires d'Astralia, forêt tropicale de Dinotopia, coraux d'Océania, tuyaux de Mécanopolis, dunes de Solaris, cristaux de Cristallia, lave de Vulcania, runes de Magicolia, montagnes de Draconia, château d'eau de Gold City, tours lumineuses de Néopolis).
- Les boutiques ont des silhouettes adaptées aux régions ; plans des bâtiments et accès commerciaux préservés. Cinq recentrages : vue d'ensemble, place, marchands, atelier, entrée. Décors hauts en périphérie hors des limites de déplacement existantes.
- La scène de capitale reste fonctionnellement identique. Les décors 3D sont procéduraux, pas des intérieurs visitables, et nécessitent encore une finition artistique. Pas de changement de sauvegarde ou de recettes, pas de capture effective.
- Tests des accès et de la sélection des 45 commerces, 15 scènes et géométries, focus de caméra, états d'interface, maîtrise scolaire, récompenses et sauvegardes. Rendu logiciel OpenGL ES des 15 villes et de l'école (hors interface). Les performances Android et l'esthétique doivent être évaluées par le testeur.

### Recette V8

1. Numéro V1.2.7.8, anciens profils/avatar/ressources/sceaux/constructions. Exporter d'abord.
2. Blason, identité commune, couleurs de l'atlas, capitale, école, aventures, profil et bilan ; texte et boutons lisibles sur smartphone.
3. Vérifier les 15 villes disponibles : différences de rue, décor, identité des façades et enseignement ; recentrer place, marché, atelier, entrée ; zoom, rotation et déplacements.
4. Toucher directement les boutiques et artisans ; achat, fabrication, inventaire et retour à la carte.
5. École : quatre cartes colorées, salles ouvrant les bons cours, grimoire clair, sélection sous-chapitre, progression actualisée, exercices et aides, sceau obtenu au troisième exercice autonome. Pas de gain assisté ou double.
6. Reprendre la vérification du donjon en coopération : chaque profil doit recevoir son propre butin.
7. Contrôle de non-régression : aventure, ressources, 15 minutes en mode portable, pas de chauffe excessive, mode avion, conservation de la sauvegarde. Estimation graphique /10 et préciser le point encore le moins convaincant.

### Suite

V1.2.7.9 approfondira l'école et les espaces visitables après la recette. Le ranch de créatures et les chapitres scolaires exhaustifs restent sur leur feuille de route ; ne pas considérer la V8 comme finition graphique définitive.

## Recette réelle V1.2.7.8 — 08/12/2026

**28/28 contrôles réussis, aucun échec, aucun non-testé, graphisme 5/10.**
- Installation/sauvegarde 2/2 ; identité visuelle 4/4 ; villes/exploration 6/6 ; école/grimoire 9/9 ; aventures/gestion 3/3 ; performances 4/4.
- Les quatre contrôles du Sceau du savoir et le partage du butin de donjon en coopération sont désormais validés par le testeur.
- L'évolution esthétique est réelle (+1 depuis V7a) mais la finition graphique reste une priorité.

## V1.2.7.9 — Intérieurs visitables et PNJ interactifs

### Réalisé, en attente de recette mobile
- Nouvelle page d'intérieur indépendante, intégrée à la navigation. 4 salles de l'école (nombres, formes, partages, énigmes), 15 boutiques et 15 ateliers régionaux, 2 comptoirs collectifs de la capitale : 36 scènes effectivement construites en géométrie 3D.
- Salles avec parquets/dallages, fenêtres, panneaux muraux, tapis, bureaux, étagères, matériels propres à chaque thème ; produits et matériel de fabrication différenciés dans les commerces. Rendu stylisé et procédural, pas de textures photoréalistes.
- Deux PNJ stationnaires dans chaque salle de l'école (professeur et camarade), un PNJ stationnaire par commerce (artisan ou marchand). Le héros du profil se déplace ; toucher un PNJ ou un meuble ouvre son dialogue/service. Les PNJ intérieurs ne déambulent pas encore.
- Le professeur et le grimoire donnent accès aux bonnes notions ; le camarade nommé propose des défis adaptés, correction d'erreur et défi collectif ; table de matériel liée à la pratique et aux manipulations. Les énigmes écrites sont accessibles en bibliothèque.
- Accès aux achats, aux ventes, aux recettes et au guide des ressources à l'intérieur ; retour à la rue par Sortir, retour au service par les boutons de dialogue. Accès rapides précédents conservés. Les commerces spécialisés de la capitale restent accessibles par leurs panneaux existants ; les deux intérieurs collectifs sont accessibles dans les onglets Marché et Atelier.
- Déplacements tactiles et directionnels, zoom/rotation, sélection des objets et PNJ avec les repères et la géométrie, collisions adaptées aux meubles ; caméra par salle, trois qualités graphiques ; raccourcis fonctionnels en secours sans WebGL. Pas de cycle jour/nuit en salle ni de population extérieure injectée.
- Aucun changement de monnaie, marché, artisanat, capture ou format de sauvegarde. Aucun changement de règle d'obtention des sceaux.
- Tests automatisés : non-régression des 7 suites Node, 36 intérieurs avec vérification géométrique des stations et collisions, parcours UI simulés professeur/camarade/commerce, contrôle du rendu natif des 36 intérieurs (compilation/liaison des shaders, aucune erreur GL). Vérification visuelle et tactile Android à faire.

### Recette V9
1. Avant mise à jour, exporter les profils. Vérifier version, profils, avatar, constructions, stocks, sceaux.
2. École : ouvrir les quatre salles (bouton Entrer dans la salle 3D), vérifier leur décor, le héros et les deux PNJ. Marcher avec le doigt et les flèches ; collisions contre les meubles ; zoom et rotation.
3. Toucher le professeur, lancer un cours, vérifier thème et grimoire. Toucher le camarade, réussir un défi ; vérifier son identité, la correction, les aides et le bilan. Défi collectif. Toucher le matériel et le grimoire ; accéder à la pratique et énigme écrite.
4. Retour à la cour. Accès rapide sans intérieur toujours possible.
5. Dans une ville visitée, cliquer sur un marché puis Visiter la boutique en 3D ; toucher le marchand, accéder au véritable achat, vérifier le débit. Faire de même dans un atelier, fabriquer une recette, vérifier les ingrédients consommés. Sortir vers la rue. Autres régions = couleurs et marchandises différentes. Tester les deux comptoirs collectifs de la capitale.
6. Reprendre aventure et coop, validation des sceaux, sauvegarde hors connexion, mode avion, trois qualités, 15 minutes sans chauffe excessive ; note graphique sur 10.

### Suite recommandée
- Améliorer les modèles et les textures, ajouter des animations propres aux PNJ (attente, salut, gestes de métiers), rendre individuellement visitables les bâtiments spécialisés de capitale et les lieux non commerciaux.
- Préparation ranch : objets de capture/évolution/fusion, butin et sceaux sont validés ; capture réelle, collection, soins, alimentation, évolution, fusion et équilibrage restent à réaliser. Les créatures sont à collectionner au ranch, ne suivent pas le héros. 
- Les programmes scolaires restent à compléter et à valider sous-chapitre par sous-chapitre. Priorité au socle CP–CM2, notamment calcul posé et mental. Ne pas considérer le rendu actuel comme définitif.

## Recette réelle V1.2.7.9

32 contrôles déclarés réussis, note graphique 5/10. Deux contrôles (sortie de la salle scolaire, sortie du commerce) sont reclassés partiellement validés : le bouton fonctionnait, mais pas le passage de l'avatar vers la porte. La lisibilité de l'écriture sur fond sombre est également à corriger. Les autres contrôles sont validés par le testeur, dont PNJ, économie, sauvegardes, gestes, hors connexion et chauffe.

## V1.2.7.10 — sorties physiques, contraste et commerces animés

### Réalisations à valider sur téléphone

- Départ de chaque intérieur légèrement en retrait de la porte. Tapis vert marqué d'une flèche et repère « Sortie ». Le héros marche en direction du tapis par déplacement tactile, flèches ou clic sur le repère. Le contrôle utilise sa position réellement affichée, pas la destination programmée. Une seule sortie, uniquement au seuil devant la porte. Aucun effet des gestes de caméra ni passage par les côtés. Cour de l'école, rue de la ville ou carte de la capitale selon l'origine. Bouton de sortie conservé comme secours.
- Correction du conflit de règles CSS : les sections de dialogue et l'intérieur avaient hérité d'un fond foncé alors que le texte était foncé. Fonds clairs opaques, texte foncé, repères plus grands, champs/boutons lisibles, panneaux scolaires éclaircis. Les sept couples de couleurs déclarés dépassent un contraste de 8:1 ; la cascade et le rendu sur Android doivent être vérifiés.
- Animateurs GPU : professeur, camarade, marchands et artisans ont une légère animation d'attente (oscillation du haut du corps), sans déplacer leurs pieds ni leurs zones interactives. Pas encore de marche autonome ou de gestes propres à leur métier. Animation désactivée si le système demande moins de mouvement ; pause hors écran et en arrière-plan.
- Les 7 bâtiments commerciaux constructibles de la capitale possèdent leur propre intérieur : marché couvert, forge, boutique de potions, boulangerie, atelier de couture, menuiserie, atelier énergétique. Les objets et matériaux de fabrication sont adaptés (métier à tisser, tissus, planches, scie, potions, pain, outils énergétiques). Toucher le bâtiment construit, ouvrir « Visiter … en 3D ». Le PNJ redonne accès au service filtré correspondant, dans la même parcelle et pour le même profil. Les panneaux directs existants restent disponibles. Les deux espaces commerciaux collectifs restent accessibles. 43 configurations intérieures au total.
- Aucun changement des recettes, prix, règles d'apprentissage, stock, profil ou schéma de sauvegarde.
- Contrôles automatisés : 7 suites Node. Vérifications de 43 scènes intérieures, passage à pied, tap sur tapis, flèches et bouton sans téléportation, absence de sortie à l'entrée/rotation/côtés, nettoyage du moteur, horloge GPU et pause, 7 parcours commerciaux spécialisés, anciens systèmes et calculs de contrastes. Rendu natif OpenGL ES des 43 scènes et comparaison de deux instants de l'animation. La recette tactile et visuelle réelle reste nécessaire.

### Recette V10

1. Confirmer le numéro, conservation des profils/avatar/acquis/sceaux/objets/parcelles.
2. École : texte dans la salle, dialogue du professeur, camarade, grimoire et exercices, repères lisibles ; y compris clavier et corrections. Tester les quatre salles.
3. En entrant, ne pas sortir automatiquement. Suivre la flèche verte en touchant le tapis ; vérifier le retour à la cour. Refaire la sortie avec les flèches de déplacement, puis le repère, et en mode Marcher. Zoomer/tourner sans sortir. Se diriger vers un côté, sans sortie. Bouton de sortie toujours utilisable. Vérifier la réentrée dans les salles.
4. PNJ : mouvement léger au poste, collisions et dialogues conservés, pas de dérive dans la salle ; activité mise en pause hors écran.
5. Villes : boutique et atelier, revenir à la rue par la porte, puis acheter/fabriquer. Vérifier les stocks.
6. Capitale : construire ou utiliser les 7 commerces, entrer, constater décors différents, toucher PNJ, filtrage des recettes correspondant au métier, stock/débit et même parcelle/propriétaire au retour. Vérifier deux espaces collectifs.
7. Trois qualités graphiques, navigation, mode avion, sauvegardes après fermeture, 15 minutes sans chauffe excessive. Note sur 10.

### Prochaines étapes
- Améliorer les personnages, décors, éclairage, animations de déplacement et de métier ; réfléchir à une barre de réglages générale, à une entrée directe selon préférence de l'utilisateur, et à l'extension des espaces non commerciaux.
- Capture réelle des boss et mini-boss, ranch et collection, soins/nourriture, évolution et fusion. Les six objets de capture/évolution sont déjà dans l'économie et validés, mais la capture n'est pas encore implémentée.
- Compléter la couverture pédagogique CP–CM2 ; consolider le calcul mental et les opérations avec retenues. Maintenir autonomie, tutoriels, exemples et aides.

## Recette réelle V1.2.7.10 — 8 décembre 2026

**27 réussis, 3 échecs, 2 non testés sur 32 ; note graphique 5/10.**
- Validé : conservation des profils et acquis, lisibilité, sorties physiques de l'école et des commerces, PNJ, quatre commerces spécialisés, trois qualités, hors ligne, fluidité et sauvegardes.
- Échecs : visite boutique de potions, atelier de couture, atelier énergétique.
- Non testés : recettes filtrées par métier ; achats et fabrication imputés au bon profil.
- Demande : choix libre du type et de la parcelle, commerces distincts limités à un exemplaire par type, démolition avec restitution des investissements.

## V1.2.7.11 — Gestion libre et commerces uniques

### Réalisations

- Parcelles numérotées sur la carte 3D et son secours SVG. Sélecteur complet (jusqu'à 30 parcelles, nom du quartier, bâtiment et niveau ou Libre), bouton Ouvrir la parcelle, raccourci Construire. Sélection indépendante de la caméra et du chevauchement des repères 3D. Sur parcelle libre, choix entre bâtiments et commerces, prix et confirmation avec localisation ; les constructions répétables restent constructibles.
- Règle appliquée dans les boutons ET dans le moteur : un marché couvert, une forge, une boutique de potions, une boulangerie, un atelier de couture, une menuiserie et un atelier énergétique par profil. Chacun est distinct ; les maisons, fermes, jardins, autres bâtiments non commerciaux restent répétables. Les anciens doublons ne sont pas supprimés au chargement ; ils peuvent être démolis, sans créer de nouvel exemplaire tant qu'il en subsiste un.
- Menu compact Mes commerces (x/7), indique commerce absent ou parcelle(s) existante(s). Pour un commerce absent, choisir une parcelle libre puis confirmer ; pour un commerce construit, Visiter directement, ou Gérer. Les sept intérieurs existants ont ainsi un chemin d'entrée certain même lorsque les marqueurs 3D se chevauchent ; filtrage des recettes et respect du propriétaire vérifiés en UI simulée. Les accès collectifs précédents sont conservés.
- Onglet Gérer sur chaque bâtiment : déplacer vers une parcelle libre ou démolir après confirmation explicite, restituer immédiatement les cristaux déboursés pour bâtir et améliorer. Le registre additif par parcelle suit le bâtiment déplacé. Démolition répétée refusée, parcelle libérée, capacité de production/population actualisée, ressources déjà récoltées et objets conservés. Une maison initiale gratuite n'a pas de remboursement de base. L'extension d'un quartier n'est pas remboursable par démolition.
- Migration des anciennes sauvegardes sans suppression : coûts des bâtiments sans registre reconstitués d'après leurs prix et niveaux (barème existant). Une maison initiale offerte est déduite, parcelle 6 si elle contient une ancienne maison, sinon première ancienne maison. Si la maison offerte a été déplacée puis remplacée, son identité exacte n'était pas enregistrée ; le montant individuel d'une ancienne maison est donc estimé. Le montant affiché est le montant effectivement remboursé. Aucun changement de clé de stockage, monnaies, programme, objets, profils ou moteur 3D.
- Tests automatisés : construction effective des sept commerces via les sélecteurs sur des parcelles non consécutives, refus des doublons en interface et dans le moteur, sept visites et recettes exactes, achat + fabrication dans le second profil, annulation de construction/démolition, remboursement niveau 5, déplacement du registre, répétition bloquée, reconstruction et reprise des sauvegardes héritées. Tests Android réels à effectuer.

### Recette V11

1. Export avant mise à jour ; version affichée, profils, avatar, niveaux, cristaux, stocks inchangés.
2. Sur un profil de test, pointer les repères numérotés et choisir une parcelle libre par le sélecteur. Construire depuis la carte et depuis le raccourci Construire. Tester le quartier Centre et un quartier étendu, confirmation et annulation. Construire deux maisons/fermes.
3. Construire chacun des 7 commerces, refus du second exemplaire de chaque type ; gérer anciens doublons sans effacement au chargement. Vérifier le compteur et les accès directs Mes commerces. Ouvrir chaque intérieur, toucher l'artisan, vérifier la liste filtrée et sortir à pied. Vérifier séparément potions, couture, énergie.
4. Améliorer un bâtiment, noter les dépenses, le déplacer. Vérifier montant proposé, annuler, confirmer. Contrôler le remboursement de toutes les dépenses et la parcelle redevenue libre, conservation du stock, pas de double gain, possibilité de reconstruire. Vérifier le montant proposé pour un bâtiment d'une ancienne sauvegarde.
5. Avec deux profils, sélectionner le second propriétaire, acheter une ressource au marché et fabriquer un objet ; seuls ses stocks changent. Vérifier l'unicité propre à chaque profil.
6. Cours, aventure, population, production, sauvegarde et mode avion, trois qualités, stabilité après 15 minutes. Note graphique sur 10 (rendu 3D non modifié dans ce correctif).

### Feuille de route actualisée

| Axe | État après V11 |
|---|---|
| Profils, avatars et stockage hors ligne | Validés en V10 ; revalidation V11 demandée |
| Carte mobile, extension, déplacements et collisions | Validés en V10 ; sélection de parcelle et constructions libres corrigées, à valider |
| École, cours, PNJ et sceaux | Mécanismes validés ; programme exhaustif et qualité pédagogique restent à consolider |
| Économie et métiers | Validés avec réserves ; limite de commerces et remboursement implémentés, vérification téléphone nécessaire |
| Aventure, adaptation, coop locale | Fonctionnels sur précédentes recettes ; non-régression demandée |
| Identité graphique et qualité 3D | 5/10 en V10 ; chantier restant, aucune amélioration de modèles dans V11 |
| Ranch, capture, élevage, fusion et évolution | Objets, butin et sceaux déjà disponibles ; gameplay de capture et ranch à développer |
| Stabilité mobile / PWA | Validée V10 ; nouvelle recette nécessaire |

**État de livraison V11 :** 7 suites Node réussies. Le navigateur Chromium réel est indisponible dans l'environnement de développement ; la recette mobile n'est pas encore validée. Les 3 échecs de V10 disposent d'un accès direct testé en simulation et ne seront considérés clos qu'après le test utilisateur.

## Recette réelle V1.2.7.11 — 8 décembre 2026

**32 réussis, aucun échec ni test restant ; note graphique 5/10.**
- Construction libre et numérotation des parcelles, commerces uniques, sept intérieurs, démolition/remboursement, filtration des recettes et stocks séparés : validés sur téléphone.
- Défaut signalé ensuite avec capture d'écran : dans la fiche de fabrication de l'atelier énergétique, les paragraphes foncés héritent d'un fond foncé, les critères verts sont peu visibles et la fenêtre déborde horizontalement. À traiter dans V1.2.8.
- Le parent effectuera les recettes techniques intermédiaires. Les deux enfants (CP et CM2) commenceront les essais pédagogiques à partir de la V1.3, après la refonte.

## V1.2.8 — Le refuge des créatures (première version)

### Réalisations

- Nouveau ranch accessible depuis la carte du monde (« Ranch » et raccourci « Mon ranch »), les onglets du royaume et les victoires. Trois onglets : Collection, Rencontres et Bestiaire. Cinq espèces avec portraits vectoriels originaux animés, silhouettes avant découverte ; pas encore d'enclos 3D visitables.
- Trois catégories de capture, avec les objets existants, sans modification de leur prix ou de leurs recettes : capsule de capture pour les créatures communes, sceau renforcé pour le mini-boss Cornelune, orbe du gardien pour le boss Ombrelis.
- Nouveaux mini-boss des clairières : quatre défis en solo, deux réussites par participant en coopération (objectif collectif), choix du thème adapté à la plus petite classe en équipe, difficulté du moteur adaptatif par joueur. Le boss du donjon conserve son butin et ses règles existantes. La chasse au trésor et les histoires terminées avec un défi réussi donnent accès aux espèces communes selon l'univers.
- La rencontre est enregistrée avec les récompenses de victoire. Aucune capture à la suite d'un abandon ou d'une histoire sans défi réussi. Une rencontre en attente maximum par espèce et par profil ; pas de doublon créé par double validation. Une nouvelle victoire après capture permet un nouvel individu de la même espèce (préparation des futures fusions). Chaque participant en coopération obtient sa propre rencontre et décide d'utiliser son propre objet.
- Capture déterministe et facultative : un objet exact par créature. Si l'objet manque, la rencontre reste au ranch, sans délai, sans perte de récompense. Les créatures ne suivent pas le héros et n'ont aucun effet de combat.
- Nourriture et soins : stocks existants consommés selon l'espèce ; deux nourrissages et deux soins suffisent pour atteindre nourriture 100, bien-être 100 et confiance 4/4. Pas de baisse de ces valeurs avec le temps ou l'absence de jeu. Aucun soin ou nourrissage au-delà du maximum. Aucun décès ou abandon imposé. Les registres sont séparés par profil et sauvegardés hors connexion. Évolution, fusion, habitats spécialisés et événements restent pour la suite.
- Correction de l'interface : textes sur fonds clairs, critères disponibles vert foncé sur vert pâle, manquants rouge foncé sur rose clair, prix sur fond lisible, boutons désactivés contrastés. Contraintes de largeur et de retours à la ligne sur fiches et fenêtres, défilement vertical, sans défilement horizontal prévu. Vérification réelle sur téléphone nécessaire.
- Tests automatisés : sept suites Node réussies, dont les régressions anciennes et les nouveaux parcours de victoire, capture, coopération, économie, soins, atlas, bestiaire, sauvegardes. Six couples de couleurs des fiches vérifiés par calcul (contraste supérieur à 4,5:1). Le navigateur Chromium n'a pas démarré dans l'environnement : pas de vérification de style calculé ou de gestes Android réels. Le test browser.py est étendu pour cette future vérification.

### Recette technique V1.2.8 (parent)

1. Exporter les profils avant mise à jour ; vérifier numéro de version, acquis, objets, avatar, constructions et stocks conservés.
2. Fiches marché, forge, potions, couture, atelier énergétique : lire descriptions, prix, ingrédients en possession et manquants ; vérifier en particulier la balise énergétique en mode portrait et le défi de fabrication. Aucun texte tronqué ni défilement horizontal des fiches. 
3. Depuis la carte, ouvrir le ranch et ses trois onglets. Un profil de test commence avec collection vide.
4. Chasse au trésor : victoire, rencontre Lumipatte, accueil via capsule, débit exact. Nouveau combat : une rencontre peut apparaître à nouveau. Abandon : pas de capture. Une aventure terrestre, maritime ou futuriste avec succès donne respectivement Lumipatte, Coralune ou Voltibou.
5. Mini-boss : quatre défis solo, sceau renforcé pour Cornelune. Donjon : orbe pour Ombrelis, butin conservé ; aucun second débit/récompense au double clic. Sans objet, vérifier que rencontre reste au ranch, acheter/fabriquer puis capturer.
6. Ranch : collection, silhouettes puis entrées découvertes, nourriture et soin avec coûts exacts, maximum et absence de débit supplémentaire, stabilité après fermeture. Vérifier deux profils distincts et coopération.
7. Non-régression des constructions, achats et fabrication, école, aventures, gestes 3D, sauvegarde, mode avion, stabilité et note graphique.

### Suite recommandée et jalons

| Version | Objectif | Testeur |
|---|---|---|
| V1.2.8 | Capture, collection, soins, correctif de lisibilité | Parent (recette technique) |
| V1.2.8.1 | Habitats/enclos, évolutions et fusions via objets existants ; équilibrage et gestion | Parent (technique) |
| V1.2.9 | Audit de couverture CP–CM2, diagnostic, cours, manipulations, erreurs et remédiation ; préparer la refonte intégrée | Parent (technique/pédagogique préparatoire) |
| V1.3 | Refonte pédagogique consolidée et pilotage CP/CM2 | Deux enfants, séances courtes et volontaires ; parent observe |
| V1.3.x | Corrections issues du pilote, nouvelles aventures et renforcement de l’identité graphique | Parent puis enfants selon besoin |
| V1.4+ | Gestion avancée, graphismes/sons, coopération en ligne sécurisée ; plus tard version publique | Recettes techniques et pédagogiques |

Indicateurs à observer à partir de la V1.3 (sans assimiler nombre de cristaux ou temps de jeu à une réussite scolaire) : autonomie, compréhension de la consigne, méthode utilisée, nombres de réponses autonomes/aidées, erreurs récurrentes, capacité à réussir un exercice analogue sans aide. Pour le CP : numération, addition et soustraction adaptées. Pour le CM2 : soustraction et addition, retenues, calcul mental et choix d'opération dans les problèmes. Les profils de recette techniques contenant des ressources artificielles ne servent pas à mesurer les progrès des enfants.

## Recette réelle V1.2.8 — 8 décembre 2026

| Domaine | Réussis | Échecs | Non testés |
|---|---:|---:|---:|
| Installation | 3 | 0 | 0 |
| Lisibilité | 5 | 0 | 0 |
| Aventures et capture | 5 | 0 | 5 |
| Ranch et soins | 7 | 0 | 1 |
| Coopération et non-régression | 3 | 0 | 3 |
| **Total** | **23** | **0** | **9** |

Note graphique : **5/10**. Correctif de contraste et débordement validé en mode portable. Capture terrestre, maritime, futuriste et trésor, soins, stocks et sauvegarde confirmés. Restent six contrôles hors coop : mini-boss, boss, rencontre sans objet, double capture, abandon, absence prolongée. Les trois contrôles de coopération (rencontres, stocks indépendants, mini-boss différencié CP/CM2) sont reportés à la V1.3, conformément au choix du parent.

## V1.2.8.1 — Habitats, évolutions et laboratoire de fusion

- Migration additive : anciens individus, identifiants, ressources, rencontres, soins, découvertes préservés ; ancien individu au niveau 1, refuge gratuit.
- Quatre habitats illustrés : Clairière enchantée (25 cristaux), Lagon de cristal (30), Volière des étoiles (35), Grotte draconique (45), plus ressources indiquées dans le jeu. Niveau 1/2/3 : 3/6/9 places. Coût et ingrédients multipliés par le niveau visé. Confirmation, refus si manque de matériaux, aucune obligation de loger un captif dans un enclos. Affectation au milieu adapté et retour gratuit au refuge commun ; un seul de chaque habitat. Pas de démolition d'enclos dans ce chantier.
- Trois stades par individu. Nutrition et bien-être à 100/100, confiance 4/4. Niveau 2 : habitat adapté niveau 1 minimum + un élixir. Niveau 3 : habitat niveau 2 minimum + un cristal d'évolution. Soins et identité conservés, objet consommé une seule fois.
- Fusion définitive : deux individus originaux, compatibles, niveau 2 ou 3, correctement nourris/soignés et hébergés, un prisme. Le résultat (niveau 2, plein soin) remplace les deux individus après aperçu et confirmation. Trois nouvelles espèces : Sylvaurore (Lumipatte + Cornelune), Nimbécaille (Coralune + Voltibou), Astracorne (Cornelune + Ombrelis) ; même espèce : forme Harmonie. Pas de refusion des résultats ; évolution au niveau 3 possible. Aucune capture directe des hybrides. L'historique de découverte reste au bestiaire, désormais huit espèces.
- Les objets précédemment fabriqués/achetés gardent leurs recettes, prix et quantités. Le ranch reste indépendant du combat ; pas de perte de soins hors ligne.
- Illustrations SVG provisoires (2D), pas de refonte 3D ni de nouvelles animations de déplacement des créatures. Les coûts et seuils constituent un premier équilibrage à vérifier pendant la recette adulte.
- Deux profils de recette nommés TEST V1.2.8.1 CP/CM2 : chacun 9 000 cristaux, stocks artificiels, dix individus au refuge dont trois au niveau 1, plusieurs au niveau 2, un à soigner. Les vrais profils ne sont pas modifiés par l'import « Conserver les deux ». Ces données ne mesurent aucun acquis scolaire.

### Suite de la feuille de route

| Version / axe | Statut |
|---|---|
| V1.2.8 capture et soins | 23/32 tests réussis, six contrôles solo à terminer ; coop reportée |
| V1.2.8.1 ranch | Implémenté, tests automatisés ; recette adulte en attente |
| V1.2.9 | Audit pédagogique complet CP–CM2 et préparation des remédiations, cours, manipulations |
| V1.3 | Refonte pédagogique et pilote avec les deux enfants ; trois contrôles coop reportés, sans cristaux artificiels dans leurs vrais profils |
| V1.3.x | Corrections du pilote, nouvelles aventures, identité visuelle |
| Chantier graphique ultérieur | Créatures et habitats en 3D, décors et personnalités graphiques ; note actuelle 5/10 |
| V1.4+ | Gestion avancée, sons, coopération en ligne sécurisée, préparation version publique |

L'achèvement des tests fonctionnels ne constitue pas encore une validation pédagogique. Évaluer les progrès avec des exercices analogues autonomes, non avec le nombre de cristaux.

**État de livraison V1.2.8.1 :** sept suites Node réussies. Recette réelle mobile non exécutée ici (Chromium absent). Recette utilisateur à suivre ; 32 contrôles hors coopération.

## Recette réelle V1.2.8.1 — 8 décembre 2026

| Domaine | Réussis | Échecs | Non testés |
|---|---:|---:|---:|
| Installation et sauvegardes | 3 | 0 | 0 |
| Habitats | 8 | 0 | 0 |
| Évolutions | 6 | 0 | 0 |
| Fusions | 6 | 0 | 1 |
| Capture et non-régression | 4 | 0 | 4 |
| **Total** | **27** | **0** | **5** |

Note graphique **5/10**. Validation des quatre habitats, coûts, capacités, évolution, trois hybrides, annulation et stockage. Restent à vérifier sur téléphone : fusion Harmonie, capture Ombrelis, maintien d'une rencontre sans objet, absence de double capture pour une victoire, abandon sans rencontre. Coopération reportée à V1.3 ; pilote enfant CP/CM2 au même jalon.

## V1.2.9 — Audit et préparation pédagogique

- Référentiel d'audit au regard des BO de 2024 et 2025, applicable aux cinq classes en 2026-2027. Voir AUDIT-PEDAGOGIQUE.md. Le code historique présente des lacunes, en particulier le découpage des compétences par classe et période, la couverture de données/probabilités/logique et la variété de problèmes et de mesures. Le présent chantier ne revendique pas un programme exhaustif.
- École > Parcours : 16/18/18/23/23 notions par classe (98 couples notion-classe, quatre variantes chaque, 392 au total). Repérage ciblé des bases : 14 questions CP, 16 autres classes ; par notion : 2 ; toute la classe : 32/36/36/46/46 questions, fractionnables. Sans chrono, récompense ni niveau scolaire imposé.
- Distinction des réponses autonomes, aidées, incorrectes et passées. Indice enregistré au moment de la demande, reprise à tout moment. Deux réponses pour enregistrer une observation par notion ; ne pas assimiler cette observation à une maîtrise durable.
- Priorités conseillées : erreur observée, exemple plus simple si prérequis disponible, manipulation ciblée, correction, deux autres exercices de la classe. Révision séparée du constat initial. Cas CM2 : 132 ± 29/28, compensation, retenues spécifiques, soustraction. CP : objets par unités/dizaines, calcul simple, partage.
- Ajustement du signal de disponibilité des fractions au CE1 ; décimaux formels et proportionnalité au cours moyen. Les moteurs historiques, l'économie, le ranch, les anciens niveaux, sceaux et diplômes restent inchangés.
- Carnet et observations persistants par profil et par classe, suivi parental, export JSON compatible. Données de test synthétiques, aucune mesure d'acquisition réelle. Mode solo ; coop à la V1.3.
- 7 suites Node validées. Les contrôles automatisés couvrent les 392 variantes, sessions entières de chaque classe, indice/pause, résultat, transferts, prérequis, rapport parent et trois manipulations ciblées. Le navigateur Chromium réel est absent de l'environnement ; recette sur appareil nécessaire. Aucun changement de design 3D.

### Jalons actualisés

| Jalon | État |
|---|---|
| V1.2.8 capture et soins | Mécanismes confirmés ; contrôles solo repris dans la recette V1.2.9 |
| V1.2.8.1 habitats, fusion, évolution | 27/32, zéro échec ; cinq contrôles encore à valider |
| V1.2.9 audit et repérage facultatif | Implémenté, tests automatisés réussis, recette adulte en attente |
| V1.3 | Refonte pédagogique transversale (référentiel par sous-compétence, progressions et remédiations dans tous les modes) ; pilote CP/CM2, coopération |
| V1.3.x | Corrections du pilote selon les observations ; enrichissements du programme et aventures |
| Plus tard | Graphismes/animations 3D du ranch et identité des mondes, gestion avancée, sons, coopération en ligne sécurisée, préparation version publique |

Le pilote en V1.3 utilisera des profils réels distincts, pas les profils de recette. Les progrès seront appréciés par l'autonomie sur des tâches semblables, sans pression de vitesse. Aucun score, badge, cristal ou recueil de deux réponses ne prouve à lui seul un acquis scolaire.

## Recette réelle V1.2.9 — 9 décembre 2026

| Domaine | Réussis | Échecs | Non testés |
|---|---:|---:|---:|
| Installation | 3 | 0 | 0 |
| Parcours par classe | 6 | 0 | 0 |
| Repérage et reprise | 8 | 0 | 0 |
| Révision et suivi | 5 | 0 | 3 |
| Ranch et non-régression | 1 | 0 | 6 |
| Total | **23** | **0** | **9** |

Note graphique : 5/10. Neuf contrôles restent ouverts (prérequis, colonnes et retenues, deux exercices de transfert, Ombrelis, attente d'objet de capture, absence de double capture, abandon, non-régression et hors connexion). Demandes : suppression du profil, ergonomie et horloge réelle. Coopération et pilote des deux enfants CP/CM2 réservés à V1.3.

## V1.3 — Première refonte pédagogique transversale (9 décembre 2026)

- Moteur partagé : progression indépendante de l'ancien niveau global d'un thème, par profil, classe et notion. Les parcours V1.2.9 demeurent disponibles et leurs observations peuvent initialiser le niveau à 2/5 lorsque deux réponses indépendantes sont réussies ; ce n'est pas une validation des acquis scolaires.
- Génération procédurale des calculs et exemples principaux ; 98 couples notion-classe dans le catalogue et, pour les notions non encore procédurales, réutilisation des quatre exemples du repérage. La progression interne d'une notion n'est pas encore entièrement différenciée à cinq niveaux pour toutes les matières.
- Trois exercices autonomes consécutifs élèvent le niveau ; deux exercices échoués le réduisent. Les réponses accompagnées sont séparées. Comptabilisation de l'activité source (aventure, grimoire/école, camarade, fabrication, mini-jeu, PNJ, énigme et nouvel atelier). Les coefficients de récompense existants ne sont pas modifiés.
- Limites numériques adaptées à la classe et, pour les calculs, à la période facultative choisie par le parent. Pour addition/soustraction, trois chiffres maximum au départ, avec champ plus simple en CP et CE1 ; augmentation conditionnelle. Le repérage de l'année entière n'est pas filtré par période. Toutes les contraintes temporelles fines du programme restent à implémenter.
- Outils de compréhension adaptés : jetons, dizaines et unités ; colonnes et retenues par compensation ; compensation mentale ; groupes, fractions, exemples de masse/longueur. Enrichissement de sous-chapitres, avec accès direct à l'atelier des autres notions. Certaines manipulations restent des démonstrations pas à pas et non des objets déplaçables. Pas de nouveau diplôme attribué par l'atelier.
- Suivi parental accessible dès la sélection du profil et depuis la carte du monde ; historique V1.2.9 et progrès historiques préservés.
- Horloge locale réelle dans l'en-tête (sans rapport avec le cycle jour/nuit ni le chrono de jeu). Suppression du seul profil sélectionné, double confirmation, recommandation d'export préalable ; protection contre la récupération automatique du profil supprimé. Une restauration volontaire depuis un export ou une ancienne copie peut réintroduire ce profil. Les autres profils sont conservés.
- Coopération locale sur le même appareil : alternance des profils, exercices à leur niveau et gains indépendants. Pas de multijoueur réseau à ce jalon. Le pilote familial doit encore être réalisé.
- Tests automatisés : 7 suites Node. Génération testée sur 35 160 questions pour les combinaisons classe/période/niveau ; vérifications des calculs et métadonnées, progression, horloge, interface simulée, suppression et restauration, mini-boss mixte. Chromium ne se lance pas dans l'environnement : le contrôle réel sur téléphone et l'efficacité pédagogique restent à vérifier.

### Prochaine priorité
1. Recette V1.3 de l'adulte : migration, horloge, suppression sur profil de test, CP/CM2 et non-régressions.
2. Pilote CP/CM2 avec vrais profils distincts et sessions courtes, observer où l'enfant hésite et s'il comprend les aides ; pas de pression de vitesse. Coopération locale et autonomie.
3. V1.3.1 : corriger les défauts de recette et les écarts pédagogiques identifiés ; approfondir des prérequis, manipulations et sous-compétences par période, problèmes à étapes, diversité de données et de géométrie.
4. Direction artistique 3D, ranch animé et créatures, aventures à embranchements, habitants et identité des bâtiments (note utilisateur 5/10). Après le pilote pédagogique.
5. Tests sur plusieurs appareils, accessibilité et sauvegardes, éventuellement coopération réseau avec protection des données des mineurs ; préparation d'une publication publique. Ne pas considérer le programme scolaire exhaustif ou le jeu prêt à publier avant validation.
