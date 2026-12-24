/* Compléments du catalogue, second enrichissement (24 décembre 2026) —
   tout ce que la bibliothèque n'offrait pas au niveau intermédiaire :
   sorties et entrées de zone, jeu en zone offensive, unités spéciales,
   maniement, tirs et passes de niveau intermédiaire, gardiens, et les
   à-côtés d'une séance (échauffement, retour au calme, hors glace).

   Même méthode que `complements.js` : l'idée de chaque fiche vient d'un
   document de fédération ou de coach, la rédaction et le dessin sont
   neufs, et la provenance se lit dans `docs/bibliotheque/`. Ces fiches
   s'ajoutent après celles de `complements.js`, pour la même raison :
   le catalogue ne grandit que par la fin. */

export function exercicesComplementaires2({ ex, J, P, K, T, CG, L, objet }) {
  const CE = (x, y) => objet({ t: "cerceau", x, y, couleur: "orange" });
  // les deux gardiens, à leur place
  const G1 = () => J(54, 150, "G");
  const G2 = () => J(546, 150, "G", "", "bleu");

  return [
    /* ── Sortir de sa zone, entrer dans l'autre ─────────────────── */

    ex({
      id: "cat_sortie_annoncee",
      forme: "vagues",
      nom: "Sortie de zone : le partenaire annonce, le porteur exécute",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Sortir le palet de sa zone sans hésiter : le défenseur qui voit le jeu de face dit à celui qui va au palet ce qu'il faut faire.",
      description:
        "Deux défenseurs, deux ailiers à la bande à hauteur des points de mise au jeu, le gardien. Le coach envoie le palet dans un coin. Le premier défenseur y va en jetant un coup d'œil par-dessus l'épaule ; son partenaire reste devant la cage et, avant que le palet soit touché, annonce une des quatre sorties.\n\n« Remonte » : passe le long de la bande à l'ailier du même côté. « Autour » : le porteur fait le tour de la cage et sort de l'autre côté. « À moi » : passe au partenaire, qui s'est décalé derrière la ligne de but, et c'est lui qui sert l'ailier opposé. « Revers » : le porteur part derrière la cage, puis renvoie le palet par la bande à contre-sens vers son partenaire, qui arrive dans le coin. Au début, le coach montre le mot au partenaire dans le dos du porteur ; ensuite, un joueur d'échec avant au pas vient de l'un ou l'autre côté, et le partenaire choisit lui-même.",
      points_cles: ["Le partenaire parle avant que le porteur touche le palet, un seul mot", "Le porteur arrive sur le palet en courbe, déjà tourné vers la sortie", "Les ailiers sont dos à la bande, crosse au sol, prêts à recevoir"],
      corrections: ["Le partenaire se tait → le coach arrête le jeu tant qu'aucun mot n'a été dit", "Le porteur s'arrête sur le palet pour réfléchir → il exécute ce qu'on lui a dit, sans freiner", "« À moi » et le partenaire reste devant la cage → il se décale derrière la ligne de but, côté opposé"],
      materiel: "15 palets",
      variantes: "Plus simple : deux mots seulement, « remonte » et « autour ». Plus dur : un centre joue en soutien bas et devient la cinquième solution ; le joueur d'échec avant met une vraie pression.",
      schema: {
        vue: "moitie",
        nomPhase: "« Remonte »",
        objets: [
          G1(), J(62, 262, "D", "1"), P(70, 268), J(78, 150, "D", "2"), J(132, 284), J(132, 16),
          L("passe", [[74, 270], [124, 282]], "rouge"),
          T(120, 120, "2 annonce avant\nque 1 touche le palet", "noir", "petit"),
        ],
        suite: [
          {
            nom: "« Autour »",
            objets: [
              G1(), J(62, 262, "D", "1"), P(70, 268), J(78, 150, "D", "2"), J(132, 284), J(132, 16),
              L("conduite", [[64, 262], [30, 232], [20, 150], [30, 70], [70, 40]]), L("passe", [[74, 38], [124, 20]], "rouge"),
            ],
          },
          {
            nom: "« À moi »",
            objets: [
              G1(), J(62, 262, "D", "1"), P(70, 268), J(24, 96, "D", "2"), J(132, 284), J(132, 16),
              L("patin", [[78, 150], [40, 120], [26, 100]]), L("passe", [[62, 266], [22, 200], [24, 106]], "rouge"), L("passe", [[30, 90], [124, 20]], "rouge"),
            ],
          },
          {
            nom: "« Revers »",
            objets: [
              G1(), J(26, 206, "D", "1"), J(76, 262, "D", "2"), J(132, 284), J(132, 16), P(30, 214),
              L("conduite", [[64, 262], [40, 240], [28, 214]]), L("patin", [[78, 150], [80, 210], [76, 252]]),
              L("passe", [[30, 220], [24, 266], [66, 272]], "rouge"),
              T(120, 120, "1 part derrière la cage,\nrenvoie par la bande\nà contre-sens", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_soutien_bas_du_centre",
      forme: "vagues",
      nom: "Sortie de zone : le centre vient chercher le palet en bas",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Donner au défenseur une solution au milieu : le centre arrive sous le palet, au bon moment, et le reçoit en patinant vers l'avant.",
      description:
        "Par trois : un défenseur, un ailier, un centre, plus le gardien. Le coach envoie le palet dans le coin. Le défenseur le récupère. L'ailier se place dos à la bande à hauteur des points de mise au jeu. Le centre part du haut de l'enclave, descend en courbe vers le bas du cercle et remonte : il doit être lancé vers l'avant au moment où il reçoit.\n\nDeux façons de lui donner le palet. Directe : le défenseur le sert dans le milieu. Indirecte : le défenseur donne à l'ailier, qui remet aussitôt au centre. Le centre monte la glace et tire sur l'autre cage, l'ailier l'accompagne. Une vague de chaque côté, puis on change de rôle.",
      points_cles: ["Le centre arrive de dessous : il reçoit déjà tourné vers l'avant", "Il annonce « direct » ou « par l'aile » selon l'espace", "L'ailier remet sans arrêter le palet, en une touche si possible"],
      corrections: ["Le centre attend arrêté au milieu → il part plus tôt et plus bas, en courbe", "Il arrive trop vite et dépasse la passe → il règle son départ sur le moment où le défenseur lève la tête", "Le défenseur force la passe au milieu quand le centre est couvert → il donne à l'aile"],
      materiel: "15 palets\n2 cages",
      variantes: "Plus simple : le défenseur part avec le palet, sans coin. Plus dur : un joueur passif se tient au milieu de la zone ; le centre doit se démarquer de lui avant d'appeler.",
      schema: {
        vue: "moitie",
        nomPhase: "Directe",
        objets: [
          G1(), J(62, 262, "D"), P(70, 268), J(132, 284), J(150, 130, "X", "C"),
          L("patin", [[150, 132], [118, 190], [112, 226], [134, 236]]),
          L("passe", [[76, 262], [128, 236]], "rouge"),
          T(176, 150, "C descend,\npuis remonte :\nil reçoit lancé", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Par l'aile",
            objets: [
              G1(), J(62, 262, "D"), P(70, 268), J(132, 284), J(150, 130, "X", "C"),
              L("patin", [[150, 132], [118, 190], [120, 228], [150, 248]]),
              L("passe", [[76, 268], [124, 282]], "rouge"), L("passe", [[136, 280], [148, 252]], "rouge"),
              L("conduite", [[154, 244], [220, 236], [290, 220]]),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_sortie_sous_pression_continue",
      forme: "vagues",
      nom: "Sortir sous pression, vague après vague",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Réussir sa sortie de zone face à une pression qui change à chaque vague, puis attaquer.",
      description:
        "Deux groupes de cinq : deux défenseurs et trois attaquants chacun. Le groupe A attend dans sa zone, le groupe B est en zone neutre. Le coach envoie le palet dans la zone de A. Le groupe A sort le palet et attaque l'autre cage à cinq contre zéro jusqu'au tir. Pendant ce temps, le groupe B fait l'échec avant : le coach annonce avant chaque envoi combien de ses joueurs pressent, un, deux ou trois ; les autres restent à la ligne bleue.\n\nDès que A a tiré, le coach envoie un palet dans la zone de B, et les rôles s'inversent : B sort, A presse. Six à huit vagues. Plus le coach envoie tôt, plus la pression arrive vite.",
      points_cles: ["Le défenseur regarde par-dessus l'épaule avant d'arriver au palet", "Le partenaire annonce la sortie, les attaquants se montrent à la bande et au milieu", "Plus il y a de pression, plus la première passe doit partir vite"],
      corrections: ["Le groupe sort à deux, les attaquants restent loin → ils redescendent pour offrir une passe courte", "Le porteur garde le palet face à trois joueurs → passe tout de suite, ou dégagement le long de la bande", "Les joueurs d'échec avant arrivent tous droit → un seul presse le porteur, les autres ferment les passes"],
      materiel: "20 palets\nChasubles\n2 cages",
      variantes: "Plus simple : la pression reste à un joueur passif. Plus dur : les joueurs d'échec avant peuvent marquer s'ils récupèrent le palet.",
      schema: {
        vue: "entiere",
        nomPhase: "A sort, B presse",
        objets: [
          G1(), G2(), J(300, 270, "C"), P(66, 266),
          J(60, 262, "D"), J(80, 150, "D"), J(130, 284), J(130, 16), J(150, 140),
          J(170, 220, "O", "", "bleu"), J(200, 120, "O", "", "bleu"), J(250, 80, "O", "", "bleu"), J(250, 220, "O", "", "bleu"), J(250, 150, "O", "", "bleu"),
          L("passe", [[290, 268], [180, 290], [70, 270]], "rouge"),
          L("patin", [[168, 222], [110, 250], [76, 258]], "bleu"),
          T(260, 40, "Le coach annonce : « deux ! »", "noir", "petit"),
        ],
        suite: [
          {
            nom: "A attaque, puis B sort",
            objets: [
              G1(), G2(), J(300, 270, "C"),
              J(470, 200), J(500, 120), J(420, 240), P(476, 206),
              L("tir", [[480, 200], [548, 156]], "rouge"),
              J(150, 150, "O", "", "bleu"), J(120, 60, "O", "", "bleu"), J(120, 240, "O", "", "bleu"), J(200, 100, "O", "", "bleu"), J(200, 200, "O", "", "bleu"),
              L("passe", [[300, 262], [440, 290], [530, 268]], "rouge"),
              T(330, 40, "Tir, puis le coach envoie\nle palet chez B", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_sortie_puis_deux_trois_contre_deux",
      forme: "vagues",
      nom: "Sortir, puis deux trois contre deux de suite",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Enchaîner la sortie de zone, l'attaque en surnombre et le retour, avec les mêmes défenseurs dans les deux sens.",
      description:
        "Trois attaquants et quatre défenseurs sur la glace, les autres au banc. Deux défenseurs, A, sont dans leur zone avec les attaquants ; les deux autres, B, attendent en zone neutre. Le coach dépose un palet au fond de la zone. Les défenseurs A se parlent, choisissent la sortie et la jouent avec les attaquants.\n\nUne fois le palet aux attaquants, ceux-ci attaquent l'autre cage à trois contre deux face aux défenseurs B. Au bout de l'action, le coach donne un second palet aux attaquants, qui repartent vers la première cage, à trois contre deux face aux défenseurs A, ceux-là mêmes qui ont fait la sortie. Puis un nouveau trio, et les défenseurs tournent.",
      points_cles: ["Les deux défenseurs choisissent la sortie à voix haute", "Le centre soutient ses ailiers pendant la sortie : il reste sous le palet", "Après la sortie, les défenseurs A reculent tout de suite : le second trois contre deux est pour eux"],
      corrections: ["Les défenseurs A regardent l'attaque → ils se replacent dès que le palet a passé la ligne rouge", "Les attaquants attaquent en ligne → un au filet, un porteur, un en retrait", "La crosse en l'air pendant la sortie → crosse au sol, une cible pour la passe"],
      materiel: "15 palets\n2 cages\nChasubles",
      variantes: "Plus simple : la seconde attaque se joue à trois contre un. Plus dur : un attaquant adverse revient dans le dos pendant le premier trois contre deux.",
      schema: {
        vue: "entiere",
        nomPhase: "La sortie",
        objets: [
          G1(), G2(), P(66, 266), J(60, 262, "O", "A", "bleu"), J(80, 150, "O", "A", "bleu"),
          J(130, 284), J(130, 16), J(150, 160), J(340, 110, "O", "B", "bleu"), J(340, 190, "O", "B", "bleu"),
          L("passe", [[70, 270], [124, 282]], "rouge"), L("patin", [[150, 162], [140, 230], [170, 250]]),
          T(120, 110, "Les A choisissent\nla sortie", "bleu", "petit"),
        ],
        suite: [
          {
            nom: "Trois contre deux, aller et retour",
            objets: [
              G1(), G2(), J(410, 220), P(416, 226), J(420, 80), J(380, 150), J(470, 120, "O", "B", "bleu"), J(470, 190, "O", "B", "bleu"),
              J(200, 110, "O", "A", "bleu"), J(200, 190, "O", "A", "bleu"),
              L("conduite", [[340, 230], [410, 224]]), L("patin", [[340, 80], [420, 80]]), L("patin", [[320, 150], [380, 150]]),
              L("arriere", [[180, 110], [140, 120]], "bleu"), L("arriere", [[180, 190], [140, 180]], "bleu"),
              T(220, 40, "Le second palet repart vers les A", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_entree_large_et_retard",
      forme: "vagues",
      nom: "Entrer large, freiner, servir celui qui arrive",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Quand on ne peut pas aller au but, garder le palet et attendre le renfort plutôt que forcer.",
      description:
        "Trois attaquants partent de la ligne rouge, un défenseur recule devant eux, le gardien. Le porteur entre dans la zone le long de la bande. S'il ne peut pas aller au but, il freine net, dos à la bande, et protège le palet. Le deuxième attaquant file au but par le couloir du milieu et emmène le défenseur avec lui. Le troisième arrive plus tard, au haut de l'enclave.\n\nLe porteur sert celui qui est libre : le troisième en haut de l'enclave, ou le deuxième au poteau. Celui qui a servi devient le joueur en retrait. D'abord avec un défenseur qui recule sans attaquer, puis en vrai deux contre un, enfin trois contre deux.",
      points_cles: ["Freiner avec le palet du côté de la bande, le corps entre le défenseur et le palet", "Le deuxième va jusqu'au but : c'est lui qui ouvre l'espace", "Le troisième arrive tard et lentement, pour être face au jeu au moment de la passe"],
      corrections: ["Le porteur s'enfonce dans le coin → il freine au haut du cercle, pas plus bas", "Le troisième arrive en même temps que les autres → il attend la ligne bleue pour accélérer", "Le porteur tourne le dos à ses partenaires → il freine en ouvrant vers le milieu"],
      materiel: "15 palets",
      variantes: "Plus simple : le défenseur est un plot. Plus dur : deux défenseurs ; un troisième revient dans le dos des attaquants.",
      schema: {
        vue: "moitie",
        nomPhase: "Entrer large",
        objets: [
          G1(), J(290, 250), P(282, 254), J(290, 150), J(300, 70), J(190, 220, "O", "", "bleu"),
          L("conduite", [[278, 256], [210, 266], [150, 262]]), L("patin", [[286, 150], [180, 160], [80, 160]]),
          L("arriere", [[184, 216], [140, 200]], "bleu"),
          T(130, 40, "Le deuxième file au but,\nle troisième attend", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Freiner, servir",
            objets: [
              G1(), J(138, 266), P(132, 262), J(76, 162), J(176, 118), J(98, 186, "O", "", "bleu"),
              L("freinage", [[160, 266], [142, 266]]), L("patin", [[290, 70], [220, 90], [182, 114]]),
              L("passe", [[134, 256], [170, 126]], "rouge"),
              T(130, 40, "Le palet au joueur\nen retard, face au jeu", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_croisement_ligne_bleue",
      forme: "vagues",
      nom: "Le croisement à la ligne bleue",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire hésiter un défenseur en croisant devant lui : le porteur garde le palet ou le laisse à celui qui passe dans son dos.",
      description:
        "Deux attaquants partent de la ligne rouge, côte à côte, un défenseur recule, le gardien. Le porteur entre au milieu puis coupe vers un côté. Son partenaire passe derrière lui, en sens inverse, au ras de son dos. Au moment du croisement, le porteur choisit : il garde le palet et continue, ou il le laisse sur place pour son partenaire.\n\nDans les deux cas, les deux attaquants finissent au but : celui qui n'a pas le palet va au second poteau. Le défenseur doit annoncer « je prends le palet » et suivre le bon joueur. D'abord contre le coach, qui recule sans intervenir, puis contre un défenseur.",
      points_cles: ["Le partenaire passe derrière, jamais devant le porteur", "Laisser le palet, c'est le poser mort, pas le pousser", "Après le croisement, tout le monde au but"],
      corrections: ["Les deux attaquants se percutent → celui qui croise ralentit d'un temps et passe dans le dos", "Le porteur laisse le palet trop tôt → au moment exact où le partenaire est dans son dos", "Après le croisement, les deux restent sur la même ligne → l'un au palet, l'autre au second poteau"],
      materiel: "15 palets",
      variantes: "Plus simple : le croisement se fait à l'arrêt devant un plot. Plus dur : trois attaquants, le troisième arrive en retard pour une passe en retrait.",
      schema: {
        vue: "moitie",
        nomPhase: "Croiser dans le dos",
        objets: [
          G1(), J(280, 140), P(272, 144), J(280, 220), J(180, 150, "O", "", "bleu"),
          L("conduite", [[270, 146], [240, 160], [214, 196]]), L("patin", [[276, 222], [236, 186], [212, 140]]),
          L("arriere", [[174, 150], [140, 150]], "bleu"),
          T(120, 40, "Le partenaire passe\nderrière le porteur", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Garder ou laisser",
            objets: [
              G1(), J(196, 208), J(196, 128), P(214, 192), J(140, 162, "O", "", "bleu"),
              L("conduite", [[212, 188], [150, 116], [100, 120]]), L("patin", [[194, 210], [120, 200], [70, 172]]),
              T(120, 40, "Le palet laissé mort,\npuis les deux au but", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_deposer_et_reprendre",
      forme: "vagues",
      nom: "Déposer derrière le défenseur, et aller le reprendre",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Passer un défenseur qui ferme la ligne bleue sans le dribbler : le palet par la bande, le joueur par l'intérieur.",
      description:
        "Un attaquant avec palet part de la ligne rouge le long de la bande, un défenseur l'attend à la ligne bleue, le gardien. Quand le défenseur s'avance sur lui, l'attaquant pousse le palet le long de la bande, derrière le défenseur, et le contourne par l'intérieur pour le reprendre. Puis il va au but.\n\nÀ deux : le porteur dépose le palet dans l'espace pour son partenaire qui arrive lancé le long de la bande, puis rejoint l'attaque au milieu. Le défenseur gagne s'il touche le palet ou s'il empêche l'attaquant de le reprendre, sans charge.",
      points_cles: ["Déposer quand le défenseur s'engage, pas avant", "Un coup sec, le palet glisse contre la bande, jamais au milieu", "Contourner par l'intérieur, en accélérant"],
      corrections: ["Le palet part au milieu → la palette ouverte vers la bande", "L'attaquant dépose trop loin et le gardien sort → le palet s'arrête avant la ligne de but", "Il ralentit après avoir déposé → c'est le moment d'accélérer"],
      materiel: "15 palets",
      variantes: "Plus simple : le défenseur est immobile. Plus dur : le défenseur a un partenaire qui couvre le coin.",
      schema: {
        vue: "moitie",
        nomPhase: "Seul",
        objets: [
          G1(), J(290, 262), P(282, 266), J(222, 244, "O", "", "bleu"),
          L("passe", [[278, 270], [230, 286], [170, 284]], "rouge"), L("patin", [[286, 258], [246, 226], [196, 236], [170, 272]]),
          T(120, 110, "Le palet par la bande,\nle joueur par l'intérieur", "noir", "petit"),
        ],
        suite: [
          {
            nom: "À deux",
            objets: [
              G1(), J(272, 230), P(266, 238), J(300, 284), J(222, 244, "O", "", "bleu"),
              L("passe", [[262, 242], [220, 282], [180, 286]], "rouge"), L("patin", [[296, 286], [240, 290], [184, 284]]),
              L("patin", [[270, 226], [220, 200], [150, 180]]),
              T(120, 110, "Déposé dans l'espace\npour celui qui arrive", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_cinq_contre_deux_entree",
      forme: "vagues",
      nom: "Cinq contre deux : choisir son entrée",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Lire les deux défenseurs et choisir la bonne entrée de zone, puis regrouper pour une seconde attaque.",
      description:
        "Cinq joueurs sortent de leur zone et attaquent deux défenseurs qui les attendent en zone neutre, le gardien. Les attaquants choisissent leur entrée selon ce que font les défenseurs : au but si le défenseur recule trop, large et freiner s'il ferme le milieu, croisement s'il reste haut, palet déposé s'il monte sur le porteur.\n\nAu coup de sifflet, le coach donne un nouveau palet à un défenseur des cinq ; tout le monde regroupe en zone neutre et repart, pendant que les deux défenseurs reprennent leur distance pour la seconde attaque. Deux attaques par groupe, puis on change.",
      points_cles: ["Avant la ligne bleue, quelqu'un annonce l'entrée", "Toujours un joueur au but et un en retrait", "Au regroupement, les défenseurs remontent la glace avec les attaquants"],
      corrections: ["Les cinq entrent en ligne → un porteur, un au but, un en retard, deux défenseurs en soutien haut", "Le porteur force face aux deux → il freine et attend le soutien", "Les deux défenseurs reculent jusqu'à leur gardien → ils tiennent la ligne bleue le plus longtemps possible"],
      materiel: "15 palets\n2 cages\nChasubles",
      variantes: "Plus simple : quatre contre deux, sans regroupement. Plus dur : cinq contre trois, le troisième défenseur arrive du banc.",
      schema: {
        vue: "entiere",
        nomPhase: "Attaquer",
        objets: [
          G2(), J(330, 230), P(336, 236), J(330, 80), J(340, 150), J(260, 110), J(260, 190),
          J(420, 110, "O", "", "bleu"), J(420, 190, "O", "", "bleu"),
          L("conduite", [[340, 236], [420, 256]]), L("patin", [[344, 150], [470, 150], [530, 156]]), L("patin", [[334, 80], [380, 80]]),
          T(380, 40, "Large et freiner, au but, en retard", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Regrouper, repartir",
            objets: [
              G2(), J(300, 270, "C"), J(250, 200), P(256, 206), J(330, 90), J(330, 210), J(300, 150), J(250, 100),
              J(440, 110, "O", "", "bleu"), J(440, 190, "O", "", "bleu"),
              L("passe", [[296, 262], [258, 212]], "rouge"), L("arriere", [[470, 110], [440, 110]], "bleu"), L("arriere", [[470, 190], [440, 190]], "bleu"),
              T(320, 40, "Les deux reprennent leur distance", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    /* ── En zone offensive, et à cinq contre quatre ─────────────── */

    ex({
      id: "cat_cycle_bas",
      forme: "groupes3",
      nom: "Le cycle bas : protéger, remonter, laisser derrière soi",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Garder le palet dans le coin en zone offensive en le laissant au partenaire qui arrive, plutôt qu'en forçant vers le but.",
      description:
        "Par trois, un gardien, un palet dans le coin. Le premier attaquant va au palet et descend le long de la bande vers la ligne de but. S'il a un chemin vers le but, il y va. Sinon, il protège le palet, dos au défenseur imaginaire, et le laisse contre la bande, derrière lui, en remontant.\n\nLe deuxième, qui était devant la cage, glisse vers le haut de l'enclave et arrive dans le coin au moment où le palet est laissé. Il le prend et cherche à son tour le but ou le troisième. Le troisième prend la place laissée devant la cage. Trois cycles, puis un tir. On ajoute ensuite un défenseur passif, puis un vrai deux contre un dans le coin.",
      points_cles: ["Laisser le palet contre la bande, là où le défenseur ne peut pas l'atteindre", "Celui qui arrive annonce « laisse ! » et arrive lancé", "Toujours un joueur devant la cage"],
      corrections: ["Le palet est laissé au milieu → contre la bande, le corps entre le défenseur et le palet", "Le deuxième arrive arrêté → il part quand le porteur commence à protéger", "Personne devant la cage → le troisième remplace celui qui est parti"],
      materiel: "10 palets",
      variantes: "Plus simple : le palet passe de main en main sans défenseur, au pas. Plus dur : deux contre deux dans le coin, le troisième attaquant au haut de l'enclave pour le tir.",
      schema: {
        vue: "moitie",
        nomPhase: "Protéger, laisser",
        objets: [
          G1(), J(70, 268), P(80, 272), J(62, 160), J(150, 180), J(92, 240, "O", "", "bleu"),
          L("patin", [[70, 266], [100, 262], [126, 252]]), L("patin", [[64, 166], [80, 210], [72, 256]]),
          T(140, 120, "Le palet reste à la bande,\nle deuxième arrive lancé", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Remplacer devant la cage",
            objets: [
              G1(), J(130, 250), J(76, 266), P(84, 270), J(150, 180), J(92, 236, "O", "", "bleu"),
              L("patin", [[148, 182], [100, 170], [66, 160]]), L("conduite", [[84, 268], [56, 240], [52, 200]]),
              T(140, 120, "Le troisième prend\nla place devant la cage", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_cycle_par_la_pointe",
      forme: "groupes3",
      nom: "Le défenseur descend, l'attaquant monte à la pointe",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Échanger les places entre un attaquant et un défenseur le long de la bande pour déplacer la défense adverse.",
      description:
        "Un défenseur à la pointe, deux attaquants, le gardien. Le premier attaquant a le palet dans le coin ; il le remonte le long de la bande jusqu'au haut du cercle. Pendant ce temps, le défenseur descend le long de la bande à sa rencontre. Ils se croisent : l'attaquant laisse le palet au défenseur, ou le défenseur le reçoit en passe courte, et l'attaquant continue jusqu'à la pointe pour y prendre la place du défenseur.\n\nLe défenseur, palet en main, va au but s'il le peut, ou sert le deuxième attaquant devant la cage, ou rend à l'attaquant monté à la pointe pour un tir. On change de côté à chaque passage.",
      points_cles: ["Celui qui monte protège le palet côté bande", "Le défenseur descend lancé, sans attendre", "L'attaquant à la pointe occupe vraiment la place : sans lui, personne ne couvre"],
      corrections: ["Les deux joueurs s'arrêtent pour l'échange → l'échange se fait en patinant", "L'attaquant reste au milieu de la bande → il monte jusqu'à la ligne bleue", "Le défenseur force vers le but couvert → il donne au joueur devant la cage ou rend à la pointe"],
      materiel: "10 palets",
      variantes: "Plus simple : l'échange au ralenti, sans tir. Plus dur : un défenseur adverse suit l'attaquant qui monte ; à lui de décider s'il le suit ou s'il reste.",
      schema: {
        vue: "moitie",
        nomPhase: "Se croiser à la bande",
        objets: [
          G1(), J(90, 270), P(98, 274), J(205, 250, "D"), J(68, 168),
          L("conduite", [[100, 272], [140, 280], [168, 278]]), L("patin", [[200, 256], [170, 270], [140, 282]]),
          T(120, 110, "L'attaquant monte,\nle défenseur descend", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Trois solutions",
            objets: [
              G1(), J(206, 262), J(132, 270, "D"), P(124, 266), J(68, 168),
              L("conduite", [[124, 262], [100, 230], [84, 200]]), L("passe", [[128, 262], [74, 174]], "rouge"), L("passe", [[140, 268], [198, 262]], "rouge"),
              T(120, 110, "Au but, devant la cage,\nou rendre à la pointe", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_changer_cote_attaque",
      forme: "duo",
      nom: "Changer le côté de l'attaque",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Quand un côté est bouché, sortir le palet de la pression et le porter vers le côté où la défense n'est pas.",
      description:
        "Par deux, le gardien, le coach avec des palets dans le coin. Le coach lance un palet libre dans le coin ; le premier attaquant va le chercher. Le second reste devant la cage pour attirer l'attention, puis se décale vers l'espace libre de l'autre côté de l'enclave en criant pour le recevoir.\n\nLe premier sort le palet du coin vers son partenaire, au milieu ou de l'autre côté de la cage, par derrière. Le second reçoit et va au but. Puis on inverse. Avec un défenseur dans le coin qui ferme la bande, le porteur n'a d'autre choix que de jouer l'autre côté.",
      points_cles: ["Celui qui va au palet regarde avant d'arriver : où est mon partenaire ?", "Le joueur devant la cage reste jusqu'au dernier moment, puis se décale vite", "Passer derrière la cage si le milieu est fermé"],
      corrections: ["Le porteur tente de sortir par la bande face au défenseur → il revient vers le milieu ou derrière la cage", "Le partenaire part trop tôt de devant la cage → il attend que le palet soit contrôlé", "La passe traverse l'enclave devant le défenseur → derrière la cage"],
      materiel: "15 palets",
      variantes: "Plus simple : sans défenseur, le palet donné par le coach. Plus dur : deux contre deux, un défenseur au coin, un devant la cage.",
      schema: {
        vue: "moitie",
        nomPhase: "Sortir de la pression",
        objets: [
          G1(), J(150, 290, "C"), P(76, 272), J(100, 250), J(66, 168), J(100, 286, "O", "", "bleu"),
          L("passe", [[146, 288], [80, 274]], "rouge"), L("patin", [[100, 248], [82, 266]]),
          L("patin", [[70, 160], [90, 120], [110, 96]]),
          T(120, 40, "Le second se décale\nvers l'espace libre", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Derrière la cage",
            objets: [
              G1(), J(76, 270), P(70, 264), J(110, 96), J(100, 286, "O", "", "bleu"),
              L("passe", [[66, 262], [22, 200], [22, 110], [104, 98]], "rouge"), L("conduite", [[110, 100], [80, 130], [60, 140]]),
              T(120, 40, "Le palet passe par\nderrière la cage", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_glisser_sur_la_bleue",
      forme: "vagues",
      nom: "Glisser le long de la bleue avant de tirer",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Pour le défenseur à la pointe : se déplacer latéralement le long de la ligne bleue pour ouvrir un angle de tir avant de déclencher.",
      description:
        "Un défenseur à chaque pointe, un attaquant devant la cage, le gardien, le coach au coin avec les palets. Le coach passe au défenseur. Celui-ci reçoit, garde le palet et glisse le long de la ligne bleue vers le milieu, en pas croisés, crosse prête. Après deux ou trois pas, il tire bas, pour que l'attaquant devant la cage dévie ou reprenne le rebond.\n\nDeuxième temps : le coach annonce « dedans » ou « dehors » au moment de la passe. Dedans, le défenseur glisse vers le milieu ; dehors, il feint le milieu et ressort vers la bande pour un tir de l'angle. L'autre pointe alterne.",
      points_cles: ["Recevoir déjà tourné vers le milieu, la tête levée", "Le palet devant soi pendant la glisse, prêt à partir à tout moment", "Tir bas, à hauteur des jambières : c'est là qu'on dévie et qu'on reprend"],
      corrections: ["Le défenseur s'arrête pour tirer → il tire en glissant, le poids passe sur la jambe avant", "Il glisse en regardant le palet → les yeux sur la cage et le joueur devant", "Le tir monte → la palette finit fermée, vers la glace"],
      materiel: "20 palets",
      variantes: "Plus simple : le défenseur part arrêté, palet au pied, sans passe. Plus dur : un attaquant adverse vient fermer le tir ; le défenseur feinte et repart dans l'autre sens.",
      schema: {
        vue: "moitie",
        nomPhase: "Dedans",
        objets: [
          G1(), J(90, 286, "C"), J(205, 250, "O", "", "bleu"), J(205, 60, "O", "", "bleu"), J(70, 170),
          L("passe", [[96, 282], [198, 254]], "rouge"), L("conduite", [[206, 244], [204, 200], [200, 170]]),
          L("tir", [[196, 166], [50, 154]], "rouge"),
          T(120, 40, "Glisser vers le milieu,\npuis tirer bas", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Dehors",
            objets: [
              G1(), J(90, 286, "C"), J(205, 250, "O", "", "bleu"), J(70, 170),
              L("conduite", [[206, 246], [204, 218], [198, 226], [190, 262]]),
              L("tir", [[186, 260], [50, 158]], "rouge"),
              T(120, 40, "Feinter le milieu,\nressortir vers la bande", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_avantage_relacher_pression",
      forme: "",
      nom: "Avantage numérique : relâcher la pression le long de la bande",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "En supériorité, garder le palet quand l'adversaire presse fort : le faire tourner par la bande, protéger, regarder avant de passer.",
      description:
        "Cinq attaquants contre trois défenseurs dans la zone, par périodes de trente secondes. Le jeu ne se fait que le long de la bande et derrière la cage : interdit de passer par l'enclave. Les trois défenseurs pressent fort le porteur et ceux qui l'entourent, sans charge.\n\nLes attaquants ont trois manières de relâcher la pression : faire tourner le palet par la bande, court ou long derrière la cage ; protéger le palet le dos au défenseur le temps qu'un partenaire arrive ; lever la tête et donner au joueur libre. Le coach compte les secondes de possession. Après trente secondes, tir autorisé.",
      points_cles: ["Un joueur reste large, loin de la bataille : c'est la soupape", "Le palet par la bande arrive là où un partenaire est déjà", "Protéger d'abord, passer ensuite"],
      corrections: ["Trois attaquants du même côté → l'un d'eux reste large, de l'autre côté", "Le palet par la bande n'a pas de destinataire → on annonce avant de l'envoyer", "Le porteur passe sans regarder → il protège une seconde, puis passe"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : quatre contre deux. Plus dur : quatre contre trois, la règle de la bande levée après dix secondes.",
      schema: {
        vue: "moitie",
        nomPhase: "Faire tourner",
        objets: [
          G1(), J(110, 278), P(116, 282), J(205, 250), J(205, 60), J(70, 30), J(70, 160),
          J(126, 256, "O", "", "bleu"), J(170, 220, "O", "", "bleu"), J(90, 150, "O", "", "bleu"),
          L("passe", [[104, 282], [40, 270], [24, 150], [40, 50], [64, 34]], "rouge"),
          T(140, 110, "Par la bande et derrière\nla cage, pas par l'enclave", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_avantage_deux_palets",
      forme: "",
      nom: "Avantage numérique : deux palets, une seconde",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Accélérer la circulation du palet en supériorité : voir, appeler et passer vite, à cinq, dans les positions de l'avantage numérique.",
      description:
        "Cinq joueurs placés dans les positions d'un avantage numérique : deux à la ligne bleue, deux le long des bandes au bas des cercles, un devant la cage. Pas de défenseurs. Deux palets circulent en même temps, et personne ne garde un palet plus d'une seconde.\n\nPendant une minute, on ne fait que passer : chaque joueur doit savoir où sont les deux palets et appeler par le nom celui qu'il veut. Une minute de repos, puis on recommence en changeant de place. Au troisième passage, le coach siffle : le joueur qui a un palet tire tout de suite, l'autre palet arrive devant la cage.",
      points_cles: ["Regarder avant de recevoir : à qui je donne ensuite ?", "Appeler par le nom, crosse au sol", "Une touche pour recevoir, une pour passer"],
      corrections: ["Deux palets arrivent au même joueur → appeler, et les autres le voient", "On garde le palet pour bien viser → une seconde, quitte à manquer", "Les joueurs s'immobilisent → on bouge de deux pas pour ouvrir la ligne de passe"],
      materiel: "2 palets par groupe\n5 joueurs par groupe",
      variantes: "Plus simple : un seul palet, deux secondes. Plus dur : un défenseur passif au milieu qui coupe ce qui passe à sa portée.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(205, 90), J(205, 210), J(118, 276), J(118, 24), J(72, 168), P(210, 96), P(124, 270),
          L("passe", [[200, 94], [124, 30]], "rouge"), L("passe", [[118, 268], [78, 176]], "rouge"),
          T(140, 130, "Deux palets à la fois,\nune seconde chacun", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_avantage_remonter_la_glace",
      forme: "vagues",
      nom: "Avantage numérique : s'étirer ou soutenir",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Remonter la glace en supériorité en lisant le porteur : s'étirer vers l'avant quand il vient vers soi, revenir le soutenir quand il s'éloigne.",
      description:
        "Quatre attaquants et deux défenseurs de l'équipe en supériorité partent de leur zone, contre un ou deux joueurs qui défendent la zone neutre. Un défenseur récupère le palet derrière la cage et remonte. La règle de lecture : l'attaquant vers lequel va le porteur s'étire, loin vers la ligne bleue adverse ; l'attaquant dont le porteur s'éloigne revient vers lui pour le soutenir.\n\nLe défenseur passe tôt, avant la ligne rouge. L'entrée de zone se fait en gardant le palet si possible ; sinon le palet est déposé dans un coin où un attaquant est déjà, et la mise en place commence. Changement de groupe après chaque entrée.",
      points_cles: ["Passer tôt : le défenseur ne porte pas le palet jusqu'à la ligne rouge", "Celui vers qui va le porteur s'étire, celui qu'il quitte revient", "Si le palet est déposé, quelqu'un est déjà en route vers le coin"],
      corrections: ["Tout le monde s'étire, le porteur est seul → l'attaquant qu'il quitte revient sous lui", "Le palet déposé au hasard → dans le coin du côté où arrivent deux joueurs", "Le défenseur garde le palet trop longtemps → il donne dès qu'un attaquant est démarqué"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : sans défenseur adverse, au trot. Plus dur : trois défenseurs en zone neutre.",
      schema: {
        vue: "entiere",
        nomPhase: "Le porteur va à gauche",
        objets: [
          G1(), J(70, 120, "D"), P(78, 126), J(80, 220, "D"),
          J(170, 40), J(200, 120), J(190, 200), J(170, 270), J(340, 120, "O", "", "bleu"), J(340, 190, "O", "", "bleu"),
          L("conduite", [[78, 118], [110, 90]]), L("patin", [[172, 36], [300, 28], [400, 36]]), L("patin", [[168, 272], [140, 250], [130, 220]]),
          T(200, 290, "Vers qui il va : s'étirer. Qui il quitte : soutenir.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_inferiorite_fermer_la_pointe",
      forme: "",
      nom: "Infériorité numérique : ne pas laisser glisser la pointe",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "En infériorité, ôter le temps au porteur de la pointe et le renvoyer vers la bande, puis tenir sa ligne entre le palet et la cage.",
      description:
        "Quatre défenseurs en losange ou en boîte dans leur zone, contre cinq attaquants qui se placent en surcharge, trois du même côté. Le palet commence au défenseur adverse à la pointe. L'attaquant défensif le plus haut l'attaque tout de suite, pour qu'il ne puisse pas glisser le long de la bleue vers le milieu, et le renvoie vers le joueur au bas de la bande.\n\nQuand le palet arrive à ce joueur, la consigne dépend de sa position : s'il est au-dessus du haut du cercle, l'attaquant défensif le presse vers le bas sans laisser la passe de retour vers la pointe ; s'il le reçoit plus bas, c'est le défenseur de ce côté qui sort sur lui. Le défenseur devant la cage reste devant la cage. Trente secondes par séquence ; le coach arrête et montre les places.",
      points_cles: ["Arriver sur la pointe avant qu'elle ne glisse vers le milieu", "Presser vers le bas, jamais vers le haut", "Rester entre le palet et la cage, crosse dans la ligne de passe"],
      corrections: ["L'attaquant défensif arrive en courbe trop large → droit sur le porteur, la crosse vers le milieu", "Deux défenseurs sortent sur le même joueur → un presse, l'autre ferme la passe", "Le défenseur devant la cage suit le palet dans le coin → il reste devant la cage"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : quatre contre quatre. Plus dur : les attaquants peuvent passer d'une formation à une autre sans prévenir.",
      schema: {
        vue: "moitie",
        nomPhase: "Fermer la pointe",
        objets: [
          G1(), J(205, 240), P(210, 246), J(205, 60), J(140, 280), J(70, 250), J(70, 160),
          J(150, 200, "O", "", "bleu"), J(150, 100, "O", "", "bleu"), J(100, 220, "O", "", "bleu"), J(80, 140, "O", "", "bleu"),
          L("patin", [[154, 204], [190, 232]], "bleu"),
          T(110, 40, "Arriver sur la pointe avant\nqu'elle ne glisse au milieu", "bleu", "petit"),
        ],
        suite: [
          {
            nom: "Presser vers le bas",
            objets: [
              G1(), J(205, 60), J(205, 240), J(144, 276), P(150, 280), J(70, 250), J(70, 160),
              J(176, 262, "O", "", "bleu"), J(150, 100, "O", "", "bleu"), J(104, 226, "O", "", "bleu"), J(80, 140, "O", "", "bleu"),
              L("patin", [[180, 258], [160, 272]], "bleu"),
              T(110, 40, "Le haut du cercle :\nl'attaquant presse vers le bas,\nplus bas, c'est le défenseur", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    /* ── Maniement et finition, au niveau intermédiaire ─────────── */

    ex({
      id: "cat_chaos_tete_haute",
      forme: "actif",
      nom: "Le chaos : tout le monde dans un espace qui rétrécit",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Manier le palet la tête levée parce qu'on n'a pas le choix : l'espace est plein de joueurs et d'obstacles, et il rétrécit.",
      description:
        "Tous les joueurs, chacun avec un palet, dans une zone. Ils patinent dans tous les sens en maniant, sans jamais toucher un autre joueur ni perdre leur palet. Au bout d'une minute, le coach réduit l'espace : on joue entre la ligne de but et le haut des cercles, puis dans la moitié de la zone.\n\nDeuxième temps : chacun pose ses gants sur la glace, là où il est ; ils deviennent des obstacles à contourner. Troisième temps : au coup de sifflet, le coach lève un nombre de doigts, et chacun l'annonce à voix haute sans cesser de manier. Trente secondes d'effort, trente de récupération.",
      points_cles: ["Le regard au loin, le palet senti dans la palette", "Les mains souples, écartées d'une largeur de main ou deux", "Des petits pas rapides pour changer de direction"],
      corrections: ["Le joueur regarde son palet et percute un autre → le coach multiplie les signaux de doigts", "On ralentit jusqu'à l'arrêt quand l'espace rétrécit → les pieds bougent toujours", "Le palet s'éloigne de la palette → des touches plus courtes, plus près du corps"],
      techniques: ["TS.M 1"],
      materiel: "1 palet par joueur",
      variantes: "Plus simple : la moitié du groupe seulement dans l'espace, l'autre attend. Plus dur : deux joueurs sans palet tentent de prendre ceux des autres.",
      schema: {
        vue: "moitie",
        nomPhase: "Tous dans la zone",
        objets: [
          J(60, 60), P(68, 66), J(130, 90), P(138, 94), J(90, 140), P(98, 146), J(160, 170), P(168, 174), J(70, 230), P(78, 234), J(140, 250), P(148, 254), J(190, 110), P(198, 114), J(200, 230), P(208, 234),
          L("conduite", [[68, 66], [100, 50]]), L("conduite", [[98, 146], [80, 180]]), L("conduite", [[168, 174], [200, 190]]),
          J(230, 24, "C"),
        ],
        suite: [
          {
            nom: "Moitié de zone, gants au sol",
            objets: [
              K(80, 120), K(120, 180), K(100, 250), K(150, 130), K(60, 200),
              J(70, 150), P(78, 154), J(110, 210), P(118, 214), J(140, 160), P(148, 164), J(90, 270), P(98, 274), J(130, 110), P(138, 114),
              L("libre", [[40, 100], [180, 100]], "orange"),
              T(60, 40, "L'espace se réduit,\nles gants deviennent\ndes obstacles", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_feinte_tete_epaule",
      forme: "vagues",
      nom: "La feinte de la tête et de l'épaule",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire bouger un défenseur avec le haut du corps avant de partir de l'autre côté avec le palet.",
      description:
        "D'abord sans adversaire : chaque joueur conduit vers un plot, montre d'un mouvement franc de la tête et de l'épaule qu'il va à gauche, puis tire le palet de l'autre côté et accélère à droite. Puis l'inverse. Le palet ne bouge pas pendant la feinte : seuls la tête et l'épaule partent.\n\nEnsuite face à un défenseur qui recule, crosse au sol : il ne touche le porteur qu'avec la crosse et doit réagir à ce qu'il voit. Le porteur feinte au moment où le défenseur est à deux longueurs de crosse, passe et va tirer. Le défenseur gagne un point s'il touche le palet.",
      points_cles: ["La feinte doit être crue : tête et épaule bougent vraiment", "Le palet reste au milieu pendant la feinte, puis part d'un coup", "Accélérer juste après : la feinte ne sert à rien sans changement de vitesse"],
      corrections: ["Le palet part avec la feinte → il reste immobile tant que la tête bouge", "La feinte est trop loin du défenseur → à deux longueurs de crosse", "Le joueur ralentit après la feinte → trois poussées fortes juste après"],
      materiel: "10 palets\n4 plots",
      variantes: "Plus simple : feinte face à un plot, au pas. Plus dur : deux feintes de suite, la seconde dans l'autre sens.",
      schema: {
        vue: "moitie",
        nomPhase: "Face au plot",
        objets: [
          G1(), J(270, 150), P(262, 154), K(190, 150),
          L("conduite", [[260, 154], [214, 152]]), L("patin", [[208, 146], [198, 124]]), L("conduite", [[206, 160], [180, 188], [140, 176]]),
          T(90, 40, "Montrer un côté,\npartir de l'autre", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Face au défenseur",
            objets: [
              G1(), J(270, 150), P(262, 154), J(180, 150, "O", "", "bleu"),
              L("arriere", [[176, 150], [150, 150]], "bleu"), L("conduite", [[260, 154], [206, 150], [194, 176], [140, 190], [96, 166]]),
              L("tir", [[94, 162], [52, 154]], "rouge"),
              T(90, 40, "Feinter à deux longueurs\nde crosse, puis accélérer", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_changer_de_rythme",
      forme: "vagues",
      nom: "Changer de rythme : ralentir pour faire venir, accélérer pour passer",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Utiliser la vitesse comme une feinte : un porteur qui ralentit attire le défenseur, et le dépasse quand il repart.",
      description:
        "Le porteur part de la ligne rouge et arrive sur un défenseur qui recule. À la ligne bleue, il ralentit nettement, palet protégé : le défenseur, qui reculait à sa vitesse, ralentit aussi ou s'avance. Au moment où le défenseur s'arrête ou s'engage, le porteur repart d'un coup, à l'extérieur, en trois poussées fortes, et va au but.\n\nD'abord, le défenseur joue le jeu à vitesse réduite. Ensuite, vrai duel : le porteur a dix secondes pour tirer. Le coach regarde surtout la différence de vitesse entre le ralenti et la relance.",
      points_cles: ["Ralentir pour de vrai : le défenseur doit le voir", "Le palet loin du défenseur pendant le ralenti", "Repartir avec les premières poussées les plus fortes, le corps bas"],
      corrections: ["Le porteur ralentit à peine → il doit presque s'arrêter", "La relance se fait au milieu, droit sur le défenseur → à l'extérieur", "Le joueur regarde son palet au moment de repartir → les yeux sur le défenseur"],
      materiel: "10 palets",
      variantes: "Plus simple : face à un plot qui représente le défenseur. Plus dur : un second attaquant arrive en retard ; le porteur peut ralentir pour l'attendre et le servir.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(290, 220), P(282, 224), J(200, 200, "O", "", "bleu"),
          L("conduite", [[280, 224], [236, 220]]), L("freinage", [[236, 220], [222, 218]]),
          L("acceleration", [[220, 226], [196, 254], [150, 256], [100, 210]]),
          L("arriere", [[196, 200], [180, 200]], "bleu"),
          T(90, 40, "Ralentir à la bleue,\nrepartir à l'extérieur", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_lire_la_crosse",
      forme: "vagues",
      nom: "Lire la crosse du défenseur, passer de l'autre côté",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Regarder le défenseur plutôt que son palet, et passer là où sa crosse n'est pas.",
      description:
        "Un porteur à la ligne rouge, le coach ou un joueur en défenseur immobile au haut des cercles, crosse tenue d'une main, à gauche ou à droite. Le porteur arrive en conduisant ; au dernier moment, le défenseur place sa crosse d'un côté. Le porteur passe de l'autre côté et va tirer.\n\nDeuxième temps : le défenseur peut aussi fermer avec sa crosse au milieu, devant lui ; le porteur passe alors le palet d'un côté et son corps de l'autre, s'il le peut, ou fait un tour sur lui-même pour repartir. Troisième temps : le défenseur recule et tente de toucher le palet.",
      points_cles: ["Regarder la crosse, pas son palet", "Décider tard, à deux longueurs de crosse", "Passer le palet loin de la crosse, le corps entre les deux"],
      corrections: ["Le porteur choisit son côté avant de voir la crosse → il attend le signal du défenseur", "Il passe trop près de la crosse → un pas de côté de plus", "Il s'arrête pour lire → il lit en patinant"],
      materiel: "10 palets",
      variantes: "Plus simple : le défenseur montre son côté très tôt. Plus dur : il bouge sa crosse deux fois de suite.",
      schema: {
        vue: "moitie",
        nomPhase: "Crosse à gauche",
        objets: [
          G1(), J(290, 150), P(282, 154), J(170, 150, "O", "", "bleu"),
          L("libre", [[166, 156], [160, 178]], "bleu"), L("conduite", [[280, 154], [210, 150], [190, 120], [140, 112], [100, 136]]),
          L("tir", [[98, 140], [52, 152]], "rouge"),
          T(90, 260, "Passer du côté\noù la crosse n'est pas", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Crosse au milieu",
            objets: [
              G1(), J(290, 150), J(170, 150, "O", "", "bleu"), P(150, 196),
              L("libre", [[176, 144], [184, 150]], "bleu"),
              L("conduite", [[280, 150], [200, 154], [168, 196], [150, 196]]), L("patin", [[200, 150], [176, 116], [140, 140], [146, 188]]),
              T(90, 260, "Le palet d'un côté,\nle corps de l'autre", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_recevoir_dos_au_jeu",
      forme: "vagues",
      nom: "Recevoir dos au jeu et se retourner du bon côté",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Regarder par-dessus l'épaule avant de recevoir, pour se retourner du côté où il n'y a pas de pression.",
      description:
        "Un passeur à la pointe avec les palets, un receveur au bas du cercle, face au passeur et dos au but, un défenseur derrière lui à distance de crosse. Avant que le passeur ne passe, le receveur jette un coup d'œil par-dessus chaque épaule. Le défenseur se place d'un côté au dernier moment.\n\nLe receveur contrôle le palet et pivote du côté opposé au défenseur, en gardant le palet loin de lui, puis va au but. Si le défenseur se met juste derrière lui, il protège, le dos contre lui, et remet au passeur. Trois passages, puis rotation.",
      points_cles: ["Deux coups d'œil avant la passe, un par épaule", "Pivoter du côté libre, le palet sur la palette la plus éloignée", "Si les deux côtés sont fermés, protéger et remettre"],
      corrections: ["Le receveur regarde seulement le palet qui arrive → il regarde derrière lui avant", "Il pivote du côté du défenseur → il pivote loin de lui", "Il force le tour quand le défenseur est collé → il remet"],
      techniques: ["TS.P 7"],
      materiel: "15 palets",
      variantes: "Plus simple : le défenseur annonce son côté. Plus dur : le défenseur peut changer de côté pendant la passe.",
      schema: {
        vue: "moitie",
        nomPhase: "Regarder, recevoir",
        objets: [
          G1(), J(215, 200, "X", "P"), P(209, 204), J(140, 256), J(116, 246, "O", "", "bleu"),
          L("passe", [[208, 208], [148, 252]], "rouge"),
          T(60, 40, "Un coup d'œil par-dessus\nchaque épaule avant la passe", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Se retourner du côté libre",
            objets: [
              G1(), J(215, 200, "X", "P"), J(140, 260), P(146, 266), J(118, 244, "O", "", "bleu"),
              L("pivot", [[146, 266], [130, 282]]), L("conduite", [[128, 282], [80, 278], [64, 230], [72, 192]]),
              L("tir", [[72, 188], [52, 158]], "rouge"),
              T(60, 40, "Le défenseur est à l'intérieur :\nse retourner côté bande", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_feinte_de_tir",
      forme: "vagues",
      nom: "Armer le tir, puis contourner le gardien",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire descendre le gardien avec une feinte de tir crédible, puis déplacer le palet latéralement avant de finir.",
      description:
        "Un joueur part avec un palet du haut du cercle, le gardien dans sa cage. Arrivé au haut de l'enclave, il arme un tir du poignet, palette fermée, regard vers un coin de la cage, sans lâcher le palet. Le gardien réagit. Le joueur tire alors le palet d'un coup de son coup droit à son revers, latéralement, et finit du revers ou en ramenant sur le coup droit.\n\nVariante de lecture : si le gardien ne bouge pas, le joueur tire vraiment. Le coach demande au gardien de jouer franc, pour que la feinte ne soit récompensée que si elle est crédible.",
      points_cles: ["La feinte ressemble au vrai tir : même posture, même regard", "Le déplacement du palet est large, plus large que les jambières", "Si le gardien ne bouge pas, on tire"],
      corrections: ["La feinte est faite de loin → au haut de l'enclave, pas avant", "Le joueur feinte en regardant son palet → il regarde le coin de la cage", "Après la feinte, le joueur s'approche trop → il garde une distance de crosse"],
      materiel: "15 palets",
      variantes: "Plus simple : sans gardien, palet à placer dans la cage vide après la feinte. Plus dur : un défenseur arrive dans le dos et force à décider vite.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(170, 100), P(162, 104),
          L("conduite", [[162, 106], [120, 132]]), L("libre", [[118, 136], [100, 166]]),
          L("tir", [[100, 168], [52, 160]], "rouge"),
          T(150, 200, "Armer, faire descendre\nle gardien, déplacer\nle palet, finir", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_passe_en_retrait_et_tir",
      forme: "vagues",
      nom: "Le palet laissé en retrait, et le tir de celui qui arrive",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Tirer sur un palet laissé derrière soi par un partenaire, en arrivant lancé et sans casser son élan.",
      description:
        "Deux joueurs partent de la ligne rouge, l'un avec le palet. Le porteur conduit vers le haut du cercle, ralentit un peu et laisse le palet mort derrière lui, sur la glace, puis va au but pour gêner le gardien et prendre le rebond. Son partenaire, qui le suivait à deux longueurs, arrive sur le palet et tire du poignet sans s'arrêter.\n\nDouble retrait : le premier laisse au deuxième, qui conduit à son tour vers l'autre cercle et laisse au troisième. Le dernier tire. On alterne les côtés et l'ordre.",
      points_cles: ["Le palet laissé est un palet arrêté, pas poussé vers l'arrière", "Celui qui arrive annonce « laisse ! »", "Le porteur file au but tout de suite après avoir laissé"],
      corrections: ["Le palet roule vers l'arrière et échappe au tireur → le porteur le pose et l'arrête", "Le tireur arrive à la même hauteur → il garde deux longueurs de retard", "Le tireur s'arrête pour viser → il tire dans l'élan"],
      materiel: "15 palets",
      variantes: "Plus simple : le palet est laissé à l'arrêt, le tireur part de deux mètres. Plus dur : un défenseur recule devant les deux ; le porteur décide de laisser ou de garder.",
      schema: {
        vue: "moitie",
        nomPhase: "Un retrait",
        objets: [
          G1(), J(200, 110), P(192, 114), J(250, 116),
          L("conduite", [[192, 114], [150, 112]]), L("patin", [[200, 106], [150, 104], [80, 138]]),
          L("patin", [[246, 116], [156, 118]]), L("tir", [[150, 118], [52, 152]], "rouge"),
          T(120, 250, "Le palet laissé mort,\ncelui qui arrive tire", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Double retrait",
            objets: [
              G1(), J(220, 90), P(212, 94), J(262, 100), J(272, 210),
              L("conduite", [[212, 94], [178, 96]]), L("patin", [[218, 84], [140, 76], [86, 120]]),
              L("patin", [[256, 100], [184, 100]]), L("conduite", [[178, 104], [170, 150], [162, 194]]),
              L("patin", [[266, 210], [168, 204]]), L("tir", [[162, 204], [52, 156]], "rouge"),
              T(120, 260, "Un cercle, l'autre,\npuis le tir", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_double_j",
      forme: "duo",
      nom: "Le double J : tourner autour du point, recevoir du défenseur",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Associer un attaquant et un défenseur : virage serré, passe du défenseur, tir dans l'élan, puis le défenseur tire à son tour.",
      description:
        "Un attaquant avec un palet et un défenseur, côte à côte à la ligne rouge. L'attaquant passe au défenseur, puis fait un virage serré autour du point de mise au jeu de la zone neutre. Le défenseur, pendant ce temps, recule et lui rend la passe à la sortie du virage. L'attaquant entre dans la zone et tire.\n\nDeuxième temps : après avoir reçu, l'attaquant part vers la bande, se retourne et rend le palet au défenseur qui a suivi jusqu'à la ligne bleue. Le défenseur tire, l'attaquant va devant la cage dévier ou reprendre le rebond. On change de côté et de rôles.",
      points_cles: ["Virage serré autour du point, sans perdre de vitesse", "Le défenseur passe devant l'attaquant, dans sa course", "Après le tir de la pointe, l'attaquant est devant la cage, crosse au sol"],
      corrections: ["Le virage est trop large → au ras du point, le corps penché vers l'intérieur", "Le défenseur passe dans les patins → devant la crosse, une longueur devant", "Le défenseur ne suit pas → il monte jusqu'à la ligne bleue pour recevoir"],
      techniques: ["TS.P 7"],
      materiel: "15 palets",
      variantes: "Plus simple : l'attaquant tire seul, le défenseur ne fait que la passe. Plus dur : un défenseur adverse attend dans la zone et ferme la route vers le but.",
      schema: {
        vue: "entiere",
        nomPhase: "Tourner, recevoir, tirer",
        objets: [
          G1(), J(300, 230), P(292, 234), J(300, 200, "D"),
          L("passe", [[294, 232], [300, 210]], "rouge"), L("patin", [[298, 236], [270, 232], [246, 236], [236, 222], [248, 208], [230, 190]]),
          L("arriere", [[300, 196], [330, 170]]), L("passe", [[328, 168], [240, 184]], "rouge"),
          L("patin", [[226, 186], [150, 170], [110, 160]]), L("tir", [[108, 160], [52, 152]], "rouge"),
          T(320, 290, "Le virage autour du point, la passe du défenseur", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Rendre au défenseur",
            objets: [
              G1(), J(150, 260), P(144, 262), J(226, 200, "D"), J(70, 170),
              L("passe", [[146, 256], [220, 204]], "rouge"), L("tir", [[222, 196], [52, 156]], "rouge"),
              L("patin", [[150, 252], [110, 210], [76, 176]]),
              T(320, 290, "L'attaquant rend, puis va devant la cage", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_sortir_du_coin_et_tirer",
      forme: "vagues",
      nom: "Sortir du coin face au but et tirer",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Partir de sous la ligne de but, remonter devant la cage en protégeant le palet, et tirer avant que le gardien ait fini son déplacement.",
      description:
        "Les joueurs dans le coin, le coach au bord de l'enclave avec les palets. Le coach passe dans le coin ; le joueur reçoit sous la ligne de but, puis remonte vers le devant de la cage en conduisant, le palet sur le côté éloigné du gardien. Il tire dès qu'il voit un espace, en général au premier poteau ou en revenant sur le second.\n\nAvec un défenseur : il suit le porteur depuis le coin, crosse au sol, et cherche à le pousser vers l'arrière de la cage. Le porteur protège avec son corps et ne remonte que s'il gagne l'intérieur. Le gardien travaille du même coup ses poussées de poteau à poteau.",
      points_cles: ["Remonter le plus près possible de la cage, l'épaule devant le défenseur", "Le palet du côté opposé au gardien", "Tirer tôt : chaque pas laisse au gardien le temps de se placer"],
      corrections: ["Le porteur remonte loin de la cage → au ras du poteau", "Il expose le palet au défenseur → le corps entre les deux", "Il attend d'être au milieu pour tirer → dès le premier espace"],
      materiel: "15 palets",
      variantes: "Plus simple : sans défenseur. Plus dur : le défenseur peut toucher le palet, et un second attaquant attend au second poteau pour une passe.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(150, 190, "C"), J(70, 270), J(98, 286, "O", "", "bleu"),
          L("passe", [[144, 196], [76, 262]], "rouge"), L("conduite", [[66, 266], [44, 230], [56, 196], [70, 180]]),
          L("tir", [[74, 178], [52, 158]], "rouge"), L("patin", [[94, 282], [60, 252]], "bleu"),
          T(120, 60, "Remonter au ras du poteau,\nle palet loin du gardien", "noir", "petit"),
        ],
      },
    }),

    /* ── Gardiens, au niveau intermédiaire ──────────────────────── */

    ex({
      id: "cat_gardien_harponnage",
      forme: "",
      nom: "Le gardien : le harponnage",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Enlever le palet au porteur qui arrive trop près, d'un coup de crosse tendu, puis revenir dans sa cage à temps pour le tir suivant.",
      description:
        "Le gardien dans sa cage, le coach au haut de l'enclave avec des palets, un joueur au point de mise au jeu. Le joueur conduit lentement vers la cage, palet devant lui, trop loin de son corps. Le gardien attend qu'il soit à portée, puis lance sa crosse vers le palet en tendant le bras de la main de la crosse, la palette à plat, sans avancer le corps. Il ramène aussitôt la crosse et revient sur son poteau ou au centre ; le coach tire dans la seconde.\n\nDeuxième temps : deux palets à la suite. Le premier est harponné debout ; le second, poussé par un autre joueur, est harponné en papillon, la crosse glissant sur la glace. Le gardien se relève et fait face au tir du coach.",
      points_cles: ["Le bras se tend d'un coup, le corps reste en place", "Harponner le palet, pas la crosse ni les patins du joueur", "Revenir en position avant le tir suivant : le harponnage n'est qu'un temps"],
      corrections: ["Le gardien part trop tôt, le joueur contourne → il attend que le palet soit à portée de crosse", "Il plonge tout le corps → seul le bras part", "Il reste au sol après le geste → il se relève avant de regarder le palet"],
      materiel: "15 palets",
      variantes: "Plus simple : le palet est immobile, le gardien le harponne depuis sa position. Plus dur : le joueur peut choisir de tirer avant d'être à portée ; le gardien doit lire s'il harponne ou s'il reste.",
      schema: {
        vue: "moitie",
        nomPhase: "Harponner, revenir",
        objets: [
          G1(), J(150, 160, "C"), J(100, 80), P(84, 100),
          L("conduite", [[100, 86], [86, 98]]), L("libre", [[58, 146], [80, 106]], "bleu"),
          L("tir", [[144, 160], [56, 152]], "rouge"),
          T(120, 230, "Harponner le palet,\nrevenir, arrêter le tir", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_glissade_papillon",
      forme: "",
      nom: "Le gardien : glisser en papillon d'un poteau à l'autre",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Se déplacer latéralement sans se relever : pousser sur une jambe depuis le papillon et arriver face au nouveau tireur.",
      description:
        "Sans tir d'abord. Le gardien est en papillon au poteau gauche. Il tourne la tête vers le poteau droit, lève la jambière droite pour pousser avec la carre du patin droit, et glisse sur la jambière gauche jusqu'au poteau droit, le haut du corps droit. Il s'arrête face au point visé, en papillon complet. Dix glissades, aller et retour.\n\nPuis avec deux tireurs, chacun au bas d'un cercle. Le premier tire bas ; le gardien arrête en papillon, puis le second reçoit une passe du premier et tire. Le gardien glisse en papillon, sans se relever, et arrête le second tir.",
      points_cles: ["La tête tourne en premier, le corps suit", "On pousse avec la carre intérieure du patin, jambière levée", "On arrive arrêté et face au tireur, pas en glissant au-delà"],
      corrections: ["Le gardien se relève pour se déplacer → il reste à genoux et pousse", "Il glisse trop loin → il freine en reposant la jambière qui a poussé", "Le haut du corps se penche → épaules à niveau, mains devant"],
      materiel: "10 palets",
      variantes: "Plus simple : glissades sans tir, sur un tiers de cage. Plus dur : le tireur peut garder le palet et tirer à nouveau du même côté.",
      schema: {
        vue: "moitie",
        nomPhase: "Sans tir",
        objets: [
          J(52, 138, "G"), L("glisse", [[52, 142], [52, 164]], "bleu"),
          T(90, 120, "La tête tourne d'abord,\nla carre pousse,\nla jambière glisse", "bleu", "petit"),
        ],
        suite: [
          {
            nom: "Deux tireurs",
            objets: [
              J(52, 150, "G"), J(108, 236), P(102, 230), J(108, 64),
              L("tir", [[100, 226], [56, 158]], "rouge"), L("passe", [[110, 228], [110, 72]], "rouge"),
              L("glisse", [[52, 150], [52, 140]], "bleu"), L("tir", [[106, 72], [56, 144]], "rouge"),
              T(140, 150, "Arrêter, glisser\nsans se relever,\narrêter", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_gardien_joueur_sort_du_coin",
      forme: "",
      nom: "Le gardien : le joueur qui sort du coin",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Tenir son poteau tant que le palet est sous la ligne de but, puis le quitter au bon moment pour faire face au joueur qui remonte devant la cage.",
      description:
        "Le coach passe un palet dans le coin à un joueur. Le gardien se place au poteau du côté du palet : jambière collée au poteau, pas de trou entre les deux, la crosse vers le palet. Le joueur remonte devant la cage en conduisant. Le gardien quitte son poteau au moment où le joueur passe la ligne de but, pousse et se retrouve face à lui, au bord du demi-cercle.\n\nLe joueur peut aussi faire le tour de la cage : le gardien suit le palet en passant d'un poteau à l'autre, sans s'éloigner de la ligne de but, et se scelle au poteau opposé. Une crosse posée en travers devant la cage limite l'espace du joueur au début.",
      points_cles: ["Au poteau, pas d'espace entre la jambière et le montant", "Quitter le poteau quand le palet passe la ligne de but, pas avant", "Arriver face au joueur, pas de côté"],
      corrections: ["Le gardien quitte son poteau trop tôt → le joueur tire au premier poteau", "Il reste collé quand le joueur est devant → il pousse et se replace face à lui", "Il perd le palet de vue en changeant de poteau → la tête tourne d'abord"],
      materiel: "15 palets\n1 crosse posée",
      variantes: "Plus simple : le joueur remonte au pas, sans tour de cage. Plus dur : un second joueur attend au second poteau ; le porteur peut passer.",
      schema: {
        vue: "moitie",
        nomPhase: "Tenir le poteau",
        objets: [
          J(48, 160, "G"), J(150, 220, "C"), J(70, 270), P(76, 264),
          L("passe", [[144, 222], [78, 262]], "rouge"), L("conduite", [[68, 266], [46, 226], [60, 194], [76, 178]]),
          T(100, 60, "Au poteau tant que le palet\nest sous la ligne de but", "bleu", "petit"),
        ],
        suite: [
          {
            nom: "Lui faire face",
            objets: [
              J(56, 168, "G"), J(80, 182), P(86, 178),
              L("glisse", [[48, 160], [56, 168]], "bleu"), L("tir", [[84, 176], [52, 152]], "rouge"),
              T(100, 60, "Pousser et se placer\nface au joueur", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_gardien_trois_menaces",
      forme: "",
      nom: "Le gardien : de loin, de l'enclave, puis devant la cage",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Enchaîner trois situations qui demandent trois placements : le tir de loin, le tir de l'enclave, puis la déviation ou le rebond devant la cage.",
      description:
        "Trois joueurs dans le coin de la zone neutre. Le premier tourne dans la zone neutre, entre et tire de la ligne bleue, puis va se placer à côté de la cage. Le deuxième fait le même tour et tire du haut de l'enclave, puis va devant la cage. Le troisième arrive, et choisit : il tire, pour que les deux autres dévient ou reprennent, ou il passe à l'un d'eux.\n\nLe gardien sort à la rencontre du tir de loin, recule pour le tir de l'enclave, puis cherche le palet à travers les joueurs devant lui. Trois séquences de chaque côté. Les joueurs devant la cage ne touchent pas le gardien.",
      points_cles: ["Sortir pour le tir de loin, reculer quand le tireur se rapproche", "Contrôler chaque rebond : un rebond laissé devient le tir suivant", "Chercher le palet à travers l'écran, du côté où il est visible"],
      corrections: ["Le gardien reste à la même profondeur pour les trois tirs → il ajuste à chaque tireur", "Il se baisse derrière l'écran → il regarde autour, pas à travers", "Il se fige sur le troisième porteur → il garde un œil sur les deux joueurs devant"],
      materiel: "20 palets",
      variantes: "Plus simple : deux tirs seulement, sans joueur devant la cage. Plus dur : un défenseur dégage les joueurs devant la cage sans les charger.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(210, 260), P(204, 256), J(150, 150), J(110, 260),
          L("tir", [[204, 252], [56, 156]], "rouge"), L("tir", [[146, 150], [56, 150]], "rouge"),
          L("patin", [[200, 256], [100, 220], [50, 190]]), L("patin", [[150, 156], [80, 160]]),
          T(130, 40, "1. de loin  2. de l'enclave\n3. tir ou passe au but", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_cercle_des_gestes",
      forme: "",
      nom: "Le gardien : le tour du cercle, un geste par station",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Enchaîner déplacements et arrêts : un geste technique entre chaque tir, sans perdre la position de base.",
      description:
        "Le coach au centre d'un cercle de mise au jeu avec des palets, le gardien à l'extérieur du cercle, au premier de quatre plots répartis autour. Le coach tire, le gardien arrête. Puis le gardien rejoint le plot suivant en faisant le geste annoncé : pas chassés, glissade en papillon, harponnage, poussées latérales, se coucher et se relever. Au plot suivant, il se remet en position de base et le coach tire.\n\nUn tour complet, puis l'autre sens. Le coach annonce le geste à chaque fois, pour que le gardien ne sache pas à l'avance.",
      points_cles: ["Chaque geste se fait proprement, même en se déplaçant", "Être en position de base, immobile, au moment du tir", "La tête suit le palet du coach à chaque station"],
      corrections: ["Le gardien bâcle le geste pour arriver vite → le coach attend qu'il soit en place", "Il arrive de côté → il se tourne face au coach avant le tir", "Il se fatigue et se relève lentement → tour plus court, repos plus long"],
      materiel: "4 plots\n15 palets",
      variantes: "Plus simple : deux stations seulement. Plus dur : deux tirs par station, le second sur le rebond.",
      schema: {
        vue: "moitie",
        objets: [
          J(100, 220, "C"), P(108, 214), K(52, 220), K(100, 170), K(148, 220), K(100, 268),
          J(52, 232, "G"),
          L("tir", [[96, 222], [60, 230]], "rouge"), L("glisse", [[56, 216], [90, 172]], "bleu"),
          L("patin", [[110, 172], [146, 210]], "bleu"),
          T(60, 60, "Arrêt, geste annoncé,\nstation suivante", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_parle_a_ses_defenseurs",
      forme: "",
      nom: "Le gardien parle à ses défenseurs",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire du gardien celui qui voit tout : sur un palet envoyé dans la zone, il dit au défenseur ce qu'il fait du palet.",
      description:
        "Un défenseur part de la ligne bleue, le coach envoie des palets le long de la bande dans la zone. Le gardien annonce au défenseur, avant qu'il n'arrive sur le palet, un des trois mots convenus : « bande », s'il faut remonter le palet le long de la bande ; « derrière », s'il faut faire le tour de la cage ; « laisse », quand le gardien arrête lui-même le palet derrière la cage pour le laisser au défenseur.\n\nAvec un attaquant qui part en même temps que le défenseur, le gardien choisit en fonction de l'attaquant : s'il arrive du côté de la bande, « derrière ». Le défenseur exécute sans se retourner. On change de défenseur à chaque palet.",
      points_cles: ["Un mot, fort, avant que le défenseur n'arrive", "Le gardien regarde l'attaquant, pas seulement le palet", "Quand le gardien arrête le palet derrière la cage, il le laisse à plat, pas contre la bande"],
      corrections: ["Le gardien parle trop tard → il annonce dès que le palet part", "Il dit une phrase → un seul mot", "Le défenseur se retourne pour vérifier → il fait confiance et exécute"],
      materiel: "20 palets",
      variantes: "Plus simple : sans attaquant, le gardien choisit librement. Plus dur : deux défenseurs, et le gardien dit aussi qui va au palet.",
      schema: {
        vue: "moitie",
        nomPhase: "« Derrière »",
        objets: [
          G1(), J(240, 280, "C"), J(205, 230, "D"), J(220, 270, "X"),
          L("passe", [[236, 284], [120, 296], [50, 282], [26, 220]], "rouge"), L("patin", [[200, 230], [100, 260], [56, 260]]),
          L("patin", [[216, 274], [150, 290]]),
          T(80, 40, "Le gardien annonce\nun seul mot", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_tir_ou_passe",
      forme: "",
      nom: "Le gardien : tire-t-il ou passe-t-il ?",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Respecter le porteur sans s'y figer : jouer son tir, mais être prêt à traverser si la passe part.",
      description:
        "Deux attaquants partent de la ligne bleue, un défenseur entre eux qui ne fait que couper la passe s'il peut. Le porteur arrive par un côté, l'autre attaquant file au second poteau. Le porteur choisit : tirer ou passer.\n\nLe gardien se place face au porteur, à la bonne profondeur. Il regarde le porteur, puis l'autre attaquant d'un coup d'œil. Si le porteur tire, il arrête. S'il passe, le gardien pousse ou glisse vers le second poteau. Le coach demande au porteur de varier ses choix, pour que le gardien ne puisse pas deviner.",
      points_cles: ["Le porteur d'abord : c'est lui qui peut tirer maintenant", "Un coup d'œil sur l'autre attaquant avant qu'il n'arrive", "Quand la passe part, la tête et le corps partent ensemble"],
      corrections: ["Le gardien triche vers le second poteau → le porteur tire au premier", "Il reste figé quand la passe part → il pousse tout de suite", "Il sort trop loin et ne peut plus traverser → il reste plus près de sa ligne quand deux attaquants arrivent"],
      materiel: "15 palets",
      variantes: "Plus simple : sans défenseur, le porteur annonce « tir » ou « passe » au dernier moment. Plus dur : trois attaquants, le troisième arrive en retard au haut de l'enclave.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(150, 230), P(144, 226), J(150, 90), J(140, 160, "O", "", "bleu"),
          L("conduite", [[144, 226], [110, 210]]), L("patin", [[146, 92], [90, 120], [66, 132]]),
          L("tir", [[106, 206], [56, 158]], "rouge"), L("passe", [[106, 206], [72, 138]], "rouge"),
          T(140, 280, "Tir, ou passe au second poteau", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_rebond_selon_le_temps",
      forme: "",
      nom: "Le gardien : après l'arrêt, se relever ou glisser",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Choisir, après un premier arrêt, entre se relever et glisser à genoux selon le temps que laisse le second tireur.",
      description:
        "Le coach tire du haut de l'enclave ; un second joueur, au bas d'un cercle, attend avec un palet. Le coach annonce un temps avant le tir : « loin » ou « près ». « Loin » : le second joueur conduit deux secondes avant de tirer ; le gardien, après le premier arrêt, se relève et se replace en position de base face à lui. « Près » : il tire tout de suite ; le gardien reste à genoux et glisse en papillon pour lui faire face.\n\nEnsuite, le coach n'annonce plus rien : le second joueur choisit, et le gardien lit le temps qu'il a.",
      points_cles: ["Si on a le temps, se relever : debout, on couvre mieux et on bouge mieux", "Si on n'a pas le temps, glisser à genoux, face au tireur", "Toujours retrouver le palet des yeux avant de bouger"],
      corrections: ["Le gardien se relève même quand le tir part tout de suite → il glisse", "Il reste à genoux alors que le tireur conduit → il se relève", "Il bouge sans savoir où est le palet → la tête d'abord"],
      materiel: "15 palets",
      variantes: "Plus simple : toujours le même ordre, « loin » puis « près ». Plus dur : le second joueur peut passer à un troisième au second poteau.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(160, 150, "C"), J(110, 240), P(104, 234),
          L("tir", [[154, 150], [56, 150]], "rouge"), L("conduite", [[110, 234], [96, 206]]),
          L("tir", [[94, 202], [56, 156]], "rouge"),
          T(120, 50, "« Loin » : se relever\n« Près » : glisser à genoux", "bleu", "petit"),
        ],
      },
    }),

    /* ── Jeux réduits à règle, et jeux de gardiens ──────────────── */

    ex({
      id: "cat_marquer_contre_la_bande",
      forme: "",
      nom: "Marquer contre la bande",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Garder le palet en équipe et se démarquer, sans tir : on marque en venant plaquer le palet contre la bande adverse, après trois passes.",
      description:
        "En zone neutre, deux équipes de trois à cinq joueurs, sans gardien. Chaque équipe défend une des deux bandes latérales, entre les lignes bleues. Pour marquer, une équipe doit d'abord réussir trois passes de suite, puis un joueur vient bloquer le palet contre la bande adverse, la palette dessus. Le tir est interdit.\n\nComme on ne peut pas tirer, il faut porter le palet jusqu'à la bande : le porteur cherche l'espace, ses partenaires se montrent, les défenseurs ferment les couloirs. Présences de quarante secondes ; un nouveau palet est lancé dès que le précédent sort.",
      points_cles: ["Les trois passes d'abord : on se démarque avant de foncer", "Celui qui reçoit se tourne déjà vers la bande adverse", "En défense, se placer entre le porteur et sa bande"],
      corrections: ["Tout le monde suit le palet → un joueur reste large, un autre en retrait", "Le porteur fonce seul vers la bande → il compte les passes et cherche un partenaire", "Les défenseurs attendent contre leur bande → ils sortent sur le porteur"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : deux passes suffisent. Plus dur : un joueur neutre joue avec l'équipe qui a le palet, mais ne peut pas marquer.",
      schema: {
        vue: "entiere",
        objets: [
          J(260, 120), P(266, 124), J(320, 80), J(340, 180), J(300, 160, "O", "", "bleu"), J(280, 60, "O", "", "bleu"), J(350, 120, "O", "", "bleu"),
          L("passe", [[268, 118], [316, 86]], "rouge"), L("passe", [[324, 88], [336, 174]], "rouge"), L("conduite", [[344, 186], [350, 240], [340, 290]]),
          L("libre", [[232, 296], [368, 296]], "rouge"), L("libre", [[232, 4], [368, 4]], "bleu"),
          T(380, 150, "Trois passes, puis\nle palet bloqué\ncontre la bande adverse", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_seule_la_deviation_compte",
      forme: "",
      nom: "Seule la déviation compte",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Aller devant la cage et y rester, crosse au sol : un but ne compte que s'il est dévié par un joueur devant la cage.",
      description:
        "Deux contre deux devant une cage, avec un gardien. Chaque équipe a en plus un joueur à la ligne bleue. Quand une équipe récupère le palet, elle le donne à son joueur de la bleue, qui attend qu'un partenaire soit devant la cage avant de tirer bas. Le but ne compte que s'il est dévié. Les deux joueurs adverses cherchent à dégager devant la cage et à récupérer le palet pour le donner à leur propre pointe.\n\nL'équipe qui marque garde le palet. Présences de quarante secondes. Les joueurs changent de côté selon la pointe qui a le palet : on défend, on attaque, sans arrêt.",
      points_cles: ["Devant la cage, la palette au sol, face au tireur", "Le tir de la pointe est bas, vers la crosse, pas vers la lucarne", "Le défenseur se place côté crosse de l'attaquant, pas devant le gardien"],
      corrections: ["La pointe tire sans attendre → elle attend qu'un partenaire soit placé", "L'attaquant devant la cage tourne le dos au tir → il se place de côté, la palette vers le tireur", "Le défenseur masque son gardien → il joue sur la crosse"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : un contre un devant la cage, la pointe passe toujours à la même équipe. Plus dur : les rebonds comptent aussi, s'ils sont repris en une touche.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(205, 230), P(200, 226), J(205, 70, "O", "", "bleu"), J(76, 168), J(90, 140), J(70, 140, "O", "", "bleu"), J(94, 176, "O", "", "bleu"),
          L("tir", [[198, 222], [82, 170]], "rouge"), L("tir", [[78, 166], [56, 156]], "rouge"),
          T(120, 40, "Le tir bas de la pointe,\ndévié devant la cage", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_un_contre_un_par_le_plot",
      forme: "duo",
      nom: "Un contre un : passer par le plot avant de marquer",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Attaquer un défenseur avec une contrainte : contourner un plot avant de pouvoir tirer, ce qui oblige à protéger le palet et à changer de direction.",
      description:
        "Quatre plots dans la zone, une cage sans gardien. Les attaquants alignés à la ligne bleue avec un palet, les défenseurs face à eux, à trois mètres. Au signal, chaque attaquant doit contourner un plot, n'importe lequel, avant de pouvoir tirer dans la cage vide ; le défenseur cherche à prendre le palet ou à fermer le chemin.\n\nLe premier but marque un point. On joue jusqu'à trois points pour un attaquant, puis les rôles s'échangent. Le défenseur qui récupère le palet peut marquer à son tour, après avoir contourné un plot.",
      points_cles: ["Choisir le plot le plus loin du défenseur", "Contourner le plot en gardant le corps entre le palet et le défenseur", "Le défenseur garde sa distance et coupe le chemin vers le plot"],
      corrections: ["L'attaquant fonce vers la cage → le but ne compte pas, plot d'abord", "Il contourne le plot loin de lui → au ras, le palet du côté opposé au défenseur", "Le défenseur se jette sur le palet → il reste entre le porteur et la cage"],
      materiel: "4 plots\n10 palets\n1 cage",
      variantes: "Plus simple : le défenseur part deux secondes après l'attaquant. Plus dur : deux plots à contourner, dans un ordre imposé par le coach.",
      schema: {
        vue: "moitie",
        objets: [
          K(100, 80), K(100, 220), K(170, 110), K(170, 190),
          J(214, 150), P(208, 154), J(190, 150, "O", "", "bleu"),
          L("conduite", [[208, 154], [190, 196], [164, 204], [160, 186]]), L("conduite", [[160, 186], [110, 170], [70, 156]]),
          L("tir", [[70, 156], [42, 150]], "rouge"),
          T(120, 270, "Un plot d'abord,\npuis la cage vide", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_relais_qui_grossit",
      forme: "relais",
      nom: "Le relais qui grossit : un, puis deux, puis trois",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Finir sous la fatigue et en nombre croissant : seul d'abord, puis à deux, puis à trois, sans que le suivant puisse partir avant le but.",
      description:
        "Deux cages face à face en zone neutre, un gardien dans chacune, deux équipes le long des bandes. Le premier joueur de chaque équipe part sur la cage adverse avec un palet et tire jusqu'à ce qu'il marque. Quand il est revenu dans sa file, les deux suivants partent ensemble ; quand l'un d'eux a marqué et qu'ils sont revenus, trois joueurs partent ensemble.\n\nAprès trois, on recommence à un. La première équipe dont tous les joueurs sont passés et qui a marqué gagne. Le gardien qui arrête relance le palet où il veut.",
      points_cles: ["À deux et à trois, un porteur, un au but, un en retrait", "Le joueur qui revient touche la file avant que les suivants partent", "Le gardien relance loin, pour que l'attaquant patine"],
      corrections: ["À trois, tout le monde va au palet → un seul porteur, les autres se placent", "Le joueur revient en roue libre → le relais se joue aussi au retour", "On tire de loin pour aller vite → on va chercher un tir de l'enclave"],
      materiel: "2 cages\n20 palets\n2 gardiens",
      variantes: "Plus simple : on reste à un et à deux. Plus dur : un défenseur de l'autre équipe défend à chaque passage.",
      schema: {
        vue: "entiere",
        objets: [
          CG(220, 150, "droite"), CG(380, 150, "gauche"), J(232, 150, "G", "", "bleu"), J(368, 150, "G"),
          J(300, 30), J(316, 30), J(332, 30), J(300, 270), J(316, 270), J(332, 270),
          J(280, 60), P(286, 64), L("conduite", [[286, 66], [300, 100], [250, 140]]), L("tir", [[248, 142], [232, 150]], "rouge"),
          J(310, 236), J(330, 236), L("patin", [[312, 232], [350, 190]]), L("patin", [[332, 232], [370, 196]]),
          T(130, 40, "1, puis 2, puis 3", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_un_reste_derriere",
      forme: "",
      nom: "Trois contre trois : un reste toujours derrière",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Décider à trois qui reste en couverture : un joueur de chaque équipe ne passe jamais la ligne rouge, et ce sont les joueurs qui choisissent lequel.",
      description:
        "Trois contre trois sur toute la glace, deux gardiens. Règle : chaque équipe doit toujours avoir un joueur dans sa moitié de glace. En attaque, on joue donc à deux contre trois ; en défense, on attend avec un joueur qui couvre pendant que les deux autres reviennent. Le coach ne désigne personne : ce sont les joueurs qui se parlent et qui changent de rôle selon le jeu.\n\nPrésences de quarante secondes. Si une équipe attaque à trois, le but ne compte pas et le palet passe à l'autre équipe.",
      points_cles: ["Le joueur le plus proche de sa cage reste, pas toujours le même", "Le dire à voix haute : « je reste »", "Celui qui reste joue en appui des attaquants, à la ligne rouge"],
      corrections: ["Tout le monde attaque → le coach arrête et rend le palet à l'autre équipe", "Toujours le même reste derrière → le rôle passe à celui qui est le plus bas", "Celui qui reste regarde le jeu → il se place pour recevoir une passe de retour"],
      materiel: "15 palets\nChasubles\n2 cages",
      variantes: "Plus simple : le joueur qui reste est désigné par une chasuble. Plus dur : quatre contre quatre, deux restent derrière.",
      schema: {
        vue: "entiere",
        objets: [
          G1(), G2(), J(400, 120), P(406, 124), J(440, 200), J(290, 150), J(470, 110, "O", "", "bleu"), J(470, 190, "O", "", "bleu"), J(330, 220, "O", "", "bleu"),
          L("conduite", [[406, 126], [450, 140]]), L("libre", [[300, 10], [300, 290]], "rouge"),
          T(140, 30, "Toujours un joueur de chaque équipe\ndans sa moitié de glace", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_joueur_a_activer",
      forme: "",
      nom: "Deux contre deux, et le troisième qui entre quand on le sert",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Créer le surnombre en servant le partenaire posté : il n'entre dans le jeu qu'en recevant le palet, et ressort dès qu'on le perd.",
      description:
        "Deux contre deux dans une zone, un gardien. Chaque équipe a un joueur posté au haut d'un cercle, immobile. L'équipe qui a le palet peut le servir : il entre alors dans le jeu et c'est trois contre deux. Dès que le palet est perdu, il doit revenir à son point de départ, et l'autre équipe peut à son tour servir son propre joueur posté.\n\nPrésences de quarante secondes, le coach relance un palet dès que le précédent sort ou entre. Les joueurs postés changent à chaque présence.",
      points_cles: ["Servir le joueur posté le plus tôt possible : c'est le surnombre", "Celui qui entre attaque tout de suite, il ne garde pas le palet", "Au moment de la perte, le joueur entré revient vite à son poste"],
      corrections: ["On oublie le joueur posté → le coach compte les passes qu'il reçoit", "Le joueur entré reste dans le jeu après la perte → il revient, sinon le but adverse compte double", "Les défenseurs suivent le joueur posté → ils restent sur les porteurs"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : le joueur posté peut tirer directement, sans entrer. Plus dur : trois contre trois, les postés à la ligne bleue.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(150, 120), P(144, 124), J(90, 220), J(110, 160, "O", "", "bleu"), J(70, 200, "O", "", "bleu"),
          J(100, 30), J(100, 268, "O", "", "bleu"),
          L("passe", [[146, 118], [106, 38]], "rouge"), L("conduite", [[100, 40], [80, 90], [70, 120]]),
          T(150, 260, "Le joueur posté entre\nquand on le sert", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_recuperer_passer_attaquer",
      forme: "",
      nom: "Récupérer, réussir une passe, puis attaquer à trois",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Ne passer à l'attaque qu'après avoir vraiment gagné le palet : une récupération, une passe réussie dans sa zone, puis le surnombre vers l'autre cage.",
      description:
        "Deux contre deux dans chaque zone, deux gardiens. Le coach envoie un palet dans une zone. L'équipe qui défend cherche à le récupérer ; si elle y arrive, elle doit réussir une passe dans sa zone. Le joueur qui reçoit peut alors sortir le palet ou servir un partenaire de l'autre zone, et suivre : l'attaque se joue à trois contre deux dans l'autre zone.\n\nTant que la passe n'a pas été réussie, pas d'attaque : les attaquants restent en échec avant. Quand l'attaque est finie, chacun reprend sa zone et le coach relance.",
      points_cles: ["Récupérer, puis lever la tête avant la première passe", "Le partenaire se montre tout de suite pour la passe", "Celui qui sort suit le jeu : c'est lui qui fait le troisième"],
      corrections: ["Le joueur qui récupère part seul → la passe d'abord", "Le soutien reste collé à la cage → il s'écarte vers la bande", "Le troisième arrive trop tard → il part dès que la passe est faite"],
      materiel: "15 palets\nChasubles\n2 cages",
      variantes: "Plus simple : la passe peut être faite au coach, qui la rend. Plus dur : deux passes sont nécessaires.",
      schema: {
        vue: "entiere",
        objets: [
          G1(), G2(), J(300, 270, "C"), J(80, 240, "O", "", "bleu"), P(86, 236), J(130, 120, "O", "", "bleu"), J(110, 220), J(140, 160),
          J(470, 110), J(470, 190), J(420, 110, "O", "", "bleu"), J(420, 190, "O", "", "bleu"),
          L("passe", [[88, 232], [126, 128]], "rouge"), L("conduite", [[134, 116], [240, 80], [330, 90]], "bleu"),
          T(160, 290, "Récupérer, une passe, puis attaquer à trois", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_la_ruche",
      forme: "",
      nom: "Le gardien : la ruche",
      categorie: "gardien",
      niveau: "tous",
      duree: 8,
      objectif: "Pour le gardien, ne pas savoir d'où viendra le tir suivant ; pour les joueurs, rester en mouvement avec un palet jusqu'à ce qu'on les appelle.",
      description:
        "Cinq joueurs avec un palet chacun patinent dans tous les sens à l'intérieur d'un cercle de la zone. Le coach appelle un nom. Ce joueur sort du cercle et va au but pour tirer ou feinter. Il ramasse ensuite un autre palet et retourne dans le cercle. Le coach attend que le gardien soit prêt avant d'appeler le suivant.\n\nAprès un tour, on change de cercle. Variante : les joueurs tournent derrière la cage, entre la ligne de but et la bande, et le joueur appelé tente de marquer en faisant le tour de la cage par l'un ou l'autre côté.",
      points_cles: ["Le gardien suit le cercle des yeux et se place quand le nom tombe", "Le joueur appelé part tout de suite, à pleine vitesse", "Dans le cercle, on manie la tête levée"],
      corrections: ["Le gardien se place avant l'appel → il reste au centre de sa cage", "Le coach appelle trop vite → il attend que le gardien soit prêt", "Les joueurs du cercle s'arrêtent → ils bougent tout le temps"],
      materiel: "1 palet par joueur, plus 10",
      variantes: "Plus simple : le coach appelle dans l'ordre. Plus dur : il appelle deux noms, et les deux joueurs attaquent ensemble.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(150, 290, "C"), J(90, 220), P(96, 224), J(110, 200), P(116, 204), J(116, 238), P(122, 242), J(84, 246), P(90, 250), J(100, 194),
          L("conduite", [[124, 240], [140, 200], [110, 170], [80, 160]]), L("tir", [[78, 158], [56, 154]], "rouge"),
          T(120, 60, "Le coach appelle un nom :\nce joueur va au but", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_se_retourner",
      forme: "",
      nom: "Le gardien : se retourner au signal et faire face",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Retrouver le palet et sa position très vite : le gardien est dos au tireur et ne se retourne qu'au signal.",
      description:
        "Le gardien dans sa cage, dos au jeu, face au filet. Un tireur se place à un endroit de la zone. Quand il frappe la glace de sa crosse, le gardien se retourne, repère le palet, se place face au tireur et se met en position de base. Le tireur attend qu'il soit prêt, puis tire.\n\nLe tireur change d'endroit à chaque fois, sans prévenir : en haut de l'enclave, à l'angle, au bas du cercle. Huit répétitions, puis changement de gardien.",
      points_cles: ["Se retourner du côté où l'on pense trouver le tireur, la tête d'abord", "Se placer avant de se mettre en position, pas l'inverse", "Le tireur attend : ce n'est pas un exercice de vitesse de tir"],
      corrections: ["Le gardien se retourne sans chercher le palet → les yeux trouvent le palet d'abord", "Il se met en position de base hors de l'angle → il se déplace d'abord, s'arrête ensuite", "Le tireur tire tout de suite → il attend que le gardien soit prêt"],
      materiel: "10 palets",
      variantes: "Plus simple : le tireur est toujours au même endroit. Plus dur : deux tireurs, le coach désigne celui qui tire après le retournement.",
      schema: {
        vue: "moitie",
        objets: [
          J(50, 150, "G", "", "bleu"), L("pivot", [[44, 140], [60, 160]], "bleu"),
          J(150, 210), P(144, 206), J(120, 90), J(190, 150),
          L("tir", [[142, 204], [56, 156]], "rouge"),
          T(120, 40, "Dos au jeu, se retourner\nau signal, se placer", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_tennis",
      forme: "",
      nom: "Le gardien : le tennis des gardiens",
      categorie: "gardien",
      niveau: "tous",
      duree: 8,
      objectif: "Travailler les réflexes et les mains du gardien sur des trajectoires imprévisibles, sous forme de match entre deux gardiens.",
      description:
        "Deux cages tournées vers la bande, chacune avec son gardien, à quelques mètres de la bande. Un coach se tient derrière chaque cage avec des balles de tennis. Les coachs lancent à tour de rôle des balles contre la bande ou la vitre, pour qu'elles rebondissent vers la cage de l'autre côté. Le gardien arrête comme il peut : gant, bloqueur, corps.\n\nChaque balle qui entre donne un point à l'autre gardien. On joue en cinq ou dix points, ou en sets comme au tennis. Les coachs varient la hauteur et la force, en laissant au gardien le temps de se replacer.",
      points_cles: ["Suivre la balle jusqu'à l'arrêt", "Rester en position de base entre deux lancers", "Les mains devant le corps, prêtes"],
      corrections: ["Le gardien recule dans sa cage → il garde sa profondeur", "Il ferme les yeux sur la balle haute → on commence par des balles basses", "Il se relâche entre deux balles → position de base avant chaque lancer"],
      materiel: "2 cages\n20 balles de tennis",
      variantes: "Plus simple : balles lancées à la main sans rebond. Plus dur : deux balles lancées coup sur coup.",
      schema: {
        vue: "moitie",
        objets: [
          CG(90, 240, "bas"), CG(200, 240, "bas"), J(90, 254, "G", "", "bleu"), J(200, 254, "G", "", "bleu"),
          J(90, 210, "C"), J(200, 210, "C"),
          L("passe", [[96, 214], [150, 296], [196, 260]], "orange"),
          T(60, 60, "Balles de tennis contre la bande :\nun point par balle qui entre", "noir", "petit"),
        ],
      },
    }),

    /* ── Transitions, défense et mise au jeu offensive ──────────── */

    ex({
      id: "cat_defenseur_pivote_et_relance",
      forme: "duo",
      nom: "Le défenseur monte, pivote, reçoit et relance",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Pour le défenseur : passer de l'avant à l'arrière sans perdre le palet de vue, recevoir en reculant et relancer d'une passe sûre.",
      description:
        "Un défenseur et un attaquant à leur ligne bleue, l'attaquant avec les palets. Le défenseur patine vers l'avant jusqu'à la ligne rouge, pivote en ouverture pour reculer, et reçoit la passe de l'attaquant en marche arrière. Il recule jusqu'à sa ligne bleue, s'arrête d'un appui latéral et relance vers l'attaquant, qui a fait le tour d'un point de mise au jeu de la zone neutre et entre dans la zone d'en face. L'attaquant tire.\n\nOn change de côté à chaque passage, pour pivoter des deux côtés, puis de rôle.",
      points_cles: ["Pivoter en ouvrant les hanches vers le passeur, sans lui tourner le dos", "Recevoir en reculant, le palet ramené devant soi", "S'arrêter d'un appui de côté avant de passer, pas en reculant encore"],
      corrections: ["Le défenseur pivote du mauvais côté et perd le palet de vue → il ouvre vers le passeur", "Il passe en reculant, la passe manque de force → il s'arrête d'abord", "La passe arrive dans les patins de l'attaquant → devant lui, dans sa course"],
      techniques: ["TS.P 19", "TS.P 3"],
      materiel: "15 palets",
      variantes: "Plus simple : le défenseur reçoit arrêté, à reculons. Plus dur : un échec avant au pas vient sur le défenseur après la passe reçue.",
      schema: {
        vue: "entiere",
        objets: [
          G1(), J(372, 252, "D"), J(372, 216), P(366, 220),
          L("patin", [[366, 252], [306, 252]]), L("pivot", [[306, 252], [312, 242]]),
          L("passe", [[364, 222], [316, 238]], "rouge"), L("arriere", [[316, 240], [362, 240]]),
          L("patin", [[364, 212], [280, 200], [250, 206], [236, 232], [222, 216], [210, 190]]),
          L("passe", [[362, 236], [214, 184]], "rouge"),
          L("tir", [[204, 180], [52, 152]], "rouge"),
          T(330, 40, "Monter à la rouge, pivoter, recevoir,\nreculer à la bleue, relancer", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_un_contre_un_toute_la_longueur",
      forme: "vagues",
      nom: "Un contre un sur toute la longueur, à reculons jusqu'à la rouge",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Défendre une attaque lancée de loin : le défenseur recule jusqu'à la ligne rouge avant de pouvoir se retourner, l'attaquant accélère avec le palet.",
      description:
        "Un attaquant derrière sa cage, un défenseur à la ligne bleue, face à lui. L'attaquant prend un palet et remonte la glace ; le défenseur ne peut partir qu'une fois le palet touché, et doit patiner à reculons au moins jusqu'à la ligne rouge. Ensuite, c'est un un contre un jusqu'à l'autre cage.\n\nOn varie la place du palet : à côté de la cage, derrière, de l'autre côté, pour donner plus ou moins d'avance à l'attaquant. On peut aussi partir des deux bouts en même temps.",
      points_cles: ["Le défenseur règle sa vitesse sur l'attaquant, pas plus vite", "À la ligne rouge, se retourner seulement si l'attaquant le dépasse", "L'attaquant cherche l'extérieur et la vitesse, pas la feinte"],
      corrections: ["Le défenseur recule trop vite et laisse l'espace → il garde deux longueurs de crosse", "Il se retourne avant la rouge → règle de l'exercice, retour à la file", "L'attaquant ralentit pour feinter → il garde sa vitesse"],
      techniques: ["TS.P 3", "TS.P 10"],
      materiel: "15 palets\n2 cages",
      variantes: "Plus simple : le défenseur recule jusqu'à sa ligne bleue seulement. Plus dur : l'attaquant part arrêté, le palet entre les patins, et le défenseur part en avant puis pivote au sifflet.",
      schema: {
        vue: "entiere",
        objets: [
          G1(), G2(), J(24, 120), P(30, 126), J(229, 160, "O", "", "bleu"),
          L("conduite", [[30, 128], [100, 100], [200, 110], [300, 120]]), L("arriere", [[234, 160], [300, 158]], "bleu"),
          L("libre", [[300, 10], [300, 290]], "rouge"),
          T(330, 40, "À reculons jusqu'à la rouge,\npuis un contre un", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_pas_chasses_puis_duel",
      forme: "duo",
      nom: "Pas chassés en sens contraires, puis le duel",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Travailler les déplacements latéraux et la réaction : défenseur et attaquant s'éloignent en pas chassés, puis se disputent l'attaque.",
      description:
        "Trois plots alignés sur la largeur de la zone, entre la ligne bleue et le haut des cercles. Un défenseur et un attaquant au plot du milieu, un palet posé au milieu. Au signal, ils partent en pas chassés en sens contraires : l'attaquant vers la bande et la ligne bleue, le défenseur vers le plot opposé, plus loin. Ils touchent leur plot et reviennent.\n\nL'attaquant reprend le palet et va au but ; le défenseur revient pour fermer. On change de côté et de rôle à chaque passage. Le défenseur a plus de chemin à faire : il doit compenser par la qualité de ses pas.",
      points_cles: ["Pas chassés bas, les patins ne se croisent pas, le regard vers l'adversaire", "Revenir en poussant sur la jambe extérieure", "Le défenseur revient entre l'attaquant et la cage, pas vers le palet"],
      corrections: ["Les patins se croisent → pas chassés, pas croisés", "Le joueur se redresse en se déplaçant → genoux fléchis", "Le défenseur fonce sur le palet → il se place d'abord"],
      techniques: ["TS.P 1"],
      materiel: "3 plots\n10 palets",
      variantes: "Plus simple : même distance pour les deux. Plus dur : le coach lance le palet ailleurs au moment du retour.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), K(190, 60), K(190, 150), K(190, 240), P(176, 150), J(196, 140), J(196, 162, "O", "", "bleu"),
          L("glisse", [[200, 132], [200, 66]]), L("glisse", [[200, 170], [200, 234]], "bleu"),
          T(60, 260, "Chacun vers son plot,\npuis le duel au palet", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_relancer_puis_defendre",
      forme: "duo",
      nom: "Le défenseur relance, puis défend celui qu'il a servi",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Enchaîner la relance et la prise d'écart : le défenseur sert l'attaquant, puis monte à la ligne bleue pour le défendre en un contre un.",
      description:
        "Au coup de sifflet, le défenseur et l'attaquant tirent chacun un palet au but. Le défenseur va ensuite récupérer un palet dans le coin, passe derrière la cage et sert l'attaquant, qui a plongé bas puis s'est retourné face à lui. L'attaquant contourne un plot à la ligne bleue et revient vers la zone.\n\nAprès sa passe, le défenseur monte jusqu'à la ligne bleue pour prendre l'écart, puis joue le un contre un. Rotation des paires ; on change de côté.",
      points_cles: ["La passe arrive sur la crosse de l'attaquant, déjà tourné", "Le défenseur monte vite après la passe : l'écart se prend loin de sa cage", "L'attaquant revient vers la zone avec vitesse"],
      corrections: ["Le défenseur reste derrière sa cage après la passe → il monte tout de suite", "Il arrive à la bleue en avant et ne pivote pas → il pivote avant que l'attaquant soit sur lui", "L'attaquant ralentit autour du plot → virage serré, puis accélérer"],
      techniques: ["TS.P 19"],
      materiel: "15 palets\n1 plot",
      variantes: "Plus simple : l'attaquant ne contourne pas le plot et tire tout de suite. Plus dur : un second attaquant se joint au retour, deux contre un ; ou les deux bouts de la glace en même temps, chaque défenseur servant un attaquant qui ira défier le défenseur d'en face.",
      schema: {
        vue: "moitie",
        nomPhase: "Relancer",
        objets: [
          G1(), K(220, 240), J(70, 270, "D"), P(78, 274), J(110, 230),
          L("conduite", [[78, 272], [40, 250], [22, 170]]), L("patin", [[110, 226], [80, 200], [96, 186]]),
          L("passe", [[26, 164], [92, 182]], "rouge"),
          T(120, 40, "La passe derrière la cage\nà l'attaquant retourné", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Monter, puis défendre",
            objets: [
              G1(), K(220, 240), J(224, 226), P(218, 230), J(200, 160, "O", "", "bleu"),
              L("patin", [[40, 160], [150, 150], [196, 156]], "bleu"), L("conduite", [[218, 232], [180, 220], [120, 200]]),
              T(120, 40, "Le défenseur monte à la bleue,\npuis un contre un", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_palet_par_la_bande_duel",
      forme: "duo",
      nom: "Le palet par la bande, le duel autour du plot",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Gagner la course au palet et passer tout de suite à l'attaque ou à la défense selon qui l'a.",
      description:
        "Le coach au centre avec des palets, deux joueurs côte à côte près de lui. Le coach envoie le palet contre la bande, dans la zone. Les deux joueurs contournent chacun un plot, l'un à gauche, l'autre à droite, et foncent sur le palet. Le premier qui l'a attaque la cage ; l'autre devient défenseur et l'empêche de marquer.\n\nLe coach varie le côté et la force de l'envoi. Celui qui perd la course ne se met pas derrière : il coupe vers la cage pour défendre.",
      points_cles: ["Arriver sur le palet le corps entre l'adversaire et le palet", "Celui qui perd la course coupe vers la cage, pas vers le palet", "Celui qui gagne protège avant de tourner vers le but"],
      corrections: ["Les deux arrivent côte à côte et se bloquent → celui qui est derrière coupe vers la cage", "Le gagnant tourne vers le défenseur → il tourne du côté opposé", "Le palet est pris en patinant droit sur la bande → arriver en courbe"],
      materiel: "2 plots\n15 palets",
      variantes: "Plus simple : le coach envoie le palet au milieu de la glace, sans bande. Plus dur : deux contre deux, deux palets envoyés.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(270, 150, "C"), K(240, 110), K(240, 190), J(256, 130), J(256, 170),
          L("passe", [[264, 156], [200, 296], [140, 290]], "rouge"),
          L("patin", [[250, 134], [232, 104], [220, 140], [160, 260]]), L("patin", [[250, 170], [232, 196], [200, 230], [150, 280]]),
          T(60, 40, "Le premier au palet attaque,\nl'autre défend", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_defenseur_se_joint",
      forme: "vagues",
      nom: "Le défenseur se joint à l'attaque",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Après sa relance, le défenseur suit l'attaque et devient le quatrième, en retard, pour une passe en retrait ou un tir.",
      description:
        "Trois attaquants à la ligne rouge, un défenseur dans sa zone, le gardien à l'autre bout. Le défenseur recule vers son coin, récupère un palet, regarde par-dessus l'épaule et relance vers un attaquant qui est redescendu à hauteur des points de mise au jeu. Les trois attaquants remontent la glace en passes.\n\nLe défenseur suit le jeu à quelques longueurs. Dans la zone adverse, les trois attaquants vont au but et au poteau ; le porteur cherche le défenseur arrivé en retard au haut de l'enclave. Ensuite, un défenseur adverse passif, puis actif, attend en zone neutre.",
      points_cles: ["Le défenseur ne part qu'après sa passe, mais il part vite", "Il arrive au milieu, en retard, pas sur la même ligne que les attaquants", "Un attaquant redescend couvrir s'il le faut"],
      corrections: ["Le défenseur rattrape les attaquants et entre avec eux → il garde son retard", "Il reste à sa ligne bleue → il traverse la zone neutre avec le jeu", "Personne ne couvre quand il monte → le dernier attaquant surveille"],
      materiel: "15 palets\n2 cages",
      variantes: "Plus simple : deux attaquants et le défenseur, trois contre zéro. Plus dur : deux défenseurs adverses, et un attaquant adverse qui revient.",
      schema: {
        vue: "entiere",
        objets: [
          G2(), J(70, 262, "D"), P(78, 266), J(140, 250), J(260, 60), J(260, 150),
          L("passe", [[80, 262], [134, 252]], "rouge"), L("conduite", [[144, 248], [300, 240], [420, 220]]),
          L("patin", [[264, 60], [450, 90]]), L("patin", [[264, 150], [480, 150]]),
          L("patin", [[80, 258], [200, 200], [380, 170], [430, 160]]),
          T(260, 290, "Le défenseur suit, en retard, au milieu", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_garder_l_ecart",
      forme: "duo",
      nom: "Garder l'écart en reculant",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Pour le défenseur : garder la même distance avec un attaquant qui change de vitesse, en reculant, sans se laisser dépasser ni coller.",
      description:
        "Par deux sur la longueur, sans palet d'abord. L'attaquant patine vers l'avant, le défenseur recule face à lui, à deux longueurs de crosse. L'attaquant accélère, ralentit, s'arrête presque, repart ; le défenseur doit garder exactement la même distance : il pousse plus fort en arrière quand l'attaquant accélère, freine et avance d'un pas quand il ralentit.\n\nPuis avec palet : l'attaquant conduit et change de rythme ; le défenseur garde l'écart et la crosse au sol vers le palet. À la ligne bleue adverse, l'attaquant peut tenter de passer : le défenseur pivote et l'accompagne.",
      points_cles: ["Deux longueurs de crosse, ni plus ni moins", "Les poussées en C changent d'amplitude selon la vitesse de l'attaquant", "Le regard sur la poitrine de l'attaquant, pas sur ses pieds"],
      corrections: ["L'écart grandit à chaque accélération → poussées plus amples, buste bas", "Le défenseur s'arrête quand l'attaquant ralentit → il avance d'un pas pour refermer", "Il regarde le palet et se fait feinter → le regard sur le buste"],
      techniques: ["TS.P 3", "TS.P 13", "TS.P 18"],
      materiel: "Aucun, puis 1 palet par duo",
      variantes: "Plus simple : l'attaquant varie seulement entre deux vitesses. Plus dur : l'attaquant change aussi de direction, le défenseur doit croiser en arrière.",
      schema: {
        vue: "entiere",
        objets: [
          J(80, 150), J(140, 150, "O", "", "bleu"),
          L("patin", [[90, 150], [200, 150], [260, 150]]), L("arriere", [[150, 150], [270, 150], [320, 150]], "bleu"),
          L("libre", [[94, 168], [136, 168]], "orange"),
          T(80, 200, "Deux longueurs de crosse,\nquelle que soit la vitesse", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_fermer_a_la_bleue",
      forme: "vagues",
      nom: "Fermer à la ligne bleue : avancer au bon moment",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Pour le défenseur : choisir le moment d'avancer sur le porteur à sa ligne bleue, plutôt que de reculer jusqu'à sa cage.",
      description:
        "Le coach passe à un attaquant qui part le long de la bande depuis la zone neutre ; un défenseur l'attend à sa ligne bleue. Le défenseur avance sur l'attaquant quand trois signaux sont là : l'attaquant regarde son palet, le palet est loin de son corps, ou il le reçoit dos à la bande. Sinon, il recule et garde l'écart.\n\nQuand il avance, il ferme vers la bande, crosse sur le palet, sans charge. Un second défenseur couvre derrière lui, au milieu, pour le cas où le porteur passe. Le coach annonce après chaque passage si le moment était bon.",
      points_cles: ["Avancer quand le porteur regarde son palet ou le reçoit mal", "Fermer vers la bande, jamais vers le milieu", "Un partenaire couvre toujours derrière"],
      corrections: ["Le défenseur avance sur un porteur lancé et tête levée → il recule et garde l'écart", "Il avance seul, sans couverture → il attend que son partenaire soit au milieu", "Il vise le corps au lieu du palet → la crosse d'abord"],
      materiel: "15 palets",
      variantes: "Plus simple : le coach siffle le moment d'avancer. Plus dur : deux attaquants, le second soutient le porteur à la bande.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(300, 270, "C"), J(280, 250), J(228, 230, "O", "", "bleu"), J(160, 150, "O", "", "bleu"),
          L("passe", [[296, 266], [284, 256]], "rouge"), L("patin", [[230, 236], [258, 256]], "bleu"),
          T(80, 40, "Avancer quand il regarde\nson palet, un partenaire couvre", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_mise_au_jeu_offensive",
      forme: "",
      nom: "Mise au jeu en zone offensive : gagner vers l'arrière, tirer à travers",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Transformer une mise au jeu gagnée en tir : chacun sait où va le palet et où il doit être.",
      description:
        "Cinq attaquants contre cinq défenseurs sur un point de mise au jeu de la zone offensive, un gardien. Avant la mise au jeu, le centre annonce le jeu. Premier jeu : il gagne vers l'arrière, au défenseur qui s'est placé au haut du cercle ; le défenseur tire tout de suite, bas, et deux attaquants vont devant la cage pour dévier ou reprendre.\n\nDeuxième jeu, quand le défenseur adverse de ce côté se tient près du coin : le centre pousse le palet devant lui, le contourne et va au but. Les défenseurs adverses jouent librement. On compte les tirs cadrés obtenus dans les cinq secondes.",
      points_cles: ["Le centre annonce le jeu avant de se placer", "Le défenseur tire vite et bas : la vitesse compte plus que la force", "Les ailiers partent au but dès que le palet est joué"],
      corrections: ["Le défenseur arme un tir frappé et se fait contrer → tir du poignet, tout de suite", "Les ailiers regardent la mise au jeu → ils partent au moment où le palet tombe", "Le centre choisit son jeu sans regarder la défense → il regarde où se tient le défenseur adverse"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : sans défenseurs adverses, mises au jeu contre le coach. Plus dur : la mise au jeu gagnée par l'autre équipe donne une sortie de zone à jouer.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(114, 220, "X", "C"), J(98, 220, "O", "", "bleu"), J(140, 196, "D"), J(196, 260, "D"), J(100, 270), J(100, 172),
          J(70, 200, "O", "", "bleu"), J(150, 260, "O", "", "bleu"),
          L("passe", [[110, 216], [136, 200]], "rouge"), L("tir", [[142, 192], [56, 154]], "rouge"),
          L("patin", [[100, 266], [70, 180]]), L("patin", [[100, 176], [76, 160]]),
          T(120, 40, "Gagner en arrière,\ntirer bas, aller au but", "noir", "petit"),
        ],
      },
    }),

    /* ── Hors glace, échauffements et patinage ──────────────────── */

    ex({
      id: "cat_hors_glace_echauffement_dynamique",
      forme: "actif",
      nom: "Hors glace : l'échauffement dynamique en quatre temps",
      categorie: "echauffement",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Préparer le corps à l'effort avant la glace ou la séance physique : réchauffer, mobiliser, réveiller les appuis, sans fatiguer.",
      description:
        "Hors glace, en baskets, sur dix à quinze mètres. Quatre temps, des efforts courts de cinq à quinze secondes, une récupération deux fois plus longue en marchant.\n\n1. Réchauffer : trottiner, pas chassés, course arrière, montées de genoux, talons-fesses.\n2. Mobiliser : balancés de jambes avant-arrière et de côté, rotations des hanches, fentes avant avec rotation du buste.\n3. Réveiller les appuis : petits sauts sur place, sauts de côté, départs depuis une position variée — à genoux, assis, dos à la direction — sur cinq mètres.\n4. Finir par un jeu court : chat à deux, ou relais à quatre. Au total, dix à quinze minutes.",
      points_cles: ["Des efforts courts, une récupération en marchant : on prépare, on ne fatigue pas", "Les amplitudes grandissent d'un passage à l'autre", "Les départs sont vifs, mais sur cinq mètres seulement"],
      corrections: ["Les joueurs étirent longtemps à l'arrêt → des mouvements amples, en déplacement", "L'échauffement devient une course → le coach fixe les distances et les repos", "Les fentes s'effondrent → genou au-dessus du pied, buste droit"],
      materiel: "Plots\nBaskets",
      variantes: "Plus simple : trois temps, sans départs. Plus dur : les départs se font au signal visuel du coach, dans la direction qu'il montre.",
      schema: {
        vue: "entiere",
        objets: [
          K(60, 60), K(200, 60), K(60, 120), K(200, 120), K(340, 60), K(480, 60), K(340, 120), K(480, 120),
          T(60, 40, "1. Réchauffer", "bleu", "moyen"), T(340, 40, "2. Mobiliser", "bleu", "moyen"),
          J(70, 60), L("patin", [[80, 60], [190, 60]]), J(350, 60), L("patin", [[360, 60], [470, 60]]),
          T(60, 190, "3. Réveiller les appuis", "bleu", "moyen"), T(340, 190, "4. Un jeu court", "bleu", "moyen"),
          J(70, 230), L("acceleration", [[80, 230], [150, 230]]), J(380, 240), J(420, 230), L("patin", [[390, 240], [410, 236]]),
        ],
      },
    }),

    ex({
      id: "cat_hors_glace_navette",
      forme: "vagues",
      nom: "Hors glace : la navette avant-arrière",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Travailler la vitesse et les changements de direction en courant : des efforts très courts, à fond, avec une vraie récupération.",
      description:
        "Hors glace, trois plots alignés à cinq mètres d'écart. Le joueur court en avant jusqu'au deuxième plot, revient à reculons au premier, repart en avant jusqu'au troisième, et revient en pas chassés. L'effort dure cinq à dix secondes.\n\nLa récupération est longue : huit à dix fois la durée de l'effort, en marchant. Deux à six passages par série, une à trois séries. Le coach chronomètre, mais compte surtout les appuis propres aux changements de direction.",
      points_cles: ["À fond pendant l'effort, au repos complet entre deux passages", "Freiner bas avant chaque changement de direction", "Le buste reste au-dessus des appuis"],
      corrections: ["Les repos raccourcissent → le coach les impose, sinon la vitesse baisse", "Le joueur pivote debout → il freine en fléchissant", "Le passage devient long → au-delà de dix secondes, on raccourcit"],
      materiel: "3 plots\nBaskets\nChronomètre",
      variantes: "Plus simple : seulement en avant, deux plots. Plus dur : le coach annonce le plot suivant pendant la course.",
      schema: {
        vue: "entiere",
        objets: [
          K(150, 150), K(250, 150), K(350, 150), J(140, 150),
          L("patin", [[150, 140], [244, 140]]), L("arriere", [[244, 150], [156, 150]]), L("patin", [[156, 160], [344, 160]]), L("glisse", [[344, 170], [156, 170]]),
          T(150, 100, "Avant, arrière, avant, pas chassés", "noir", "petit"),
          T(150, 220, "5 à 10 s d'effort, 8 à 10 fois plus de repos", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_hors_glace_sol_brulant",
      forme: "vagues",
      nom: "Hors glace : le sol brûlant, des sauts courts et vifs",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Développer l'explosivité des jambes par des sauts réactifs : on touche le sol le moins longtemps possible, comme s'il brûlait.",
      description:
        "Hors glace, sur un sol souple — herbe, parquet, piste. Après l'échauffement. Une rangée de huit à dix petites haies ou de plots hauts, vingt centimètres, pas plus haut que le genou.\n\n1. Sauts pieds joints par-dessus chaque haie, en enchaînant : le pied touche et repart aussitôt.\n2. Même chose de côté.\n3. Sans haies, sur dix à quinze mètres : bonds d'un pied sur l'autre, en avançant.\n\nSix à dix sauts par passage, un repos six fois plus long que l'effort, trois à huit passages selon l'âge et la forme. La qualité d'abord : dès que les appuis s'alourdissent, on arrête.",
      points_cles: ["Le sol brûle : contact bref, on repart tout de suite", "Atterrir sur l'avant du pied, genoux souples et dans l'axe", "Peu de sauts, beaucoup de repos : c'est un travail de qualité"],
      corrections: ["Le joueur s'écrase à chaque réception → haies plus basses, contact plus court", "Les genoux rentrent vers l'intérieur → on arrête et on revient aux sauts sur place", "On enchaîne les séries sans repos → le coach fait respecter le repos"],
      materiel: "8 à 10 petites haies ou plots hauts\nBaskets",
      variantes: "Plus simple : sauts sur place, puis par-dessus une ligne au sol. Plus dur : alterner un saut et un départ de cinq mètres au signal.",
      schema: {
        vue: "entiere",
        objets: [
          K(120, 120), K(160, 120), K(200, 120), K(240, 120), K(280, 120), K(320, 120), K(360, 120), K(400, 120),
          J(90, 120), L("glisse", [[100, 112], [120, 100], [140, 112], [160, 100], [180, 112], [200, 100], [220, 112]]),
          T(120, 70, "Pieds joints, contact bref", "noir", "petit"),
          J(90, 220), L("glisse", [[100, 220], [140, 200], [180, 230], [220, 200], [260, 230], [300, 200]]),
          T(120, 260, "D'un pied sur l'autre, sans haies", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_hors_glace_gainage",
      forme: "actif",
      nom: "Hors glace : le gainage du patineur",
      categorie: "patinage",
      niveau: "tous",
      duree: 10,
      objectif: "Renforcer le tronc qui tient le patineur en équilibre et transmet la poussée, avec une technique propre avant tout.",
      description:
        "Hors glace, sur un tapis. Des efforts de dix à quinze secondes, un repos trois fois plus long, une à deux séries de dix.\n\n1. Planche sur les avant-bras, le corps droit des épaules aux chevilles.\n2. Planche de côté, sur chaque côté.\n3. Sur le dos, jambes pliées : monter le bassin et tenir.\n4. À quatre pattes : tendre un bras et la jambe opposée, sans que le dos bouge.\n\nOn commence sans ballon ni plateau instable ; on n'en ajoute que quand la position est tenue sans effort visible.",
      points_cles: ["La position juste vaut mieux que la durée", "Respirer pendant le maintien", "Le dos ne se creuse pas"],
      corrections: ["Le bassin s'affaisse → on raccourcit l'effort", "Les fesses montent → on aligne épaules, hanches et chevilles", "Le joueur bloque sa respiration → il compte à voix haute"],
      materiel: "Tapis",
      variantes: "Plus simple : planches sur les genoux. Plus dur : planche avec un appui qui se lève, un bras ou une jambe.",
      schema: {
        vue: "entiere",
        objets: [
          T(60, 50, "1. Planche", "bleu", "moyen"), L("libre", [[70, 90], [200, 80]], "noir"), J(205, 80),
          T(340, 50, "2. Planche de côté", "bleu", "moyen"), L("libre", [[350, 100], [480, 70]], "noir"), J(485, 68),
          T(60, 190, "3. Bassin levé", "bleu", "moyen"), L("libre", [[70, 240], [130, 215], [190, 240]], "noir"), J(195, 240),
          T(340, 190, "4. Bras et jambe opposés", "bleu", "moyen"), L("libre", [[350, 235], [420, 235]], "noir"), J(425, 235),
          T(60, 290, "10 à 15 s d'effort, 3 fois plus de repos", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_hors_glace_corde_a_sauter",
      forme: "actif",
      nom: "Hors glace : la corde à sauter",
      categorie: "echauffement",
      niveau: "tous",
      duree: 8,
      objectif: "Travailler le rythme, la coordination et le rebond des chevilles avec un outil simple.",
      description:
        "Hors glace, une corde par joueur. Séries de vingt à trente secondes, autant de repos.\n\n1. Pieds joints, sur place, la corde tourne vers l'avant puis vers l'arrière.\n2. D'un pied sur l'autre, comme en courant.\n3. En avançant sur dix mètres, puis en reculant.\n4. Corde croisée un tour sur deux.\n5. Pour les plus à l'aise : deux tours de corde par saut.\n\nLe coach annonce les changements sans arrêter la série : il faut passer d'un saut à l'autre sans casser le rythme.",
      points_cles: ["Sauter bas, sur l'avant du pied", "Les poignets font tourner la corde, pas les bras", "Garder le rythme en changeant de saut"],
      corrections: ["Le joueur saute trop haut → quelques centimètres suffisent", "Les bras tournent en grand → coudes près du corps", "Il s'arrête à chaque erreur → il reprend aussitôt"],
      materiel: "1 corde par joueur",
      variantes: "Plus simple : la corde posée au sol, on saute par-dessus d'un côté à l'autre. Plus dur : à deux dans la même corde.",
      schema: {
        vue: "entiere",
        objets: [
          J(150, 150), L("libre", [[130, 170], [140, 110], [160, 110], [170, 170]], "orange"),
          J(300, 150), L("patin", [[310, 150], [420, 150]]),
          T(120, 80, "Sur place, puis en avançant", "noir", "petit"),
          T(120, 230, "Changer de saut sans casser le rythme", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_double_h",
      forme: "vagues",
      nom: "Le double huit autour des points, puis le tir",
      categorie: "echauffement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "S'échauffer en patinant des courbes serrées avec le palet, à deux en alternance, avant de finir au but.",
      description:
        "Deux files à la ligne rouge, une contre chaque bande, un palet par joueur, un gardien dans chaque cage. Les deux premiers partent en même temps : chacun fait un huit autour des deux points de mise au jeu de la zone neutre de son côté, puis va tirer sur la cage de ce côté.\n\nDeuxième temps : un seul palet pour les deux. Après le huit, le porteur laisse le palet au milieu à son partenaire, et ils attaquent à deux contre zéro.",
      points_cles: ["Les virages au ras des points, le corps penché vers l'intérieur", "Le palet reste du côté intérieur du virage", "Tirer dans la course, sans s'arrêter"],
      corrections: ["Les virages sont larges → au ras du point", "Le palet échappe dans le virage → il passe sur la palette côté intérieur", "Le tir se fait arrêté → on tire en patinant"],
      techniques: ["TS.P 9"],
      materiel: "1 palet par joueur\n2 cages",
      variantes: "Plus simple : le huit sans palet, puis un tir sur passe du coach. Plus dur : le huit en marche arrière pour les défenseurs.",
      schema: {
        vue: "entiere",
        objets: [
          G1(), G2(), J(300, 20), P(306, 26), J(300, 280), P(306, 274),
          L("patin", [[300, 36], [256, 52], [226, 80], [244, 104], [262, 150], [226, 200], [244, 240], [266, 214], [200, 170], [100, 160]]),
          L("tir", [[96, 160], [52, 152]], "rouge"),
          L("patin", [[300, 264], [344, 248], [374, 220], [356, 196], [338, 150], [374, 100], [356, 60], [334, 86], [400, 130], [500, 140]]),
          L("tir", [[504, 142], [548, 148]], "rouge"),
          T(380, 290, "Un huit autour des deux points, puis le tir", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_montreal_quatre_passes",
      forme: "vagues",
      nom: "Quatre passes en traversant, puis le tir",
      categorie: "echauffement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Mettre les mains et les jambes en route : passes en mouvement, réception en virage, puis un tir face au gardien.",
      description:
        "Deux files dans les coins d'une même extrémité, un passeur fixe à chaque bord de la zone neutre. Le premier joueur part avec un palet, le passe en travers au premier de l'autre file, qui le lui rend aussitôt pendant qu'il tourne autour du point de mise au jeu de la zone neutre. Il passe ensuite au passeur fixe, qui lui rend le palet dans la course, et il va tirer.\n\nLe joueur de l'autre file part dès qu'il a rendu sa passe, pour la même séquence de l'autre côté. Les passeurs fixes changent toutes les deux minutes.",
      points_cles: ["Chaque passe arrive devant la crosse, dans la course", "Recevoir en virage sans ralentir", "Le tir part dans l'élan de la dernière passe"],
      corrections: ["Les joueurs s'arrêtent pour recevoir → ils patinent et reçoivent en mouvement", "La passe en travers est trop faible → une passe ferme, à plat", "Les deux files partent en même temps et se croisent mal → le second part après avoir rendu"],
      materiel: "1 palet par joueur\n2 cages",
      variantes: "Plus simple : trois passes, sans le passeur fixe. Plus dur : le joueur finit par un deux contre zéro avec le passeur fixe.",
      schema: {
        vue: "entiere",
        objets: [
          G2(), J(560, 270), P(552, 266), J(560, 30), J(330, 290, "X", "P"), J(330, 10, "X", "P"),
          L("passe", [[552, 262], [556, 40]], "rouge"), L("patin", [[548, 272], [420, 240], [362, 226], [350, 210], [368, 200]]),
          L("passe", [[552, 40], [372, 196]], "rouge"), L("passe", [[372, 206], [334, 282]], "rouge"),
          L("passe", [[334, 280], [400, 200]], "rouge"), L("patin", [[372, 200], [460, 170], [500, 160]]),
          L("tir", [[504, 158], [548, 150]], "rouge"),
          T(60, 150, "Travers, retour, passeur fixe,\nretour, tir", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_feinte_de_poids",
      forme: "duo",
      nom: "Montrer un côté avec les patins, partir de l'autre",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Tromper un adversaire par un transfert du poids : charger une jambe comme pour partir d'un côté, puis pousser sur la carre intérieure pour partir de l'autre.",
      description:
        "Par deux, face à face, à trois mètres, sans palet. L'attaquant charge franchement son poids sur la jambe gauche, épaules tournées à gauche, comme pour partir à gauche ; puis il pousse sur la carre intérieure de cette même jambe et part à droite, en croisés. Le défenseur, qui recule, essaie de rester face à lui.\n\nPuis avec un palet, entre deux plots : l'attaquant doit passer la ligne des plots du côté où le défenseur n'est pas. Le défenseur ne touche que le palet. On change de rôle toutes les cinq tentatives.",
      points_cles: ["La feinte se voit : poids, épaules et regard partent ensemble", "Pousser sur la carre intérieure de la jambe chargée pour repartir", "Repartir bas, en croisés, dès la première poussée"],
      corrections: ["Le poids ne bouge pas, seule la tête feinte → le genou se charge vraiment", "Le joueur se redresse en changeant de côté → il reste bas", "Il repart en pas courts → première poussée longue et forte"],
      techniques: ["TF.M 2", "TS.P 12"],
      materiel: "2 plots par duo\n1 palet par duo",
      variantes: "Plus simple : la feinte face à un plot, sans défenseur. Plus dur : deux feintes de suite, dans un espace de trois mètres de large.",
      schema: {
        vue: "moitie",
        objets: [
          K(150, 100), K(150, 200), J(220, 150), J(170, 150, "O", "", "bleu"),
          L("patin", [[216, 144], [206, 120]]), L("acceleration", [[210, 150], [196, 176], [150, 216], [110, 220]]),
          L("arriere", [[166, 150], [150, 150]], "bleu"),
          T(60, 40, "Charger la jambe, montrer\nun côté, partir de l'autre", "noir", "petit"),
        ],
      },
    }),

    /* ── Relances, passes en mouvement, échauffement ────────────── */

    ex({
      id: "cat_du_coin_a_la_pointe_et_retour",
      forme: "groupes3",
      nom: "Du coin à la pointe, d'une pointe à l'autre, et retour en bas",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire circuler le palet du bas vers le haut puis vers le bas en zone offensive, pour déplacer la défense et finir par un tir de près.",
      description:
        "Un ailier et deux défenseurs, le gardien, le coach qui envoie le palet dans le coin. L'ailier récupère dans le coin et passe au défenseur de son côté, à la pointe. Le défenseur passe à son partenaire de l'autre pointe, pendant que l'ailier se replace au bas du cercle, puis devant la cage. Le second défenseur rend le palet en bas à l'ailier, qui tire de près.\n\nAvec retard : l'ailier attend deux secondes dans le coin, palet protégé, avant de passer à la pointe, pour que les défenseurs se placent. On change de côté à chaque passage.",
      points_cles: ["L'ailier protège le palet avant de passer : on ne passe pas dos au jeu", "Les défenseurs restent sur la ligne bleue, à hauteur des cercles", "La dernière passe arrive sur la crosse de l'ailier, côté cage"],
      corrections: ["L'ailier reste immobile après sa passe → il se déplace vers la cage", "La passe entre défenseurs traverse au ras de la ligne → un peu plus bas, pour garder le palet dans la zone", "La passe de retour arrive dans les patins → devant la crosse"],
      materiel: "15 palets",
      variantes: "Plus simple : sans retard, et l'ailier reçoit arrêté. Plus dur : un défenseur adverse suit l'ailier ; un joueur d'échec avant presse la pointe.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(150, 290, "C"), J(72, 268), P(78, 264), J(205, 246, "D"), J(205, 54, "D"),
          L("passe", [[80, 262], [198, 248]], "rouge"), L("passe", [[205, 238], [205, 62]], "rouge"),
          L("patin", [[76, 264], [120, 220], [90, 180]]), L("passe", [[198, 60], [96, 176]], "rouge"),
          L("tir", [[88, 176], [56, 156]], "rouge"),
          T(110, 40, "Coin, pointe, autre pointe,\npuis en bas devant la cage", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_passe_et_remplace",
      forme: "actif",
      nom: "La passe et le remplacement : à qui je vais, il part",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Passer, puis bouger vers un partenaire pour prendre sa place : chacun doit lire qui vient vers lui et libérer la sienne.",
      description:
        "Cinq joueurs : quatre aux sommets d'un carré de dix mètres, un au milieu avec le palet. Celui du milieu passe à un joueur du carré, puis patine vers un autre joueur, pas celui qu'il a servi. Celui vers qui il va lui laisse sa place et va au milieu ; le joueur qui a reçu lui passe le palet.\n\nLe jeu continue sans arrêt : toujours un joueur au milieu, toujours une passe et un déplacement. Le coach demande un rythme qui monte, puis ajoute un second palet.",
      points_cles: ["Passer, puis montrer clairement vers qui l'on va", "Celui qui est rejoint part tout de suite au milieu", "Celui qui a le palet le donne au nouveau joueur du milieu"],
      corrections: ["Le passeur va vers celui qu'il a servi → vers un autre", "Le joueur rejoint attend d'être touché → il part dès qu'il voit venir", "Le palet reste bloqué au bord → il va au milieu dès que quelqu'un y arrive"],
      materiel: "1 à 2 palets par groupe de 5\n4 plots",
      variantes: "Plus simple : un carré plus petit, au pas. Plus dur : passes en une touche, et un joueur qui intercepte prend la place de celui qui a raté.",
      schema: {
        vue: "moitie",
        objets: [
          K(80, 90), K(180, 90), K(80, 210), K(180, 210), J(80, 90), J(180, 90), J(80, 210), J(180, 210), J(130, 150), P(136, 154),
          L("passe", [[136, 148], [174, 96]], "rouge"), L("patin", [[126, 156], [90, 200]]), L("patin", [[80, 200], [120, 160]]),
          T(60, 40, "Passer, aller vers un autre :\ncelui-là va au milieu", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_defenseurs_echange_dessous",
      forme: "duo",
      nom: "Le défenseur emmène, son partenaire passe dessous",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Entre deux défenseurs : celui qui porte attire l'adversaire de son côté, l'autre arrive par en dessous et reçoit la remise pour relancer de l'autre côté.",
      description:
        "Deux défenseurs dans leur zone, un attaquant à la bande de chaque côté. Le premier défenseur prend le palet derrière la cage et l'emmène vers le milieu, comme pour attirer un joueur d'échec avant. Son partenaire, au lieu de rester à côté de lui, passe dessous : il croise derrière lui, plus bas, et s'ouvre de l'autre côté.\n\nLe porteur lui laisse le palet en retrait au moment où ils se croisent. Le partenaire relance vers l'attaquant de l'autre bande, qui monte la glace et tire. Puis on joue avec un joueur d'échec avant qui suit le porteur.",
      points_cles: ["Le porteur s'engage vraiment vers le milieu pour attirer", "Le partenaire passe plus bas que le porteur, jamais à sa hauteur", "La remise est courte et à plat, au moment du croisement"],
      corrections: ["Le partenaire reste à côté du porteur → il croise en dessous", "La remise part trop tôt → au moment exact où il est derrière", "Le partenaire garde le palet → il relance tout de suite de l'autre côté"],
      materiel: "15 palets",
      variantes: "Plus simple : la remise se fait arrêtée, derrière la cage. Plus dur : l'échec avant choisit qui il suit, et le porteur peut garder le palet si l'échec avant suit le partenaire.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(30, 200, "D"), P(36, 206), J(70, 110, "D"), J(140, 284), J(140, 16), J(150, 170, "O", "", "bleu"),
          L("conduite", [[36, 210], [70, 230], [110, 210]]), L("patin", [[66, 114], [40, 170], [70, 250], [100, 252]]),
          L("passe", [[104, 214], [96, 244]], "rouge"), L("passe", [[104, 252], [140, 276]], "rouge"),
          L("arriere", [[148, 176], [120, 200]], "bleu"),
          T(120, 60, "Le porteur attire,\nle partenaire passe dessous", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_regrouper_vague_apres_vague",
      forme: "vagues",
      nom: "Regrouper à cinq, vague après vague",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Réorganiser une attaque à cinq en zone neutre : revenir vers ses défenseurs, se répartir les couloirs, repartir ensemble.",
      description:
        "Deux équipes de cinq, l'une au milieu de la glace, l'autre au bord. Le coach, au centre, dépose un palet pour l'équipe A : un défenseur le prend, les attaquants reviennent vers lui à hauteur de leur ligne bleue, et l'équipe repart en passes vers l'autre cage, couloirs bien occupés, jusqu'au tir.\n\nDès que A a passé la ligne rouge, le coach siffle et dépose un palet pour l'équipe B, qui regroupe de la même façon dans l'autre sens. Les joueurs de A doivent dégager vite la zone neutre pour ne pas gêner. Six à huit vagues.",
      points_cles: ["Les attaquants reviennent sous le palet avant de repartir", "Trois couloirs occupés : bande, milieu, bande", "Les défenseurs passent tôt et suivent le jeu"],
      corrections: ["Les attaquants attendent loin devant → ils reviennent vers le défenseur", "Deux joueurs dans le même couloir → l'un change de côté", "L'équipe qui a tiré traîne en zone neutre → elle dégage par les bandes"],
      materiel: "20 palets\nChasubles\n2 cages",
      variantes: "Plus simple : une seule équipe, le coach relance à chaque fois. Plus dur : deux défenseurs adverses attendent à la ligne bleue.",
      schema: {
        vue: "entiere",
        objets: [
          G1(), G2(), J(300, 150, "C"), P(290, 156), J(270, 120, "D"), J(270, 190, "D"), J(330, 40), J(340, 150), J(330, 260),
          L("patin", [[326, 44], [260, 60], [230, 50]]), L("patin", [[336, 150], [250, 150]]), L("patin", [[326, 256], [260, 240], [230, 250]]),
          L("passe", [[268, 126], [236, 56]], "rouge"),
          T(80, 290, "Revenir sous le palet, occuper trois couloirs, repartir", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_courses_au_palet",
      forme: "vagues",
      nom: "Courses au palet : virages serrés, croisés, puis le tir",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Mettre de la compétition dans le patinage technique : deux joueurs font le même parcours en même temps, le premier au palet tire.",
      description:
        "Deux files dans deux coins voisins, un parcours de plots identique devant chacune. Au sifflet, les deux premiers partent : virage serré autour du premier plot, croisés autour du deuxième, puis course vers un palet posé au haut de l'enclave. Le premier arrivé tire ; l'autre peut le gêner, crosse sur le palet, sans charge.\n\nVariante : départ en marche arrière, pivot au dernier plot pour repartir en avant. On change de file à chaque passage pour tourner des deux côtés.",
      points_cles: ["Le virage serré se fait penché, au ras du plot", "Les croisés continuent pendant toute la courbe", "Au palet, le premier protège avant de tirer"],
      corrections: ["Le joueur se redresse dans le virage → genoux fléchis, épaules vers l'intérieur", "Il arrête les croisés pour glisser → il continue à pousser", "Le second arrive et fauche → crosse sur le palet seulement"],
      techniques: ["TS.P 7", "TS.P 9"],
      materiel: "6 plots\n15 palets",
      variantes: "Plus simple : chacun son palet au bout du parcours, sans duel. Plus dur : le coach lance le palet au dernier moment à un autre endroit.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), K(110, 250), K(180, 220), K(110, 50), K(180, 80), P(150, 150), J(50, 285), J(50, 15),
          L("patin", [[56, 280], [110, 262], [118, 244], [170, 236], [192, 214], [170, 196], [154, 160]]),
          L("patin", [[56, 20], [110, 38], [118, 56], [170, 64], [192, 86], [170, 104], [154, 140]]),
          T(200, 140, "Le premier\ntire", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_couloirs_de_maniement",
      forme: "vagues",
      nom: "Les couloirs de maniement : une habileté par couloir",
      categorie: "echauffement",
      niveau: "tous",
      duree: 8,
      objectif: "S'échauffer avec le palet en passant par plusieurs habiletés : chaque couloir de la glace impose sa façon de manier.",
      description:
        "La glace est découpée en quatre couloirs sur la longueur, chacun avec sa consigne. Couloir 1 : conduite libre en vitesse, tête haute. Couloir 2 : trois croisés en maniant, à gauche puis à droite. Couloir 3 : poussées en C en marche avant, palet au milieu. Couloir 4 : slalom de plots, serré puis large, avec un palet tiré vers soi à chaque plot.\n\nChaque joueur part d'un coin avec un palet, descend un couloir, revient par la bande et prend le couloir suivant. Après quatre passages, chacun invente un geste pour le couloir libre.",
      points_cles: ["Une habileté par couloir, faite proprement avant d'aller vite", "La tête se lève entre deux gestes", "Les jambes restent actives pendant le maniement"],
      corrections: ["Le joueur fait tout à la même vitesse → lent sur les gestes nouveaux, vite sur la conduite libre", "Il regarde son palet tout le long → un regard en haut à chaque plot", "Les couloirs se mélangent → les plots marquent les limites"],
      techniques: ["TS.M 1", "TS.P 9"],
      materiel: "1 palet par joueur\n12 plots",
      variantes: "Plus simple : deux couloirs seulement. Plus dur : en marche arrière dans le couloir 3.",
      schema: {
        vue: "entiere",
        objets: [
          L("libre", [[40, 75], [560, 75]], "orange"), L("libre", [[40, 150], [560, 150]], "orange"), L("libre", [[40, 225], [560, 225]], "orange"),
          J(50, 40), L("conduite", [[60, 40], [300, 40]]), T(330, 30, "1. Libre, tête haute", "noir", "petit"),
          J(50, 112), L("patin", [[60, 112], [120, 100], [180, 124], [240, 100]]), T(330, 105, "2. Croisés en maniant", "noir", "petit"),
          J(50, 188), L("patin", [[60, 188], [240, 188]]), T(330, 180, "3. Poussées en C", "noir", "petit"),
          K(120, 262), K(180, 262), K(240, 262), J(50, 262), L("conduite", [[60, 262], [110, 250], [150, 274], [210, 250], [260, 262]]), T(330, 255, "4. Slalom serré, puis large", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_deux_contre_deux_redoubler_ou_lancer",
      forme: "vagues",
      nom: "Deux contre deux : redoubler ou lancer devant",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Choisir, après la première passe, entre la remise immédiate et la conduite suivie d'une passe longue vers l'avant, puis attaquer deux défenseurs.",
      description:
        "Un attaquant dans le coin, un second sur le point de mise au jeu de la zone neutre, deux défenseurs à la ligne bleue. Au coup de sifflet, le premier passe à son partenaire sur le point. Celui-ci choisit : il redouble tout de suite, en rendant le palet au passeur lancé, ou il garde le palet, conduit, et le lance plus tard loin devant le passeur qui file le long de la bande.\n\nLes deux défenseurs reculent et jouent le deux contre deux jusqu'à la cage. Le coach regarde la décision : redoubler si un défenseur ferme, lancer devant si le couloir est libre.",
      points_cles: ["Regarder le passeur dans les yeux et lui donner une cible avec la crosse", "Entrer dans la zone en vitesse, soutenir le porteur", "Lire l'écart des défenseurs : croisement ou débordement"],
      corrections: ["Le receveur décide avant de voir les défenseurs → il lève la tête en recevant", "Le passeur s'arrête après sa passe → il part tout de suite", "Les deux attaquants sont sur la même ligne → l'un devant, l'autre en soutien"],
      materiel: "15 palets",
      variantes: "Plus simple : deux contre un, un seul défenseur. Plus dur : un attaquant adverse revient dans le dos.",
      schema: {
        vue: "entiere",
        objets: [
          G2(), J(80, 270), P(88, 266), J(244, 220), J(371, 110, "O", "", "bleu"), J(371, 190, "O", "", "bleu"),
          L("passe", [[90, 264], [238, 224]], "rouge"), L("patin", [[86, 274], [200, 280], [300, 280]]),
          L("passe", [[250, 222], [290, 276]], "rouge"),
          L("conduite", [[250, 216], [320, 200]]), L("passe", [[324, 204], [400, 272]], "rouge"),
          T(80, 40, "Remettre tout de suite au passeur,\nou conduire et le lancer devant", "noir", "petit"),
        ],
      },
    }),

    /* ── Compléments : maniement, passes, unités spéciales, gardiens,
       retour au calme ─────────────────────────────────────────── */

    ex({
      id: "cat_deborder_puis_tourner_court",
      forme: "vagues",
      nom: "Déborder, puis tourner court vers l'arrière pour créer de l'espace",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Se donner du temps face à un défenseur qui ferme : feinter l'extérieur, tourner court en protégeant le palet, et revenir vers le jeu pour passer ou repartir.",
      description:
        "Une rangée de plots à la ligne bleue, qui figure le défenseur. Le joueur arrive avec le palet, accélère vers l'extérieur du plot comme pour déborder, puis fait un virage très serré vers l'arrière, palet protégé côté bande, et remonte la glace quelques mètres. Il se retourne et repart vers la zone, ou sert le coach qui attend au milieu.\n\nPuis face à un défenseur qui recule : le porteur feinte le débordement, tourne court quand le défenseur s'engage, et cherche le partenaire qui arrive en retard au milieu.",
      points_cles: ["Feinter vraiment l'extérieur avant de tourner", "Le virage se fait le palet loin du défenseur, le corps entre les deux", "Après le virage, lever la tête : c'est là qu'on a du temps"],
      corrections: ["Le joueur tourne loin du plot → il doit d'abord attirer le défenseur", "Le palet sort du virage côté défenseur → il le garde côté bande", "Il repart tête baissée → il regarde le jeu en sortant du virage"],
      techniques: ["TS.P 7"],
      materiel: "4 plots\n15 palets",
      variantes: "Plus simple : face aux plots seulement, sans défenseur. Plus dur : le défenseur peut suivre dans le virage, et un second attaquant offre une passe.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), K(229, 220), J(300, 240), P(292, 244), J(150, 150, "C"),
          L("conduite", [[292, 246], [250, 254], [226, 262], [212, 254], [220, 238], [250, 228]]),
          L("passe", [[250, 222], [158, 156]], "rouge"),
          T(60, 40, "Feinter l'extérieur, tourner\ncourt, lever la tête, servir", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_passe_tcheque",
      forme: "groupes3",
      nom: "Le palet fait le tour pendant que le passeur file",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Enchaîner trois passes rapides entre partenaires fixes pendant que le premier passeur traverse la glace, puis le servir à son entrée dans la zone.",
      description:
        "Quatre joueurs : trois passeurs placés en zone neutre, le long d'une bande et au milieu, et un joueur au coin avec le palet. Le joueur du coin passe au premier passeur, puis file le long de la bande opposée. Le palet passe du premier au deuxième, du deuxième au troisième, sans arrêt.\n\nLe troisième cherche le joueur au moment où il entre dans la zone et le sert dans sa course ; il tire. Il prend ensuite la place du premier passeur, et chacun avance d'un rang. Les passes doivent aller plus vite que le patineur.",
      points_cles: ["Chaque passe part en une ou deux touches", "Le dernier passeur regarde le patineur avant de recevoir", "La passe finale arrive devant le patineur, à la ligne bleue"],
      corrections: ["Les passeurs contrôlent longuement → une touche pour amortir, une pour passer", "Le patineur ralentit pour attendre le palet → il garde sa vitesse, la passe s'ajuste", "La dernière passe est trop tardive → elle part avant la ligne bleue"],
      materiel: "15 palets",
      variantes: "Plus simple : deux passeurs seulement. Plus dur : un défenseur attend le patineur à la ligne bleue.",
      schema: {
        vue: "entiere",
        objets: [
          G2(), J(60, 270), P(68, 266), J(230, 270, "X", "1"), J(300, 150, "X", "2"), J(370, 40, "X", "3"),
          L("passe", [[70, 266], [222, 270]], "rouge"), L("passe", [[234, 262], [294, 156]], "rouge"), L("passe", [[306, 144], [364, 48]], "rouge"),
          L("patin", [[64, 262], [120, 120], [250, 40], [430, 40]]), L("passe", [[376, 42], [436, 52]], "rouge"),
          L("tir", [[450, 60], [548, 146]], "rouge"),
          T(80, 160, "Trois passes pendant\nque le passeur file", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_fermer_le_couloir_de_tir",
      forme: "duo",
      nom: "Fermer le couloir de tir sans se jeter",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Gêner un tireur en restant debout : se placer dans la ligne entre le palet et la cage, crosse basse, pour que le gardien voie le palet ou que le tir soit dévié.",
      description:
        "Un tireur à la pointe avec des palets, un défenseur devant lui à quelques mètres, le gardien. Le tireur déplace le palet le long de la ligne bleue ; le défenseur se déplace en même temps pour rester dans la ligne palet-cage, de face, la crosse basse dans le couloir. Le tireur ne tire qu'au signal du coach, d'abord des palets lents, au ras de la glace.\n\nLe défenseur ne se couche pas et ne se jette pas : il reste sur ses patins, présente la palette et les jambières de face. S'il n'est pas dans la ligne, il s'écarte pour laisser le gardien voir le palet. Les tirs restent bas et sans force tant que le placement n'est pas sûr.",
      points_cles: ["Être dans la ligne, ou complètement hors de la ligne du gardien", "De face, la crosse basse, sans se jeter", "Se déplacer avec le palet, pas après lui"],
      corrections: ["Le défenseur se met de côté → il présente le devant du corps", "Il se jette au sol → il reste debout, sur ses patins", "Il masque son gardien sans couvrir le tir → il choisit : dans la ligne, ou dehors"],
      materiel: "15 palets",
      variantes: "Plus simple : palets poussés à la main par le coach. Plus dur : un second tireur ; le palet circule entre les deux pointes.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(205, 200), P(198, 204), J(150, 186, "O", "", "bleu"), J(205, 90),
          L("libre", [[196, 204], [56, 154]], "orange"), L("glisse", [[150, 186], [150, 160]], "bleu"),
          T(60, 40, "Dans la ligne palet-cage,\ndebout, la crosse basse", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_retour_auto_evaluation",
      forme: "",
      nom: "Retour au calme : chacun s'évalue et se fixe un objectif",
      categorie: "retour",
      niveau: "tous",
      duree: 5,
      objectif: "Finir la séance en faisant réfléchir chaque joueur à ce qu'il a travaillé, et repartir avec un objectif simple pour la prochaine fois.",
      description:
        "Après un tour de glace lent, les joueurs se regroupent autour du coach au milieu de la glace, genou à terre. Le coach rappelle l'objectif de la séance en une phrase. Chacun montre de un à trois doigts : un, je n'y arrive pas encore ; deux, ça vient ; trois, je le fais en jeu.\n\nPuis trois ou quatre joueurs disent à voix haute une chose qu'ils ont réussie, et chacun se choisit en silence un objectif pour la prochaine séance, concret et petit : « regarder avant de recevoir », « freiner des deux côtés ». Le coach note les doigts levés pour adapter la séance suivante.",
      points_cles: ["Un objectif de séance, pas plus", "Commencer par ce qui est réussi", "L'objectif du joueur est petit et vérifiable"],
      corrections: ["Tout le monde montre trois doigts → le coach demande un exemple vécu dans la séance", "Les objectifs sont vagues, « mieux patiner » → un geste précis", "Le coach parle longtemps → deux minutes, pas plus"],
      materiel: "Aucun",
      variantes: "Plus simple : seulement les doigts levés. Plus dur : chaque joueur dit à un partenaire ce qu'il a vu de bien chez lui.",
      schema: {
        vue: "entiere",
        objets: [
          J(300, 150, "C"), J(260, 120), J(340, 120), J(250, 170), J(350, 170), J(300, 200), J(280, 100), J(320, 100),
          T(220, 40, "Un, deux ou trois doigts,\npuis un petit objectif", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_retour_phrase_prochaine_erreur",
      forme: "duo",
      nom: "Retour au calme : la phrase pour la prochaine erreur",
      categorie: "retour",
      niveau: "intermediaire",
      duree: 5,
      objectif: "Apprendre à se parler après une erreur : remplacer la phrase négative par une consigne courte qui ramène au jeu.",
      description:
        "En patinant lentement par deux sur le tour de la glace. Chacun raconte à son partenaire une erreur de la séance et ce qu'il s'est dit à ce moment-là. Ensemble, ils transforment cette phrase en consigne courte et positive, tournée vers l'action suivante : « je suis nul en revers » devient « palette fermée, je pousse » ; « encore raté » devient « prochain palet ».\n\nAu dernier tour, chacun répète sa phrase à voix basse. Le coach invite les joueurs à la redire au prochain match, juste après une erreur.",
      points_cles: ["Une phrase courte, à la première personne, tournée vers l'action", "On parle du geste, pas de soi", "On la redit au bon moment : juste après l'erreur"],
      corrections: ["La phrase reste négative → on cherche ce qu'il faut faire, pas ce qu'il ne faut pas faire", "Elle est trop longue → quatre mots au plus", "Le joueur ne trouve pas d'erreur → il en choisit une du dernier match"],
      materiel: "Aucun",
      variantes: "Plus simple : le coach propose trois phrases et chacun choisit. Plus dur : on la met en pratique dans un jeu court où chaque erreur se suit de la phrase dite tout haut.",
      schema: {
        vue: "entiere",
        objets: [
          J(150, 40), J(170, 40), J(450, 260), J(430, 260),
          L("patin", [[190, 36], [420, 30], [540, 80], [560, 150], [530, 240], [470, 266]]),
          L("patin", [[410, 264], [180, 270], [60, 220], [40, 150], [70, 70], [140, 44]]),
          T(200, 150, "Par deux, au ralenti :\nune erreur, une phrase", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_avantage_dans_les_intervalles",
      forme: "",
      nom: "Avantage numérique : se placer dans les intervalles",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "En supériorité, se placer entre deux défenseurs, là où une passe peut arriver et d'où l'on peut tirer tout de suite.",
      description:
        "Quatre attaquants en haut de la zone, au-dessus des cercles, contre deux défenseurs, le gardien. Les attaquants font circuler le palet ; ceux qui ne l'ont pas se déplacent pour être dans un intervalle : entre deux défenseurs, hors de portée de leurs crosses, la crosse prête à tirer.\n\nAu coup de sifflet, celui qui a le palet tire, même s'il n'est pas bien placé ; le coach compte combien de tirs partent sans être contrés. Puis un troisième défenseur, et quatre contre trois.",
      points_cles: ["Le corps orienté vers la cage avant de recevoir", "Entre deux défenseurs, jamais derrière l'un d'eux", "Bouger d'un pas à chaque passe : un intervalle se referme vite"],
      corrections: ["Le joueur attend derrière un défenseur → il glisse d'un pas dans l'espace", "Il reçoit dos à la cage → il s'oriente avant la passe", "Les passes sont lentes et téléphonées → une touche quand c'est possible"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : quatre contre un. Plus dur : quatre contre trois, les défenseurs peuvent sortir sur le porteur.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(205, 80), P(212, 84), J(205, 220), J(130, 40), J(130, 260), J(160, 120, "O", "", "bleu"), J(160, 190, "O", "", "bleu"),
          L("patin", [[200, 220], [190, 160]]), L("passe", [[204, 90], [192, 154]], "rouge"),
          T(60, 140, "Entre deux\ndéfenseurs", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_avantage_trois_contre_deux_cote_fort",
      forme: "",
      nom: "Avantage numérique : trois contre deux du côté fort",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Travailler le triangle du côté où est le palet : la pointe, la bande et le bas, contre deux défenseurs qui ferment les solutions.",
      description:
        "D'un côté de la zone, trois attaquants : un à la pointe, un à la bande au bas du cercle, un sous la ligne de but ou devant la cage. Deux défenseurs. Les attaquants font circuler le palet dans le triangle et cherchent un tir ou une passe vers la cage ; les défenseurs ferment, ils ne peuvent pas tout fermer.\n\nAprès trente secondes, le coach ajoute un quatrième attaquant en bas : quatre contre deux, le palet peut aller derrière la cage. Le coach demande aux attaquants de nommer à voix haute ce que les défenseurs ont laissé ouvert.",
      points_cles: ["Un triangle, jamais une ligne", "Celui qui reçoit regarde d'abord la cage", "Quand un défenseur sort, la passe va derrière lui"],
      corrections: ["Les trois attaquants s'alignent le long de la bande → l'un descend sous la ligne de but", "Le porteur force le tir contré → il passe là où le défenseur n'est pas", "Personne ne parle → le joueur sans palet annonce « ouvert »"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : trois contre un. Plus dur : le défenseur qui récupère peut dégager et marquer un point.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(205, 240), J(130, 280), P(124, 276), J(64, 230), J(150, 240, "O", "", "bleu"), J(96, 230, "O", "", "bleu"),
          L("libre", [[205, 240], [130, 280], [64, 230], [205, 240]], "orange"),
          L("passe", [[122, 272], [70, 234]], "rouge"),
          T(80, 60, "La pointe, la bande, le bas :\nun triangle", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_inferiorite_un_seul_oriente",
      forme: "",
      nom: "Infériorité numérique : un seul presse et oriente, trois attendent",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "En infériorité, ralentir la remontée adverse : un attaquant oriente le porteur vers une bande, les trois autres ferment la zone neutre de ce côté.",
      description:
        "Quatre joueurs en infériorité contre cinq qui remontent depuis leur zone. Un seul des quatre presse le porteur, en arrivant par l'intérieur pour le pousser vers une bande. Les trois autres attendent en ligne à hauteur de la ligne bleue adverse, puis glissent du côté où le palet est orienté.\n\nDès que le porteur a passé le palet, celui qui pressait revient vite au milieu pour soutenir. Le coach arrête le jeu à chaque entrée de zone et regarde : le palet est-il entré par la bande, ou par le milieu ?",
      points_cles: ["Arriver par l'intérieur, pour laisser la bande au porteur", "Les trois autres glissent ensemble du côté du palet", "Après la passe, celui qui pressait revient au milieu"],
      corrections: ["Le presseur arrive droit et le porteur passe au milieu → il arrive par l'intérieur", "Les trois restent au milieu → ils glissent vers le palet", "Le presseur continue après la passe → il revient soutenir"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : trois contre quatre, sans presseur ; on ne travaille que le glissement. Plus dur : cinq contre quatre en continu, avec entrée de zone et sortie.",
      schema: {
        vue: "entiere",
        objets: [
          J(120, 160), P(126, 164), J(70, 230, "D"), J(140, 50), J(140, 260), J(180, 150),
          J(180, 120, "O", "", "bleu"), J(330, 70, "O", "", "bleu"), J(330, 150, "O", "", "bleu"), J(330, 230, "O", "", "bleu"),
          L("patin", [[184, 124], [150, 150], [138, 166]], "bleu"),
          L("glisse", [[330, 80], [330, 110]], "bleu"), L("glisse", [[330, 160], [330, 190]], "bleu"), L("glisse", [[330, 240], [330, 260]], "bleu"),
          T(380, 40, "Un presse par l'intérieur,\ntrois glissent vers le palet", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_couleur_du_palet",
      forme: "",
      nom: "La couleur du palet décide de la cage",
      categorie: "jeu",
      niveau: "tous",
      duree: 10,
      objectif: "Jouer en écoutant : à chaque palet, la règle change selon ce qu'annonce le coach, et il faut l'appliquer tout de suite.",
      description:
        "Deux cages dans la zone, deux équipes de deux ou trois. Le coach, au milieu de la bande, lance un palet en annonçant une couleur convenue avant. « Noir » : chaque équipe marque dans la cage adverse. « Rouge » : on peut marquer dans n'importe laquelle des deux cages. « Bleu » : une seule cage compte, désignée avant le jeu.\n\nUn palet après l'autre, sans arrêter le jeu : quand un but est marqué ou que le palet sort, le coach en relance un avec une nouvelle couleur. Présences de trente secondes.",
      points_cles: ["Écouter la couleur avant de toucher le palet", "Lever la tête pour voir quelle cage est libre", "En défense, se placer selon la règle du moment"],
      corrections: ["Les joueurs jouent toujours vers la même cage → le coach multiplie les « rouge »", "Ils n'ont pas entendu → l'équipe qui se trompe perd le palet", "Tout le monde va au palet → un joueur reste devant la cage qui compte"],
      materiel: "2 cages\n15 palets\nChasubles",
      variantes: "Plus simple : deux couleurs seulement. Plus dur : la couleur change pendant le jeu, au coup de sifflet.",
      schema: {
        vue: "moitie",
        objets: [
          CG(100, 60, "bas"), CG(100, 240, "haut"), J(220, 150, "C"), P(160, 150),
          J(130, 120), J(150, 190), J(100, 150, "O", "", "bleu"), J(170, 110, "O", "", "bleu"),
          L("passe", [[214, 150], [166, 150]], "rouge"),
          T(150, 270, "« Noir », « rouge » ou « bleu »", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_regarder_derriere_puis_choisir",
      forme: "",
      nom: "Le gardien : regarder derrière la cage, puis choisir son tireur",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Suivre le palet derrière sa cage, puis se placer très vite face au joueur qui reçoit la passe dans l'enclave.",
      description:
        "Un passeur derrière la cage avec des palets, trois tireurs dans l'enclave : un devant, un à chaque poteau éloigné. Le gardien tourne la tête pour voir le palet derrière lui, du côté où il est. Le passeur sert l'un des trois tireurs ; le gardien se retourne, trouve le palet, se place et arrête.\n\nLe tireur attend que le gardien soit en position avant de tirer : on ne travaille pas le tir rapide, mais la lecture. Le passeur change de côté derrière la cage tous les trois palets.",
      points_cles: ["La tête tourne du côté où est le palet, pas de l'autre", "Se placer d'abord, puis se fixer en position", "Lire la crosse du passeur pour anticiper"],
      corrections: ["Le gardien regarde du mauvais côté de la cage → il suit le palet par-dessus l'épaule du bon côté", "Il se retourne et reste au poteau → il se recentre sur le tireur", "Il plonge avant la passe → il attend que le palet parte"],
      materiel: "15 palets",
      variantes: "Plus simple : deux tireurs. Plus dur : le tireur tire sans attendre.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(20, 150), P(26, 156), J(110, 150), J(90, 100), J(90, 200),
          L("passe", [[26, 160], [40, 186], [84, 198]], "rouge"), L("tir", [[86, 196], [56, 156]], "rouge"),
          T(120, 40, "Voir le palet derrière,\nse retourner, se placer", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_deux_cages",
      forme: "",
      nom: "Le gardien : deux cages, deux tirs",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Enchaîner un arrêt, un déplacement en patinant et un second arrêt dans une autre cage, en arrivant prêt.",
      description:
        "Deux cages côte à côte, à quelques mètres l'une de l'autre, un tireur devant chacune. Le gardien arrête le tir du premier, puis patine jusqu'à la seconde cage, se place et arrête le tir du second. Il revient ensuite vers la première.\n\nLes tireurs attendent que le gardien soit en position. Six allers-retours, puis changement de gardien. Avec plusieurs gardiens, on installe quatre cages.",
      points_cles: ["Après l'arrêt, se relever et partir tout de suite", "Patiner en regardant le second tireur", "Arriver arrêté, en position, avant le tir"],
      corrections: ["Le gardien arrive en glissant devant la cage → il freine avant", "Il tourne le dos au tireur en patinant → il patine de côté, le regard vers lui", "Il se relève lentement → les jambes sous lui d'abord"],
      materiel: "2 cages\n15 palets",
      variantes: "Plus simple : le gardien marche, sans tir sur la seconde cage. Plus dur : le second tireur tire dès que le gardien arrive.",
      schema: {
        vue: "moitie",
        objets: [
          CG(80, 100, "droite"), CG(80, 200, "droite"), J(92, 100, "G", "", "bleu"), J(170, 100), J(170, 200),
          L("tir", [[164, 100], [98, 100]], "rouge"), L("patin", [[92, 110], [100, 150], [92, 190]], "bleu"),
          L("tir", [[164, 200], [98, 200]], "rouge"),
          T(140, 40, "Arrêter, patiner,\nse placer, arrêter", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_tirs_par_la_bande",
      forme: "",
      nom: "Le gardien : les tirs qui ricochent sur la bande",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 6,
      objectif: "S'habituer aux palets déviés et aux trajectoires qui changent : une cage dans le coin, les tirs ricochent sur la bande avant d'y arriver.",
      description:
        "Une cage posée en biais dans un coin, ouverte vers la glace, à deux mètres de la bande. Un tireur, plus haut, tire contre la bande de façon que le palet ricoche vers la cage. Le gardien suit le palet depuis la crosse du tireur jusqu'au rebond sur la bande, et s'ajuste.\n\nAprès plusieurs tirs, on tourne la cage dans l'autre sens. Le tireur attend que le gardien soit prêt ; ce n'est pas un exercice de rafale.",
      points_cles: ["Suivre le palet jusqu'au rebond, pas la crosse du tireur", "Rester en position de base pendant le ricochet", "Ajuster en petits pas, pas en grand déplacement"],
      corrections: ["Le gardien se place face au tireur et ignore le rebond → il se place face au point de rebond", "Il se crispe → genoux souples, mains devant", "Le tireur enchaîne trop vite → un tir, le gardien prêt, puis le suivant"],
      materiel: "1 cage\n15 palets",
      variantes: "Plus simple : palets poussés doucement contre la bande. Plus dur : le tireur choisit entre tir direct et ricochet.",
      schema: {
        vue: "moitie",
        objets: [
          CG(80, 262, "droite"), J(92, 260, "G", "", "bleu"), J(180, 200), P(174, 204),
          L("tir", [[172, 208], [140, 296]], "rouge"), L("tir", [[138, 296], [100, 264]], "rouge"),
          T(140, 60, "Le palet ricoche sur la bande\navant d'arriver à la cage", "bleu", "petit"),
        ],
      },
    }),

    /* ── Finition à deux, variété de tirs, hanches ouvertes ─────── */

    ex({
      id: "cat_un_large_un_au_second_poteau",
      forme: "duo",
      nom: "Un large, un au second poteau",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Attaquer la cage à deux en étirant la défense : le porteur déborde par la bande, son partenaire file au second poteau par le milieu.",
      description:
        "Deux joueurs partent au coup de sifflet d'un coin de la zone neutre. Le premier prend un palet, contourne un plot et remonte le long de la bande ; le second coupe vers les points de mise au jeu, sprinte pour venir le soutenir et reçoit sa passe. Le porteur de départ coupe alors au milieu et file droit vers le second poteau, les pieds toujours en action.\n\nLe nouveau porteur entre large et tire, ou sert celui qui arrive au second poteau. Après la passe, il va lui aussi au but. Les deux bouts de la glace peuvent travailler en même temps.",
      points_cles: ["Le joueur sans palet va jusqu'au poteau, pas au milieu de l'enclave", "Les pieds ne s'arrêtent pas avant le but", "Après la passe, aller au but pour le rebond"],
      corrections: ["Le second joueur s'arrête au haut de l'enclave → il va jusqu'au poteau", "Les deux attaquants arrivent du même côté → l'un large, l'autre par le milieu", "Le porteur tire de loin sans regarder → il lève la tête vers le second poteau"],
      materiel: "2 plots\n15 palets",
      variantes: "Plus simple : le coach sert le premier à la bande, sans plot. Plus dur : un défenseur recule entre les deux et doit choisir.",
      schema: {
        vue: "entiere",
        objets: [
          G2(), K(330, 270), J(270, 280), P(278, 276), J(270, 250),
          L("conduite", [[280, 276], [330, 288], [360, 270]]), L("patin", [[276, 248], [350, 220], [380, 250]]),
          L("passe", [[362, 268], [380, 256]], "rouge"),
          L("patin", [[366, 266], [420, 200], [470, 160], [534, 138]]), L("conduite", [[386, 254], [460, 250], [490, 220]]),
          L("passe", [[492, 216], [530, 142]], "rouge"),
          T(80, 40, "Le porteur large,\nle partenaire au second poteau", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_trois_cages_trois_tirs",
      forme: "vagues",
      nom: "Trois cages, trois tirs différents",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Enchaîner trois façons de tirer sur trois cages, sans pause : un tir de l'angle, un revers, un tir du poignet.",
      description:
        "Trois cages dans une zone : la cage de la zone, et deux cages mobiles posées dans le haut de la zone, tournées vers le milieu, un gardien dans chacune si possible. Le joueur reçoit une passe du coin et tire de l'angle sur la première cage. Il ramasse un palet libre et va tirer du revers sur la deuxième, puis un troisième palet et un tir du poignet sur la troisième.\n\nIl finit en reprenant un rebond ou un palet libre pour lancer le joueur suivant. Les gardiens changent de cage de temps en temps.",
      points_cles: ["Un geste par cage : l'angle, le revers, le poignet", "Ramasser le palet en patinant, sans s'arrêter", "Viser avant de tirer, même en enchaînant"],
      corrections: ["Le joueur tire les trois fois en coup droit → le revers est obligatoire sur la deuxième", "Il s'arrête pour ramasser → il ramasse dans sa course", "Il tire sans regarder la cage → un coup d'œil avant chaque tir"],
      materiel: "3 cages\n20 palets",
      variantes: "Plus simple : deux cages. Plus dur : le joueur choisit l'ordre des tirs et le coach annonce le geste au dernier moment.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), CG(170, 60, "gauche"), CG(170, 240, "gauche"), J(50, 285), P(56, 280), J(120, 220),
          L("passe", [[58, 278], [114, 226]], "rouge"), L("tir", [[116, 218], [56, 160]], "rouge"),
          L("patin", [[124, 212], [130, 260], [150, 250]]), L("tir", [[150, 250], [164, 244]], "rouge"),
          L("patin", [[150, 240], [120, 120], [140, 70]]), L("tir", [[142, 68], [164, 62]], "rouge"),
          T(190, 140, "1. angle\n2. revers\n3. poignet", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_quatre_tirs_a_deux",
      forme: "duo",
      nom: "Quatre tirs à deux : la pointe, l'enclave, la pointe, le tour de cage",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Associer un attaquant et un défenseur sur une séquence de tirs variés, chacun allant au but quand l'autre tire.",
      description:
        "Un attaquant et un défenseur, le gardien. 1. L'attaquant passe au défenseur, à la pointe ; le défenseur glisse le long de la ligne bleue et tire, l'attaquant va devant la cage dévier ou reprendre. 2. L'attaquant ramasse un palet dans un cercle, tourne autour et tire du haut de l'enclave. 3. Il ressort un autre palet vers le défenseur, qui tire à nouveau. 4. L'attaquant ramasse un dernier palet et finit par un tour de cage ou une sortie du coin face au but.\n\nPuis l'autre paire. On change de côté à chaque série.",
      points_cles: ["Le défenseur tire bas, l'attaquant est devant la cage à ce moment-là", "Chaque tir de l'attaquant se fait en mouvement", "Le tour de cage se fait au ras du poteau"],
      corrections: ["L'attaquant regarde le tir de la pointe au lieu d'aller au but → il y est avant le tir", "Le défenseur tire arrêté → il glisse d'abord", "L'attaquant s'éloigne de la cage pour faire le tour → au ras du poteau"],
      materiel: "20 palets",
      variantes: "Plus simple : deux tirs seulement, un chacun. Plus dur : un défenseur adverse devant la cage gêne l'attaquant.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(205, 230, "D"), J(120, 260), P(114, 256),
          L("passe", [[124, 254], [198, 232]], "rouge"), L("conduite", [[205, 226], [200, 190]]), L("tir", [[198, 186], [56, 156]], "rouge"),
          L("patin", [[118, 252], [74, 180]]), L("patin", [[100, 220], [130, 190], [140, 150]]), L("tir", [[136, 148], [56, 150]], "rouge"),
          L("patin", [[70, 250], [30, 200], [26, 150], [44, 130]]),
          T(60, 40, "Pointe, enclave, pointe,\npuis le tour de cage", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_hanches_ouvertes_avec_palet",
      forme: "vagues",
      nom: "Patiner hanches ouvertes, le palet protégé",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Se déplacer de côté, les pointes des patins vers l'extérieur, pour protéger le palet et garder des passes possibles des deux côtés.",
      description:
        "D'abord sans palet, le long de la ligne bleue : le joueur glisse de côté, talons face à face, pointes vers l'extérieur, le buste tourné vers la cage. Puis avec un palet : il remonte la ligne bleue de la bande vers le milieu, hanches ouvertes, palet devant lui, en regardant la cage et ses partenaires.\n\nAvec un défenseur qui le suit d'un côté, il garde le palet du côté opposé, et peut passer vers l'un ou l'autre de ses partenaires, à la bande ou devant la cage. On change de sens pour ouvrir les deux côtés.",
      points_cles: ["Talons face à face, genoux fléchis, le poids au milieu", "Le buste tourné vers le jeu, pas vers la direction du déplacement", "Le palet devant soi, prêt à partir des deux côtés"],
      corrections: ["Le joueur se redresse et perd l'équilibre → genoux plus fléchis, ouverture moins grande", "Il tourne le dos au jeu → il regarde la cage pendant la glisse", "Le palet traîne derrière → il reste devant le corps"],
      techniques: ["TS.P 6"],
      materiel: "15 palets",
      variantes: "Plus simple : sans palet, sur la ligne. Plus dur : en tirant à la fin de la glisse, sans repositionner les patins.",
      schema: {
        vue: "moitie",
        objets: [
          G1(), J(220, 270), P(212, 270), J(130, 280), J(70, 170), J(200, 230, "O", "", "bleu"),
          L("glisse", [[220, 262], [220, 160]]), L("passe", [[214, 160], [76, 168]], "rouge"), L("passe", [[214, 170], [136, 274]], "rouge"),
          T(60, 40, "De côté, hanches ouvertes,\nle palet devant soi", "noir", "petit"),
        ],
      },
    }),
  ];
}
