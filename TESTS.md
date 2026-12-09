# Mathéria V1.3 — rapport de vérification

V1.2.7.6 : recette Samsung, 19 réussites, zéro échec, un non testé (accès direct aux commerces) ; appréciation graphique 4/10.

## Tests automatisés

- 15 scripts inline, construction reproductible, migration des profils et avatars, génération de 3 000 exercices, adaptation et remédiation. DOM simulé.
- Sauvegarde legacy, sauvegarde de secours et import, IndexedDB simulée, conflits de prénom ; stockage inaccessible.
- Extension 12 → 20 → 30, coûts de 60 et 140, insuffisance de cristaux et plafond correctement refusés ; slots existants préservés exactement, emplacement graphique redisposé ; construction, amélioration, déplacement et stockage sur de nouvelles parcelles.
- 15 villes de 7 sites et école de 4 salles : configurations réelles transmises au moteur ; marché/atelier, cours/défis. Cartes distinctes, modèles sémantiques et 3D.
- Population : règles par niveaux 1–5, identités persistantes, trajectoires sûres, 1 350 acteurs logiques si 30 fermes de niveau 5 ; budget visible 30/64/96.
- Missions, indices, clavier, réponse et double gain refusé ; sauvegarde, adaptation et réouverture.
- Reconnaisseur tactile : tap au relâchement, glissement, pincement, rotation, annulation et écouteurs.
- WebGL (API simulée) : projection, clic de géométrie, parcours, collision, recadrage par quartier, zoom/rotation et portrait, cycles et pause/reprise, 30 parcelles à l'écran, 17 thèmes de l'ancien mode et 16 configurations actuelles (15 régions et école).
- Service worker avec nouveau cache 1.2.7.8, installation, mise à jour et hors-ligne simulés.

- V7 : tests automatisés réussis (storage, touch, life, game, world, webgl, sw). Les 15 villes testent leurs 45 accès commerciaux (boutiques et ateliers) dans le DOM simulé ; repères et sélection géométrique vérifiés. Les 7 nouveaux bâtiments de capitale sont construits dans les tests et ajoutent 14 travailleurs au niveau 1 ; accès direct à la forge.
- 39 recettes déclarées ; transactions sur recettes communes et régionales, achats et ventes de potion, consommation exacte, refus sans ingrédients et refus d'une recette falsifiée, défi de fabrication avec clavier et aide, validation sans double production. 11 catégories de ressources avec une provenance et une utilité. Goûter consommé une seule fois après réussite autonome, pas après aide ; balise reconnue comme équipement d'aide.
- Simulations d'enregistrement et migration conservées, 3 000 exercices générés, population et sauvegarde ; pas de test réel Android pour cette version.

## Rendu natif

Moteur OpenGL ES logiciel : export des géométries, compilation et liaison des shaders statiques et animés, rendu sans erreur GL ; capitale avec les sept commerces, Casteloria, Magicolia, Astralia, Fééria et Port-Cristal. Les aperçus sont les vrais rendus du moteur hors interface, et non des illustrations d'objectif.

Reproduction : DUMP_DIR=tests/meshes node tests/world.test.cjs puis python tests/egl_render.py capital-commerce sites-Casteloria sites-Magicolia sites-Astralia sites-Fééria sites-Port-Cristal (Mesa EGL, NumPy et Pillow nécessaires).

## Limites du contrôle

Le test de navigateur Playwright a été tenté. L'exécutable Chromium de Playwright est absent ; le lanceur système /usr/bin/chromium ne dispose pas non plus de son binaire. Les gestes réels Android, les performances et la conservation des données sur l'appareil physique doivent donc être confirmés en recette. Pas de note graphique attribuée par les tests automatisés.

## Complément V1.2.7.7a

