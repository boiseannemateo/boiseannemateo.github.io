/* =========================================================
   BOISEANE — Page "Spécificités du bois"
   ---------------------------------------------------------
   👉 Pour AJOUTER ou MODIFIER un bois : il suffit de changer
   la liste ESSENCES plus bas. Le reste se fait tout seul
   (tri alphabétique, onglets, recherche).
   ========================================================= */

/* ---------- Les branches (onglets de la page) ---------- */
const BRANCHES = [
  {
    id: "instruments",
    bonPlan: { essence: "Sapelli", pourquoi: "Pour les fonds, éclisses et manches, il sonne proche de l'acajou pour un prix bien plus doux, et on le trouve facilement chez les négociants. Pour les tables, l'épicéa reste imbattable : un jeu de table de bonne qualité coûte peu comparé aux bois exotiques." },
    nom: "Instruments de musique",
    intro: "En lutherie, on choisit un bois pour sa façon de vibrer autant que pour sa beauté. Les bois légers et rigides font les tables d'harmonie ; les bois denses font les fonds, les éclisses, les touches et les instruments à vent. Ils doivent être très secs et stables, souvent séchés pendant des années.",
  },
  {
    id: "interieur",
    bonPlan: { essence: "Hêtre", pourquoi: "Cousin du chêne, dur et au grain fin, c'est l'un des feuillus les moins chers et les plus abondants en France. Ce n'est pas un bois au rabais : c'est le bois des sièges de style et des chaises Thonet, encore très utilisé dans le mobilier haut de gamme. Choisissez-le bien sec, car il bouge avec l'humidité. Pour un veinage plus marqué, le frêne est l'alternative, pour un peu plus cher." },
    nom: "Meubles d'intérieur",
    intro: "À l'intérieur, le bois ne craint ni la pluie ni les champignons : on peut privilégier la beauté du veinage, la couleur et la solidité. Les feuillus durs résistent mieux aux chocs du quotidien.",
  },
  {
    id: "exterieur",
    bonPlan: { essence: "Bois de palette", pourquoi: "0 € ! Beaucoup d'entreprises paient pour s'en débarrasser : magasins de bricolage et de matériaux, zones industrielles, transporteurs, imprimeries, jardineries… Demandez toujours l'autorisation avant de les prendre. On en trouve aussi dans les annonces « palettes à donner ». Prenez uniquement des palettes « HT », jamais les colorées (consignées)." },
    nom: "Meubles d'extérieur",
    intro: "Dehors, il faut des bois naturellement durables (classe 1 à 3), qui résistent à l'humidité, aux champignons et aux insectes sans traitement chimique, ou des bois modifiés pour l'être. On utilise toujours le cœur du bois (duramen) : l'aubier, plus clair, pourrit vite. Et on évite que l'eau stagne.",
  },
  {
    id: "faciles",
    bonPlan: { essence: "Peuplier", pourquoi: "L'un des bois massifs les moins chers du marché, léger, sans résine, et il se coupe sans effort même avec des outils simples. Idéal pour apprendre et faire ses gabarits." },
    nom: "Faciles à travailler",
    intro: "Pour débuter, sculpter ou faire des maquettes : des bois tendres et réguliers, qui se coupent bien, se poncent facilement et pardonnent les erreurs. Parfaits pour apprendre sans abîmer ses outils.",
  },
  {
    id: "alimentaire",
    bonPlan: { essence: "Hêtre", pourquoi: "Le bois de cuisine par excellence : sans odeur ni goût, dur, au grain serré, et l'un des feuillus les moins chers en France. On en trouve partout." },
    nom: "Bois alimentaires",
    intro: "Planches à découper, cuillères, saladiers : il faut un bois au grain serré, sans odeur ni goût, qui ne relâche rien dans la nourriture. On évite les résineux, les bois toxiques (if, laurier-rose…) et la plupart des exotiques. Finition à l'huile alimentaire uniquement, jamais de vernis ni de lasure.",
  },
];

