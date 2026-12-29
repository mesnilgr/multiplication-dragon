/* Course des Dragons — trésors de voyage (carnet) et événements du monde.
   TRESORS[circuit] = [emoji, nom, petite phrase] ; sur les voyages, un trésor par étape, dans l'ordre.
   EVENEMENTS[circuit] = [position de 0 à 1, matière du mur, titre, phrase dite avant le calcul] */
export const TRESORS={
  iles:[['💎','Un cristal bleu','Il brille même la nuit.'],['🪶','Une plume de dragon','Légère comme un nuage.'],['🌈','Un bout d’arc-en-ciel','Tombé d’une cascade.'],['🍄','Un champignon volant','Il pousse sous les îles.'],['⭐','Une étoile filante','Attrapée en plein vol.']],
  paris:[['🥐','Un croissant','Tout chaud, de la boulangerie.'],['🎨','Une palette de peintre','À Paris, on peint au bord de la Seine.'],['🗼','Une petite tour Eiffel','La vraie mesure trois cent trente mètres.'],['🎡','Un ticket de grande roue','Pour voir la ville d’en haut.'],['🥖','Une baguette','Croustillante !']],
  recif:[['🐚','Un coquillage','On croit y entendre la mer.'],['🦪','Une perle','Elle se forme dans une huître.'],['⚓','Une vieille ancre','Elle vient de l’épave.'],['🪙','Une pièce d’or','Tombée du coffre au trésor.'],['🪸','Un corail','C’est un animal, pas une plante !']],
  sf:[['🌉','Un boulon du Golden Gate','Le pont est peint en orange.'],['🚋','Une clochette de cable car','Ding ding !'],['🦭','Une photo d’otarie','Elles adorent se dorer sur les pontons.'],['🥠','Un biscuit chinois','Avec un message dedans.'],['🌫️','Un flacon de brouillard','La ville en a beaucoup.']],
  dc:[['🌸','Une fleur de cerisier','Un cadeau du Japon à la ville.'],['🪁','Un cerf-volant','Il volait au-dessus du Mall.'],['🎩','Un chapeau haut de forme','Comme celui du président Lincoln.'],['🚀','Une petite fusée','Comme au musée de l’Air et de l’Espace.'],['🦅','Un aigle','C’est l’oiseau des États-Unis.']],
  casa:[['🍵','Un verre de thé à la menthe','On le verse de très haut.'],['🟩','Un carreau de zellige','Une mosaïque taillée à la main.'],['⚽','Un ballon','Le stade est plein !'],['🏄','Une planche de surf','Les vagues de l’Atlantique sont belles.'],['🍊','Une orange','Le Maroc en fait pousser beaucoup.']],
  caire:[['📜','Un papyrus','Une feuille faite avec une plante du Nil.'],['🪲','Un scarabée','Un porte-bonheur des pharaons.'],['🐈','Une statue de chat','Les Égyptiens adoraient les chats.'],['🏺','Un vase ancien','Trouvé dans le sable.'],['👑','Un masque d’or','Digne d’un pharaon.']],
  rhin:[['🧀','Un fromage suisse','Il vient des alpages.'],['🌊','Une goutte des chutes du Rhin','Les plus grandes chutes d’Europe en plaine.'],['🦢','Une plume de cygne','Il nageait vers Strasbourg.'],['🏰','Une clé de château','Il y en a tant au bord du Rhin !'],['🌷','Une tulipe','Tu es presque à la mer.']],
  danube:[['⏰','Un coucou en bois','La Forêt-Noire est célèbre pour ses coucous.'],['🎻','Un petit violon','Vienne aime la valse.'],['🍰','Une part de gâteau au chocolat','Une spécialité de Vienne.'],['♨️','Une serviette de bain','Budapest est la ville des bains chauds.'],['🐦','Une plume de pélican','Il vit dans le delta.']],
  nil:[['🦒','Une photo de girafe','Elle peut mesurer plus de cinq mètres.'],['🦛','Une photo d’hippopotame','Il passe ses journées dans l’eau.'],['🔺','Une petite pyramide','Le Soudan en a plus que l’Égypte !'],['🐊','Une dent de crocodile','Elle est tombée toute seule.'],['⛵','Une voile de felouque','Le bateau du Nil.']],
  hannibal:[['🪙','Une pièce de Carthage','Certaines pièces montraient un éléphant.'],['🌲','Une pomme de pin','Ramassée dans les Pyrénées.'],['🪵','Un morceau de radeau','Il a porté un éléphant !'],['🧣','Une écharpe bien chaude','Il fait froid dans les Alpes.'],['🏔️','Un caillou du col','Ramassé tout en haut.'],['🐘','Un petit éléphant','Il a franchi la montagne !']],
  troie:[['🪢','Un cordage','Pour amarrer un grand navire.'],['🐬','Un dauphin porte-bonheur','Il nageait devant les bateaux.'],['🌋','Une pierre de Lemnos','L’île du dieu forgeron, Héphaïstos.'],['🛶','Une rame','Il faut cinquante rameurs par navire.'],['🛡️','Un bouclier','Oublié sur la plage.'],['🐴','Un petit cheval de bois','Il est creux… chut !']],
  vasco:[['🧭','Une boussole','Son aiguille montre le nord.'],['🥥','Une noix de coco','Trouvée sur une île.'],['🐋','Une photo de baleine','Croisée au grand large.'],['🐧','Une plume de manchot','Il y a des manchots près du Cap !'],['🍊','Une orange de Mombasa','Pleine de vitamines pour les marins.'],['🗺️','Une carte marine','Le pilote la lit très bien.'],['🌶️','Un sac d’épices','Du poivre et de la cannelle.']],
  marco:[['🎭','Un masque de Venise','Pour le carnaval.'],['🏮','Une lanterne','Pour les nuits sur la route.'],['🐫','Une clochette de chameau','Ding dong, la caravane avance.'],['🐏','Une corne de mouflon','Le mouton de Marco Polo a de très longues cornes.'],['🧵','Un rouleau de soie','Plus doux que tout.'],['🏜️','Du sable du Gobi','Dans une petite bouteille.'],['💴','Un billet en papier','En Chine, on payait déjà avec du papier !']],
  orient:[['🎟️','Un billet de train','Paris, Istanbul, aller simple !'],['🥨','Un bretzel','Tout doré, de Strasbourg.'],['🛏️','Un oreiller de couchette','On dort bien, bercé par le train.'],['🎼','Une partition de valse','Un, deux, trois, un, deux, trois.'],['🌶️','Du paprika','L’épice préférée des Hongrois.'],['🔦','Une lampe de tunnel','Pour les Balkans, il fait tout noir !'],['🧿','Une perle bleue','Un porte-bonheur très connu en Turquie.']]};