- 45 recettes uniques déclarées ; les six nouvelles recettes sont toutes exécutées, avec contrôle du débit des ingrédients et des cristaux.
- Achat et revente des six objets, refus de paiement insuffisant et d'achat dans une mauvaise région. Contrôles de l'interface simulée (marché capital, cinq villes, sac avec neuf entrées de réserve, cinq ressources de fusion). Les objets préparatoires ne sont pas des équipements.
- Récompense réelle au point de victoire du donjon : 3 éclats et 1 noyau par profil, une seule fois. Solo et coopération vérifiés ; pas de butin pour un autre défi ni avant objectif atteint. La dernière bonne réponse termine immédiatement le donjon.
- Stock et or sauvegardés dans le profil existant ; pas de migration destructrice.
- Rendu 3D identique à V7 ; pas de nouveaux modèles de bâtiment. La recette mobile réelle n'est pas encore réalisée ; les tests du DOM sont simulés.

- Sceau du savoir exclusif à l'école : trois évaluations autonomes réussies dans le vrai gestionnaire du grimoire (DOM simulé), aucun gain en entraînement accompagné ou sur double validation. Comptage des anciens acquis, marqueurs persistants, non-duplication après consommation, visibilité dans l'école, ingrédient dans deux recettes, stockage.

## Vérifications V1.2.7.8

Recette utilisateur V7a : 22 réussites, 0 échec, 5 non testés ; graphisme 4/10.

- 15 définitions régionales et 15 styles distincts, réseaux d'au moins trois rues et coût statique inférieur à 45 000 triangles par région ; géométrie finie, 45 appels de sélection de commerce, 7 sites par ville et 4 bâtiments d'école.
- DOM simulé : bandeaux nommés, état de page (thème), sélection de recentrage marché et réinitialisation dans toutes les villes, 4 cartes d'école, interface de sous-chapitres (ordre et état sélectionné). Les évaluations et sceaux de V7a fonctionnent toujours dans les tests simulés.
- Rendu natif OpenGL ES : quinze villes et école, aperçu hors interface, shaders compilés/liés et aucune erreur GL.
- Aucune migration de données, modification du moteur de récompense ou de l'économie. Les gestes réels, la lisibilité et la fluidité sur téléphone nécessitent une recette réelle ; Chromium absent dans l'environnement.

## V1.2.7.9
Recette utilisateur V8 : 28/28, 0 échec, note graphique 5/10 ; validations Sceau du savoir et coop donjon.

- Tests world : 36 intérieurs (4 écoles + 30 commerces régionaux + 2 comptoirs collectifs) : géométrie finie et budget mobile, nombre de PNJ, stations sélectionnables physiquement, couloir central, collisions, rotation/reset, nettoyage de ressources.
- Tests game : entrée dans salle scolaire, PNJ du professeur vers grimoire correct, camarade vers vrai défi, sortie vers cour ; boutique/atelier vers véritable service et capitale vers carte. Les tests précédents continuent.
- Les PNJ sont visibles et interactifs, mais fixes. La visite est facultative. Pas de modification des règles ou de la sauvegarde. Secours par raccourcis.
- Les 36 intérieurs ont été rendus en EGL natif : shaders compilés/liés et glGetError=0. L'EGL teste les maillages et shaders, pas l'intégralité de l'expérience HTML. La recette mobile reste indispensable.

## V1.2.7.10
Recette utilisateur V9 : 32 réussis déclarés ; deux sorties partiellement validées, lisibilité insuffisante, graphisme 5/10.
- 43 configurations d'intérieurs, dont 7 magasins/artisans constructibles de capitale.
- Sortie sur arrivée réelle de l'avatar (pas de téléportation), seuil partagé, clic du tapis, flèches, onExit unique, côté/rotation/entrée sans effet. Mocks DOM : bouton repère ordonne le déplacement ; callback retourne à la bonne carte ; vrai service filtré de chaque commerce spécialisé et même parcelle.
- Animation d'attente des PNJ en shader : vertices marqués, horloge progressive et pause, animation de faible amplitude pour garder la collision, couleurs décodées par le shader. Mode réduit selon préférence système. Comparaison des pixels de deux temps de rendu.
- Contrastes de 7 paires déclarées : 8,1 à 14,6:1, calculés sur les couleurs opaques ; pas de test de style calculé dans Chromium. Les couches sont explicitement ciblées pour corriger l'héritage.
- Les sept suites Node sont passées. Le rendu natif OpenGL ES des 43 intérieurs vérifie la compilation/liaison et zéro erreur GPU. Ne remplace pas le test réel sur le téléphone. Chromium fourni partiellement (exécutable manquant derrière son lanceur).