/* ---------- Les essences de bois ----------
   densite   : poids en kg par m³ (environ, bois sec à 12 %)
   durete    : de 1 (très tendre) à 5 (très dur)
   facilite  : de 1 (difficile) à 5 (très facile à travailler)
   couleur   : la teinte du bois, pour la bande de couleur
   branches  : dans quels onglets il apparaît
   (l'ordre n'a pas d'importance : la page trie par nom)
------------------------------------------------------------ */
const ESSENCES = [

  /* ================= RÉSINEUX ================= */
  {
    nom: "Épicéa", latin: "Picea abies", couleur: "#e9d8b4",
    densite: 450, durete: 2, facilite: 4,
    branches: ["instruments", "faciles"],
    description: "Le bois roi des tables d'harmonie (violon, guitare, piano). Très léger mais très rigide dans le sens des fibres, il transmet le son avec clarté. On recherche des pièces sur quartier, à cernes fins et réguliers, idéalement poussées en altitude (Jura, Alpes, Val di Fiemme).",
    usages: ["Table de violon", "Table de guitare", "Table de piano", "Barrages"],
  },
  {
    nom: "Épicéa de Sitka", latin: "Picea sitchensis", couleur: "#e6d2ad",
    densite: 430, durete: 2, facilite: 4,
    branches: ["instruments"],
    description: "Épicéa d'Amérique du Nord, disponible en très grandes pièces. Un peu plus rigide et puissant que l'épicéa européen : c'est la table standard des guitares folk. Historiquement utilisé aussi dans l'aviation pour son rapport poids/solidité.",
    usages: ["Table de guitare folk", "Barrages", "Mâts"],
  },
  {
    nom: "Sapin", latin: "Abies alba", couleur: "#ece0c5",
    densite: 450, durete: 2, facilite: 4,
    branches: ["interieur", "faciles"],
    description: "Le bois de charpente et de menuiserie courante, très proche de l'épicéa mais sans poches de résine. Léger, bon marché, facile à scier. Peu durable dehors sans protection.",
    usages: ["Charpente", "Lambris", "Étagères", "Coffrage"],
  },
  {
    nom: "Pin sylvestre", latin: "Pinus sylvestris", couleur: "#e6c88f",
    densite: 520, durete: 2, facilite: 4,
    branches: ["faciles", "interieur"],
    description: "Économique et facile à trouver, il se travaille bien à la main comme à la machine. Attention aux nœuds et à la résine qui encrasse les lames. Parfait pour s'entraîner aux assemblages.",
    usages: ["Étagères", "Meubles simples", "Premiers projets"],
  },
  {
    nom: "Pin maritime", latin: "Pinus pinaster", couleur: "#e0b77f",
    densite: 550, durete: 2, facilite: 3,
    branches: ["interieur", "faciles"],
    description: "Le pin des Landes, très résineux et chaleureux, au veinage marqué. Beaucoup utilisé en parquet et en lambris. Dehors, il ne tient que traité en autoclave.",
    usages: ["Parquet", "Lambris", "Meubles rustiques"],
  },
  {
    nom: "Pin cembro (arole)", latin: "Pinus cembra", couleur: "#e6c79c",
    densite: 440, durete: 1, facilite: 5,
    branches: ["faciles", "interieur"],
    description: "Pin des hautes Alpes au parfum puissant et durable, réputé apaisant. Tendre, homogène, avec de jolis nœuds sains : c'est le bois traditionnel des sculpteurs alpins et des chambres de montagne.",
    usages: ["Sculpture", "Coffres", "Lits, chambres"],
  },
  {
    nom: "Pin traité autoclave", latin: "Pinus sp. (classe 4)", couleur: "#b9b07d",
    densite: 520, durete: 2, facilite: 4,
    branches: ["exterieur"],
    description: "Pin imprégné sous pression d'un produit de préservation, d'où sa teinte verte ou brune. Économique et prévu pour le contact avec le sol. Jamais en intérieur, jamais en alimentaire, et on ne le brûle pas (fumées toxiques).",
    usages: ["Terrasse", "Poteaux", "Bacs potagers (avec film)"],
  },
  {
    nom: "Douglas", latin: "Pseudotsuga menziesii", couleur: "#c98a5a",
    densite: 530, durete: 2, facilite: 3,
    branches: ["exterieur", "interieur"],
    description: "Résineux rosé très cultivé en France (Morvan, Limousin). Son cœur est moyennement durable (classe 3) : il tient bien dehors s'il ne touche pas le sol. Très solide pour son poids.",
    usages: ["Bardage", "Charpente", "Mobilier de jardin"],
  },
  {
    nom: "Mélèze", latin: "Larix decidua", couleur: "#c98f5c",
    densite: 600, durete: 3, facilite: 3,
    branches: ["exterieur"],
    description: "Le résineux le plus résistant d'Europe. Son cœur rouge orangé chargé de résine supporte bien la pluie. Un bon choix local et abordable pour l'extérieur. Il grise joliment avec le temps.",
    usages: ["Bardage", "Terrasse", "Bacs à plantes"],
  },
  {
    nom: "Cèdre rouge", latin: "Thuja plicata", couleur: "#a0603a",
    densite: 370, durete: 1, facilite: 4,
    branches: ["instruments", "exterieur"],
    description: "Très léger et parfumé. En lutherie, il donne aux guitares classiques un son chaud et rapide. Naturellement imputrescible, il sert aussi beaucoup dehors, mais il se raye facilement. Sa sciure est irritante.",
    usages: ["Table de guitare classique", "Bardage", "Jardinières"],
  },
  {
    nom: "Cèdre de l'Atlas", latin: "Cedrus atlantica", couleur: "#d2a874",
    densite: 560, durete: 2, facilite: 4,
    branches: ["exterieur", "interieur"],
    description: "Planté dans le Sud (Ventoux, Luberon), il donne un bois parfumé, durable et qui éloigne les mites. Excellent dehors comme pour les coffres et les armoires.",
    usages: ["Coffre à linge", "Mobilier de jardin", "Bardage"],
  },
  {
    nom: "Cyprès", latin: "Cupressus sempervirens", couleur: "#e3c79a",
    densite: 520, durete: 2, facilite: 4,
    branches: ["instruments", "exterieur"],
    description: "L'arbre emblématique de la Provence. En lutherie, c'est le bois de la guitare flamenca : léger, il donne un son sec, brillant et percussif. Très résistant à la pourriture, parfumé et anti-insectes.",
    usages: ["Guitare flamenca", "Coffres", "Piquets"],
  },
  {
    nom: "If", latin: "Taxus baccata", couleur: "#b8653a",
    densite: 670, durete: 3, facilite: 3,
    branches: ["instruments", "interieur"],
    description: "Résineux à l'élasticité exceptionnelle : c'est le bois des arcs longs médiévaux et de certains luths anciens. Très beau contraste aubier clair / cœur orangé. Toxique : pas en cuisine, et protégez-vous de la poussière.",
    usages: ["Arcs", "Luths anciens", "Tournage décoratif"],
  },

  /* ================= FEUILLUS EUROPÉENS ================= */
  {
    nom: "Chêne", latin: "Quercus robur / petraea", couleur: "#c8a170",
    densite: 710, durete: 4, facilite: 3,
    branches: ["interieur", "exterieur"],
    description: "Solide, durable et rassurant, c'est le bois du mobilier français par tradition, et celui des tonneaux. Son cœur résiste bien dehors (classe 2). Riche en tanins, il noircit au contact du fer humide : utilisez de la visserie inox.",
    usages: ["Table, buffet", "Parquet", "Tonneaux", "Banc de jardin"],
  },
  {
    nom: "Chêne rouge d'Amérique", latin: "Quercus rubra", couleur: "#c99474",
    densite: 700, durete: 4, facilite: 3,
    branches: ["interieur"],
    description: "Ressemble au chêne européen, en plus rosé. Piège classique : ses pores sont ouverts et il n'est pas durable. À garder à l'intérieur, jamais dehors ni pour contenir des liquides.",
    usages: ["Meubles", "Parquet", "Escaliers"],
  },
  {
    nom: "Châtaignier", latin: "Castanea sativa", couleur: "#b98a55",
    densite: 590, durete: 3, facilite: 4,
    branches: ["interieur", "exterieur"],
    description: "Le cousin du chêne, plus léger et plus facile à travailler. Très riche en tanins, il résiste naturellement bien dehors. Bois du Sud par excellence, utilisé depuis toujours en charpente, en piquets et en ganivelles.",
    usages: ["Meubles rustiques", "Clôtures", "Mobilier de jardin"],
  },
  {
    nom: "Robinier (acacia)", latin: "Robinia pseudoacacia", couleur: "#c9a75a",
    densite: 750, durete: 4, facilite: 2,
    branches: ["exterieur"],
    description: "Le bois européen le plus durable : il peut rester des dizaines d'années dehors sans traitement, même au contact du sol. Jaune vert à la coupe, il prend une belle teinte dorée puis grise.",
    usages: ["Terrasse", "Piquets, pergolas", "Mobilier de jardin", "Jeux d'enfants"],
  },
  {
    nom: "Noyer", latin: "Juglans regia", couleur: "#6b4a32",
    densite: 650, durete: 3, facilite: 4,
    branches: ["instruments", "interieur", "faciles", "alimentaire"],
    description: "Le bois noble par excellence : brun chaud, veinage élégant, se travaille et se finit très bien. Il fait de beaux fonds de guitare, des crosses de fusil, des meubles de caractère et de jolis ustensiles.",
    usages: ["Fond de guitare", "Commode, table", "Saladier"],
  },
  {
    nom: "Noyer noir d'Amérique", latin: "Juglans nigra", couleur: "#4d3526",
    densite: 610, durete: 3, facilite: 4,
    branches: ["interieur", "instruments"],
    description: "Plus sombre et plus régulier que le noyer européen, disponible en grandes largeurs. Très prisé en ébénisterie contemporaine et pour les guitares.",
    usages: ["Tables design", "Fond de guitare", "Placage"],
  },
  {
    nom: "Merisier", latin: "Prunus avium", couleur: "#b5703f",
    densite: 600, durete: 3, facilite: 4,
    branches: ["interieur", "faciles", "alimentaire"],
    description: "Bois fruitier rosé qui fonce joliment avec le temps et la lumière. Grain fin, ponçage doux : il donne des meubles chaleureux et des ustensiles très agréables en main.",
    usages: ["Meubles de style", "Petite ébénisterie", "Cuillères"],
  },
  {
    nom: "Poirier", latin: "Pyrus communis", couleur: "#d8a984",
    densite: 700, durete: 3, facilite: 4,
    branches: ["instruments", "interieur", "alimentaire"],
    description: "Grain extrêmement fin et homogène, sans veinage marqué. Le bois des flûtes à bec, des règles, des planches de gravure. Teinté en noir, il imite l'ébène (« ébène de poirier »).",
    usages: ["Flûte à bec", "Marqueterie", "Ustensiles", "Gravure"],
  },
  {
    nom: "Pommier", latin: "Malus sp.", couleur: "#c9946a",
    densite: 750, durete: 4, facilite: 3,
    branches: ["alimentaire", "interieur"],
    description: "Bois fruitier dur et serré, souvent en petites sections. Il se tourne très bien et résiste à l'usure : parfait pour les manches d'outils et les ustensiles de cuisine.",
    usages: ["Cuillères", "Manches d'outils", "Tournage"],
  },
  {
    nom: "Prunier", latin: "Prunus domestica", couleur: "#8f5a48",
    densite: 800, durete: 4, facilite: 3,
    branches: ["interieur", "alimentaire"],
    description: "Petit bois fruitier aux couleurs étonnantes, du rose au violet, avec des veines contrastées. Prisé en marqueterie et en tournage. Il fend facilement en séchant : à sécher lentement.",
    usages: ["Marqueterie", "Bols tournés", "Petits objets"],
  },
  {
    nom: "Cormier", latin: "Sorbus domestica", couleur: "#b7805c",
    densite: 800, durete: 5, facilite: 2,
    branches: ["interieur", "alimentaire"],
    description: "Peut-être le bois fruitier le plus dur d'Europe, et l'un des plus rares. Le bois traditionnel des rabots, des vis de pressoir et des engrenages de moulin : il glisse sans s'user.",
    usages: ["Rabots", "Vis de pressoir", "Maillets"],
  },
  {
    nom: "Hêtre", latin: "Fagus sylvatica", couleur: "#dcb98f",
    densite: 710, durete: 4, facilite: 3,
    branches: ["interieur", "alimentaire"],
    description: "Cousin du chêne, dur, homogène et sans odeur, au grain fin qui prend parfaitement la teinte, la dorure et le poli. C'est le bois des sièges de style Louis XV et Louis XVI et des chaises Thonet cintrées à la vapeur, encore très présent dans le mobilier de luxe. Aussi le bois classique des ustensiles de cuisine et des établis. Il bouge avec l'humidité : bien sec, et à garder à l'intérieur.",
    usages: ["Sièges de style", "Chaises cintrées", "Spatules, cuillères", "Établi"],
  },
  {
    nom: "Charme", latin: "Carpinus betulus", couleur: "#e6dcc6",
    densite: 790, durete: 5, facilite: 2,
    branches: ["interieur", "instruments"],
    description: "Blanc, très dur et résistant à l'usure, il ne se fend pas. C'est le bois des pièces qui frappent et qui frottent : maillets, billots, marteaux et mécaniques de piano.",
    usages: ["Mécanique de piano", "Maillets", "Billots de boucher"],
  },
  {
    nom: "Frêne", latin: "Fraxinus excelsior", couleur: "#e2cfa9",
    densite: 690, durete: 4, facilite: 3,
    branches: ["interieur", "instruments"],
    description: "Clair, nerveux et souple : il encaisse les chocs sans casser. Parfait pour les pièces qui travaillent et pour le cintrage. Les corps de guitares électriques en frêne ont un son claquant et un veinage marqué.",
    usages: ["Chaises", "Manches d'outils", "Corps de guitare électrique"],
  },
  {
    nom: "Frêne thermo-chauffé", latin: "Fraxinus excelsior (THT)", couleur: "#7a5134",
    densite: 600, durete: 3, facilite: 3,
    branches: ["exterieur"],
    description: "Du frêne cuit à plus de 200 °C sans oxygène : il devient brun foncé, très stable et durable dehors (classe 2), sans aucun produit chimique. Un peu plus cassant que le frêne d'origine.",
    usages: ["Terrasse", "Bardage", "Mobilier de jardin"],
  },
  {
    nom: "Érable ondé (sycomore)", latin: "Acer pseudoplatanus", couleur: "#eadbbd",
    densite: 630, durete: 3, facilite: 3,
    branches: ["instruments", "interieur", "alimentaire"],
    description: "Clair, dur et stable, souvent avec de magnifiques reflets ondés. C'est le bois traditionnel du fond, des éclisses et du manche du violon. Son grain fin et sans goût en fait aussi un excellent bois de cuisine.",
    usages: ["Fond de violon", "Manche", "Planche à découper"],
  },
  {
    nom: "Érable dur", latin: "Acer saccharum", couleur: "#ead9b8",
    densite: 705, durete: 4, facilite: 3,
    branches: ["instruments", "interieur", "alimentaire"],
    description: "L'érable à sucre canadien : très dur, clair, au grain fermé. Le bois des manches de guitares électriques, des parquets de salles de sport, des pistes de bowling et des meilleures planches à découper.",
    usages: ["Manche de guitare", "Planche à découper", "Parquet sportif"],
  },
  {
    nom: "Bouleau", latin: "Betula pendula", couleur: "#ead8b6",
    densite: 650, durete: 3, facilite: 3,
    branches: ["interieur", "alimentaire"],
    description: "Clair et régulier, c'est le bois du contreplaqué de qualité (bouleau de Finlande) et du mobilier nordique. Sans goût, il sert aussi pour les ustensiles et les bâtonnets.",
    usages: ["Contreplaqué", "Meubles scandinaves", "Ustensiles"],
  },
  {
    nom: "Orme", latin: "Ulmus sp.", couleur: "#a6774f",
    densite: 650, durete: 3, facilite: 2,
    branches: ["interieur"],
    description: "Veinage spectaculaire et fibre entrecroisée qui l'empêche de fendre : parfait pour les assises de chaises et les moyeux de roues. Il tient très bien sous l'eau en permanence. Devenu rare depuis la graphiose.",
    usages: ["Assises de chaise", "Tables de caractère", "Moyeux"],
  },
  {
    nom: "Aulne", latin: "Alnus glutinosa", couleur: "#d9a77c",
    densite: 530, durete: 2, facilite: 5,
    branches: ["instruments", "faciles"],
    description: "Tendre, léger et facile à travailler, il devient orangé à la coupe. Bois classique des corps de guitares électriques, au son équilibré. Immergé, il est presque éternel : Venise repose en partie sur des pieux d'aulne.",
    usages: ["Corps de guitare électrique", "Sculpture", "Sabots"],
  },
  {
    nom: "Tilleul", latin: "Tilia sp.", couleur: "#eedfc0",
    densite: 530, durete: 1, facilite: 5,
    branches: ["faciles", "instruments"],
    description: "Le bois préféré des sculpteurs : tendre, très régulier, presque sans veinage. Il se coupe dans tous les sens sans éclater. Aussi utilisé pour les corps de guitares électriques (« basswood »).",
    usages: ["Sculpture", "Maquettes", "Corps de guitare électrique"],
  },
  {
    nom: "Peuplier", latin: "Populus sp.", couleur: "#e9dfc6",
    densite: 450, durete: 1, facilite: 5,
    branches: ["faciles"],
    description: "Léger, clair et tendre, il se coupe et se cloue sans effort. Peu résistant, il convient aux pièces qui ne portent pas de charge. On le retrouve dans beaucoup de contreplaqués et de cagettes.",
    usages: ["Caisses", "Fonds de tiroir", "Contreplaqué"],
  },
  {
    nom: "Saule", latin: "Salix sp.", couleur: "#e2cba5",
    densite: 450, durete: 1, facilite: 5,
    branches: ["faciles"],
    description: "Très léger et souple. Les jeunes branches font la vannerie ; le bois du saule blanc donne les battes de cricket. Facile à sculpter, mais peu durable.",
    usages: ["Vannerie", "Sculpture", "Battes de cricket"],
  },
  {
    nom: "Marronnier", latin: "Aesculus hippocastanum", couleur: "#ede2cc",
    densite: 520, durete: 1, facilite: 5,
    branches: ["faciles"],
    description: "Blanc crème, tendre et très homogène. Un bois discret mais agréable pour la sculpture et le tournage. Peu durable : à réserver aux objets d'intérieur.",
    usages: ["Sculpture", "Tournage", "Jouets"],
  },
  {
    nom: "Buis", latin: "Buxus sempervirens", couleur: "#e8d48e",
    densite: 950, durete: 5, facilite: 3,
    branches: ["alimentaire", "instruments"],
    description: "Jaune pâle, au grain si fin qu'il paraît lisse comme de l'os. Rare en grandes pièces, il est parfait pour les petits objets fins : ustensiles, flûtes baroques, chevilles de violon.",
    usages: ["Petits ustensiles", "Flûtes", "Chevilles", "Tournage fin"],
  },
  {
    nom: "Olivier", latin: "Olea europaea", couleur: "#c9b07a",
    densite: 900, durete: 5, facilite: 2,
    branches: ["alimentaire", "interieur"],
    description: "Le bois du Sud : veinage spectaculaire, très dense et naturellement un peu gras, il résiste bien aux taches et aux odeurs. Dur à travailler et capricieux au séchage, mais chaque pièce est unique.",
    usages: ["Planche de service", "Cuillères", "Mortier et pilon", "Bols"],
  },

  /* ================= BOIS EXOTIQUES ================= */
  {
    nom: "Acajou d'Afrique", latin: "Khaya sp.", couleur: "#8a4a2c",
    densite: 550, durete: 3, facilite: 4,
    branches: ["instruments", "interieur", "faciles"],
    description: "Brun rouge, stable et agréable à travailler. Il donne un son chaud et boisé, avec des médiums présents. Un grand classique pour les manches et les guitares folk.",
    usages: ["Manche", "Fond de guitare folk", "Meubles fins"],
  },
  {
    nom: "Sapelli", latin: "Entandrophragma cylindricum", couleur: "#8f4f35",
    densite: 640, durete: 3, facilite: 3,
    branches: ["instruments", "interieur"],
    description: "Acajou africain au reflet rubané caractéristique. Moins cher que l'acajou, il sert en menuiserie (portes, escaliers) et pour les fonds et manches de guitares.",
    usages: ["Portes, escaliers", "Fond de guitare", "Meubles"],
  },
  {
    nom: "Sipo", latin: "Entandrophragma utile", couleur: "#9a5a3c",
    densite: 620, durete: 3, facilite: 3,
    branches: ["exterieur", "interieur"],
    description: "Le bois des fenêtres et des portes d'entrée. Plus durable que le sapelli, stable, il accepte bien les peintures et les lasures.",
    usages: ["Fenêtres", "Portes d'entrée", "Volets"],
  },
  {
    nom: "Okoumé", latin: "Aucoumea klaineana", couleur: "#d4a283",
    densite: 440, durete: 2, facilite: 4,
    branches: ["faciles", "interieur"],
    description: "Bois gabonais léger et rosé, surtout connu en contreplaqué, dont le fameux « CTP marine » des bateaux. Massif, il n'est pas durable : c'est la colle et la finition qui protègent le marine.",
    usages: ["Contreplaqué marine", "Construction de bateaux", "Agencement"],
  },
  {
    nom: "Samba (ayous)", latin: "Triplochiton scleroxylon", couleur: "#ead9b1",
    densite: 380, durete: 1, facilite: 5,
    branches: ["faciles", "interieur"],
    description: "Bois africain très léger, clair et sans résine. Il reste tiède au toucher : c'est le bois classique des bancs de sauna. Idéal aussi pour les moulures et les cadres.",
    usages: ["Sauna", "Moulures", "Cadres"],
  },
  {
    nom: "Balsa", latin: "Ochroma pyramidale", couleur: "#efe4cf",
    densite: 160, durete: 1, facilite: 5,
    branches: ["faciles"],
    description: "Le bois le plus léger du commerce, il se coupe au cutter. Indispensable en modélisme et en maquettes. Aussi utilisé comme âme légère dans les pales d'éoliennes et les planches de surf.",
    usages: ["Modélisme", "Maquettes", "Âme de sandwich"],
  },
  {
    nom: "Teck", latin: "Tectona grandis", couleur: "#a87a45",
    densite: 650, durete: 3, facilite: 3,
    branches: ["exterieur", "interieur"],
    description: "Naturellement huileux, il repousse l'eau et ne bouge presque pas. Référence du mobilier de jardin et du bateau. Préférez du teck de plantation certifié (FSC). Sa silice use vite les outils.",
    usages: ["Salon de jardin", "Pont de bateau", "Salle de bain"],
  },
  {
    nom: "Iroko", latin: "Milicia excelsa", couleur: "#a87c45",
    densite: 650, durete: 3, facilite: 3,
    branches: ["exterieur", "interieur"],
    description: "Surnommé le « teck d'Afrique » : durable dehors (classe 1-2), stable, et moins cher que le teck. Il fonce vers le brun doré. Sa sciure peut être irritante, travaillez avec un masque.",
    usages: ["Mobilier de jardin", "Plans de travail", "Menuiserie extérieure"],
  },
  {
    nom: "Ipé", latin: "Handroanthus sp.", couleur: "#6e4a2c",
    densite: 1050, durete: 5, facilite: 1,
    branches: ["exterieur"],
    description: "Un des bois de terrasse les plus durables au monde (classe 1), si dense qu'il coule. Quasiment inusable et très résistant au feu. Très dur à travailler : tout se pré-perce. Vérifiez sa provenance légale.",
    usages: ["Terrasse", "Pontons", "Promenades en bord de mer"],
  },
  {
    nom: "Cumaru", latin: "Dipteryx odorata", couleur: "#8c6438",
    densite: 1080, durete: 5, facilite: 1,
    branches: ["exterieur"],
    description: "Alternative à l'ipé, brun doré, très dense et très durable (classe 1). Ses graines sont la fève tonka utilisée en pâtisserie. Pré-perçage obligatoire.",
    usages: ["Terrasse", "Pontons", "Bordures"],
  },
  {
    nom: "Bangkirai", latin: "Shorea laevis", couleur: "#a87a52",
    densite: 900, durete: 4, facilite: 2,
    branches: ["exterieur"],
    description: "Bois d'Asie du Sud-Est brun jaune, très répandu en lames de terrasse. Durable (classe 2) et un peu moins cher que les bois sud-américains.",
    usages: ["Terrasse", "Mobilier de jardin"],
  },
  {
    nom: "Azobé", latin: "Lophira alata", couleur: "#6b3b2a",
    densite: 1060, durete: 5, facilite: 1,
    branches: ["exterieur"],
    description: "Le bois des travaux maritimes : écluses, pontons, traverses de chemin de fer. Résiste à l'eau, au sol et aux tarets. Très lourd et très dur, on l'utilise en grosses sections.",
    usages: ["Pontons", "Écluses", "Traverses paysagères"],
  },
  {
    nom: "Padouk", latin: "Pterocarpus soyauxii", couleur: "#b4442a",
    densite: 750, durete: 4, facilite: 3,
    branches: ["instruments", "interieur", "exterieur"],
    description: "D'un rouge orangé éclatant qui brunit avec le temps. Sonore et durable, il sert aux lames de xylophone, aux manches et aux touches, mais aussi dehors. Sa poussière tache tout en rouge.",
    usages: ["Lames de xylophone", "Marqueterie", "Mobilier de jardin"],
  },
  {
    nom: "Wengé", latin: "Millettia laurentii", couleur: "#3b2a20",
    densite: 870, durete: 4, facilite: 2,
    branches: ["instruments", "interieur"],
    description: "Brun chocolat presque noir, à fines rayures claires. Très apprécié pour les touches, les manches et le mobilier design. Attention aux échardes, qui s'infectent facilement.",
    usages: ["Touche", "Manche de basse", "Meubles design"],
  },
  {
    nom: "Zébrano", latin: "Microberlinia brazzavillensis", couleur: "#cdb48a",
    densite: 740, durete: 3, facilite: 2,
    branches: ["interieur"],
    description: "Rayé comme un zèbre, crème et brun foncé. Surtout utilisé en placage et en petites pièces décoratives, car il est capricieux à raboter.",
    usages: ["Placage", "Boîtes", "Manches de couteau"],
  },
  {
    nom: "Amarante", latin: "Peltogyne sp.", couleur: "#6b2f4a",
    densite: 860, durete: 4, facilite: 2,
    branches: ["interieur", "instruments"],
    description: "Brun à la coupe, il devient violet vif à la lumière, puis brun violacé avec les années. Dur et durable, il fait de superbes incrustations, filets et manches.",
    usages: ["Marqueterie", "Filets de guitare", "Manches de couteau"],
  },
  {
    nom: "Koa", latin: "Acacia koa", couleur: "#9a6233",
    densite: 610, durete: 3, facilite: 3,
    branches: ["instruments"],
    description: "Le bois roi du ukulélé, originaire d'Hawaï. Doré à brun avec des reflets moirés spectaculaires. Son est d'abord brillant, puis s'arrondit avec le jeu. Rare et cher.",
    usages: ["Ukulélé", "Fond de guitare"],
  },
  {
    nom: "Ovangkol", latin: "Guibourtia ehie", couleur: "#8c6a3c",
    densite: 800, durete: 4, facilite: 3,
    branches: ["instruments", "interieur"],
    description: "Bois africain proche du palissandre en son et en aspect, mais non protégé. Une alternative appréciée pour les fonds et éclisses de guitare.",
    usages: ["Fond de guitare", "Touche", "Placage"],
  },
  {
    nom: "Bubinga", latin: "Guibourtia sp.", couleur: "#9b4a3a",
    densite: 890, durete: 4, facilite: 2,
    branches: ["instruments", "interieur"],
    description: "Rouge brun veiné de violet, souvent figuré. Bois lourd et sonore, apprécié pour les basses et les fûts de batterie, ainsi que pour les grands plateaux de table. Soumis à la réglementation CITES.",
    usages: ["Basse électrique", "Fûts de batterie", "Plateaux de table"],
  },
  {
    nom: "Hickory", latin: "Carya sp.", couleur: "#c9a37a",
    densite: 820, durete: 4, facilite: 2,
    branches: ["instruments", "interieur"],
    description: "Le noyer d'Amérique le plus résistant aux chocs : il plie sans casser. C'est le bois des baguettes de batterie, des manches de hache et de marteau.",
    usages: ["Baguettes de batterie", "Manches de hache", "Skis anciens"],
  },
  {
    nom: "Palissandre", latin: "Dalbergia sp.", couleur: "#5a3424",
    densite: 830, durete: 4, facilite: 2,
    branches: ["instruments", "interieur"],
    description: "Bois sombre, gras et dense, très apprécié pour sa résonance riche et chaude. Toutes les espèces de Dalbergia sont protégées (CITES), celui de Rio est même interdit au commerce : il faut toujours vérifier la provenance et les papiers.",
    usages: ["Fond et éclisses de guitare", "Touche", "Chevalet"],
  },
  {
    nom: "Cocobolo", latin: "Dalbergia retusa", couleur: "#8a3f22",
    densite: 1100, durete: 5, facilite: 2,
    branches: ["instruments"],
    description: "Palissandre d'Amérique centrale, orange vif à rouge sombre, très huileux. Son puissant et brillant. Très allergisant : gants et masque obligatoires. Protégé par la CITES.",
    usages: ["Fond de guitare", "Manches de couteau", "Clarinettes"],
  },
  {
    nom: "Grenadille", latin: "Dalbergia melanoxylon", couleur: "#241a18",
    densite: 1250, durete: 5, facilite: 2,
    branches: ["instruments"],
    description: "L'un des bois les plus denses au monde, presque noir. C'est le bois des clarinettes, des hautbois et des cornemuses : il se tourne comme de la corne et supporte l'humidité du souffle. Protégé par la CITES.",
    usages: ["Clarinette", "Hautbois", "Cornemuse"],
  },
  {
    nom: "Ébène", latin: "Diospyros sp.", couleur: "#1e1814",
    densite: 1050, durete: 5, facilite: 1,
    branches: ["instruments", "interieur"],
    description: "Presque noir et si dense qu'il coule dans l'eau. Extrêmement résistant à l'usure, il est idéal là où les doigts frottent. Difficile à travailler et précieux : on l'utilise en petites pièces. Les touches noires des anciens pianos sont en ébène.",
    usages: ["Touche", "Chevilles", "Cordier", "Marqueterie"],
  },
  {
    nom: "Pernambouc", latin: "Paubrasilia echinata", couleur: "#b0532c",
    densite: 1000, durete: 5, facilite: 2,
    branches: ["instruments"],
    description: "Le seul bois qui réunit la nervosité, la densité et la souplesse attendues d'un archet de violon. Il a donné son nom au Brésil. Espèce menacée, strictement protégée : les archetiers travaillent sur des stocks anciens.",
    usages: ["Archets de violon", "Archets de violoncelle"],
  },

  /* ================= BOIS MODIFIÉS, RÉCUP & AUTRES ================= */
  {
    nom: "Accoya", latin: "Pinus radiata acétylé", couleur: "#e5cfa5",
    densite: 510, durete: 2, facilite: 4,
    branches: ["exterieur"],
    description: "Du pin modifié au cœur par acétylation (un traitement au vinaigre concentré, non toxique) : il devient aussi durable que les meilleurs exotiques (classe 1) et quasiment indéformable. Cher, mais local et sans danger.",
    usages: ["Fenêtres", "Bardage", "Terrasse"],
  },
  {
    nom: "Bois de palette", latin: "Pin, sapin, épicéa (mélange)", couleur: "#dcc49a",
    densite: 470, durete: 2, facilite: 3,
    branches: ["exterieur"],
    description: "Le bois de récup par excellence, à réserver au mobilier de jardin et à la déco extérieure. Vérifiez le tampon : « HT » = traitée à la chaleur, OK ; « MB » = bromure de méthyle, à éviter absolument. Les palettes colorées (bleues, rouges) appartiennent à des loueurs. Jamais en contact avec la nourriture. Peu durable : ponçage, lasure, et pas de contact direct avec le sol. Gare aux clous cachés pour vos lames !",
    usages: ["Salon de jardin", "Jardinières", "Bacs à compost"],
  },
  {
    nom: "Bambou", latin: "Phyllostachys sp. (graminée)", couleur: "#e3c98f",
    densite: 700, durete: 4, facilite: 3,
    branches: ["alimentaire", "interieur"],
    description: "Techniquement une herbe géante, pas un arbre ! Il pousse de plusieurs dizaines de centimètres par jour. Collé en panneaux, il devient dur et stable : idéal pour les planches à découper et les ustensiles.",
    usages: ["Planche à découper", "Ustensiles", "Parquet"],
  },
];