export const EVENEMENTS={
  iles:[.45,'cloud','Un mur de nuages !','Un gros nuage bouche le passage !'],
  paris:[.36,'cloud','Un gros nuage !','Un gros nuage est posé sur Paris !'],
  recif:[.55,'bubble','Un mur de bulles !','Un mur de bulles bouche le passage !'],
  sf:[.4,'cloud','Le brouillard !','Le brouillard de San Francisco arrive !'],
  dc:[.42,'cloud','Un orage !','Un nuage d’orage barre la route !'],
  casa:[.4,'wave','Une vague géante !','Une vague géante arrive de l’océan !'],
  caire:[.45,'sand','Tempête de sable !','Le vent du désert se lève !'],
  rhin:[.5,'rocks','Un éboulement !','Des rochers sont tombés dans la vallée !'],
  danube:[.62,'rocks','Un éboulement !','Des rochers bouchent les gorges du Danube !'],
  nil:[.42,'sand','Tempête de sable !','Une tempête de sable arrive du désert !'],
  hannibal:[.665,'snow','Une avalanche !','Une avalanche bloque le col !'],
  troie:[.5,'wave','La colère de Poséidon !','La légende raconte que Poséidon, le dieu de la mer, lève des vagues géantes !'],
  vasco:[.52,'wave','La tempête du Cap !','Une vague énorme barre la route au cap de Bonne-Espérance !'],
  orient:[.67,'snow','La neige sur la voie !','Une montagne de neige bloque le train !'],
  marco:[.8,'sand','Tempête de sable !','Le désert de Gobi se fâche !']};