## V1.2.7.11
Retour utilisateur V10 : 27 réussis, 3 échecs (potions, couture, énergie), 2 non testés (filtrage et profil). Demande libre construction, commerces uniques, démolition-remboursement.
- Test game : sélection de parcelles par les boutons et sélecteurs réels de l'interface (DOM simulé), 7 types construits sur 7 parcelles arbitraires, annuler une construction sans débit, blocage doublon UI et moteur, 7 intérieurs par le menu des commerces, titre/id/parcelle, retour au propriétaire. Les listes de recettes sont comparées aux listes de chaque groupe d'artisan.
- Achat de 5 bois contre 15 or et recette Planche contre 3 bois au nom du deuxième profil ; le premier profil reste identique bit pour bit dans le test. 
- Boutique de potions 25 + 13 + 25 + 38 + 50 = 151 cristaux : niveau 5, déplacement, annulation de la démolition, démolition réelle avec remboursement identique, double clic sans gain, reconstruction à prix normal, fermes répétables. Maison initiale gratuite : aucun crédit pour la base. Ancien profil : deux forges existantes préservées, nouvelle forge refusée jusqu'à démolition de la dernière, calcul historique selon prix/niveau, persistance du registre.
- Les tests DOM utilisent un moteur graphique simulé. Le script browser.py inclut la recette du sélecteur, visitabilité et démolition pour Chromium tactile. Le rendu et les gestes sur le téléphone réel restent à contrôler. Les maillages 3D ne changent pas.
- Résultats de cette livraison : les 7 suites Node ont réussi (game, storage, touch, life, sw, webgl, world). Le script Chromium n'a pas démarré : l'exécutable Chromium/Playwright manque. Ni la vérification tactile réelle ni la recette graphique Android n'ont été effectuées. Aucune nouvelle scène n'a été créée.

## V1.2.8

Retour V1.2.7.11 : 32/32 réussis ; note 5/10. Capture d'écran ultérieure : textes foncés sur encadrés foncés et débordement horizontal de la fiche de l'atelier énergétique.
- Sept suites Node réussies. Les 17 scripts du HTML autonome sont exécutés dans le test game.
- Capture : aucune rencontre à un combat incomplet, une offre enregistrée par espèce, refus sans objet, objet de catégorie exacte consommé une seule fois après choix, nouveau boss permet un second individu, butin antérieur conservé. Coop CP/CM2 simulée, quatre tours corrects et deux collections indépendantes. Les thèmes non adaptés au CP sont retirés de la sélection du nouveau mini-boss en équipe mixte.
- Trois espèces communes en fonction de l'univers d'histoire, plus mini-boss et boss. Trésor et accueil via bouton réel, navigation Atlas → Ranch → Rencontres/Collection/Bestiaire, cinq espèces illustrées. Nourrissage et soin débitent les bonnes quantités, refus en cas de ressources insuffisantes ou de maximum, confiance complète. Données de ranch persistées dans le profil, validité d'export JSON.
- Six paires couleurs de fiche vérifiées par calcul de luminance ; règles CSS de largeur explicites. Le script browser.py vérifie le contraste calculé et l'absence de défilement horizontal dans la fiche énergétique et le ranch. Chromium absent, donc le test navigateur n'a pas été exécuté. Recette réelle sur téléphone indispensable.
- Les deux profils TEST V1.2.8 CP et TEST V1.2.8 CM2 sont des profils artificiels de recette ; JSON vérifié par MatheriaStorage.valid. Ils disposent de stocks, commerces, cristaux et objets de capture, mais démarrent sans créature ni rencontre. Les enfants ne participent pas aux recettes intermédiaires : pilote pédagogique à partir de V1.3.

## Complément V1.2.8.1

