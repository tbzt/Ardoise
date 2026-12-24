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
  ];
}