/* =========================================================
   Affichage — normalement pas besoin de toucher en dessous
   ========================================================= */

const ongletsZone = document.querySelector(".onglets");
const introZone   = document.querySelector(".branche-intro");
const grilleBois  = document.querySelector(".grille-bois");
const recherche   = document.getElementById("recherche-bois");
const compteur    = document.querySelector(".bois-compteur");

let brancheActuelle = BRANCHES[0].id;

// Tri par ordre alphabétique (en français, accents compris)
ESSENCES.sort((a, b) => a.nom.localeCompare(b.nom, "fr"));

function creer(balise, classe, texte) {
  const e = document.createElement(balise);
  if (classe) e.className = classe;
  if (texte != null) e.textContent = texte;
  return e;
}

/* Enlève les accents et les majuscules : "Épicéa" → "epicea" */
function simplifier(texte) {
  return texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/* Petite jauge à 5 points (dureté, facilité) */
function jauge(nom, valeur) {
  const ligne = creer("div", "jauge");
  ligne.appendChild(creer("span", "jauge-nom", nom));
  const points = creer("span", "jauge-points");
  points.setAttribute("aria-label", valeur + " sur 5");
  for (let i = 1; i <= 5; i++) points.appendChild(creer("i", i <= valeur ? "plein" : ""));
  ligne.appendChild(points);
  return ligne;
}

function carteBois(b, i, bonPlan) {
  const carte = creer("article", "bois-carte" + (bonPlan ? " bois-carte--bonplan" : ""));
  carte.style.animationDelay = Math.min(i, 12) * 0.05 + "s";

  const bande = creer("div", "bois-teinte");
  bande.style.setProperty("--teinte", b.couleur);
  if (bonPlan) bande.appendChild(creer("span", "badge-bonplan", "★ Meilleur rapport qualité/prix"));
  carte.appendChild(bande);

  const corps = creer("div", "bois-corps");
  corps.appendChild(creer("h3", "", b.nom));
  corps.appendChild(creer("p", "bois-latin", b.latin));
  corps.appendChild(creer("p", "bois-desc", b.description));

  const caracs = creer("div", "bois-caracs");
  caracs.appendChild(jauge("Dureté", b.durete));
  caracs.appendChild(jauge("Facilité", b.facilite));
  const dens = creer("div", "jauge");
  dens.appendChild(creer("span", "jauge-nom", "Densité"));
  dens.appendChild(creer("span", "jauge-valeur", "≈ " + b.densite + " kg/m³"));
  caracs.appendChild(dens);
  corps.appendChild(caracs);

  const tags = creer("ul", "bois-usages");
  b.usages.forEach((u) => tags.appendChild(creer("li", "", u)));
  corps.appendChild(tags);

  carte.appendChild(corps);
  return carte;
}

/* nomBonPlan : le bois à mettre en avant (placé en premier, avec un badge) */
function remplirGrille(liste, nomBonPlan) {
  grilleBois.innerHTML = "";
  if (nomBonPlan) {
    liste = liste.slice().sort((a, b) => (b.nom === nomBonPlan) - (a.nom === nomBonPlan));
  }
  liste.forEach((b, i) => grilleBois.appendChild(carteBois(b, i, b.nom === nomBonPlan)));
  compteur.textContent = liste.length + (liste.length > 1 ? " essences" : " essence");
}

function animerIntro(texte) {
  introZone.textContent = texte;
  introZone.classList.remove("change");
  void introZone.offsetWidth;          // relance l'animation de fondu
  introZone.classList.add("change");
}

/* Encadré "Meilleur rapport qualité/prix" de la branche */
const bonPlanZone = document.querySelector(".bon-plan");
function afficherBonPlan(bp) {
  bonPlanZone.innerHTML = "";
  bonPlanZone.hidden = !bp;
  if (!bp) return;
  bonPlanZone.appendChild(creer("p", "bon-plan-label", "★ Meilleur rapport qualité/prix"));
  bonPlanZone.appendChild(creer("h2", "", bp.essence));
  bonPlanZone.appendChild(creer("p", "bon-plan-texte", bp.pourquoi));
  bonPlanZone.classList.remove("change");
  void bonPlanZone.offsetWidth;
  bonPlanZone.classList.add("change");
}

function afficherBranche(id) {
  const branche = BRANCHES.find((b) => b.id === id) || BRANCHES[0];
  brancheActuelle = branche.id;
  recherche.value = "";

  ongletsZone.querySelectorAll("button").forEach((btn) =>
    btn.setAttribute("aria-pressed", btn.dataset.id === branche.id)
  );
  animerIntro(branche.intro);
  afficherBonPlan(branche.bonPlan);
  remplirGrille(
    ESSENCES.filter((b) => b.branches.includes(branche.id)),
    branche.bonPlan && branche.bonPlan.essence
  );

  // Garde la branche dans l'adresse (ex : bois.html#alimentaire) pour pouvoir partager le lien
  history.replaceState(null, "", "#" + branche.id);
}

/* Recherche : cherche dans TOUS les bois (nom, nom latin, usages) */
recherche.addEventListener("input", () => {
  const q = simplifier(recherche.value.trim());
  if (!q) return afficherBranche(brancheActuelle);

  ongletsZone.querySelectorAll("button").forEach((btn) => btn.setAttribute("aria-pressed", "false"));
  afficherBonPlan(null);
  const trouves = ESSENCES.filter((b) =>
    simplifier([b.nom, b.latin, ...b.usages].join(" ")).includes(q)
  );
  introZone.textContent = trouves.length
    ? "Résultats pour « " + recherche.value.trim() + " », dans tous les usages."
    : "Aucun bois trouvé pour « " + recherche.value.trim() + " ».";
  remplirGrille(trouves);
});

/* Création des onglets */
BRANCHES.forEach((b) => {
  const btn = creer("button", "onglet", b.nom);
  btn.type = "button";
  btn.dataset.id = b.id;
  btn.addEventListener("click", () => afficherBranche(b.id));
  ongletsZone.appendChild(btn);
});

/* Démarrage : on ouvre la branche indiquée dans l'adresse, sinon la première */
afficherBranche(location.hash.slice(1));