- Migration additive des collections, habitats, niveaux et fusion. Quatre habitats spécialisés ; construction annulée ou confirmée, exactitude des coûts, niveau obsolète refusé, capacité, espèces incompatibles, déplacement et retour au refuge, amélioration sans perte de résident, manque de ressources.
- Évolution par vrais boutons DOM simulé : seuils de soin, confiance, niveau d'habitat, exact débit des deux objets, maximum, clic obsolète refusé, préservation des soins et trois stades visuels SVG.
- Fusion via interface simulée : aperçu, annulation, confirmation, trois hybrides et Harmonie, refus paire invalide, consommation exacte, disparition définitive des deux identifiants, refus de seconde fusion, profils indépendants, conservation des résultats.
- Le test Playwright mobile comprend désormais construction de la clairière, placement, évolution et mesure du débordement. Script compilé mais navigateur indisponible (Chromium manquant). La recette sur téléphone reste nécessaire.
- Les six contrôles solo non testés de V1.2.8 sont inclus dans la recette suivante. Les trois tests coop utilisateur sont reportés à V1.3. Ce report ne retire pas les tests automatisés de coopération.

Résultat de livraison V1.2.8.1 : les sept suites Node (storage, touch, life, game, world, webgl, sw) ont chacune terminé avec le code 0. Le contrôle Playwright a été tenté mais s'arrête au lancement avant de pouvoir tester l'interface : exécutable Chromium absent.

## Complément V1.2.9

- Compilation de 18 scripts et catalogue 16/18/18/23/23 notions = 98 couples, 392 variantes. Réponses explicables, options distinctes, virgule/point, fractions CE2 <=1, exclusion de la fraction et des décimaux formels au CP ; CE1 fractions, cours moyen décimaux/probabilités.
- Tous les parcours complets de 32 à 46 questions (5 classes), pause, indice sauvegardé, réponse vide refusée, double clic obsolète, états autonome/aidé/incorrect/passé, alternance des variantes par notion, changement de classe, sérialisation et import.
- DOM simulé : accès quatrième onglet école, repérage soustraction CM2 et erreur, aide, reprise, correction, priorité conseillée, exercice de prérequis et transfert dans sa classe, bilan indépendant, suivi parent, audit et navigation. Refus de diagnostic en coopération ; coop historique conservée.
- Manipulations guidées : 132 − 30 + 1, choix du sens de compensation, unités CP et calcul posé de trois colonnes ; tests des boutons.
- Sept suites Node réussies. Test browser.py enrichi ; lancement Playwright tenté mais exécutable Chromium absent. Ni smartphone réel, ni mesure de lisibilité calculée dans un vrai navigateur, ni validation d'efficacité pédagogique dans cet environnement.
- Les sept suites incluent les non-régressions du ranch, de la collecte, de la construction, de l'école, des mondes et de la sauvegarde. Recette réelle V1.2.8.1 : 27 réussis, aucun échec, cinq non testés, graphismes 5/10. Coopération prévue en V1.3.

## Complément V1.3
- 19 scripts inline. Les 7 suites Node couvrent les régressions et les nouveaux tests : 35 160 questions nouvelles générées dans le test (classes, périodes, niveaux), bornes numériques des additions/soustractions et calcul mental, exactitude des résultats, métadonnées et champ de trois chiffres au démarrage.
- Vérification progression commune (trois modes minimum), isolation profil/classe, deux échecs, aide distincte, double comptabilisation refusée, absence de récompense pédagogique artificielle.
- DOM simulé : accès parental depuis carte, horloge au format HH:MM, accès à l'atelier, navigation, suppression depuis le profil. Test de suppression du dernier profil et récupération explicite possible ; conservation des autres données.
- Mini-boss quatre tours mixtes CP/CM2 : métadonnées par tour et bornes CP, butins/captures indépendants. Le test ne remplace pas la coopération réelle familiale.
- Contrôle Playwright tenté : le lanceur Chromium présent ne trouve pas /usr/lib/chromium/chromium. Aucune confirmation d'affichage réel ou de performances smartphone.
- Recette V1.2.9 : 23 réussis, 0 échec, 9 non testés, note 5/10. Les tests restants sont repris dans la recette V1.3.
