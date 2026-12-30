# Course des Dragons 🐉

Jeu de course de dragons en 3D pour apprendre le calcul mental (GS → CM2), pensé pour iPad.

- Plane à travers les anneaux et bats les dragons rivaux.
- Sept circuits en ville : **Les Îles volantes**, **Paris** (Arc de Triomphe, tour Eiffel, Seine, Louvre, Notre-Dame, Sacré-Cœur), **Le Récif** sous la mer (coraux, forêt d'algues, épave et coffre au trésor, arche, fosse aux méduses ; 15 ⭐), **San Francisco** (Golden Gate, Alcatraz, collines, cable cars ; 30 ⭐), **Washington** (Capitole, Washington Monument, Maison-Blanche, Lincoln, cerisiers ; 60 ⭐) et **Casablanca** au coucher du soleil (mosquée Hassan II, Corniche et phare d'El Hank, médina, stade Mohammed V avec piscines olympiques et terrains d'entraînement, place Mohammed V, port ; 90 ⭐) et **Le Caire** (Nil et felouques, tour Lotus, citadelle et sa mosquée, Sphinx, slalom entre les pyramides de Gizeh, chameaux, montgolfières ; 100 ⭐). Chaque circuit est un fichier de `circuits/`, chargé juste avant la course.
- Œufs de dragon : chaque bonne réponse tapée du premier coup réchauffe l'œuf ; il éclot en fin de course et donne un bébé dragon jouable (8 à collectionner, puis des œufs d'or). Il y a toujours un œuf presque prêt.
- Fleuves (pistes en aller simple, de la source jusqu'à la mer) : **le Rhin** (20 ⭐, des Alpes à la mer du Nord), **le Danube** (45 ⭐, de la Forêt-Noire à la mer Noire), **le Nil** (75 ⭐, du lac Victoria à la Méditerranée). À chaque frontière, le drapeau et le nom du pays s'affichent et la voix annonce le pays ; les grandes villes et les merveilles sont aussi annoncées avec une petite phrase. `circuits/fleuve.js` construit un fleuve à partir d'une liste de points.
- Grands voyages (pistes en aller simple, `circuits/voyage.js`) : **Hannibal** (25 ⭐, de Carthagène à l'Italie par les Alpes), **les Grecs vers Troie** (50 ⭐, une légende), **Vasco de Gama** (80 ⭐, de Lisbonne à Calicut), **Marco Polo** (120 ⭐, de Venise à Shangdu). Neige, tempête, sable ou nuit selon l'étape.
- Portes-réponses : pour les calculs déjà vus, l'enfant vole dans la porte qui porte le bon résultat (réglable dans l'espace parents : mélange, portes, clavier).
- Trésors et carnet : 76 trésors cachés un peu à l'écart des anneaux (`circuits/tresors.js`). Le carnet 🎒 du menu les relit à voix haute. Tous les trésors d'un circuit : +3 ⭐.
- Événements du monde : un mur (nuage, vague, sable, rochers, avalanche) barre la route une fois par course. Bonne réponse du premier coup : il s'ouvre. Sinon, on passe par-dessus.
- Vents porteurs, aspiration derrière un rival, anneaux arc-en-ciel à l'écart : des petits turbos pour le pilotage, sans pénalité.
- Mode Caravane (au menu) : pas d'adversaires ; chaque bonne réponse amène des compagnons de voyage, on n'en perd jamais.
- Pouvoirs gagnés par les maths : 3 bonnes réponses d'affilée = souffle de feu (une boule de feu file vers le dragon devant et le fait tourner sur lui-même), 5 = bouclier de 10 s. Des cristaux mystère au centre du circuit donnent feu, bouclier, étoile turbo ou aimant à anneaux. Les rivaux crachent parfois du feu aussi ; le bouclier protège.
- Mode Poursuite (au menu) : l'Ombre, un dragon sombre, te poursuit. Les anneaux et les bonnes réponses donnent du turbo pour lui échapper. 3 bonnes réponses d'affilée = une métamorphose : aigle (très rapide) ou nuage (l'Ombre ne te voit plus). Le feu se lance vers l'arrière et étourdit l'Ombre. Étoiles : 3 si elle ne t'attrape jamais, 2 si elle t'attrape 1 ou 2 fois, 1 au-delà.
- Mode Animaux (au menu) : à chaque passage de la ligne et de la porte magique (à mi-tour), tu te transformes en un nouvel animal : aigle (rapide), dauphin (agile, anneaux plus faciles), tortue de mer (sa carapace arrête le feu, turbo plus long), papillon géant (aimant à anneaux), raie manta (glisse, turbo plus fort). Les rivaux se transforment aussi.
- Coup d'aile : quand un rival te lance une boule de feu, le bouton 🪽 devient bleu au bon moment ; touche-le pour la renvoyer. Les rivaux peuvent aussi renvoyer la tienne.
- Villes vivantes : les foules sautent et applaudissent au passage. Paris : la tour Eiffel scintille au passage du dragon en tête. San Francisco : un cable car fait la course sous toi en sonnant sa cloche. Washington : feu d'artifice au-dessus du Monument. Casablanca : le stade fait la ola et le minaret s'illumine.
- Décors animés : grande roue, montgolfières et pigeons à Paris ; voitures sur le Golden Gate, voiliers et otaries qui aboient à San Francisco ; cerfs-volants, pédalos et pétales de cerisier à Washington ; tramway, laser du minaret, surfeurs et fontaine à Casablanca ; tortues, sous-marin, crabes et étoiles de mer dans le Récif.
- Huit dragons avec leurs compétences (vitesse, maniabilité, turbo). Quatre dragons spéciaux se débloquent avec les étoiles gagnées en course (3 ⭐ pour une victoire, +1 ⭐ pour un sans-faute).
- Tous les 6 anneaux, une question de calcul : chaque bonne réponse donne un turbo, plus fort quand on enchaîne les bonnes réponses.
- Pas de chronomètre visible. Le temps de réponse est mesuré discrètement pour l'espace parents.
- Progression automatique par répétition espacée (façon Anki), alignée sur les repères Eduscol, avec un rythme doux pour les tables (×2, ×5, ×10 puis ×3, ×4 en CE1 ; ×6 à ×9 en CE2).
- Espace parents : « Recommencer le jeu » (étoiles, œufs, dragons, circuits) et « Effacer les calculs », avec confirmation.
- Espace parents : âge de l'enfant (plafond des notions) et grille de progression.
- Questions lues à voix haute, interface en français. Pendant le calcul, la course s'arrête complètement. Le clavier n'apparaît qu'un peu après la question. 3 essais au clavier (avec une pause entre chaque), puis QCM à 4 choix, puis à 2 choix, puis la réponse est montrée. Le calcul complet est lu à voix haute (« 3 plusse 2 égal 5 »).
- Impossible d'échapper aux maths : les anneaux ratés comptent aussi pour la prochaine question, et une question surprise arrive si aucune n'a été posée depuis 15 s.
- Pilotage en penchant la tablette, avec aide à la visée et recentrage automatique ; sensibilité Facile / Moyen / Expert dans l'espace parents. On peut aussi glisser le doigt sur l'écran à tout moment : le doigt prend la main, et le penché reprend dès qu'on le lâche.
- Jeu en paysage : en portrait, un écran « Tourne la tablette » met la course en pause. Si la tablette est posée à plat ou trop penchée, petite pause jusqu'à ce qu'elle soit tenue droite (désactivable dans l'espace parents).

## Grandes lignes et explorateurs
Neuf mondes à sens unique, faits avec `circuits/voyage.js` (le trajet) et `circuits/lignes.js` (les accessoires et le compagnon de route) :
Orient-Express, Aéropostale, Transsibérien, Alexandre le Grand, Ibn Battûta, Magellan et Elcano, Amundsen, Concorde, porte-conteneurs.

Le compagnon avance à côté du dragon et grandit à chaque bonne réponse : wagons, sacs de courrier, cavaliers, chameaux, dauphins, chiens, vitesse en Mach, conteneurs. Il se déclare avec `partner` dans le circuit et s'anime avec le suiveur `F` de `lignes.js`.

Dans le menu, les mondes sont rangés en familles (`fam` dans `CIRCUITS`) : villes, fleuves, histoire, nature, explorateurs, lignes.

## Nature, espace et tour du monde
- Famille Nature : la migration des cigognes (`cigogne.js`), le voyage d'une goutte d'eau (`goutte.js`), le globule rouge (`globule.js`, tout le trajet se passe dans un tube).
- Apollo 11 (`lune.js`) : la fusée compagne perd ses étages selon la position (`TH`), le vaisseau se retourne, l'Aigle se pose. `speed:.78` ralentit la course, `trackY` fait monter la piste, `ciel` décrit le ciel étape par étape. La voiture lunaire est un épilogue d'Apollo 15.
- Le tour du monde en 80 jours (`tour80.js`) : le véhicule change à chaque étape (table `ET`).

## Le dragon qui grandit
Chaque dragon garde les étoiles gagnées avec lui (`GROW`, clé `grow`). Il change d'allure à 6, 15 et 30 étoiles (`PALIERS`, `parures`). Il ne perd jamais rien, et la taille ne change pas la vitesse.

## Les montures
Dans la plupart des voyages, le dragon ne vole pas : il conduit une monture, au ras du sol, sur l'eau ou en l'air. Les villes et les îles se font à dos de dragon. Les modèles et leurs réglages (caméra, taille, son) sont dans `circuits/montures.js`. Dans le fichier du voyage :

- `monture:'elephant'` : la même monture tout du long ;
- `monture:{terre:'chameau',mer:'boutre'}` : elle change au bord de la mer ;
- `monture:{par:(d,u)=>'loco',rail:true}` : elle change selon l'avancée `u` (de 0 à 1) ; `rail` pose la monture sur des voies tracées avec `X.voie` à -7,5, 0 et 7,5 ;
- `enVol:1` : la monture vole comme le dragon.

Rien ne doit rester sur le chemin (13 unités de chaque côté) : le petit décor est écarté tout seul, pas les ponts ni les barrages.

Un seul monde est ouvert au départ (Îles). Les autres s'ouvrent un par un avec les étoiles ; le menu montre les mondes gagnés et le prochain de chaque famille, les suivants restent une surprise.

## La carte des voyages

Dans les 18 voyages qui suivent une vraie route, la petite carte montre les pays d'aujourd'hui, les mers et le trajet ; en touchant la carte (ou en pause), on voit le voyage entier. Le dessin est dans `circuits/carte.js`, les données dans `circuits/cartes/<id>.js`. Elles sont fabriquées par `outils/cartes.cjs` à partir de Natural Earth (domaine public), avec le tracé des frontières « vu de France » et les noms en français. Les frontières disputées sont en rouge, dont celle entre Israël et la Palestine ; la liste retenue est au début de l'outil. Pour corriger un trajet, changer ses points (numéro du point du circuit, longitude, latitude) dans cet outil puis le relancer.

## La voix

Une phrase commencée n'est jamais coupée. `speak(texte, fin, vitesse, sorte)` : `'recit'` (pays, lieux, trésors, arrivée) attend son tour, `'calc'` (question, correction) attend la fin d'un récit, et sans sorte c'est un petit mot, oublié s'il attend trop. Une question prête n'ouvre qu'une fois la voix libre (`QDUE`). Seuls le menu et le retour au menu arrêtent la voix.

## Ajouter un circuit

Créer `circuits/mon-circuit.js` qui exporte `{laps, cp, tight, build(W, ctx), tick(t)}` (voir `circuits/paris.js`, ou `circuits/kit.js` pour les outils partagés), puis l'ajouter à la liste `CIRCUITS` dans `index.html`.

## Jouer

Ouvrir `index.html` dans un navigateur récent (three.js est chargé depuis un CDN, une connexion internet est nécessaire).
Sur iPad, « Partager → Sur l'écran d'accueil » l'ouvre en plein écran comme une application.
Pour publier en ligne : Settings → Pages → Deploy from branch `main`, dossier `/`.
- Progrès partagés : le jeu publie ses calculs (réussites, erreurs) et l'âge de l'enfant dans la mémoire du navigateur, sous `mesnil.progres`. Les autres jeux de mesnilgr.github.io, comme Chevaliers des Étoiles, reprennent les calculs ratés. Rien ne quitte l'appareil.
