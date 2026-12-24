/* Compléments du catalogue — jeux réduits à règle tactique, duels et
   défense, transitions, gardiens, coordination et hors glace.

   Ce que ces fiches ont de particulier : l'idée de chacune a été
   repérée dans un document de fédération ou de coach, puis réécrite et
   redessinée pour des adultes en loisir. Rien n'y est traduit ni
   recopié ; la provenance, la note et ce qui a été écarté se lisent
   dans `docs/bibliotheque/`.

   Le module ne connaît pas `catalogue.js`, qui lui passe ses outils de
   dessin : sans cela les deux s'importeraient l'un l'autre, et les
   identifiants d'objets repartiraient de zéro. Les fiches s'ajoutent à
   la FIN du catalogue : insérées au milieu, elles décaleraient la date
   de tous les exercices suivants et la synchro les réécrirait. */

export function exercicesComplementaires({ ex, J, P, K, T, CG, L, objet }) {
  const CE = (x, y) => objet({ t: "cerceau", x, y, couleur: "orange" });
  const PC = (x, y, angle = 0) => objet({ t: "passeur", x, y, angle, couleur: "noir" });
  const FT = (x, y) => objet({ t: "fantome", x, y, couleur: "noir" });

  /* Le jeu en travers d'une zone : deux cages face à face sur la
     largeur, leurs gardiens, et les deux plots de la médiane. */
  const travers = (x = 145) => [
    CG(x, 28, "bas"), J(x, 44, "G"), CG(x, 272, "haut"), J(x, 256, "G", "", "bleu"),
  ];
  const mediane = () => [K(62, 150), K(105, 150), K(185, 150), K(222, 150)];

  return [
    /* ── Jeux réduits : une règle, une idée ──────────────────────── */

    ex({
      id: "cat_appui_derriere_cage",
      forme: "groupes3",
      nom: "L'appui derrière la cage",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Se démarquer devant le but pendant que le palet passe derrière la cage.",
      description:
        "Dans une zone, deux cages en travers. Trois contre trois, plus un appui par équipe placé derrière la cage où elle attaque : dix joueurs avec les deux gardiens. L'appui se déplace d'un côté à l'autre de la cage, sans passer devant la ligne de but, et personne n'a le droit de l'attaquer.\n\nPour avoir le droit de tirer, l'équipe donne d'abord le palet à son appui et le récupère devant. Palet perdu : la règle repart de zéro pour l'autre équipe. Manches de quarante-cinq secondes, un nouvel appui à chaque manche.",
      points_cles: ["Dès que l'appui a le palet, les trois autres bougent : un au premier poteau, un au second, un plus haut", "L'appui lève la tête avant de recevoir, il sait déjà à qui donner", "En défense, on lâche le palet des yeux : on cherche son joueur, et on reste entre lui et la cage"],
      corrections: ["Les trois attaquants regardent l'appui sans bouger → chacun change de place à la réception de l'appui", "Les défenseurs se tournent tous vers la cage → un coup d'œil au palet, un coup d'œil à son joueur", "L'appui garde le palet → trois secondes au plus, puis il donne"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : l'appui est le coach, un seul pour les deux équipes. Plus dur : tir en une touche obligatoire sur la passe de l'appui.",
      schema: {
        vue: "moitie",
        nomPhase: "Donner à l'appui",
        objets: [
          CG(145, 46, "bas"), J(145, 62, "G"), CG(145, 254, "haut"), J(145, 238, "G", "", "bleu"),
          J(145, 282, "X", "A"), J(145, 20, "O", "A", "bleu"),
          J(100, 170), P(108, 180), J(195, 165), J(150, 130),
          J(115, 200, "O", "", "bleu"), J(172, 198, "O", "", "bleu"), J(150, 158, "O", "", "bleu"),
          L("passe", [[104, 184], [94, 240], [132, 278]], "rouge"),
          T(236, 60, "A : l'appui,\nderrière la cage\nà attaquer.\nPas de tir tant\nqu'il n'a pas eu\nle palet.", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Se démarquer, tirer",
            objets: [
              CG(145, 46, "bas"), J(145, 62, "G"), CG(145, 254, "haut"), J(145, 238, "G", "", "bleu"),
              J(145, 282, "X", "A"), P(158, 280), J(145, 20, "O", "A", "bleu"),
              J(100, 170), J(195, 165), J(150, 130),
              J(115, 200, "O", "", "bleu"), J(172, 198, "O", "", "bleu"), J(150, 158, "O", "", "bleu"),
              L("patin", [[92, 178], [84, 215], [100, 232]]), L("patin", [[205, 172], [212, 210], [200, 228]]),
              L("passe", [[162, 276], [196, 240]], "rouge"), L("tir", [[190, 226], [158, 242]], "rouge"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_joueur_libre",
      forme: "groupes3",
      nom: "Le joueur libre",
      categorie: "jeu",
      niveau: "debutant",
      duree: 8,
      objectif: "Trouver le joueur en trop : l'équipe qui a le palet est toujours une de plus.",
      description:
        "Trois contre trois en travers, avec deux gardiens, et un septième joueur en chasuble d'une autre couleur : le joueur libre. Il joue toujours avec l'équipe qui a le palet. Quand le palet change de camp, il change de camp aussi, tout de suite.\n\nL'attaque est donc à quatre contre trois en permanence. Le joueur libre passe et se démarque, il ne marque pas. On le remplace toutes les minutes, en même temps que les autres.",
      points_cles: ["Avant de recevoir, chercher la couleur du joueur libre", "Le joueur libre reste à bonne distance du porteur : une passe, pas deux mètres", "En défense à trois contre quatre : fermer le milieu, laisser la bande"],
      corrections: ["Le joueur libre suit le palet comme une ombre → il s'arrête là où une passe peut l'atteindre", "Le porteur fonce sans voir le surnombre → deux passes avant le tir pendant une manche", "Les défenseurs courent à trois sur le palet → un seul y va, les deux autres gardent le milieu"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : deux joueurs libres. Plus dur : le joueur libre n'a droit qu'à deux touches. Sans gardien : un but compte s'il passe entre deux plots.",
      schema: {
        vue: "moitie",
        objets: [
          ...travers(),
          J(95, 120), P(104, 130), J(195, 130), J(150, 175),
          J(115, 165, "O", "", "bleu"), J(180, 180, "O", "", "bleu"), J(145, 218, "O", "", "bleu"),
          J(75, 200, "X", "L", "orange"),
          L("passe", [[92, 132], [78, 188]], "rouge"), L("passe", [[86, 206], [136, 184]], "rouge"),
          L("patin", [[204, 138], [212, 185], [196, 222]]),
          T(236, 90, "L : le joueur\nlibre, toujours\navec l'équipe\nqui a le palet.\nIl passe, il ne\nmarque pas.", "orange", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_toujours_deux_contre_un",
      forme: "groupes3",
      nom: "Toujours deux contre un",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Jouer dix surnombres par manche, et apprendre à défendre seul contre deux.",
      description:
        "Deux contre deux en travers d'une zone coupée en deux par une ligne de plots, un gardien dans chaque cage : six joueurs. Dans chaque équipe, un joueur désigné reste dans la moitié où l'on attaque et n'en sort jamais. L'autre va partout.\n\nQuand le palet passe dans la moitié d'attaque, les deux coéquipiers y sont contre un seul défenseur : l'attaquant adverse, lui, attend de l'autre côté. Le défenseur qui récupère donne vite à ce joueur-là, puis traverse pour l'aider. On échange les rôles à chaque manche de quarante secondes.",
      points_cles: ["À deux : s'écarter pour obliger le défenseur à choisir", "Le défenseur seul : au milieu, crosse sur la ligne de passe, il laisse le tir au gardien", "Celui qui attend de l'autre côté bouge déjà pour être une solution"],
      corrections: ["Les deux attaquants se collent → un dans chaque couloir, la médiane entre eux", "Le défenseur se jette sur le porteur → il recule et ferme la passe", "Après la récupération, on dégage au hasard → lever la tête : un partenaire attend seul"],
      materiel: "2 cages mobiles\n4 plots\n10 palets\nChasubles",
      variantes: "Plus simple : le défenseur joue sans crosse ou crosse retournée. Plus dur : la médiane se franchit par une passe, jamais en conduite.",
      schema: {
        vue: "moitie",
        objets: [
          ...travers(), ...mediane(),
          J(90, 110), P(99, 119), J(195, 200, "X", "1"),
          J(142, 226, "O", "2", "bleu"), J(200, 85, "O", "1", "bleu"),
          L("conduite", [[98, 124], [88, 160], [92, 200]]),
          L("passe", [[104, 202], [182, 201]], "rouge"), L("tir", [[192, 212], [158, 262]], "rouge"),
          T(236, 60, "Les deux « 1 »\nne quittent pas\nleur moitié\nd'attaque.\n\nLe défenseur 2\nest seul.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_ressortir_avant_attaquer",
      forme: "groupes3",
      nom: "Derrière sa cage avant d'attaquer",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Construire une relance au lieu de balancer le palet dès qu'on l'a.",
      description:
        "Trois contre trois en travers, deux gardiens. Une seule règle change tout : l'équipe qui gagne le palet doit le faire passer derrière sa propre cage avant d'avoir le droit de tirer dans l'autre. En le conduisant ou en le passant, au choix.\n\nL'équipe qui vient de le perdre a donc quelques secondes pour gêner cette relance. Manches de quarante secondes ; quand un but est marqué, le palet repart derrière la cage de ceux qui l'ont pris.",
      points_cles: ["Celui qui gagne le palet regarde derrière lui avant de tourner", "Les deux autres s'ouvrent : un près de la bande, un au milieu, palette au sol", "Sans le palet, un seul va presser ; les autres coupent les passes"],
      corrections: ["Personne ne vient aider derrière la cage → un partenaire se place toujours de l'autre côté du but", "Les trois qui pressent derrière la cage → un seul entre, deux restent devant", "Passe en aveugle devant son but → par la bande si le milieu n'est pas libre"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : pas de pressing derrière la cage. Plus dur : le palet doit passer derrière la cage par une passe entre deux joueurs. Autre règle : le ressortir par un coach placé derrière.",
      schema: {
        vue: "moitie",
        objets: [
          ...travers(),
          J(95, 75), P(98, 62), J(205, 60), J(170, 110),
          J(130, 95, "O", "", "bleu"), J(200, 140, "O", "", "bleu"), J(110, 170, "O", "", "bleu"),
          L("conduite", [[100, 56], [118, 14], [150, 10], [178, 22]]),
          L("passe", [[184, 30], [202, 48]], "rouge"),
          L("conduite", [[212, 70], [216, 130], [196, 200]]), L("tir", [[190, 208], [156, 258]], "rouge"),
          L("patin", [[134, 84], [142, 66]], "bleu"),
          T(236, 60, "Palet gagné :\nderrière sa\npropre cage\nd'abord,\nattaque ensuite.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_appuis_exterieurs",
      forme: "actif",
      nom: "Trois contre trois avec appuis sur les côtés",
      categorie: "jeu",
      niveau: "debutant",
      duree: 10,
      objectif: "Se servir de ceux qui sont autour : donner, bouger, recevoir plus loin.",
      description:
        "Trois contre trois en travers, deux gardiens, et ceux qui attendent leur tour ne regardent pas : deux par équipe se postent sur les côtés du terrain, un vers la ligne de but, un vers la ligne bleue. Ce sont les appuis. Ils reçoivent et redonnent à leur équipe, sans entrer et sans tirer. Dix joueurs plus les gardiens.\n\nLe jeu est donc à cinq contre trois pour qui a le palet. Quarante secondes, puis les appuis entrent et les joueurs sortent se poster.",
      points_cles: ["Donner à l'appui, puis partir : on ne reste pas pour admirer sa passe", "L'appui montre sa palette au sol et redonne en deux touches", "Regarder l'appui du côté opposé : c'est souvent lui qui est libre"],
      corrections: ["On oublie les appuis → une manche où il faut un appui avant chaque tir", "L'appui garde le palet → deux touches, pas une de plus", "Tout le monde du côté du palet → un joueur reste toujours de l'autre côté"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : les appuis jouent pour les deux équipes. Plus dur : passe à un appui obligatoire avant chaque but. Trois passes de suite puis un but valent deux points.",
      schema: {
        vue: "moitie",
        objets: [
          ...travers(),
          J(58, 95, "X", "A"), J(232, 205, "X", "A"), J(58, 205, "O", "A", "bleu"), J(232, 95, "O", "A", "bleu"),
          J(120, 105), P(110, 100), J(185, 125), J(130, 185),
          J(145, 125, "O", "", "bleu"), J(180, 175, "O", "", "bleu"), J(105, 160, "O", "", "bleu"),
          L("passe", [[106, 98], [72, 95]], "rouge"), L("patin", [[118, 118], [86, 140], [84, 190], [112, 212]]),
          L("passe", [[66, 104], [106, 204]], "rouge"), L("tir", [[118, 218], [138, 258]], "rouge"),
          T(244, 118, "A : les appuis,\ndeux par\néquipe. Ils\nredonnent,\nils n'entrent\npas.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_equipe_qui_grandit",
      forme: "groupes3",
      nom: "L'équipe qui grandit",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Appeler du renfort par la passe, et s'adapter quand le nombre change.",
      description:
        "Deux contre deux en travers, deux gardiens. Chaque équipe a sa file sur la ligne bleue. Pour faire entrer le premier de sa file, il faut lui donner deux passes et les récupérer. À la deuxième, il entre dans le jeu, et le suivant prend sa place.\n\nPas de limite : une équipe patiente peut finir à cinq contre deux. L'autre a tout intérêt à gêner ces passes, ou à faire pareil. But marqué, ou une minute trente : tout le monde sort, on repart à deux contre deux.",
      points_cles: ["Compter à voix haute : combien sont-ils, combien sommes-nous ?", "En supériorité, on écarte ; en infériorité, on se resserre devant la cage", "Celui de la file bouge le long de la bleue pour rester visible"],
      corrections: ["On cherche le but tout de suite à deux → d'abord un renfort, ensuite l'attaque", "La défense reste au milieu pendant les passes → un joueur va gêner la file", "Les renforts s'entassent → chacun entre dans un couloir vide"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : une seule passe fait entrer un joueur. Plus dur : quand on perd le palet, le dernier entré ressort.",
      schema: {
        vue: "moitie",
        nomPhase: "Deux passes pour un renfort",
        objets: [
          ...travers(125),
          J(240, 100), J(258, 100), J(276, 100), J(240, 200, "O", "", "bleu"), J(258, 200, "O", "", "bleu"), J(276, 200, "O", "", "bleu"),
          J(170, 105), P(180, 104), J(95, 130), J(150, 150, "O", "", "bleu"), J(100, 190, "O", "", "bleu"),
          L("echange", [[184, 102], [228, 100]], "rouge"),
          T(150, 78, "deux allers-retours", "rouge", "petit"),
        ],
        suite: [
          {
            nom: "À trois contre deux",
            objets: [
              ...travers(125),
              J(258, 100), J(276, 100), J(240, 200, "O", "", "bleu"), J(258, 200, "O", "", "bleu"), J(276, 200, "O", "", "bleu"),
              J(222, 100), J(170, 105), P(180, 104), J(95, 130), J(150, 150, "O", "", "bleu"), J(100, 190, "O", "", "bleu"),
              L("patin", [[222, 112], [214, 165], [185, 215]]), L("patin", [[88, 140], [74, 180], [84, 222]]),
              L("conduite", [[178, 112], [185, 138], [176, 160]]), L("passe", [[172, 168], [96, 226]], "rouge"), L("tir", [[92, 236], [114, 260]], "rouge"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_deux_cages_au_choix",
      forme: "groupes3",
      nom: "Marquer dans les deux cages",
      categorie: "jeu",
      niveau: "tous",
      duree: 8,
      objectif: "Regarder derrière soi : l'espace libre est souvent à l'opposé du palet.",
      description:
        "Trois contre trois en travers, deux cages, deux gardiens. Les deux équipes peuvent marquer dans les deux cages. Quand le palet est gagné, une passe à un partenaire est obligatoire avant de tirer.\n\nOn s'aperçoit vite que foncer sur la cage la plus proche ne sert à rien : tout le monde y est. La feinte, c'est de partir d'un côté et de renverser de l'autre. Manches de quarante secondes, on compte les buts par équipe, toutes cages confondues.",
      points_cles: ["Avant de recevoir, un regard vers chaque cage", "Partir d'un côté, s'arrêter, donner de l'autre", "En défense, rester face au palet et changer de côté dès qu'il change"],
      corrections: ["Tout le jeu devant la même cage → un attaquant reste du côté opposé, il attend le renversement", "Le porteur tourne en rond → s'arrêter, lever la tête, passer", "Le gardien opposé décroche → il annonce fort quand il est seul"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : quatre contre deux. Plus dur : interdit de marquer deux fois de suite dans la même cage.",
      schema: {
        vue: "moitie",
        objets: [
          CG(145, 28, "bas"), J(145, 44, "G", "", "vert"), CG(145, 272, "haut"), J(145, 256, "G", "", "vert"),
          J(120, 185), P(130, 192), J(190, 200), J(170, 95),
          J(105, 215, "O", "", "bleu"), J(155, 220, "O", "", "bleu"), J(150, 160, "O", "", "bleu"),
          L("freinage", [[132, 196], [138, 212]]),
          L("passe", [[128, 180], [160, 104]], "rouge"), L("tir", [[168, 84], [152, 56]], "rouge"),
          T(236, 90, "Une passe après\nla récupération,\npuis on marque\ndans la cage\nqu'on veut.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_cages_dos_a_dos",
      forme: "groupes3",
      nom: "Cages dos à dos",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Attaquer et défendre autour du but, là où le palet passe tout le temps derrière.",
      description:
        "Au milieu de la zone, deux cages dos à dos, à deux mètres l'une de l'autre, un gardien dans chacune. Trois contre trois tout autour, une cage à attaquer par équipe. Le jeu tourne : pour aller de l'une à l'autre, on contourne, on passe par la bande, ou on glisse le palet dans le couloir entre les deux.\n\nUn joueur de chaque équipe reste posté à trois mètres devant la cage qu'il attaque, pour offrir une cible. Manches de quarante secondes ; le palet sorti est remplacé par le coach.",
      points_cles: ["Le poste devant la cage change d'appui sans arrêt pour rester visible", "Le porteur ne fait pas le tour seul : il cherche la passe vers le poste", "Le gardien suit le palet par-dessus son épaule, pas en se retournant"],
      corrections: ["Tout le monde tourne dans le même sens → un joueur coupe par l'autre côté", "Le poste est couvert et reste là → il échange sa place avec un partenaire", "Tirs dans les jambes → décaler d'un pas avant de tirer"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : deux contre deux avec un joueur libre. Plus dur : chaque équipe marque dans les deux cages. Sans gardien : tir au sol obligatoire.",
      schema: {
        vue: "moitie",
        objets: [
          CG(130, 150, "gauche"), J(112, 150, "G"), CG(160, 150, "droite"), J(178, 150, "G", "", "bleu"),
          J(212, 150, "X", "P"), J(150, 80), P(160, 74), J(95, 215),
          J(76, 150, "O", "P", "bleu"), J(180, 100, "O", "", "bleu"), J(200, 200, "O", "", "bleu"),
          L("conduite", [[164, 72], [205, 62], [225, 95]]), L("passe", [[224, 104], [216, 136]], "rouge"), L("tir", [[205, 158], [172, 162]], "rouge"),
          L("patin", [[106, 220], [150, 230], [182, 212]]),
          T(240, 150, "P : le poste,\ndevant la cage\noù son équipe\nattaque", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_cage_vers_la_bande",
      forme: "groupes3",
      nom: "La cage tournée vers le coin",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Protéger et passer court dans un mouchoir de poche, là où tirer vite est la seule solution.",
      description:
        "Une cage au bord du cercle de mise au jeu, ouverture vers le coin de la patinoire, un gardien dedans. Deux contre deux dans l'espace entre la cage et les bandes : les deux équipes attaquent la même cage. Quand le palet est gagné par l'équipe qui défendait, elle le ressort d'abord au-dessus du cercle, puis elle attaque à son tour.\n\nLe coach a des palets et en relance un dès que le précédent est perdu ou marqué. Quarante secondes intenses, puis deux autres paires. Un jeu dans chaque coin : douze joueurs actifs ou en récupération.",
      points_cles: ["Corps entre le défenseur et le palet, appuis larges", "Passe courte derrière la cage ou par la bande", "Tirer dès que la cage s'ouvre, sans attendre l'angle parfait"],
      corrections: ["Le porteur se colle à la bande et n'en sort plus → un demi-tour, ou une passe par la bande", "Le partenaire attend loin → il se montre à trois mètres", "On accroche avec la crosse → crosse au sol, on gagne avec les jambes"],
      materiel: "2 cages mobiles\n20 palets\nChasubles",
      variantes: "Plus simple : ajouter un joueur libre qui passe aux deux équipes. Plus dur : un contre un pendant vingt secondes.",
      schema: {
        vue: "moitie",
        objets: [
          CG(125, 195, "gauche"), J(110, 200, "G"),
          J(62, 235), P(70, 243), J(125, 255), J(80, 215, "O", "", "bleu"), J(105, 238, "O", "", "bleu"),
          J(175, 205, "C"), P(186, 200), P(188, 208), P(184, 214),
          L("passe", [[76, 248], [98, 268], [114, 260]], "rouge"), L("tir", [[118, 246], [116, 214]], "rouge"),
          L("libre", [[60, 165], [170, 165]], "vert"),
          T(50, 155, "Palet repris : le ressortir au-dessus de cette ligne", "vert", "petit"),
          J(215, 250), J(230, 250), J(215, 270, "O", "", "bleu"), J(230, 270, "O", "", "bleu"),
          T(200, 235, "paires suivantes", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_surnombre_alterne",
      forme: "groupes3",
      nom: "Trois contre deux qui s'inverse au sifflet",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Reconnaître tout de suite si l'on est un de plus ou un de moins, et changer de jeu.",
      description:
        "Trois contre deux en travers, deux gardiens. Au sifflet, un joueur de l'équipe à trois sort par la bleue, et un de l'autre équipe entre : le surnombre s'inverse, sans arrêter le jeu. Le coach siffle toutes les quinze à vingt secondes, jamais au même rythme.\n\nOn compte les buts marqués en supériorité et ceux marqués en infériorité, qui valent double. Deux files à la bleue ; celui qui sort va derrière sa file.",
      points_cles: ["Au sifflet, annoncer « plus » ou « moins »", "À trois : palet qui circule, un joueur devant la cage", "À deux : un sur le porteur, un au milieu, et on ne poursuit pas dans les coins"],
      corrections: ["L'équipe à trois se précipite → deux passes avant le tir", "L'équipe à deux continue d'attaquer à tout-va après le sifflet → d'abord revenir entre le palet et sa cage", "Celui qui sort traîne → il sort par la bleue, vite, loin du palet"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : trois contre un. Plus dur : quatre contre trois, et le coach siffle pendant une attaque.",
      schema: {
        vue: "moitie",
        nomPhase: "Les noirs à trois",
        objets: [
          ...travers(),
          J(90, 125), P(99, 134), J(195, 125), J(145, 195),
          J(120, 175, "O", "", "bleu"), J(175, 190, "O", "", "bleu"),
          J(245, 100), J(262, 100), J(245, 200, "O", "1", "bleu"), J(272, 200, "O", "", "bleu"),
          L("passe", [[104, 132], [184, 128]], "rouge"), L("passe", [[190, 136], [154, 186]], "rouge"), L("tir", [[145, 206], [145, 244]], "rouge"),
        ],
        suite: [
          {
            nom: "Sifflet : les bleus à trois",
            objets: [
              ...travers(),
              J(90, 125), J(195, 125, "X", "S"), J(145, 195),
              J(120, 175, "O", "", "bleu"), P(128, 166), J(175, 190, "O", "", "bleu"),
              J(262, 100), J(245, 200, "O", "1", "bleu"), J(272, 200, "O", "", "bleu"),
              L("patin", [[206, 122], [240, 114]]), L("patin", [[236, 190], [214, 140], [190, 90]], "bleu"),
              L("passe", [[132, 160], [182, 90]], "rouge"),
              T(240, 60, "S sort,\n1 entre", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_jouer_avec_la_pointe",
      forme: "groupes3",
      nom: "Remonter à la pointe avant d'attaquer",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Sortir le palet de la mêlée vers l'arrière, puis aller devant la cage.",
      description:
        "Deux contre deux devant la cage fixe, sous le haut des cercles, un gardien. Chaque équipe a un joueur à la ligne bleue : sa pointe. Quand une équipe gagne le palet, elle le donne d'abord à sa pointe. Alors seulement elle attaque : la pointe tire au sol ou redonne.\n\nLes deux du bas ont le temps de la passe pour changer de rôle : l'un va masquer le gardien, l'autre s'écarte. Le coach remet un palet après chaque but ou arrêt. Quarante secondes, puis trois nouveaux de chaque équipe : douze joueurs qui tournent.",
      points_cles: ["Passe à la pointe forte et au sol, par la bande si le milieu est fermé", "Celui qui a donné va devant la cage, palette au sol", "La pointe regarde avant de tirer : si un défenseur est en face, elle décale d'un pas"],
      corrections: ["La pointe tire dans les tibias → deux pas de côté, puis tirer au sol", "Personne devant le gardien au moment du tir → le passeur suit sa passe des yeux, mais ses patins vont à la cage", "Le défenseur regarde la pointe → il touche son joueur de la crosse pour savoir où il est"],
      materiel: "20 palets\nChasubles",
      variantes: "Plus simple : la pointe est le coach. Plus dur : les deux pointes peuvent descendre jusqu'au haut des cercles.",
      schema: {
        vue: "moitie",
        nomPhase: "Gagner et remonter",
        objets: [
          J(54, 150, "G"),
          J(75, 230), P(84, 238), J(118, 108), J(95, 205, "O", "", "bleu"), J(98, 88, "O", "", "bleu"),
          J(215, 215, "X", "P"), J(210, 70, "O", "P", "bleu"),
          L("passe", [[92, 240], [204, 220]], "rouge"),
          T(238, 90, "P : la pointe\ndes deux\néquipes. Palet\nà la pointe\navant toute\nattaque.", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Masquer, tirer",
            objets: [
              J(54, 150, "G"),
              J(75, 230), J(118, 108), J(95, 205, "O", "", "bleu"), J(98, 88, "O", "", "bleu"),
              J(215, 215, "X", "P"), P(204, 212), J(210, 70, "O", "P", "bleu"),
              L("patin", [[108, 116], [90, 130], [76, 143]]), L("patin", [[80, 242], [110, 252], [132, 232]]),
              L("conduite", [[202, 208], [192, 188]]), L("tir", [[186, 186], [66, 157]], "rouge"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_changer_de_ligne",
      forme: "vagues",
      nom: "Changer de ligne sans se faire prendre",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Donner le palet à la ligne qui entre, au lieu de changer quand l'autre attaque.",
      description:
        "Trois contre trois dans une zone, une seule cage et son gardien. Les autres attendent derrière la ligne bleue, par lignes de trois, une couleur de chaque côté. Le coach lance un palet dans la zone : les deux premières lignes se le disputent.\n\nL'équipe qui le gagne le fait ressortir vers sa ligne suivante. Celle-ci entre avec le palet et attaque aussitôt ; la ligne qui a donné sort. Les trois adversaires, eux, restent et défendent. S'ils récupèrent, même chose : ils donnent à leur ligne suivante. On apprend ainsi, sans discours, qu'on change quand on a le palet.",
      points_cles: ["Gagner, lever la tête, donner à la bleue", "La ligne qui entre est lancée au moment de la passe, pas arrêtée", "Ceux qui sortent sortent vite, par le côté, sans gêner"],
      corrections: ["On sort avant d'avoir donné le palet → la ligne ne bouge qu'après la passe reçue", "La ligne qui entre attend debout → elle patine sur place, palettes au sol", "Les défenseurs suivent ceux qui sortent → ils se placent entre la cage et ceux qui entrent"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : deux contre deux. Plus dur : la passe à la ligne suivante doit partir dans les cinq secondes.",
      schema: {
        vue: "moitie",
        nomPhase: "Gagner et donner",
        objets: [
          J(54, 150, "G"),
          J(85, 225), P(94, 232), J(130, 180), J(120, 110), J(105, 205, "O", "", "bleu"), J(150, 150, "O", "", "bleu"), J(95, 120, "O", "", "bleu"),
          J(245, 215), J(245, 235), J(245, 255), J(245, 50, "O", "", "bleu"), J(245, 70, "O", "", "bleu"), J(245, 90, "O", "", "bleu"),
          L("passe", [[100, 236], [232, 236]], "rouge"),
        ],
        suite: [
          {
            nom: "La ligne entre, l'autre sort",
            objets: [
              J(54, 150, "G"),
              J(85, 225, "X", "S"), J(130, 180, "X", "S"), J(120, 110, "X", "S"), J(105, 205, "O", "", "bleu"), J(150, 150, "O", "", "bleu"), J(95, 120, "O", "", "bleu"),
              J(245, 215), J(245, 235), P(236, 242), J(245, 255), J(245, 50, "O", "", "bleu"), J(245, 70, "O", "", "bleu"), J(245, 90, "O", "", "bleu"),
              L("conduite", [[232, 240], [185, 250], [140, 240]]), L("patin", [[234, 212], [200, 195], [165, 190]]),
              L("patin", [[88, 238], [110, 278], [210, 282]], "vert"), L("patin", [[136, 190], [160, 215], [215, 268]], "vert"), L("patin", [[130, 102], [170, 95], [225, 120]], "vert"),
              T(160, 30, "S : ils ont donné, ils sortent", "vert", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_regle_qui_change",
      forme: "groupes3",
      nom: "La règle qui change",
      categorie: "jeu",
      niveau: "tous",
      duree: 10,
      objectif: "Écouter, comprendre et s'adapter pendant que le jeu continue.",
      description:
        "Trois contre trois ou quatre contre quatre en travers, deux gardiens. Toutes les minutes, sans arrêter le jeu, le coach crie une nouvelle règle, et elle remplace la précédente. On la répète tout haut pour être sûr que chacun l'a entendue.\n\nQuatre règles pour commencer : « deux passes avant de tirer », « passes en revers seulement », « une passe par la bande avant chaque tir », « tout le monde au-delà de la médiane pour que le but compte ». À la fin, chaque équipe invente la sienne et l'impose une minute à l'autre.",
      points_cles: ["Répéter la règle à voix haute dès qu'on l'entend", "On ne s'arrête pas de jouer pour réfléchir", "Aider le partenaire qui n'a pas entendu"],
      corrections: ["Le jeu s'arrête à chaque annonce → annoncer pendant un temps mort du palet, puis enchaîner", "Une équipe oublie la règle → palet à l'adversaire, sans discussion", "Trop de règles à la fois → une seule à la fois, toujours"],
      materiel: "2 cages mobiles\n10 palets\nChasubles",
      variantes: "Plus simple : deux règles seulement, annoncées avant de commencer. Plus dur : une règle différente pour chaque équipe.",
      schema: {
        vue: "moitie",
        objets: [
          ...travers(), ...mediane(),
          J(90, 90), P(100, 96), J(195, 105), J(150, 185), J(110, 195, "O", "", "bleu"), J(185, 210, "O", "", "bleu"), J(140, 115, "O", "", "bleu"),
          J(262, 150, "C"),
          L("passe", [[104, 100], [184, 107]], "rouge"), L("passe", [[196, 116], [158, 176]], "rouge"), L("tir", [[149, 196], [146, 244]], "rouge"),
          T(238, 180, "« Deux passes\navant de\ntirer ! »", "rouge", "petit"),
          T(238, 90, "Une nouvelle\nrègle chaque\nminute", "noir", "petit"),
        ],
      },
    }),

    /* ── Duels et défense, sans charge ───────────────────────────── */

    ex({
      id: "cat_diriger_vers_la_bande",
      forme: "duo",
      nom: "Diriger le porteur vers la bande",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Ne laisser qu'une route au porteur : celle qui le mène contre la bande.",
      description:
        "Par deux, en zone neutre et par vagues : deux duos de chaque côté de la glace, huit joueurs au moins. Le porteur part de la ligne bleue, à trois mètres de la bande, et veut atteindre l'autre bleue. Le défenseur part en même temps, plus au centre et un peu en avance.\n\nLe défenseur ne va pas droit sur le palet : il patine en arc, reste à l'intérieur, et réduit l'espace petit à petit jusqu'à ce que le porteur n'ait plus de place. Il prend alors le palet avec la crosse. Aucune charge : celui qui touche la bande a perdu, personne ne l'y pousse. Première vague au pas, puis à mi-vitesse.",
      points_cles: ["Viser l'épaule intérieure du porteur, pas le palet", "Même vitesse que lui : on contrôle, on ne le dépasse pas", "Crosse devant, sur la glace, du côté du milieu"],
      corrections: ["Le défenseur fonce tout droit et se fait passer par l'intérieur → partir plus au centre, dessiner un arc", "Il arrive trop vite et glisse devant → ralentir à deux mètres, puis avancer à petits pas", "Il pousse avec les mains → mains sur la crosse, on gagne en se plaçant"],
      materiel: "1 palet par duo",
      variantes: "Plus simple : sans palet, le défenseur doit seulement arriver épaule contre épaule. Plus dur : départ à la même hauteur ; le porteur a le droit de s'arrêter et de repartir.",
      schema: {
        vue: "entiere",
        objets: [
          J(222, 262), P(232, 266), J(238, 200, "O", "", "bleu"),
          L("conduite", [[242, 268], [300, 272], [352, 276]]), L("patin", [[248, 204], [300, 222], [340, 252], [352, 262]], "bleu"),
          J(378, 38), P(368, 34), J(362, 100, "O", "", "bleu"),
          L("conduite", [[358, 32], [300, 28], [248, 24]]), L("patin", [[352, 96], [300, 78], [260, 48], [248, 38]], "bleu"),
          J(200, 262), J(182, 262), J(214, 190, "O", "", "bleu"), J(196, 190, "O", "", "bleu"),
          J(400, 38), J(418, 38), J(386, 110, "O", "", "bleu"), J(404, 110, "O", "", "bleu"),
          T(420, 240, "Le défenseur reste\nà l'intérieur et\nferme en arc", "bleu", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_couper_la_sortie",
      techniques: ["TS.P 19"],
      forme: "duo",
      nom: "Couper la sortie",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Lire un virage et arriver à temps : garder le palet dans la zone.",
      description:
        "Deux files à la ligne bleue, un plot près de la ligne de but et un autre à hauteur du haut du cercle. Par deux : le porteur descend, contourne le plot du bas et remonte le long de la bande pour ressortir de la zone. Le défenseur part en même temps, à l'intérieur ; il va jusqu'au plot du haut, se retourne et l'attend.\n\nToute l'affaire est là : reculer juste ce qu'il faut, à la vitesse du porteur, en restant côté milieu, et lui prendre le palet avant la bleue. Sorti avec le palet : un point. Resté dans la zone : un point pour le défenseur. On change de rôle à chaque passage, un départ toutes les dix secondes, des deux côtés.",
      points_cles: ["Le défenseur se retourne face au jeu, jamais dos au palet", "Côté milieu, crosse tendue sur la glace", "Le porteur garde la tête haute à la sortie du virage : c'est là qu'il décide"],
      corrections: ["Le défenseur attend arrêté au plot → il est déjà en mouvement quand le porteur tourne", "Il pivote du mauvais côté et perd le porteur de vue → pivoter vers la bande", "Le porteur s'écrase sur la bande → il peut aussi freiner et repartir par le milieu"],
      materiel: "4 plots\n10 palets",
      variantes: "Plus simple : le porteur n'a pas le droit de repiquer vers le milieu. Plus dur : on retire le plot du haut, le défenseur choisit son moment.",
      schema: {
        vue: "moitie",
        nomPhase: "Descendre ensemble",
        objets: [
          J(236, 240), P(226, 240), J(236, 178, "O", "", "bleu"), J(254, 240), J(254, 178, "O", "", "bleu"),
          K(80, 225), K(150, 192),
          L("conduite", [[218, 239], [160, 228], [106, 207]]), L("patin", [[226, 177], [190, 175], [162, 177]], "bleu"),
          T(60, 130, "Le porteur vers le plot du bas,\nle défenseur vers celui du haut", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Fermer la bande",
            objets: [
              K(80, 225), K(150, 192), J(102, 206), P(91, 204), J(160, 175, "O", "", "bleu"),
              L("conduite", [[84, 203], [56, 222], [70, 256], [120, 275], [196, 279]]),
              L("arriere", [[169, 180], [188, 215], [200, 262]], "bleu"),
              T(60, 130, "Il recule côté milieu et prend\nle palet avant la ligne bleue", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_garder_la_maison",
      forme: "duo",
      nom: "Garder la maison",
      categorie: "jeu",
      niveau: "debutant",
      duree: 8,
      objectif: "Défendre l'endroit d'où partent les buts, et laisser le reste.",
      description:
        "Un cercle de mise au jeu, c'est la maison. Le défenseur est dedans et n'en sort pas. L'attaquant tourne autour avec un palet : il doit y entrer pour avoir le droit de tirer, vers une cage gardée ou entre deux plots. Vingt secondes par duel, puis on échange.\n\nLe défenseur comprend vite qu'il n'a pas besoin de courir : quelques pas latéraux, la crosse au sol, et l'attaquant n'a plus de porte. Un duel dans chaque cercle, deux duos par cercle : huit joueurs, un qui joue, un qui souffle.",
      points_cles: ["Toujours entre l'attaquant et le centre du cercle", "De petits pas de côté, genoux pliés, on ne croise pas les patins", "La crosse pointe le palet, la main libre reste près du corps"],
      corrections: ["Le défenseur sort du cercle chercher le palet → il attend : c'est à l'attaquant de venir", "Il suit la feinte des mains → il regarde le nombril de l'attaquant", "L'attaquant tourne sans entrer → un départ franc, un changement de sens, puis il plonge dedans"],
      materiel: "10 palets\n4 plots",
      variantes: "Plus simple : l'attaquant marque dès qu'il arrête le palet dans le cercle. Plus dur : deux attaquants autour du cercle, un seul défenseur.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"),
          J(100, 220, "O", "", "bleu"), J(162, 215), P(156, 205),
          L("conduite", [[153, 197], [146, 178], [126, 185]]), L("patin", [[106, 210], [113, 199]], "bleu"),
          L("tir", [[118, 181], [66, 156]], "rouge"),
          J(100, 80, "O", "", "bleu"), J(162, 85), P(172, 90),
          L("conduite", [[172, 98], [160, 122], [138, 116]]), L("patin", [[108, 88], [118, 100]], "bleu"),
          J(190, 215), J(206, 215, "O", "", "bleu"), J(190, 85), J(206, 85, "O", "", "bleu"),
          T(130, 20, "La maison : le cercle.\nOn ne tire que de l'intérieur.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_crosse_sur_palet",
      forme: "duo",
      nom: "Quatre façons de prendre un palet",
      categorie: "jeu",
      niveau: "debutant",
      duree: 12,
      objectif: "Récupérer proprement avec la crosse : piquer, soulever, appuyer, balayer.",
      description:
        "Par deux, un palet, quatre ateliers de trois minutes. Dans chacun, le porteur avance doucement et laisse faire, puis il protège pour de bon.\n\n1. Piquer : face au porteur, le bras se détend d'un coup et la palette pousse le palet.\n2. Soulever : à côté de lui, on lève sa crosse par le bas du manche et on prend le palet dessous.\n3. Appuyer : au moment où il va recevoir une passe, on pose sa crosse sur la sienne.\n4. Balayer : de côté, manche presque couché, la palette fait un arc sur la glace.\n\nToujours sous les genoux. On ne tape pas, on ne crochète pas, on ne fait pas trébucher.",
      points_cles: ["Se placer d'abord, le geste vient ensuite", "Le geste est court et la crosse revient au sol", "Les patins continuent d'avancer pendant qu'on joue la crosse"],
      corrections: ["On se jette pour piquer et on se déséquilibre → le bras seul se tend, le corps reste sur ses appuis", "Le coup sur la crosse remplace le lever → glisser la palette dessous, puis monter", "On prend le palet et on s'arrête → deux poussées pour s'éloigner aussitôt"],
      materiel: "1 palet par duo",
      variantes: "Plus simple : porteur à l'arrêt. Plus dur : le défenseur choisit son geste, le porteur essaie de deviner lequel.",
      schema: {
        vue: "entiere",
        objets: [
          J(75, 75), P(88, 75), J(135, 75, "O", "", "bleu"), L("libre", [[125, 75], [96, 75]], "bleu"),
          T(60, 45, "1. Piquer, de face", "bleu", "moyen"),
          J(75, 215), P(88, 218), J(75, 238, "O", "", "bleu"), L("patin", [[98, 215], [160, 215]]), L("patin", [[88, 238], [150, 236]], "bleu"),
          T(60, 185, "2. Soulever, à côté", "bleu", "moyen"),
          J(500, 75), J(500, 100, "O", "", "bleu"), J(430, 75), P(441, 75), L("passe", [[448, 75], [488, 75]], "rouge"),
          T(410, 45, "3. Appuyer, sur la réception", "bleu", "moyen"),
          J(430, 215), P(443, 215), J(450, 245, "O", "", "bleu"), L("libre", [[460, 238], [470, 218], [456, 206]], "bleu"),
          T(410, 185, "4. Balayer, en arc", "bleu", "moyen"),
          J(300, 150, "C"),
        ],
      },
    }),

    ex({
      id: "cat_poursuite_dans_le_dos",
      techniques: ["TS.P 11"],
      forme: "duo",
      nom: "Un poursuivant dans le dos",
      categorie: "jeu",
      niveau: "debutant",
      duree: 8,
      objectif: "Aller au bout de son échappée avec quelqu'un aux trousses ; revenir sans faire de faute.",
      description:
        "Un attaquant au centre de la glace avec un palet, un poursuivant juste derrière lui, une main posée sur son dos. L'attaquant part quand il veut, sans prévenir : c'est ce départ qui donne le signal. Il file vers la cage et tire.\n\nLe poursuivant réagit, revient à sa hauteur côté milieu, et soulève la crosse au moment du tir. Il ne crochète pas et ne plonge pas : si c'est trop tard, il suit pour le rebond. Une paire de chaque côté de la ligne rouge, vers les deux cages ; huit à douze joueurs, les rôles changent à chaque passage.",
      points_cles: ["Attaquant : trois poussées à fond avant de regarder le palet", "Attaquant : passer devant la route du poursuivant pour le bloquer", "Poursuivant : deux mains sur la crosse, viser la crosse adverse et pas le palet"],
      corrections: ["L'attaquant se retourne pour voir → il écoute, il ne se retourne pas", "Le poursuivant donne un coup sur les gants → revenir à hauteur, puis lever la crosse par-dessous", "L'attaquant ralentit pour tirer → tirer en glissant, les patins toujours dans l'axe"],
      materiel: "20 palets",
      variantes: "Plus simple : le poursuivant part deux mètres en arrière. Plus dur : ils partent côte à côte, le poursuivant du côté du milieu.",
      schema: {
        vue: "entiere",
        objets: [
          J(52, 150, "G"), J(548, 150, "G"),
          J(285, 115), P(274, 112), J(302, 115, "O", "", "bleu"),
          L("conduite", [[264, 113], [180, 122], [110, 138]]), L("patin", [[290, 128], [200, 150], [122, 152]], "bleu"), L("tir", [[102, 140], [66, 148]], "rouge"),
          J(315, 185), P(326, 188), J(298, 185, "O", "", "bleu"),
          L("conduite", [[336, 187], [420, 178], [490, 162]]), L("patin", [[310, 172], [400, 150], [478, 148]], "bleu"), L("tir", [[498, 160], [534, 152]], "rouge"),
          J(290, 30), J(306, 30, "O", "", "bleu"), J(290, 270), J(306, 270, "O", "", "bleu"),
          T(80, 50, "L'attaquant part quand il veut,\nle poursuivant réagit", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_couper_les_lignes_de_tir",
      forme: "groupes3",
      nom: "Couper les lignes, à deux contre trois",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Se placer sur la ligne entre le tireur et la cage, et y revenir à chaque passe.",
      description:
        "Trois attaquants, chacun son poste : un passeur derrière la ligne de but, deux tireurs à la ligne bleue. Le passeur ne fait que passer. Les tireurs ne descendent pas sous le haut des cercles et tirent au sol, sans tir frappé. Deux défenseurs au milieu, un gardien.\n\nChaque défenseur s'occupe d'un tireur : il ferme la passe tant que le palet est en bas, puis la ligne de tir quand son tireur a reçu. Il bloque avec la crosse et les patins, debout, jamais couché. Trente secondes, puis cinq nouveaux.",
      points_cles: ["Imaginer une corde entre le palet et la cage : se mettre dessus", "Palette au sol dans la ligne de passe, tête qui tourne sans arrêt", "Avancer vers le tireur pendant que la passe voyage, s'arrêter avant qu'il tire"],
      corrections: ["Le défenseur se couche devant le tir → debout, jambières face au palet, crosse devant", "Il reste collé au tireur quand le palet est en bas → il redescend d'un ou deux mètres pour couvrir la passe", "Les deux vont au même tireur → chacun annonce le sien"],
      materiel: "15 palets",
      variantes: "Plus simple : palet en mousse ou balle, tireurs à l'arrêt. Plus dur : les deux tireurs peuvent se passer le palet entre eux.",
      schema: {
        vue: "moitie",
        nomPhase: "Palet en bas : fermer la passe",
        objets: [
          J(54, 150, "G"), J(26, 175, "X", "P"), P(30, 188), J(218, 95, "X", "T"), J(218, 205, "X", "T"),
          J(125, 112, "O", "", "bleu"), J(125, 188, "O", "", "bleu"),
          L("libre", [[36, 190], [116, 189], [206, 204]], "orange"),
          T(80, 40, "Palette dans la ligne de passe", "bleu", "petit"),
        ],
        suite: [
          {
            nom: "Palet en haut : fermer le tir",
            objets: [
              J(54, 150, "G"), J(26, 175, "X", "P"), J(218, 95, "X", "T"), J(218, 205, "X", "T"), P(208, 200),
              J(125, 112, "O", "", "bleu"), J(125, 188, "O", "", "bleu"),
              L("libre", [[200, 198], [66, 153]], "orange"), L("patin", [[134, 186], [158, 184]], "bleu"), L("patin", [[118, 120], [104, 136]], "bleu"),
              T(80, 40, "Sur la corde entre le palet et la cage", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_deux_contre_un_coin",
      forme: "groupes3",
      nom: "Deux contre un depuis le coin",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Défendre seul près de sa cage : laisser venir, fermer la passe devant le but.",
      description:
        "Deux files d'attaquants à mi-cercle d'un côté, une file de défenseurs de l'autre, un gardien. Le coach envoie un palet dans le coin. Les deux premiers attaquants vont le chercher et jouent ; le premier défenseur vient se placer.\n\nLe défenseur ne va pas dans le coin. Il se met entre les deux attaquants et la cage, un peu en triangle avec eux, la crosse dans la ligne de passe. Il force le porteur à tirer d'un mauvais angle, où le gardien l'attend. Quinze secondes de jeu, sifflet, les trois suivants. Six à douze joueurs, on tourne sur les trois files.",
      points_cles: ["Défenseur : à portée de crosse du poteau, dos à la cage", "Défenseur : la passe d'abord, le tir est pour le gardien", "Attaquants : l'un porte, l'autre s'éloigne au lieu de s'approcher"],
      corrections: ["Le défenseur sort dans le coin → la passe devant la cage part aussitôt : il reste au poteau", "Le deuxième attaquant se cache derrière le défenseur → il se décale d'un pas pour voir le palet", "Le gardien attend la passe et ouvre le poteau → le porteur est pour lui, il le dit au défenseur"],
      materiel: "15 palets",
      variantes: "Plus simple : le défenseur sans crosse. Plus dur : si le défenseur gagne le palet, il doit le ressortir de la zone.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), J(200, 150, "C"), P(190, 158), L("passe", [[184, 164], [130, 230], [72, 262]], "rouge"),
          J(150, 262), J(150, 240), J(168, 262), J(168, 240), J(130, 60, "O", "", "bleu"), J(148, 60, "O", "", "bleu"), J(166, 60, "O", "", "bleu"),
          L("patin", [[140, 266], [100, 274], [76, 272]]), L("patin", [[142, 232], [118, 205], [112, 175]]),
          L("patin", [[122, 68], [98, 110], [82, 166]], "bleu"),
          L("libre", [[76, 252], [104, 184]], "orange"),
          T(180, 210, "Le défenseur ferme\nla passe, le gardien\nprend le tir", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_barrer_le_milieu",
      forme: "vagues",
      nom: "Barrer le milieu en zone neutre",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Obliger l'attaque à passer par les côtés, à deux et en se parlant.",
      description:
        "En zone neutre. Deux plots sur une ligne bleue, dans l'axe des points de mise au jeu : entre eux, c'est la porte. Deux attaquants partent de l'autre bleue sur une passe du coach et veulent la franchir palet sur la palette. Passer la bleue en dehors de la porte ne rapporte rien : on peut ressortir et recommencer.\n\nDeux défenseurs partent du milieu. L'un oriente le porteur vers la bande ; l'autre prend le partenaire et ferme le centre. Si le palet change de côté, ils échangent leurs rôles en le disant. Vingt secondes au plus, puis quatre nouveaux. Huit à seize joueurs.",
      points_cles: ["Une épaule vers le milieu : on montre la bande au porteur", "Les deux défenseurs ne sont jamais à la même hauteur : un devant, un derrière", "Parler court : « porteur ! », « libre ! »"],
      corrections: ["Les deux défenseurs vont sur le porteur → le deuxième regarde toujours l'autre attaquant", "Ils reculent jusqu'à la porte → tenir la ligne rouge le plus longtemps possible", "Les attaquants foncent dans la bande → un s'arrête, repasse au milieu, on renverse"],
      materiel: "2 plots\n10 palets\nChasubles",
      variantes: "Plus simple : deux défenseurs contre un attaquant. Plus dur : trois attaquants contre deux défenseurs.",
      schema: {
        vue: "entiere",
        objets: [
          K(371, 80), K(371, 220), L("libre", [[371, 90], [371, 210]], "vert"), T(382, 150, "la porte", "vert", "moyen"),
          J(205, 150, "C"), P(214, 142), L("passe", [[218, 136], [236, 108]], "rouge"),
          J(236, 95), J(236, 205), J(310, 125, "O", "", "bleu"), J(330, 160, "O", "", "bleu"),
          L("conduite", [[246, 90], [290, 72], [345, 45]]), L("patin", [[246, 207], [300, 210], [345, 200]]),
          L("patin", [[314, 114], [334, 86], [348, 66]], "bleu"), L("arriere", [[337, 168], [354, 184]], "bleu"),
          J(205, 60), J(188, 60), J(205, 240), J(188, 240), J(300, 278, "O", "", "bleu"), J(318, 278, "O", "", "bleu"),
          T(400, 40, "L'un oriente vers la bande,\nl'autre garde le centre", "bleu", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_trois_vagues_ecart",
      techniques: ["TS.P 15"],
      forme: "groupes3",
      nom: "Trois attaquants l'un après l'autre",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Régler sa distance : avancer sur celui qui reçoit, reculer devant celui qui attaque.",
      description:
        "Un défenseur devant sa cage, un gardien. Trois attaquants postés : un dans chaque coin, un en haut au milieu. Le coach est à la bleue avec trois palets. Il en donne un, à qui il veut : le défenseur avance vers ce joueur pendant que la passe voyage, puis recule avec lui et défend.\n\nAu sifflet, l'attaquant tire ou lâche, et le palet suivant part vers un autre poste. Trois duels d'affilée de cinq secondes, puis quatre nouveaux entrent. C'est court et ça brûle : le défenseur ne fait qu'une série.",
      points_cles: ["Avancer pendant la passe, être arrêté quand l'attaquant lève la tête", "Garder une crosse de distance : assez près pour gêner, assez loin pour réagir", "Entre deux duels, revenir par devant la cage"],
      corrections: ["Le défenseur part après la réception → il part en même temps que le palet", "Il arrive lancé et se fait contourner → freiner à deux crosses de distance", "Il regarde le coach après le sifflet → un œil sur chaque poste en revenant"],
      materiel: "15 palets",
      variantes: "Plus simple : le coach annonce le poste avant de passer. Plus dur : deuxième palet lancé sans sifflet.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), J(80, 150, "O", "", "bleu"),
          J(70, 262, "X", "1"), J(180, 125, "X", "2"), J(70, 40, "X", "3"),
          J(245, 165, "C"), P(234, 158), P(234, 166), P(234, 174),
          L("passe", [[226, 178], [150, 230], [84, 258]], "rouge"), L("patin", [[80, 162], [78, 200], [74, 232]], "bleu"),
          L("passe", [[224, 154], [194, 132]], "rouge"), L("passe", [[226, 148], [170, 60], [84, 42]], "rouge"),
          T(150, 270, "Le défenseur part\nen même temps que la passe", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_palet_partage",
      forme: "vagues",
      nom: "Le palet partagé",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Gagner un palet qui n'est à personne, et jouer vite tant qu'on est un de plus.",
      description:
        "Deux équipes en file à la ligne bleue, de part et d'autre du milieu. Le coach lance un palet vers le haut des cercles : le premier de chaque file y va. Celui qui le gagne le passe en arrière à son partenaire, le deuxième de sa file, qui vient d'entrer. À deux, ils attaquent la cage contre le perdant.\n\nDeux secondes après cette passe, le deuxième de l'autre équipe entre à son tour et revient défendre : le deux contre un devient un deux contre deux. Il faut avoir joué avant. But, arrêt du gardien ou palet sorti : au suivant. Huit à douze joueurs.",
      points_cles: ["Au duel : arriver genoux pliés, corps entre l'autre et le palet, sans pousser", "Le partenaire crie où il est avant même que le duel soit fini", "À deux contre un : tout droit vers la cage, pas de détour"],
      corrections: ["Deux joueurs s'accrochent au palet et rien ne sort → le jouer du patin ou en arrière, tout de suite", "L'attaque attend et le surnombre disparaît → une passe, un tir", "Celui qui revient court vers le palet → il prend le joueur sans palet"],
      materiel: "20 palets\nChasubles",
      variantes: "Plus simple : personne ne revient, on reste à deux contre un. Plus dur : si la défense récupère, elle doit ressortir le palet de la zone.",
      schema: {
        vue: "moitie",
        nomPhase: "Le duel",
        objets: [
          J(54, 150, "G"), J(262, 150, "C"), P(252, 150), L("passe", [[244, 150], [172, 150]], "rouge"),
          J(238, 200, "X", "1"), J(238, 220, "X", "2"), J(238, 240), J(238, 100, "O", "1", "bleu"), J(238, 80, "O", "2", "bleu"), J(238, 60, "O", "", "bleu"),
          L("patin", [[228, 196], [195, 178], [174, 162]]), L("patin", [[228, 104], [195, 122], [174, 138]], "bleu"),
        ],
        suite: [
          {
            nom: "À deux avant le retour",
            objets: [
              J(54, 150, "G"), J(165, 162, "X", "1"), P(172, 172), J(158, 138, "O", "1", "bleu"), J(210, 215, "X", "2"), J(238, 240), J(238, 80, "O", "2", "bleu"), J(238, 60, "O", "", "bleu"),
              L("passe", [[178, 178], [198, 208]], "rouge"), L("conduite", [[200, 222], [150, 232], [110, 212]]), L("patin", [[156, 168], [125, 172], [92, 160]]),
              L("arriere", [[148, 138], [118, 142]], "bleu"), L("patin", [[228, 84], [170, 100], [122, 118]], "bleu"),
              T(40, 60, "2 bleu : il part deux secondes après", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_garder_le_point",
      techniques: ["TS.P 1", "TF.A 1"],
      forme: "duo",
      nom: "Garder le point",
      categorie: "jeu",
      niveau: "debutant",
      duree: 6,
      objectif: "Tenir sur ses appuis quand quelqu'un pousse : bas, large, et avec les jambes.",
      description:
        "Par deux, de gabarit proche. Un palet posé sur un point de mise au jeu, sans crosse. L'un se tient au-dessus du palet, dos au partenaire ; l'autre essaie de l'en écarter en poussant du haut du bras ou de la hanche, doucement d'abord. Dix secondes, puis on change.\n\nEnsuite, le bras de fer : une seule crosse tenue à quatre mains, à l'horizontale, chacun tire et pousse pour faire bouger l'autre d'un pas. Celui qui bouge un patin perd la manche. Ce n'est pas une charge et ça n'en prépare pas : on part au contact, sans élan, casque et gants mis. On s'arrête dès que l'un dit stop.",
      points_cles: ["Patins plus larges que les épaules, genoux très pliés", "La poussée vient des jambes, pas des bras", "Tête droite : elle ne descend jamais vers l'autre"],
      corrections: ["Jambes tendues, on tombe au premier contact → s'asseoir un peu plus", "On prend de l'élan → repartir au contact, épaule déjà posée", "Coudes levés → coudes contre les côtes"],
      materiel: "1 palet par duo\n1 crosse par duo",
      variantes: "Plus simple : chacun a une main sur l'épaule de l'autre, on cherche seulement à le faire bouger. Plus dur : celui qui tient le point garde le palet dans ses patins pendant quinze secondes.",
      schema: {
        vue: "entiere",
        objets: [
          P(100, 80), J(100, 92), J(118, 100, "O", "", "bleu"), P(100, 220), J(100, 208), J(118, 200, "O", "", "bleu"),
          P(244, 80), J(244, 92), J(262, 100, "O", "", "bleu"), P(244, 220), J(244, 208), J(262, 200, "O", "", "bleu"),
          T(130, 40, "1. Tenir le point", "noir", "moyen"),
          J(410, 90), J(444, 90, "O", "", "bleu"), L("libre", [[418, 90], [436, 90]]),
          J(410, 150), J(444, 150, "O", "", "bleu"), L("libre", [[418, 150], [436, 150]]),
          J(410, 210), J(444, 210, "O", "", "bleu"), L("libre", [[418, 210], [436, 210]]),
          T(385, 60, "2. Une crosse pour deux", "noir", "moyen"),
          J(330, 150, "C"),
        ],
      },
    }),

    /* ── Relances, transitions, attaque ─────────────────────────── */

    ex({
      id: "cat_recuperer_et_choisir",
      techniques: ["TS.P 7"],
      forme: "vagues",
      nom: "Récupérer au fond : regarder, puis choisir",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Savoir ce qu'on va faire du palet avant de l'avoir touché.",
      description:
        "Le coach envoie un palet au fond de la zone. Le premier défenseur part de la ligne bleue pour le chercher ; en route, il regarde par-dessus chaque épaule. Derrière lui, un chasseur part une seconde après et vient d'un seul côté. Un partenaire attend au second poteau, un ailier à mi-hauteur sur chaque bande.\n\nTrois sorties, dans cet ordre de préférence. Personne près : relance directe à l'ailier. Pression d'un côté : on contourne la cage et on sort de l'autre. Pression dans le dos : on glisse le palet derrière la cage au partenaire. Le chasseur ne prend pas le palet la première série, il montre seulement son côté. Six joueurs par passage, on tourne d'un poste.",
      points_cles: ["Deux coups d'œil avant le palet : un à cinq mètres, un juste avant", "Arriver de biais, jamais face à la bande", "Le partenaire dit ce qu'il voit : « seul ! », « contourne ! », « à moi ! »"],
      corrections: ["Le défenseur s'arrête sur le palet, dos au jeu → il le ramasse en mouvement, dans le virage", "Il choisit toujours le même côté → le chasseur change de côté sans prévenir", "Personne ne parle → le partenaire a interdiction de se taire"],
      materiel: "15 palets",
      variantes: "Plus simple : le coach annonce la sortie à l'avance, sans chasseur. Plus dur : le chasseur joue pour de vrai, et un deuxième arrive.",
      schema: {
        vue: "moitie",
        nomPhase: "Aller chercher en regardant",
        objets: [
          J(54, 150, "G"), J(262, 150, "C"), P(252, 156), L("passe", [[244, 160], [150, 235], [40, 238]], "rouge"),
          J(225, 215, "D", "1"), J(75, 115, "D", "2"), J(130, 275, "F"), J(130, 25, "F"), J(245, 250, "O", "", "bleu"),
          L("patin", [[214, 214], [130, 205], [52, 226]]), L("patin", [[234, 250], [170, 252], [110, 246]], "bleu"),
          T(100, 180, "un regard, puis un autre", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Trois sorties",
            objets: [
              J(54, 150, "G"), J(42, 232, "D", "1"), P(34, 224), J(75, 115, "D", "2"), J(130, 275, "F"), J(130, 25, "F"), J(100, 215, "O", "", "bleu"),
              L("passe", [[48, 246], [80, 278], [118, 279]], "rouge"), T(134, 252, "seul : l'ailier", "rouge", "petit"),
              L("conduite", [[28, 214], [18, 165], [20, 110], [34, 70]], "vert"), T(44, 62, "pressé d'un côté : contourner", "vert", "petit"),
              L("passe", [[32, 212], [28, 150], [40, 110], [62, 112]], "orange"), T(92, 112, "pressé dans le dos :\nau partenaire", "orange", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_relance_def_def",
      techniques: ["TS.P 20"],
      forme: "vagues",
      nom: "De défenseur à défenseur, puis devant",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Changer le palet de côté derrière, pour trouver l'ailier libre devant.",
      description:
        "Deux défenseurs et deux ailiers, sur une moitié de glace et demie. Le coach laisse un palet en zone neutre. Le premier défenseur recule, le ramasse et le donne à l'autre, à plat, d'un bord à l'autre. Il redescend aussitôt un peu en arrière : c'est l'assurance, au cas où la passe suivante est fermée.\n\nPendant ces deux touches, les ailiers sont revenus vers leur ligne bleue et repartent en courbe, chacun de son côté. Le deuxième défenseur choisit et passe devant. Les ailiers finissent au but ; les défenseurs suivent jusqu'à la bleue. Une vague de quatre toutes les quinze secondes, huit joueurs au moins.",
      points_cles: ["Le défenseur qui reçoit est déjà tourné vers l'avant", "Les ailiers arrivent lancés au moment de la passe, ni avant ni après", "Celui qui vient de donner redevient tout de suite une solution"],
      corrections: ["Les ailiers partent trop tôt et attendent arrêtés → ils ne se retournent qu'à la passe entre défenseurs", "La passe entre défenseurs est dans les patins → viser la palette, un mètre devant", "Les deux défenseurs sont sur la même ligne → l'un toujours deux mètres plus bas"],
      materiel: "15 palets",
      variantes: "Plus simple : à l'arrêt, chacun à sa place, en marchant le trajet. Plus dur : un adversaire monte sur le premier défenseur.",
      schema: {
        vue: "entiere",
        nomPhase: "D'un côté à l'autre",
        objets: [
          J(548, 150, "G"), J(300, 150, "C"), P(290, 150),
          J(270, 210, "D", "1"), J(255, 90, "D", "2"), J(390, 40, "F"), J(390, 260, "F"),
          L("arriere", [[268, 200], [262, 178], [276, 160]]), L("passe", [[270, 150], [250, 102]], "rouge"),
          L("patin", [[380, 36], [320, 30], [290, 48]]), L("patin", [[380, 264], [320, 270], [290, 252]]),
          T(405, 112, "Les ailiers reviennent\nvers le palet", "noir", "moyen"),
        ],
        suite: [
          {
            nom: "Choisir devant",
            objets: [
              J(548, 150, "G"), J(255, 90, "D", "2"), P(266, 88), J(275, 165, "D", "1"), L("arriere", [[266, 170], [244, 182], [222, 188]]), J(290, 48, "F"), J(290, 252, "F"),
              L("patin", [[300, 40], [350, 34], [400, 48]]), L("patin", [[300, 260], [350, 262], [410, 240]]),
              L("passe", [[272, 82], [390, 54]], "rouge"), L("conduite", [[410, 52], [450, 70], [484, 104]]), L("patin", [[418, 236], [470, 205], [520, 172]]),
              L("tir", [[492, 110], [536, 142]], "rouge"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_deux_contre_deux_continu",
      forme: "vagues",
      nom: "Deux contre deux sans arrêt",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Attaquer, défendre et relancer dans la même minute, comme en match.",
      description:
        "Toute la glace, deux gardiens, deux couleurs. Les défenseurs attendent en file au centre, le long de la bande ; les attaquants aux quatre coins de la zone neutre. Deux attaquants montent contre deux défenseurs et jouent l'action jusqu'au bout.\n\nPendant ce temps, deux nouveaux attaquants se placent à la ligne bleue, sans intervenir. Quand la défense récupère, elle leur donne le palet : ils partent dans l'autre sens contre deux nouveaux défenseurs. Les quatre premiers sortent par les bandes. Le palet arrêté par le gardien, c'est lui qui le remet à la défense. Douze joueurs au moins ; prévoir un vrai temps de récupération.",
      points_cles: ["Attaquants : l'un prend de la vitesse, l'autre arrive en deuxième", "Défenseurs : récupérer n'est que la moitié du travail, la passe est l'autre moitié", "Les suivants parlent et montrent la palette pour demander le palet"],
      corrections: ["La défense dégage n'importe où → pas de départ tant que la passe n'est pas reçue", "Les attaquants suivants gênent l'action → ils restent derrière la bleue", "Une action qui s'éternise → au bout de vingt secondes, le coach relance un palet"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : deux contre un. Plus dur : les deux premiers attaquants reviennent défendre jusqu'à la ligne rouge.",
      schema: {
        vue: "entiere",
        nomPhase: "L'attaque",
        objets: [
          J(52, 150, "G"), J(548, 150, "G"),
          J(300, 100, "F", "1"), P(288, 98), J(300, 200, "F", "2"), J(190, 125, "D", "", "bleu"), J(190, 180, "D", "", "bleu"),
          L("conduite", [[280, 98], [230, 80], [170, 82]]), L("patin", [[290, 202], [220, 215], [150, 205]]),
          L("arriere", [[180, 126], [130, 130]], "bleu"), L("arriere", [[180, 180], [130, 172]], "bleu"),
          J(240, 40, "F", "3", "bleu"), J(240, 260, "F", "4", "bleu"),
          J(300, 282, "D"), J(318, 282, "D"), J(300, 18, "D"), J(318, 18, "D"),
          T(330, 235, "3 et 4 attendent à la bleue", "bleu", "moyen"),
        ],
        suite: [
          {
            nom: "La récupération",
            objets: [
              J(52, 150, "G"), J(548, 150, "G"),
              J(105, 128, "D", "", "bleu"), P(114, 134), J(115, 180, "D", "", "bleu"), J(150, 90, "F", "1"), J(140, 210, "F", "2"),
              J(240, 40, "F", "3", "bleu"), J(240, 260, "F", "4", "bleu"), J(400, 120, "D"), J(400, 180, "D"),
              L("passe", [[122, 142], [228, 252]], "rouge"), L("conduite", [[252, 262], [330, 256], [400, 236]], "bleu"), L("patin", [[250, 38], [330, 46], [410, 74]], "bleu"),
              L("arriere", [[410, 120], [450, 126]]), L("arriere", [[410, 180], [450, 174]]),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_attaque_repli_relance",
      forme: "vagues",
      nom: "Attaquer, revenir, relancer",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 12,
      objectif: "Une présence complète en trois temps : on ne sort qu'après avoir relancé les siens.",
      description:
        "En travers d'une zone ou sur la longueur, deux cages, deux gardiens. Deux attaquants partent seuls vers le but ; deux adversaires partent juste derrière et reviennent les gêner. Deux coéquipiers de ces derniers attendent plus haut.\n\nDès que ceux qui reviennent ont le palet, ou que le gardien l'arrête, ils le donnent à leurs deux coéquipiers, qui attaquent l'autre cage. Les deux premiers attaquants font demi-tour : à eux de revenir. Chaque duo joue donc trois rôles d'affilée, attaquer, revenir, relancer, puis il sort. Douze joueurs, trente à quarante secondes par passage.",
      points_cles: ["Après le tir, trois poussées vers l'arrière avant de regarder le résultat", "En revenant : passer par le milieu, prendre un joueur chacun", "Relancer tête haute : les deux coéquipiers bougent, ils ne sont pas des plots"],
      corrections: ["Les attaquants regardent leur tir → le demi-tour fait partie de l'exercice", "Les deux qui reviennent vont sur le porteur → le premier prend le palet, le second prend l'autre joueur", "On ne sait plus qui sort → annoncer « un », « deux », « trois » à chaque rôle"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : ceux qui reviennent partent à la même hauteur mais sans crosse. Plus dur : trois par vague.",
      schema: {
        vue: "entiere",
        nomPhase: "1. Attaquer, revenir",
        objets: [
          J(52, 150, "G"), J(548, 150, "G"),
          J(250, 110), P(239, 108), J(250, 190), J(285, 125, "O", "", "bleu"), J(285, 175, "O", "", "bleu"), J(330, 60, "O", "A", "bleu"), J(330, 240, "O", "A", "bleu"),
          L("conduite", [[230, 108], [170, 105], [110, 125]]), L("patin", [[240, 192], [170, 198], [100, 180]]),
          L("patin", [[276, 130], [200, 140], [130, 142]], "bleu"), L("patin", [[276, 172], [200, 170], [130, 166]], "bleu"),
          J(300, 282), J(282, 282), J(300, 18, "O", "", "bleu"), J(282, 18, "O", "", "bleu"),
          T(365, 108, "A : ils attendent la relance", "bleu", "moyen"),
        ],
        suite: [
          {
            nom: "2. Relancer, repartir",
            objets: [
              J(52, 150, "G"), J(548, 150, "G"),
              J(115, 140, "O", "", "bleu"), P(124, 134), J(115, 170, "O", "", "bleu"), J(85, 115), J(85, 190),
              J(330, 60, "O", "A", "bleu"), J(330, 240, "O", "A", "bleu"), L("passe", [[132, 128], [318, 62]], "rouge"),
              L("conduite", [[342, 58], [410, 66], [480, 112]], "bleu"), L("patin", [[340, 240], [410, 232], [490, 186]], "bleu"),
              L("patin", [[94, 108], [200, 90], [380, 120]]), L("patin", [[95, 194], [200, 205], [380, 175]]),
              T(200, 160, "Les noirs reviennent à leur tour", "noir", "moyen"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_traverser_l_axe",
      forme: "groupes3",
      nom: "Traverser l'axe avant de tirer",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire bouger le gardien d'un poteau à l'autre avant de tirer.",
      description:
        "Dans la zone, on trace une ligne imaginaire de la cage au point central, marquée par trois plots. Trois attaquants contre deux défenseurs, sous le haut des cercles, un gardien. Un tir ne compte que si la passe juste avant a traversé cette ligne.\n\nLes défenseurs le savent : ils ferment le milieu. Alors il faut attirer d'un côté, puis renverser vite. Vingt secondes par action, le coach remet un palet aussitôt. Dix joueurs, deux groupes qui alternent.",
      points_cles: ["Le porteur regarde la cage, pas son partenaire : le gardien le croit", "Celui qui reçoit est déjà prêt à tirer, palette ouverte", "Le troisième reste devant la cage pour le rebond"],
      corrections: ["Trois passes en travers et aucun tir → la première passe qui traverse doit être tirée", "Passe molle au milieu → plus forte, ou par derrière la cage", "Les défenseurs suivent le palet du corps → ils bougent la crosse d'abord, les patins ensuite"],
      materiel: "3 plots\n15 palets",
      variantes: "Plus simple : trois contre un. Plus dur : tir en une touche sur la passe qui traverse.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), K(90, 150), K(135, 150), K(180, 150),
          J(130, 85, "X", "1"), P(121, 92), J(125, 225, "X", "2"), J(74, 118, "X", "3"),
          J(108, 115, "O", "", "bleu"), J(110, 185, "O", "", "bleu"),
          L("passe", [[126, 98], [148, 160], [132, 212]], "rouge"), L("tir", [[116, 219], [64, 160]], "rouge"),
          T(150, 60, "La passe franchit la ligne\ndes plots, puis on tire", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_mise_au_jeu_points",
      forme: "vagues",
      nom: "Mises au jeu à points",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Jouer les dix secondes qui suivent la mise au jeu, celles qu'on oublie toujours.",
      description:
        "Cinq contre cinq, ou quatre contre quatre, sur un point de mise au jeu en zone. Le coach engage. On joue l'action vingt secondes, puis sifflet et nouvelle mise au jeu, de l'autre côté, avec de nouveaux joueurs.\n\nChaque action rapporte. Mise au jeu gagnée et palet contrôlé : un point. Tir cadré : un point. But : deux points. Pour la défense, sortir le palet de la zone en le conduisant ou par une passe reçue : un point ; un tir bloqué : un point. On annonce le score après chaque action, et on joue en dix points.",
      points_cles: ["Avant l'engagement, chacun sait s'il va au palet ou à un joueur", "Le palet gagné en arrière est tiré vite, avec du monde devant", "La défense gagne ses points en sortant, pas en dégageant"],
      corrections: ["Les ailiers regardent l'engagement → ils partent au moment où le palet touche la glace", "Tout le monde au palet → un joueur devant la cage, toujours", "Dégagement en force dans la bande → zéro point : on cherche la passe"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : trois contre trois. Plus dur : l'attaque annonce à voix basse une combinaison avant chaque engagement.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), J(100, 56, "C"),
          J(116, 80), J(84, 80, "O", "", "bleu"), P(100, 80),
          J(116, 118), J(116, 36), J(215, 85, "X"), J(205, 165, "X"),
          J(84, 118, "O", "", "bleu"), J(84, 36, "O", "", "bleu"), J(60, 95, "O", "", "bleu"), J(78, 170, "O", "", "bleu"),
          L("passe", [[127, 80], [204, 84]], "rouge"), L("patin", [[108, 125], [84, 138]]), L("tir", [[205, 94], [66, 148]], "rouge"),
          T(80, 225, "Attaque : palet gagné 1, tir cadré 1, but 2\nDéfense : sortie propre 1, tir bloqué 1", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_percer_au_filet",
      techniques: ["TS.P 9"],
      forme: "vagues",
      nom: "Percer au filet",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Couper devant la cage au lieu de s'écarter dans le coin.",
      description:
        "Une file à la bleue de chaque côté, un plot dans chaque cercle, un gardien. Premier passage, seul : on contourne le plot par l'extérieur, le palet côté bande, puis on coupe droit vers le poteau. Deuxième passage : le coach se tient au plot et pose sa crosse, on protège le palet du corps et de la jambe intérieure.\n\nTroisième passage, un défenseur part du plot, à mi-vitesse : s'il laisse la place dehors, on perce ; s'il s'écarte trop, on coupe dedans. Une fois devant la cage, on tire ou on traverse, et on freine devant pour le rebond, jamais dans la bande du fond. Les deux côtés alternent.",
      points_cles: ["Accélérer en sortant du virage : trois croisés", "L'épaule et le genou intérieurs entre le palet et le défenseur", "Regarder le poteau éloigné dès la sortie du plot"],
      corrections: ["On finit derrière la ligne de but → couper plus tôt, dès le haut du plot", "Le palet passe du côté du défenseur → le garder côté bande jusqu'au dernier moment", "On percute le gardien → freiner ou passer devant, lui a priorité dans sa zone"],
      materiel: "2 plots\n20 palets",
      variantes: "Plus simple : sans défenseur, au pas. Plus dur : un partenaire arrive au second poteau et le défenseur doit choisir.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), K(115, 225), K(115, 75),
          J(236, 245), P(225, 247), J(254, 245), J(236, 55), P(225, 53), J(254, 55),
          L("conduite", [[218, 249], [150, 262], [98, 256], [78, 222], [72, 186]]), L("tir", [[72, 178], [62, 162]], "rouge"),
          J(132, 95, "O", "", "bleu"), L("conduite", [[218, 51], [160, 40], [104, 44], [80, 76], [74, 112]]), L("patin", [[122, 98], [100, 104]], "bleu"), L("freinage", [[76, 122], [82, 160]]),
          T(150, 145, "Dehors, puis droit au poteau.\nFreiner devant, pas au fond.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_trois_roles_en_attaque",
      forme: "vagues",
      nom: "Le porteur, le filet, le retard",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Donner un travail à chacun des trois quand on entre en zone.",
      description:
        "Trois attaquants partent de la ligne rouge, un par couloir. Le palet est au centre. Avant la bleue, le centre le donne à un ailier : l'ailier descend le long de la bande, c'est le premier rôle. Le centre file tout droit à la cage, c'est le deuxième. L'autre ailier ralentit et arrive en retard au haut des cercles, c'est le troisième.\n\nLe porteur a alors trois choix : tirer, donner devant la cage, ou donner derrière au retardataire. D'abord contre personne, puis contre deux défenseurs qui montent jusqu'à la ligne rouge. Six à douze joueurs, un départ de chaque côté à la suite.",
      points_cles: ["Passe avant la bleue, tous les trois en mouvement", "Celui qui va au filet emmène un défenseur : c'est déjà utile", "Le retardataire reste visible : ni derrière le porteur, ni derrière un défenseur"],
      corrections: ["Les trois arrivent en même temps devant → le troisième compte « un, deux » avant d'entrer", "Le porteur s'enfonce dans le coin → il choisit avant le point de mise au jeu", "Le centre regarde le palet au lieu d'y aller → il va au poteau, palette au sol, et regarde ensuite"],
      materiel: "15 palets",
      variantes: "Plus simple : le coach crie le choix du porteur. Plus dur : un défenseur supplémentaire revient par derrière sur le troisième.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"),
          J(290, 150, "X", "2"), P(279, 150), J(290, 240, "X", "1"), J(290, 55, "X", "3"),
          L("passe", [[274, 158], [250, 228]], "rouge"), L("patin", [[281, 242], [262, 244], [246, 243]]),
          L("conduite", [[238, 244], [180, 254], [130, 248]]), L("patin", [[281, 141], [200, 140], [80, 138]]), L("patin", [[280, 58], [230, 72], [172, 96]]),
          L("passe", [[122, 238], [86, 152]], "orange"), L("passe", [[132, 236], [166, 108]], "orange"),
          J(168, 184, "O", "", "bleu"), J(150, 122, "O", "", "bleu"),
          T(130, 24, "1 : le porteur\n2 : au filet\n3 : en retard, visible", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_ralentir_et_servir",
      techniques: ["TS.P 7", "TS.P 15"],
      forme: "vagues",
      nom: "Entrer, s'arrêter, servir",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Gagner une seconde en entrant en zone : freiner quand tout le monde continue.",
      description:
        "Par deux, depuis la ligne rouge. Le porteur entre large le long de la bande, jusqu'à hauteur du point de mise au jeu. Là, il freine ou tourne court vers la bande, dos au défenseur. Le défenseur, lancé, passe devant lui.\n\nLe partenaire a suivi un temps plus tard : il coupe à l'intérieur, à plat, palette au sol. Le porteur le trouve et il tire. D'abord sans défenseur, puis avec un défenseur qui recule à vitesse réelle. Une vague de chaque côté, à tour de rôle ; six joueurs au moins.",
      points_cles: ["Accélérer avant de freiner : c'est le changement de rythme qui libère", "Après l'arrêt, le palet reste côté bande et la tête se lève", "Le partenaire coupe derrière le défenseur, pas devant"],
      corrections: ["Le porteur ralentit dès la bleue → il freine au point, pas avant", "Le partenaire arrive en même temps que lui → il laisse cinq mètres d'écart", "Demi-tour vers le milieu, palet offert → toujours tourner côté bande"],
      materiel: "15 palets",
      variantes: "Plus simple : le porteur s'arrête, sans tourner. Plus dur : s'il voit que le défenseur s'arrête aussi, il repart vers la cage.",
      schema: {
        vue: "moitie",
        nomPhase: "Entrer large",
        objets: [
          J(54, 150, "G"), J(290, 262, "X", "1"), P(279, 263), J(290, 185, "X", "2"), J(200, 215, "O", "", "bleu"),
          L("conduite", [[271, 264], [200, 268], [122, 262]]), L("arriere", [[190, 214], [130, 210], [90, 205]], "bleu"), L("patin", [[280, 185], [240, 184], [205, 180]]),
        ],
        suite: [
          {
            nom: "Freiner, servir",
            objets: [
              J(54, 150, "G"), J(118, 262, "X", "1"), J(92, 212, "O", "", "bleu"), J(205, 180, "X", "2"),
              L("freinage", [[106, 262], [92, 260]]), L("conduite", [[92, 268], [104, 284], [136, 278]]), P(143, 274),
              L("patin", [[195, 178], [170, 170], [142, 170]]), L("passe", [[147, 266], [140, 182]], "rouge"), L("tir", [[130, 168], [66, 154]], "rouge"),
              L("patin", [[82, 210], [66, 214]], "bleu"),
              T(160, 235, "Il tourne côté bande,\nle défenseur dépasse", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    /* ── Passes, maniement, tirs ─────────────────────────────────── */

    ex({
      id: "cat_traverser_le_carre",
      forme: "groupes3",
      nom: "Traverser le carré",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Faire passer le palet d'un côté à l'autre en se servant de ceux du milieu.",
      description:
        "Quatre plots, un carré d'une dizaine de mètres. Dedans, deux contre deux. Dehors, chaque équipe a deux relais, postés sur deux côtés opposés : les noirs à gauche et à droite, les bleus en haut et en bas. Huit joueurs, un palet.\n\nPour marquer un point, le palet part d'un relais, passe par au moins un partenaire à l'intérieur, et arrive au relais d'en face. Deux points si les deux joueurs du milieu l'ont touché. Le palet intercepté change de sens de jeu. Quarante secondes, puis dedans et dehors échangent.",
      points_cles: ["Au milieu : se montrer entre deux adversaires, pas derrière eux", "Recevoir de profil, pour voir les deux côtés du carré", "Le relais d'en face se décale pour ouvrir la ligne"],
      corrections: ["Le joueur du milieu reçoit dos au but à atteindre → il s'ouvre avant la passe", "Passes au hasard à travers le carré → pas de point sans un relais intérieur", "Les deux du milieu se mettent sur la même ligne → l'un près, l'autre loin"],
      materiel: "4 plots\n5 palets\nChasubles",
      variantes: "Plus simple : trois au milieu contre deux. Plus dur : deux touches au maximum pour tout le monde.",
      schema: {
        vue: "moitie",
        objets: [
          K(85, 85), K(215, 85), K(85, 215), K(215, 215),
          J(68, 150), P(79, 150), J(232, 150), J(150, 68, "O", "", "bleu"), J(150, 232, "O", "", "bleu"),
          J(125, 120), J(170, 175), J(120, 186, "O", "", "bleu"), J(180, 130, "O", "", "bleu"),
          L("passe", [[86, 146], [114, 126]], "rouge"), L("passe", [[130, 132], [160, 170]], "rouge"), L("passe", [[180, 172], [222, 154]], "rouge"),
          T(80, 262, "De gauche à droite pour les noirs,\nde haut en bas pour les bleus", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_passe_et_chasse",
      techniques: ["TS.P 7", "TS.P 11"],
      forme: "vagues",
      nom: "Passe, puis chasse",
      categorie: "passe",
      niveau: "debutant",
      duree: 8,
      objectif: "Recevoir en sachant qu'on va être poursuivi : contrôler vite et partir.",
      description:
        "Deux files face à face à quinze mètres, deux plots entre elles, un peu écartés. Le premier de la file A passe au premier de la file B, puis se lance à sa poursuite. B contrôle, contourne les deux plots avec le palet en évitant d'être touché, passe au suivant de la file A et devient aussitôt son chasseur.\n\nÇa s'enchaîne sans fin : on reçoit, on fuit, on donne, on chasse, on souffle dans la file. Touché de la main avant d'avoir passé : le chasseur marque un point. Six joueurs par circuit au plus, deux ou trois circuits.",
      points_cles: ["Choisir son côté avant de recevoir le palet", "Autour du plot, le corps entre le chasseur et le palet", "La passe suivante part du côté de la palette du receveur"],
      corrections: ["On arrête le palet, on réfléchit, on est pris → première touche dans le sens du départ", "Le chasseur part avant sa passe → la passe doit arriver, sinon B a un point", "La passe finale part en catastrophe → lever la tête à la sortie du deuxième plot"],
      materiel: "2 plots par groupe\n1 palet par groupe",
      variantes: "Plus simple : le chasseur part quand B touche le palet. Plus dur : le chasseur garde sa crosse et cherche le palet.",
      schema: {
        vue: "moitie",
        objets: [
          J(60, 150, "X", "A"), J(44, 160), P(72, 146), J(240, 150, "O", "B", "bleu"), J(258, 150, "O", "", "bleu"), J(276, 150, "O", "", "bleu"),
          K(175, 85), K(125, 110),
          L("passe", [[80, 146], [228, 149]], "rouge"),
          L("conduite", [[236, 138], [212, 90], [175, 62], [135, 78], [104, 102], [90, 122]], "bleu"), L("patin", [[72, 160], [150, 176], [212, 168]]),
          T(80, 225, "Au retour, B passe au suivant de la file A\net le chasse à son tour", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_dedans_dehors",
      techniques: ["TS.M 1"],
      forme: "actif",
      nom: "Dedans, dehors",
      categorie: "passe",
      niveau: "debutant",
      duree: 8,
      objectif: "Échanger des passes en mouvement dans la circulation, avec celui qu'on a appelé.",
      description:
        "La moitié du groupe est postée tout autour de la zone, immobile, crosse au sol. L'autre moitié patine à l'intérieur, un palet chacun. On choisit quelqu'un dehors, on crie son nom, on lui passe, il rend, on repart vers un autre. Jamais deux fois de suite le même.\n\nAu premier signal, ce sont ceux du dehors qui ont les palets et ceux du dedans qui viennent les demander. Au deuxième, dedans et dehors échangent leurs places. Une minute par phase. On compte ses échanges réussis : seuls ceux qui ont commencé par un appel comptent.",
      points_cles: ["Le nom d'abord, la passe ensuite", "Patiner entre deux passes : on ne reste pas devant son partenaire", "Tête haute : le danger vient des côtés"],
      corrections: ["Tout le monde se retrouve au centre → utiliser les coins, faire le tour", "Passes échangées à deux mètres → cinq mètres au moins", "On passe sans être regardé → pas de contact visuel, pas de passe"],
      materiel: "1 palet par duo",
      variantes: "Plus simple : moins de monde dedans, passes à l'arrêt. Plus dur : passe et retour en une touche, ou des plots à contourner au milieu.",
      schema: {
        vue: "moitie",
        objets: [
          J(75, 40, "O", "", "bleu"), J(150, 24, "O", "", "bleu"), J(215, 40, "O", "", "bleu"), J(218, 110, "O", "", "bleu"), J(218, 190, "O", "", "bleu"), J(215, 260, "O", "", "bleu"), J(150, 276, "O", "", "bleu"), J(75, 260, "O", "", "bleu"),
          J(110, 90), P(112, 78), J(165, 115), P(177, 114), J(120, 180), P(112, 189), J(175, 215), P(178, 227),
          L("echange", [[110, 66], [84, 50]], "rouge"), L("echange", [[184, 114], [208, 111]], "rouge"), L("echange", [[106, 196], [84, 248]], "rouge"), L("echange", [[184, 232], [206, 252]], "rouge"),
          L("patin", [[118, 98], [138, 122], [128, 146]]), L("patin", [[166, 208], [152, 178], [162, 150]]),
          T(238, 140, "Dehors :\nimmobiles.\nDedans : un\npalet chacun.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_reculer_remiser_repartir",
      techniques: ["TS.P 19", "TS.P 20"],
      forme: "vagues",
      nom: "Reculer, remiser, repartir",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Garder les patins en marche pendant qu'on passe, qu'on reçoit et qu'on se retourne.",
      description:
        "Quatre files aux quatre coins de la zone neutre. Deux joueurs partent ensemble, de deux coins opposés, un palet chacun. Une poussée, on se retourne en arrière et on rend le palet à sa file, qui le redonne tout de suite. On contourne le rond central en marche arrière.\n\nEn haut du rond, on se remet en avant, on passe à la file d'en face, qui remise en une touche, et on file au but tirer. On rejoint la file du côté où l'on a tiré. Douze joueurs suffisent pour que ça tourne ; on ne lance les deux suivants qu'après les tirs.",
      points_cles: ["Les patins ne s'arrêtent jamais pendant une passe", "Se retourner du côté où est le palet, pour ne pas le perdre des yeux", "Les passeurs des files travaillent aussi : palette au sol, une touche"],
      corrections: ["Le demi-tour coupe toute la vitesse → se retourner sur l'élan, genoux pliés", "Les deux patineurs se gênent au rond → chacun tourne dans le même sens, à l'opposé de l'autre", "La remise arrive derrière → le passeur vise un mètre devant"],
      materiel: "20 palets",
      variantes: "Plus simple : tout en avant, sans demi-tour. Plus dur : tout en une touche, et une feinte devant un plot avant le tir.",
      schema: {
        vue: "entiere",
        nomPhase: "Rendre en reculant",
        objets: [
          J(52, 150, "G"), J(548, 150, "G"),
          J(212, 262), J(196, 262), J(388, 262), J(404, 262), J(212, 38, "O", "", "bleu"), J(196, 38, "O", "", "bleu"), J(388, 38, "O", "", "bleu"), J(404, 38, "O", "", "bleu"),
          J(252, 225, "X", "1"), P(243, 232), L("echange", [[238, 238], [222, 252]], "rouge"), L("arriere_palet", [[262, 220], [310, 214], [356, 184], [364, 150]]),
          J(348, 75, "O", "1", "bleu"), P(357, 68), L("echange", [[362, 62], [378, 48]], "rouge"), L("arriere_palet", [[338, 80], [290, 86], [244, 116], [236, 150]], "bleu"),
          T(420, 150, "En marche arrière\nautour du rond", "noir", "moyen"),
        ],
        suite: [
          {
            nom: "Remise et tir",
            objets: [
              J(52, 150, "G"), J(548, 150, "G"),
              J(212, 262), J(388, 262), J(212, 38, "O", "", "bleu"), J(388, 38, "O", "", "bleu"),
              J(364, 150, "X", "1"), P(370, 138), L("passe", [[372, 130], [386, 52]], "rouge"), L("patin", [[374, 144], [410, 120], [430, 100]]), L("passe", [[396, 50], [430, 90]], "rouge"), L("conduite", [[436, 104], [470, 116], [494, 128]]), L("tir", [[500, 131], [536, 145]], "rouge"),
              J(236, 150, "O", "1", "bleu"), P(230, 162), L("passe", [[228, 170], [214, 248]], "rouge"), L("patin", [[226, 156], [190, 180], [170, 200]], "bleu"), L("passe", [[204, 250], [170, 210]], "rouge"), L("conduite", [[164, 196], [130, 184], [106, 172]], "bleu"), L("tir", [[100, 169], [64, 155]], "rouge"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_partir_au_bon_moment",
      forme: "vagues",
      nom: "Partir au bon moment",
      categorie: "passe",
      niveau: "debutant",
      duree: 8,
      objectif: "Se lancer quand le passeur lève la tête, pour recevoir en pleine vitesse sans attendre.",
      description:
        "Une cage, un gardien, deux files à la ligne rouge, une de chaque côté, et une réserve de palets dans chaque coin. Le premier vient de tirer : au lieu de repartir dans sa file, il tourne dans le coin et ramasse un nouveau palet. C'est lui le passeur.\n\nLe suivant, à la ligne rouge, le surveille. Il ne démarre que lorsque le passeur a le palet et le regarde. Il reçoit à la hauteur de la ligne bleue, lancé, va tirer, puis tourne dans le coin à son tour. Pas de sifflet, personne ne donne le départ : ce sont les yeux qui commandent. Les deux côtés tournent en même temps, en se laissant passer devant la cage.",
      points_cles: ["Attendre en mouvement, sur de petites courbes, plutôt qu'à l'arrêt", "Départ au regard, vitesse maximale à la bleue", "Le passeur vise deux mètres devant la palette"],
      corrections: ["Le receveur est arrêté à la bleue quand la passe arrive → il est parti trop tôt : on compte une seconde de plus", "Le passeur envoie sans regarder → tête haute d'abord, c'est le signal", "Les deux côtés tirent ensemble → celui qui voit l'autre devant la cage fait un petit détour"],
      materiel: "30 palets",
      variantes: "Plus simple : le passeur est un coach dans le coin. Plus dur : la passe doit traverser vers la file d'en face.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), P(62, 268), P(70, 272), P(78, 276), P(62, 32), P(70, 28), P(78, 24),
          J(85, 255, "X", "1"), J(290, 235, "X", "2"), J(290, 255), J(290, 65, "O", "2", "bleu"), J(290, 45, "O", "", "bleu"), J(85, 45, "O", "1", "bleu"),
          L("passe", [[96, 252], [216, 228]], "rouge"), L("patin", [[280, 232], [250, 226], [230, 224]]), L("conduite", [[220, 218], [170, 204], [122, 182]]), L("tir", [[116, 178], [66, 155]], "rouge"),
          L("patin", [[118, 190], [100, 215], [66, 240]], "vert"),
          L("passe", [[96, 48], [216, 72]], "rouge"), L("patin", [[280, 68], [250, 74], [230, 76]], "bleu"),
          T(130, 130, "Après le tir : ramasser un palet\ndans le coin et devenir passeur", "vert", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_bande_en_zone_neutre",
      techniques: ["TS.P 19", "TS.P 23"],
      forme: "duo",
      nom: "Donner par la bande en zone neutre",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Rester face au palet, et trouver son partenaire par la bande quand le direct est fermé.",
      description:
        "Par deux, depuis le coin d'une zone. Passes courtes jusqu'à la ligne bleue : le palet va au coach, posté au bord de la zone neutre. Les deux joueurs continuent jusqu'après la ligne rouge, puis se retournent en s'ouvrant vers lui, sans jamais lui montrer le dos : l'un vers l'intérieur, l'autre vers la bande.\n\nLe coach redonne à celui qui est près de la bande. Il ne contrôle pas longtemps : il fait rebondir le palet sur la bande, dans l'espace, et l'autre le reprend en pleine vitesse. Tir de loin, et les deux suivent au but. Un départ toutes les dix secondes, une moitié de glace par coach.",
      points_cles: ["S'ouvrir vers le palet : on voit toujours le coach", "Par la bande, l'angle d'arrivée est l'angle de départ", "Celui qui reprend est en avance sur le palet d'une ou deux poussées"],
      corrections: ["Le palet revient dans les patins du passeur → jouer la bande plus loin devant soi", "Les deux joueurs sont côte à côte → l'un large, l'autre au milieu, cinq mètres entre eux", "On regarde son tir de loin → on suit jusqu'au gardien"],
      materiel: "15 palets",
      variantes: "Plus simple : le coach donne directement à celui du milieu. Plus dur : un adversaire à la bleue, à contourner par la bande.",
      schema: {
        vue: "entiere",
        nomPhase: "Jusqu'au coach",
        objets: [
          J(75, 225, "X", "1"), P(86, 228), J(75, 185, "X", "2"), J(60, 245), J(55, 190), J(270, 190, "C"), J(548, 150, "G"),
          L("patin", [[92, 236], [160, 246], [260, 250], [335, 252]]), L("patin", [[86, 182], [160, 176], [260, 160], [335, 170]]),
          L("echange", [[120, 232], [120, 188]], "rouge"), L("echange", [[170, 238], [170, 184]], "rouge"), L("passe", [[215, 240], [260, 200]], "rouge"),
          T(350, 120, "Se retourner\nface au coach", "noir", "moyen"),
        ],
        suite: [
          {
            nom: "Par la bande",
            objets: [
              J(270, 190, "C"), J(340, 252, "X", "1"), J(340, 170, "X", "2"), J(548, 150, "G"),
              L("passe", [[281, 196], [328, 246]], "rouge"), L("passe", [[352, 260], [395, 294], [434, 250]], "rouge"),
              L("patin", [[350, 174], [400, 200], [432, 234]]), L("conduite", [[442, 236], [468, 220], [484, 204]]), L("tir", [[490, 198], [536, 158]], "rouge"),
              L("patin", [[352, 246], [400, 170], [510, 140]]),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_moins_de_palets",
      techniques: ["TS.M 1"],
      forme: "actif",
      nom: "Toujours un palet de moins",
      categorie: "maniement",
      niveau: "tous",
      duree: 6,
      objectif: "Garder son palet dans la foule, ou aller en reprendre un tout de suite.",
      description:
        "Tout le groupe dans une zone, et moins de palets que de joueurs : pour dix joueurs, on commence à six. Celui qui n'en a pas en prend un à quelqu'un, avec la crosse seulement. Celui qui le perd ne se plaint pas, il en cherche un autre.\n\nVingt à trente secondes, sifflet : ceux qui ont un palet marquent un point. Le coach en retire un, et on recommence. À deux ou trois palets pour dix, garder seul devient impossible : on autorise alors les passes, et chacun découvre qu'il a des amis.",
      points_cles: ["Un regard par seconde par-dessus l'épaule", "Tourner le dos à celui qui vient, le palet loin de lui", "Palet perdu : trois poussées tout de suite, sans regarder qui l'a pris"],
      corrections: ["On se cache dans un coin → interdit de s'arrêter plus de deux secondes", "Coups sur les crosses et les patins → palet rendu, et on repart sans palet", "Toujours les mêmes sans palet → faire deux groupes de niveau"],
      materiel: "10 palets",
      variantes: "Plus simple : autant de palets que de joueurs moins un. Plus dur : crosse tenue à une main, ou zone réduite de moitié.",
      schema: {
        vue: "moitie",
        objets: [
          J(80, 70), P(91, 68), J(140, 60), J(190, 90), P(196, 101), J(100, 130), P(90, 136), J(160, 140), J(70, 200), P(81, 204),
          J(130, 215), P(134, 203), J(195, 200), J(110, 260), P(121, 260), J(180, 255),
          J(245, 150, "C"), P(256, 142), P(256, 150), P(256, 158),
          L("patin", [[150, 64], [168, 74], [182, 84]]), L("patin", [[152, 146], [125, 146], [106, 138]]), L("patin", [[185, 204], [160, 210], [142, 214]]), L("patin", [[170, 258], [145, 264], [128, 264]]),
          L("conduite", [[92, 210], [112, 222], [100, 238]]),
          T(236, 185, "Un palet retiré\nà chaque\nmanche", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_circuit_mains_hors_glace",
      techniques: ["TF.A 2"],
      forme: "actif",
      nom: "Hors glace : le circuit des mains",
      categorie: "maniement",
      niveau: "debutant",
      duree: 12,
      objectif: "Délier les mains et les yeux sans glace, avec une balle et sa crosse.",
      description:
        "Hors glace, en baskets, sur un sol plat. Quatre ateliers, trente secondes d'effort, trente secondes de pause, deux tours. De quatre à seize joueurs, chacun sa balle.\n\n1. Changer de main : crosse à l'horizontale devant soi, on la lâche d'une main pour la reprendre dessus, puis dessous, en la gardant à plat.\n2. Marche accroupie : on manie la balle en avançant et on descend peu à peu en flexion, puis on remonte.\n3. Sous la crosse : une crosse posée sur deux boîtes ; la balle roule dessous, on saute par-dessus et on la reprend de l'autre côté.\n4. Rebonds sur la palette : on fait sauter la balle sur la palette, coup droit puis revers.",
      points_cles: ["Main du haut ferme, main du bas qui coulisse", "Regard loin devant : la balle se sent, elle ne se surveille pas", "Réceptions de saut souples, genoux au-dessus des pieds"],
      corrections: ["La balle s'échappe tout le temps → ralentir, faire des gestes plus petits", "Dos rond dans la marche accroupie → poitrine ouverte, on descend moins bas", "On saute les jambes raides → on doit à peine entendre la réception"],
      materiel: "1 balle par joueur\n2 crosses par atelier\nCrosses\nBaskets",
      variantes: "Plus simple : à l'arrêt, sans sauter, on enjambe la crosse. Plus dur : atelier 2 en marche arrière ; atelier 4 en marchant.",
      schema: {
        vue: "entiere",
        objets: [
          T(60, 40, "1. Changer de main", "bleu", "moyen"), J(110, 90), L("libre", [[90, 76], [130, 76]], "orange"),
          T(400, 40, "2. Marche accroupie", "bleu", "moyen"), J(410, 95), P(422, 100), L("conduite", [[430, 100], [470, 104], [520, 100]]),
          T(60, 185, "3. Sous la crosse, par-dessus", "bleu", "moyen"), L("libre", [[120, 205], [120, 260]], "orange"), J(95, 225), P(106, 236), L("passe", [[110, 238], [142, 238]], "rouge"), L("patin", [[100, 214], [120, 200], [142, 220]]),
          T(400, 185, "4. Rebonds sur la palette", "bleu", "moyen"), J(440, 235), P(454, 222), L("libre", [[446, 240], [464, 240]], "orange"),
          T(232, 150, "Hors glace, en baskets", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_balle_en_l_air_mur",
      forme: "duo",
      nom: "Hors glace : rabattre la balle",
      categorie: "maniement",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Ramener au sol ce qui arrive en l'air : le geste des palets qui rebondissent.",
      description:
        "Hors glace, par deux, une balle molle, à quatre mètres l'un de l'autre. L'un lance la balle à la main, en cloche, vers la hanche de son partenaire. Celui-ci la rabat au sol avec la palette, la contrôle et la rend au ras du sol. Dix de chaque côté, puis on échange.\n\nEnsuite, avec un mur : le lanceur se place derrière le joueur et envoie la balle contre le mur ; le joueur la prend au rebond et la rabat. On finit par la déviation : au lieu de rabattre, on oriente la palette pour envoyer la balle vers une cible. Jamais au-dessus des épaules.",
      points_cles: ["Suivre la balle des yeux jusqu'à la palette", "La palette descend avec la balle, elle ne la frappe pas", "Prêt avant le lancer : genoux pliés, crosse à mi-hauteur"],
      corrections: ["On tape la balle vers l'avant → poignets souples, palette qui recule un peu", "On recule la tête → lancer plus doux, balle en mousse", "Crosse qui monte trop haut → le lanceur vise plus bas"],
      materiel: "1 balle par duo\nCrosses\nBaskets",
      variantes: "Plus simple : la balle rebondit une fois au sol avant d'être prise. Plus dur : lancer annoncé au dernier moment, à gauche ou à droite.",
      schema: {
        vue: "moitie",
        nomPhase: "Face à face",
        objets: [
          J(90, 110, "O", "", "bleu"), P(100, 102), J(200, 110), L("passe", [[104, 98], [150, 66], [190, 98]], "rouge"), L("passe", [[192, 122], [104, 118]], "bleu"),
          T(110, 50, "lancer en cloche", "rouge", "petit"), T(105, 145, "rendre au ras du sol", "bleu", "petit"),
          J(90, 210, "O", "", "bleu"), P(100, 202), J(200, 210), L("passe", [[104, 198], [150, 166], [190, 198]], "rouge"), L("passe", [[192, 222], [104, 218]], "bleu"),
        ],
        suite: [
          {
            nom: "Au rebond du mur",
            objets: [
              L("libre", [[70, 80], [70, 230]], "noir"), T(40, 70, "un mur", "noir", "petit"),
              J(150, 150), J(220, 175, "O", "", "bleu"), P(210, 180),
              L("passe", [[204, 184], [76, 182]], "rouge"), L("passe", [[78, 174], [138, 154]], "rouge"),
              T(110, 230, "Le lanceur est derrière,\nle joueur regarde le mur", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_trois_tirs_en_reculant",
      techniques: ["TS.P 4"],
      forme: "vagues",
      nom: "Trois tirs, en s'éloignant",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Rester un danger après son tir : au rebond, puis en se redonnant de l'espace.",
      description:
        "Un joueur à la fois, une file au haut du cercle, le coach dans le coin avec les palets, un gardien. Premier tir du poignet depuis le cercle. Le joueur suit jusqu'à la cage et reçoit aussitôt un deuxième palet du coach, à deux mètres du but : tir court, tout de suite.\n\nIl touche le poteau de la main, puis recule face au palet jusqu'au milieu, entre les deux cercles. Troisième passe, troisième tir. Quinze secondes à fond, et le suivant part pendant que le gardien se replace. On change de côté à mi-temps. Au-delà de six joueurs, ouvrir l'autre cage.",
      points_cles: ["Après le premier tir, foncer : le deuxième palet est déjà parti", "Reculer sans quitter le coach des yeux, palette au sol", "Le troisième tir part en deux temps au plus : recevoir, tirer"],
      corrections: ["On regarde où est allé le tir → le coach passe sans attendre", "On se retourne pour s'éloigner → reculer, face au jeu", "Trois tirs de suite dans le plastron → annoncer un côté avant de tirer"],
      materiel: "30 palets",
      variantes: "Plus simple : s'arrêter entre chaque tir. Plus dur : les deux derniers en une touche.",
      schema: {
        vue: "moitie",
        nomPhase: "Tirer, suivre",
        objets: [
          J(54, 150, "G"), J(150, 90, "X", "1"), P(139, 94), J(178, 72), J(200, 62), J(60, 235, "C"), P(48, 244), P(56, 250), P(66, 250),
          L("tir", [[132, 98], [66, 144]], "rouge"), L("patin", [[148, 102], [120, 140], [92, 162]]),
          L("passe", [[64, 224], [78, 178]], "rouge"),
          T(105, 200, "deuxième tir, au rebond", "rouge", "petit"),
        ],
        suite: [
          {
            nom: "Reculer, tirer encore",
            objets: [
              J(54, 150, "G"), J(80, 168, "X", "1"), J(60, 235, "C"), P(48, 244), P(66, 250), J(178, 72), J(200, 62),
              L("arriere", [[90, 170], [120, 166], [152, 152]]), L("passe", [[72, 230], [152, 166]], "rouge"), L("tir", [[148, 142], [66, 147]], "rouge"),
              T(120, 215, "Il recule face au coach", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_tire_et_va_masquer",
      forme: "vagues",
      nom: "Tire, puis va masquer",
      categorie: "tir",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Enchaîner deux rôles : tireur, puis écran pour le tir suivant.",
      description:
        "Deux files à la ligne bleue, l'une près de la bande, l'autre au milieu, un gardien. Le premier de la bande descend et tire en mouvement depuis le cercle. Il ne repart pas : il va ramasser un palet dans le coin et le remonte, par une passe, au premier de la file du milieu.\n\nCelui-ci fait deux pas de côté pour ouvrir sa ligne et tire au sol. Pendant ce temps le premier est allé devant le gardien, palette sur la glace, pour masquer ou dévier. Il ressort par l'autre côté. Le tireur de la bleue passe dans la file de la bande. Six à dix joueurs, puis on change de côté.",
      points_cles: ["Après la passe vers la bleue, tout droit devant la cage", "Devant le gardien : pieds larges, tête tournée vers le tireur", "À la bleue : bouger d'abord, tirer ensuite, toujours au sol"],
      corrections: ["Le tir part dans le partenaire → tir au ras de la glace, et décaler avant de tirer", "L'écran se tient à côté du gardien → il se place entre ses yeux et le palet, sans le toucher", "La remontée du palet est molle → la jouer par la bande si elle traîne"],
      materiel: "20 palets",
      variantes: "Plus simple : pas d'écran, on suit pour le rebond. Plus dur : un défenseur devant la cage dispute la place, sans pousser.",
      schema: {
        vue: "moitie",
        nomPhase: "Premier tir",
        objets: [
          J(54, 150, "G"), J(236, 245, "X", "1"), P(225, 246), J(264, 245), J(236, 165, "X", "2"), J(264, 165), P(62, 262), P(70, 266), P(78, 270),
          L("conduite", [[217, 246], [170, 240], [128, 220]]), L("tir", [[121, 214], [66, 159]], "rouge"), L("patin", [[118, 224], [96, 244], [84, 258]]),
        ],
        suite: [
          {
            nom: "Remonter, masquer, tirer",
            objets: [
              J(54, 150, "G"), J(80, 252, "X", "1"), P(88, 260), J(236, 165, "X", "2"), J(264, 165), J(236, 245), J(264, 245),
              L("passe", [[98, 260], [226, 172]], "rouge"), L("patin", [[80, 240], [82, 200], [76, 172]]),
              L("conduite", [[228, 158], [216, 142], [212, 124]]), L("tir", [[202, 122], [66, 146]], "rouge"),
              T(100, 60, "Tir au sol, le 1 devant le gardien", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_dix_palets_a_deux",
      forme: "relais",
      nom: "Dix palets à deux",
      categorie: "tir",
      niveau: "tous",
      duree: 8,
      objectif: "Conclure à deux contre le gardien, vite, et recommencer jusqu'à ce que ça rentre.",
      description:
        "Deux équipes, une par moitié de glace, un gardien chacune. Dix palets alignés sur la ligne bleue de chaque côté. Au signal, deux joueurs prennent un palet et vont marquer. On ne repart pas tant que ce n'est pas dedans : on prend les rebonds, on se repasse le palet, on insiste.\n\nBut : les deux ressortent à fond, et la paire suivante part dès qu'ils ont franchi la ligne bleue. La première équipe à avoir marqué ses dix palets gagne. Quatre à huit joueurs par équipe. Si une paire est bloquée plus de vingt secondes, elle laisse son palet et ressort : il restera à marquer à la fin.",
      points_cles: ["Une passe, un tir : le gardien n'aime pas bouger", "Le deuxième s'arrête devant la cage, palette au sol", "Encourager la paire sur la glace, partir au bon moment"],
      corrections: ["Les deux arrivent en ligne → un devant, un en retrait", "On tire sans regarder parce qu'on se presse → la passe est plus rapide qu'un tir arrêté", "La paire suivante part trop tôt → elle revient toucher la bleue"],
      materiel: "20 palets",
      variantes: "Plus simple : cinq palets, ou trois joueurs par vague. Plus dur : le but ne compte que sur une passe.",
      schema: {
        vue: "entiere",
        objets: [
          J(52, 150, "G"), J(548, 150, "G"),
          P(229, 90), P(229, 102), P(229, 114), P(229, 126), P(229, 174), P(229, 186), P(229, 198), P(229, 210),
          P(371, 90), P(371, 102), P(371, 114), P(371, 126), P(371, 174), P(371, 186), P(371, 198), P(371, 210),
          J(190, 125), P(180, 120), J(190, 185), J(270, 40), J(270, 60), J(252, 40), J(252, 60),
          J(410, 175, "O", "", "bleu"), P(420, 180), J(410, 115, "O", "", "bleu"), J(330, 260, "O", "", "bleu"), J(330, 240, "O", "", "bleu"), J(348, 260, "O", "", "bleu"), J(348, 240, "O", "", "bleu"),
          L("conduite", [[172, 118], [140, 114], [112, 118]]), L("patin", [[180, 188], [130, 186], [90, 174]]), L("passe", [[106, 122], [84, 164]], "rouge"), L("tir", [[78, 168], [64, 158]], "rouge"),
          L("conduite", [[428, 182], [460, 186], [488, 182]], "bleu"), L("patin", [[420, 112], [470, 114], [510, 126]], "bleu"), L("passe", [[494, 178], [514, 138]], "rouge"), L("tir", [[520, 132], [536, 142]], "rouge"),
          T(262, 150, "Marqué ? On ressort\net la paire suivante part", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_quatre_relais_un_tir",
      forme: "vagues",
      nom: "Quatre relais, un tir",
      categorie: "passe",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Donner et recevoir sans manier, à pleine vitesse, sur toute la largeur.",
      description:
        "Quatre files aux coins de la zone neutre, juste derrière les lignes bleues. Le premier d'une file part avec un palet et fait le tour des files : passe et retour avec la file d'en face, puis avec la suivante, puis avec la troisième, puis avec la sienne, et il va tirer sur la cage devant lui.\n\nQuatre une-deux, un tir, et pas un dribble : le palet reste sur la palette moins d'une seconde. Ceux des files sont de vrais passeurs, prêts, palette au sol. D'abord un seul joueur à la fois ; quand ça tourne, deux ensemble depuis deux coins opposés. Huit joueurs au moins.",
      points_cles: ["Passer, puis accélérer : la remise arrive dans la course", "Prendre toute la largeur au lieu de couper court", "Tir en foulée, avant le haut des cercles"],
      corrections: ["Le patineur ralentit pour recevoir → la remise doit partir plus devant", "Il manie entre deux passes → compter ses touches à voix haute : une, deux", "Les files s'endorment → le passeur annonce le prénom de celui qui arrive"],
      materiel: "20 palets",
      variantes: "Plus simple : deux relais seulement. Plus dur : deux joueurs partent en même temps de deux coins opposés.",
      schema: {
        vue: "entiere",
        objets: [
          J(548, 150, "G"),
          J(218, 236, "X", "1"), P(224, 246), J(205, 262, "X", "d"), J(205, 281), J(205, 42, "X", "a"), J(205, 23), J(395, 42, "X", "b"), J(395, 23), J(395, 258, "X", "c"), J(395, 277),
          L("patin", [[221, 224], [228, 160], [240, 92], [290, 72], [350, 90], [362, 150], [350, 210], [310, 226], [262, 232]]),
          L("echange", [[224, 108], [210, 54]], "rouge"), L("echange", [[340, 78], [384, 50]], "rouge"), L("echange", [[352, 218], [384, 250]], "rouge"), L("echange", [[256, 242], [218, 261]], "rouge"),
          L("conduite", [[258, 222], [330, 180], [420, 170], [480, 164]]), L("tir", [[488, 162], [536, 154]], "rouge"),
          T(405, 105, "a, b, c, puis sa file :\nquatre une-deux", "noir", "moyen"),
        ],
      },
    }),

    /* ── Appuis, coordination, échauffement, retour au calme ─────── */

    ex({
      id: "cat_autour_de_sa_crosse",
      techniques: ["TF.M 2", "TF.A 1"],
      forme: "actif",
      nom: "Autour de sa crosse",
      categorie: "patinage",
      niveau: "debutant",
      duree: 8,
      objectif: "Sentir ses quatre carres dans trois mètres carrés, sans file d'attente.",
      description:
        "Chacun pose sa crosse sur la glace, à trois mètres de ses voisins. Tout se passe autour. Vingt secondes par consigne, dix secondes de repos, dans les deux sens.\n\n1. Le tour de la crosse sur le patin extérieur, carre interne, l'autre pied qui pousse.\n2. Le même tour sur le patin intérieur, carre externe.\n3. Un huit autour des deux bouts : la carre change au milieu.\n4. Sauter par-dessus de côté, pieds joints, puis d'un pied sur l'autre.\n\nLe coach circule. Celui qui tombe reste loin des crosses des autres : on vérifie les distances avant de commencer.",
      points_cles: ["Genou de la jambe d'appui plié, poitrine et tête hautes", "Le corps se penche vers la crosse, les épaules restent plates", "Tenir la carre jusqu'au bout du tour, sans reposer l'autre pied"],
      corrections: ["On regarde sa crosse → fixer le coach ou un point de la tribune", "On fait le tour à deux pieds → un quart de tour sur un pied suffit pour commencer", "On saute jambes tendues → plier avant et après, arriver sans bruit"],
      materiel: "Aucun.",
      variantes: "Plus simple : consignes 1 et 3 seulement, à deux pieds. Plus dur : garder la carre deux tours de suite, ou tout faire en marche arrière.",
      schema: {
        vue: "moitie",
        objets: [
          L("libre", [[75, 80], [125, 80]], "orange"), J(100, 48), L("patin", [[112, 48], [145, 58], [150, 82], [128, 104], [98, 108], [66, 102]]), T(66, 26, "1-2. Un tour, un pied", "bleu", "petit"),
          L("libre", [[190, 80], [240, 80]], "orange"), J(180, 104), L("patin", [[176, 92], [178, 66], [200, 62], [215, 80], [232, 97], [254, 92], [254, 68], [232, 62], [215, 80], [198, 96]]), T(192, 46, "3. Un huit", "bleu", "petit"),
          L("libre", [[130, 210], [180, 210]], "orange"), J(142, 190), L("echange", [[162, 190], [162, 230]], "rouge"), T(100, 252, "4. Sauts de côté, par-dessus", "bleu", "petit"),
          J(262, 210, "C"),
        ],
      },
    }),

    ex({
      id: "cat_semer_son_ombre",
      techniques: ["TS.P 3", "TS.P 7"],
      forme: "duo",
      nom: "Semer son ombre",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Se débarrasser d'un vis-à-vis en changeant de rythme, et le tenir quand on est l'ombre.",
      description:
        "Par deux, face à face à un mètre, dans un couloir d'un tiers de la largeur. L'un part en marche arrière et cherche à s'échapper : il ralentit, repart, coupe à gauche, revient. L'autre patine en avant vers lui et tente de rester à une crosse de distance, sans le toucher.\n\nAu bout de quinze secondes, sifflet : si l'ombre peut toucher son partenaire en tendant la crosse, elle gagne ; sinon c'est lui. On échange. Quatre passages chacun, trois couloirs côte à côte, donc six joueurs en même temps et les autres soufflent.",
      points_cles: ["Changer de vitesse vaut mieux que changer de direction", "Celui qui recule : genoux pliés, tête haute, feinte avec les épaules", "L'ombre regarde les hanches, pas les épaules"],
      corrections: ["Celui qui recule file tout droit → au moins trois changements par passage", "L'ombre se fait prendre à contre-pied → de petites poussées courtes, prêtes à freiner", "Les couloirs se mélangent → plots aux deux bouts, on ne sort pas"],
      materiel: "8 plots",
      variantes: "Plus simple : les deux en avant, l'un derrière l'autre. Plus dur : celui qui recule a un palet, l'ombre essaie de le toucher.",
      schema: {
        vue: "entiere",
        objets: [
          K(80, 100), K(520, 100), K(80, 200), K(520, 200),
          J(200, 50, "O", "", "bleu"), J(182, 50), L("arriere", [[210, 50], [250, 32], [290, 70], [340, 40], [400, 60]], "bleu"), L("patin", [[186, 60], [250, 50], [288, 84], [342, 56], [385, 72]]),
          J(200, 150, "O", "", "bleu"), J(182, 150), L("arriere", [[210, 150], [260, 170], [300, 130], [350, 165], [400, 145]], "bleu"), L("patin", [[186, 160], [260, 184], [302, 146], [350, 180], [385, 160]]),
          J(200, 250, "O", "", "bleu"), J(182, 250), L("arriere", [[210, 250], [250, 232], [290, 268], [340, 236], [400, 256]], "bleu"), L("patin", [[186, 260], [250, 248], [288, 282], [342, 252], [385, 270]]),
          T(420, 120, "Bleu recule et s'échappe,\nnoir reste au contact", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_toujours_face_au_plot",
      techniques: ["TS.P 19", "TS.P 20"],
      forme: "vagues",
      nom: "Toujours face au plot",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Pivoter du bon côté sans y penser : du côté où est ce qu'on regarde.",
      description:
        "Cinq plots en zigzag sur la longueur. On patine en avant vers le premier. À mi-chemin du suivant, on pivote en arrière ; à mi-chemin du troisième, on revient en avant ; et ainsi de suite. Une seule règle : on ne quitte jamais des yeux le plot autour duquel on tourne, donc on lui fait toujours face.\n\nCette règle décide seule du sens du pivot. Celui qui se trompe perd son plot de vue et le sait tout de suite. Un départ toutes les six secondes, deux circuits, retour par la bande. Huit à quatorze joueurs.",
      points_cles: ["Ouvrir la hanche d'abord, le patin suit", "La crosse pointe vers le plot pendant tout le pivot", "Garder les genoux pliés : se redresser, c'est freiner"],
      corrections: ["Le joueur tourne le dos au plot → refaire au pas, en montrant le plot du doigt", "Il s'arrête pour pivoter → pivoter plus tard, avec de l'élan", "Il coupe tout droit entre les plots → les écarter de deux mètres de plus"],
      materiel: "10 plots",
      variantes: "Plus simple : trois plots, à demi-vitesse. Plus dur : avec un palet, ou un partenaire à la place du plot.",
      schema: {
        vue: "entiere",
        objets: [
          J(50, 245), J(34, 235), K(130, 120), K(215, 195), K(300, 120), K(385, 195), K(470, 120),
          L("patin", [[60, 238], [90, 150], [120, 95], [150, 105], [168, 150]]),
          L("arriere", [[170, 158], [185, 205], [215, 222], [245, 200], [254, 158]], "bleu"),
          L("patin", [[256, 150], [270, 105], [300, 93], [328, 108], [340, 150]]),
          L("arriere", [[342, 158], [356, 205], [385, 222], [415, 200], [424, 158]], "bleu"),
          L("patin", [[426, 150], [440, 105], [470, 93], [500, 108], [520, 150]]),
          T(200, 60, "noir : en avant    bleu : en arrière", "noir", "moyen"), T(200, 260, "On pivote à mi-chemin, face au plot", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_echelle_au_sol",
      forme: "vagues",
      nom: "Hors glace : l'échelle au sol",
      categorie: "echauffement",
      niveau: "debutant",
      duree: 8,
      objectif: "Réveiller les pieds et la coordination avant de chausser.",
      description:
        "Hors glace, en baskets, sur un sol sec. Une échelle tracée à la craie ou au ruban : huit à dix cases d'un demi-mètre. On passe l'un derrière l'autre, départ quand le précédent est à la troisième case, retour en trottinant. De quatre à dix joueurs par échelle.\n\nDeux passages par consigne : un pied par case ; deux pieds par case, vite ; de profil, un pied dedans, un pied dehors ; pieds joints ; puis à cheval sur un barreau, un demi-tour sauté à chaque case, une fois à gauche, une fois à droite. On finit par un sprint de cinq mètres à la sortie.",
      points_cles: ["Avant du pied, contacts courts et silencieux", "Les bras travaillent autant que les jambes", "Propre d'abord, rapide ensuite : une case ratée, on ralentit"],
      corrections: ["On regarde ses pieds tout du long → regarder deux cases devant, puis la sortie", "On retombe lourdement sur les talons → sauts plus petits", "Le demi-tour part dans le même sens à chaque fois → annoncer « gauche », « droite »"],
      materiel: "1 rouleau de ruban adhésif\nBaskets",
      variantes: "Plus simple : en marchant vite. Plus dur : à cloche-pied, ou en maniant une balle à côté de l'échelle.",
      schema: {
        vue: "moitie",
        objets: [
          L("libre", [[70, 130], [250, 130]], "orange"), L("libre", [[70, 160], [250, 160]], "orange"),
          ...[70, 100, 130, 160, 190, 220, 250].map((x) => L("libre", [[x, 130], [x, 160]], "orange")),
          J(48, 145), J(32, 145), J(145, 145), L("patin", [[158, 145], [240, 145]]), L("acceleration", [[256, 145], [298, 145]]),
          L("patin", [[290, 180], [240, 205], [120, 208], [50, 175]], "vert"), T(120, 232, "retour en trottinant", "vert", "petit"),
          T(70, 60, "Hors glace. Deux passages par consigne :\nun pied, deux pieds, de profil,\npieds joints, demi-tours sautés", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_sauts_du_patineur",
      techniques: ["TF.M 1", "TF.A 1"],
      forme: "actif",
      nom: "Hors glace : les sauts du patineur",
      categorie: "patinage",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Construire la poussée latérale et l'équilibre sur une jambe, sans la glace.",
      description:
        "Hors glace, après un vrai échauffement, en baskets, sur un sol souple. Trois exercices, vingt secondes d'effort, quarante de repos, trois tours.\n\n1. D'un pied sur l'autre, de côté : on pousse sur la jambe d'appui, on atterrit sur l'autre et on tient deux secondes, genou plié.\n2. Le carré : pieds joints, devant, à droite, derrière, à gauche ; au tour suivant, dans l'autre sens.\n3. Par-dessus une crosse au sol : sauts latéraux à deux pieds, sans s'arrêter.\n\nOn arrête quand les réceptions deviennent bruyantes : au-delà, on travaille la fatigue, plus la poussée. Ceux qui ont mal aux genoux font le premier sans sauter, d'un grand pas de côté.",
      points_cles: ["Tenir la réception avant de repartir : c'est là qu'on progresse", "Le genou reste dans l'axe du pied, il ne rentre pas", "Pousser sur le côté, pas vers le haut"],
      corrections: ["On enchaîne sans contrôler → compter « un, deux » sur chaque réception", "Le genou s'effondre vers l'intérieur → saut plus court", "Le buste bascule en avant → regarder droit devant, bras en balancier"],
      materiel: "1 crosse par duo\nBaskets",
      variantes: "Plus simple : grands pas de côté sans saut. Plus dur : tenir la réception trois secondes en maniant une balle.",
      schema: {
        vue: "entiere",
        objets: [
          T(60, 45, "1. D'un pied sur l'autre", "bleu", "moyen"), J(130, 105), L("patin", [[118, 100], [98, 84], [78, 100]]), L("patin", [[142, 100], [162, 84], [182, 100]]),
          T(400, 45, "2. Le carré, pieds joints", "bleu", "moyen"), J(450, 125), L("patin", [[450, 112], [450, 82]]), L("patin", [[460, 72], [495, 72]]), L("patin", [[505, 82], [505, 118]]), L("patin", [[495, 126], [464, 126]]),
          T(200, 195, "3. Par-dessus la crosse", "bleu", "moyen"), L("libre", [[300, 210], [300, 265]], "orange"), J(270, 240), L("patin", [[276, 226], [300, 212], [324, 232]]), L("patin", [[324, 246], [300, 262], [280, 250]]),
          T(232, 150, "Hors glace, en baskets", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_relais_des_animaux",
      forme: "relais",
      nom: "Hors glace : le relais des animaux",
      categorie: "echauffement",
      niveau: "tous",
      duree: 8,
      objectif: "Gainer le dos et les épaules en s'amusant, avant la glace ou un jour sans glace.",
      description:
        "Hors glace, équipes de trois ou quatre, dix mètres aller, retour en courant. À chaque manche, une démarche. L'ours : quatre pattes, genoux décollés, dos plat. Le crabe : ventre vers le ciel, sur les mains et les pieds ; tous les deux pas, on s'arrête et on monte les hanches le plus haut possible, trois secondes. La grenouille : sauts accroupis, mains au sol.\n\nDernière manche, le duel : par deux, de part et d'autre d'une ligne, chacun sur un pied, mains dans les mains. On tire pour faire passer l'autre de son côté, puis on pousse. Changer de pied à mi-temps. Partenaires de gabarit proche.",
      points_cles: ["Le ventre reste serré, le bas du dos ne se creuse pas", "Mains sous les épaules, doigts écartés", "La qualité avant la vitesse : un pas bâclé, on revient d'un mètre"],
      corrections: ["Les fesses montent dans la marche de l'ours → faire de plus petits pas", "Les hanches traînent dans celle du crabe → monter à chaque arrêt, même un peu", "Au duel, on s'arrache les bras → tirer du corps, lâcher dès que l'autre pose le pied"],
      materiel: "4 plots",
      variantes: "Plus simple : cinq mètres, sans relais. Plus dur : l'ours en marche arrière, le crabe de côté.",
      schema: {
        vue: "entiere",
        objets: [
          K(120, 70), K(420, 70), K(120, 210), K(420, 210),
          J(100, 90), J(84, 90), J(68, 90), J(140, 90), L("patin", [[155, 90], [408, 90]]), L("acceleration", [[408, 112], [130, 112]], "vert"),
          J(100, 180, "O", "", "bleu"), J(84, 180, "O", "", "bleu"), J(68, 180, "O", "", "bleu"), J(140, 180, "O", "", "bleu"), L("patin", [[155, 180], [408, 180]], "bleu"), L("acceleration", [[408, 200], [130, 200]], "vert"),
          T(205, 60, "aller : ours, crabe, grenouille", "noir", "moyen"), T(215, 146, "retour : en courant", "vert", "moyen"),
          J(490, 140), J(520, 140, "O", "", "bleu"), L("libre", [[505, 115], [505, 165]], "orange"), T(450, 100, "le duel, sur un pied", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_palets_musicaux",
      techniques: ["TS.P 15"],
      forme: "actif",
      nom: "Les palets musicaux",
      categorie: "echauffement",
      niveau: "debutant",
      duree: 6,
      objectif: "Patiner la tête haute, puis freiner net sur un palet avant les autres.",
      description:
        "Des palets éparpillés dans la zone, un de moins que de joueurs. Tout le monde patine autour et entre les palets, crosse en main, sans y toucher. Le coach a une musique, ou un sifflet. Quand elle s'arrête, chacun va arrêter ses patins devant un palet et le protège.\n\nCelui qui n'en a pas ne sort pas : il fait un aller-retour jusqu'à la bande et revient dans le jeu. On change la consigne à chaque manche : patiner en arrière, sur un pied, genoux pliés. À la dernière, on repart avec son palet et on va tirer.",
      points_cles: ["Regarder où sont les palets, pas où sont les amis", "Freiner devant le palet, pas dessus", "Continuer de patiner : on ne tourne pas autour d'un palet en attendant"],
      corrections: ["Deux joueurs se jettent sur le même → le premier patin arrêté gagne, le second cherche ailleurs", "On patine au ralenti pour tricher → le coach annonce une allure minimale", "On glisse au-delà du palet → freiner plus tôt, chasse-neige accepté"],
      materiel: "15 palets\n1 sifflet",
      variantes: "Plus simple : autant de palets que de joueurs, le dernier arrivé a un gage. Plus dur : seul le freinage du côté faible compte.",
      schema: {
        vue: "moitie",
        objets: [
          P(90, 80), P(150, 60), P(195, 110), P(110, 145), P(165, 165), P(85, 215), P(140, 230), P(200, 220),
          J(65, 110), J(120, 40), J(180, 75), J(212, 150), J(140, 118), J(100, 180), J(65, 255), J(125, 265), J(180, 255),
          L("patin", [[72, 100], [100, 98], [122, 82]]), L("patin", [[210, 162], [196, 185], [182, 198]]), L("patin", [[136, 260], [160, 248], [166, 222]]),
          L("freinage", [[172, 82], [158, 68]]), L("freinage", [[92, 186], [86, 203]]),
          J(262, 150, "C"), T(236, 178, "Neuf joueurs,\nhuit palets", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_ballon_a_la_main",
      forme: "groupes3",
      nom: "Le ballon à la main",
      categorie: "echauffement",
      niveau: "debutant",
      duree: 8,
      objectif: "Se démarquer et soutenir le porteur, sans que la crosse complique tout.",
      description:
        "Trois contre trois en travers d'une zone, sans crosse, avec un ballon en mousse qu'on joue à la main. Le porteur a droit à trois poussées, puis il doit passer. Trois passes avant de pouvoir tirer entre les plots ou dans la cage. On intercepte, on n'arrache pas.\n\nSans la crosse, une chose saute aux yeux : si personne ne bouge, le porteur est perdu. Manches d'une minute, plusieurs terrains côte à côte. Gants et casque gardés. Le gardien joue avec les autres.",
      points_cles: ["Dès qu'on a donné, on part dans un espace vide", "Une solution courte, une solution longue : jamais trois joueurs groupés", "Mains devant soi, on regarde le ballon jusqu'au bout"],
      corrections: ["Tout le monde vient au ballon → un joueur reste de l'autre côté du terrain", "Le porteur patine sans fin → compter ses poussées à voix haute", "On tire sur la première occasion → trois passes, sinon le but est annulé"],
      materiel: "1 ballon en mousse par terrain\n4 plots par terrain\nChasubles",
      variantes: "Plus simple : quatre contre deux. Plus dur : une seule main, ou tir seulement en touche directe.",
      schema: {
        vue: "moitie",
        objets: [
          K(130, 30), K(160, 30), K(130, 270), K(160, 270),
          J(100, 100), P(111, 98), J(190, 130), J(120, 195), J(130, 120, "O", "", "bleu"), J(170, 170, "O", "", "bleu"), J(150, 225, "O", "", "bleu"),
          L("passe", [[116, 92], [180, 122]], "rouge"), L("passe", [[186, 142], [132, 190]], "rouge"), L("patin", [[92, 110], [80, 160], [92, 230]]), L("passe", [[116, 206], [98, 228]], "rouge"), L("tir", [[100, 240], [136, 262]], "rouge"),
          T(236, 90, "Sans crosse.\nTrois poussées\nau plus,\ntrois passes\navant de tirer.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_baseball_sur_glace",
      forme: "relais",
      nom: "Le baseball sur glace",
      categorie: "jeu",
      niveau: "tous",
      duree: 10,
      objectif: "Un jeu pour finir : courir les bases pendant que l'autre équipe s'organise en passes.",
      description:
        "Deux équipes de quatre à sept. Trois plots forment les bases dans une zone, la maison est au bord du cercle. Le frappeur tire ou pousse le palet vers l'autre bout de la glace, puis patine autour des trois bases et rentre à la maison.\n\nLes joueurs de champ, répartis au-delà de la ligne rouge, vont chercher le palet, doivent faire trois passes entre trois joueurs différents, puis marquer dans la cage vide de leur côté. S'ils marquent avant que le frappeur soit rentré, il est éliminé ; sinon il rapporte un point. Trois éliminés, on change. Palet au ras de la glace, personne devant le frappeur.",
      points_cles: ["Frappeur : prendre les bases larges, en croisant", "Champ : se répartir, un près de la cage, un au milieu, un loin", "Champ : le premier au palet lève la tête avant de passer"],
      corrections: ["Tout le champ court au palet → un seul y va, les autres se placent pour les trois passes", "Le frappeur vise fort et en l'air → au sol, là où il n'y a personne", "Ça attend trop dans l'équipe qui frappe → le suivant est prêt, palet devant lui"],
      materiel: "3 plots\n10 palets",
      variantes: "Plus simple : deux passes au lieu de trois. Plus dur : le frappeur fait le tour des bases en marche arrière entre la première et la deuxième.",
      schema: {
        vue: "entiere",
        objets: [
          J(150, 200, "X", "1"), P(162, 200), J(80, 262), J(96, 268), J(112, 272), K(200, 110), K(130, 50), K(70, 120),
          L("tir", [[172, 198], [400, 150]], "rouge"), L("patin", [[156, 188], [212, 112], [198, 74], [130, 34], [62, 80], [54, 122], [84, 170], [136, 200]]),
          J(330, 80, "O", "", "bleu"), J(330, 230, "O", "", "bleu"), J(430, 90, "O", "", "bleu"), J(420, 215, "O", "", "bleu"), J(500, 180, "O", "", "bleu"),
          L("patin", [[340, 222], [370, 190], [402, 160]], "bleu"), L("passe", [[412, 148], [428, 102]], "rouge"), L("passe", [[438, 98], [496, 168]], "rouge"), L("passe", [[490, 188], [432, 212]], "rouge"), L("tir", [[430, 206], [552, 156]], "rouge"),
          T(100, 210, "maison", "noir", "moyen"), T(212, 108, "1", "noir", "moyen"), T(142, 56, "2", "noir", "moyen"), T(80, 126, "3", "noir", "moyen"),
          T(380, 270, "Trois passes, puis la cage vide", "bleu", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_curling_de_palets",
      forme: "groupes3",
      nom: "Le curling de palets",
      categorie: "retour",
      niveau: "tous",
      duree: 5,
      objectif: "Redescendre en douceur : un geste lent et juste, à la fin d'une séance qui a couru.",
      description:
        "Deux équipes de deux à cinq autour de chaque point de mise au jeu. Chacun un palet. De la ligne bleue, à tour de rôle, on fait glisser son palet vers le point, au sol, sans frapper : une passe longue et lente. On a le droit de pousser un palet adverse, comme au curling.\n\nQuand tous ont lancé, l'équipe qui a le palet le plus proche du point marque un point. Entre deux lancers, on patine au pas jusqu'à la bande et on revient, en soufflant par le nez. Deux ou trois manches, puis on ramasse les palets ensemble : c'est la fin de la séance.",
      points_cles: ["Le palet part du talon et la palette suit vers la cible", "Souffler avant de lancer", "Parler bas : on redescend"],
      corrections: ["On tire au lieu de glisser → un tir annule la manche", "On reste planté entre les lancers → aller-retour au pas, le corps ne se refroidit pas d'un coup", "Le ton monte → rappeler que c'est le retour au calme"],
      materiel: "1 palet par joueur\nChasubles",
      variantes: "Plus simple : de la moitié de la distance. Plus dur : en revers seulement.",
      schema: {
        vue: "moitie",
        objets: [
          CE(100, 80), CE(100, 220),
          J(235, 65), P(224, 66), J(235, 95, "O", "", "bleu"), P(224, 94), J(255, 65), J(255, 95, "O", "", "bleu"),
          J(235, 205), P(224, 206), J(235, 235, "O", "", "bleu"), P(224, 234), J(255, 205), J(255, 235, "O", "", "bleu"),
          P(112, 72), P(92, 98), P(108, 232), P(88, 206),
          L("passe", [[214, 67], [122, 76]], "rouge"), L("passe", [[214, 232], [118, 224]], "bleu"),
          L("patin", [[262, 108], [272, 150], [262, 192]], "vert"),
          T(110, 150, "Glisser, pas tirer. Le plus près\ndu point marque.", "noir", "petit"),
        ],
      },
    }),

    /* ── Gardiens ────────────────────────────────────────────────── */

    ex({
      id: "cat_gardien_lettres",
      forme: "actif",
      nom: "Le gardien : écrire des lettres",
      categorie: "gardien",
      niveau: "debutant",
      duree: 8,
      objectif: "Se déplacer dans son enclave par des trajets connus, arrêté à chaque bout.",
      description:
        "Le gardien seul dans son enclave, sans palet : un coach annonce, ou un autre gardien. Il dessine des lettres avec ses déplacements, trois fois chacune, et s'arrête net à chaque angle.\n\nLe T : du milieu de la cage au haut de l'enclave, puis à gauche, à droite, et retour. Le V : du milieu à un coin du haut, retour, puis l'autre coin. Le U : du haut à un poteau, le long de la ligne jusqu'à l'autre poteau, et on remonte. Vingt secondes de travail, vingt de repos. À deux ou trois gardiens, chacun son demi-cercle, un cercle de mise au jeu fait l'affaire.",
      points_cles: ["La tête tourne d'abord, puis la crosse, puis les patins", "Freiner avec le patin du côté où l'on va, et marquer l'arrêt", "La hauteur ne change pas : la tête reste au même niveau"],
      corrections: ["Il se redresse à chaque poussée → une crosse tenue au-dessus de sa tête par le coach", "Il glisse au-delà du poteau → pousser moins fort, freiner plus tôt", "Les mains tombent → mains devant, visibles pour lui, pendant tout le trajet"],
      materiel: "Aucun.",
      variantes: "Plus simple : la lettre au ralenti, en nommant chaque appui. Plus dur : le coach change de lettre en cours de route, ou ajoute une descente en papillon à chaque arrêt.",
      schema: {
        vue: "entiere",
        objets: [
          CG(80, 150, "droite"), J(92, 150, "G"), T(110, 60, "Le T", "bleu", "grand"), L("patin", [[102, 150], [140, 150]]), L("echange", [[146, 110], [146, 190]], "vert"),
          CG(270, 150, "droite"), J(282, 150, "G"), T(300, 60, "Le V", "bleu", "grand"), L("echange", [[290, 142], [330, 104]], "vert"), L("echange", [[290, 158], [330, 196]], "vert"),
          CG(460, 150, "droite"), J(514, 110, "G"), T(490, 60, "Le U", "bleu", "grand"), L("patin", [[502, 110], [482, 110]]), L("patin", [[474, 120], [474, 180]]), L("patin", [[482, 190], [514, 190]]),
          T(80, 270, "Trajets agrandis : dans la réalité, tout tient dans l'enclave", "noir", "moyen"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_quatre_palets",
      forme: "actif",
      nom: "Le gardien : le tour des quatre palets",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Enchaîner poussée, arrêt et rotation autour d'un repère, sans perdre sa position.",
      description:
        "Quatre palets posés en carré de trois mètres, n'importe où sur la glace, sans cage : deux ou trois gardiens travaillent en même temps, chacun son carré. On va d'un palet à l'autre en poussée latérale et on s'arrête derrière, face au centre.\n\nDeuxième tour : à chaque palet, on en fait le tour sur une carre avant de repartir. Troisième tour : on descend en papillon à l'arrivée, on glisse vers le palet suivant et on se relève au coin. Trente secondes par tour, trente de repos, dans les deux sens. Dernier passage : le coach montre un palet du doigt, on y va.",
      points_cles: ["Épaules et hanches vers le centre du carré, tout le temps", "Une poussée franche vaut mieux que trois petites", "Se relever sur la jambe éloignée du prochain palet : c'est elle qui pousse"],
      corrections: ["Il se tourne de profil pour aller vite → il doit pouvoir lire la main du coach au centre", "Il arrive en déséquilibre → une seconde d'arrêt avant de repartir", "Un sens nettement plus lent → y consacrer un tour de plus"],
      materiel: "4 palets par gardien",
      variantes: "Plus simple : carré de deux mètres, debout seulement. Plus dur : le coach lance une balle à attraper à chaque coin.",
      schema: {
        vue: "moitie",
        objets: [
          P(100, 90), P(200, 90), P(200, 190), P(100, 190), J(100, 72, "G"), J(150, 140, "C"),
          L("patin", [[114, 70], [186, 70]]), L("patin", [[216, 84], [218, 184]]), L("patin", [[190, 208], [114, 208]]), L("patin", [[84, 196], [82, 90]]),
          T(75, 245, "Toujours face au coach, au centre du carré", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_deux_menaces",
      forme: "groupes3",
      nom: "Le gardien : le palet et l'autre joueur",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Savoir qui est démarqué devant la cage quand le palet est derrière.",
      description:
        "Un passeur derrière la ligne de but, dans le coin, avec les palets. Un tireur devant, qui choisit sa place : au premier poteau, au milieu, ou au second. Le gardien est à son poteau, les yeux sur le palet, mais une fois par seconde il jette un regard par-dessus son épaule.\n\nLe passeur donne quand il veut. Le tireur reçoit et tire, sans une touche au début. Passe au premier poteau : le gardien avance d'un pas. Passe au milieu : il pousse vers le haut de l'enclave. Passe au second poteau : poussée le long de la ligne. Six palets, puis le passeur change de coin.",
      points_cles: ["Un coup d'œil court, toujours, avant que la passe parte", "Au poteau : l'épaule et la jambière collées, pas de trou", "D'abord se déplacer debout, ensuite descendre s'il le faut"],
      corrections: ["Il ne regarde que le palet → lui demander à voix haute où est le tireur, avant chaque passe", "Il part avant la passe et laisse le poteau ouvert → le passeur a le droit de le punir en jouant lui-même", "Il glisse à genoux tout de suite → debout tant que la passe est longue"],
      materiel: "15 palets",
      variantes: "Plus simple : le tireur annonce sa place. Plus dur : deux tireurs devant, ou tir en une touche.",
      schema: {
        vue: "moitie",
        objets: [
          J(52, 164, "G"), J(28, 215, "X", "P"), P(38, 210), P(30, 230), P(38, 236),
          J(85, 190, "X", "T"), J(115, 150), J(85, 108),
          L("passe", [[46, 206], [74, 194]], "rouge"), L("passe", [[48, 212], [80, 215], [108, 164]], "rouge"), L("passe", [[30, 200], [24, 150], [36, 112], [74, 106]], "rouge"),
          T(130, 84, "Le tireur T prend une\ndes trois places.\nLe gardien le sait\navant la passe.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_course_au_poteau",
      forme: "duo",
      nom: "Le gardien : la course au poteau",
      categorie: "gardien",
      niveau: "debutant",
      duree: 6,
      objectif: "Arriver au poteau avant celui qui fait le tour de la cage.",
      description:
        "Un tireur dans le coin, un palet. Il passe derrière la cage et essaie de glisser le palet le long du poteau opposé. Le gardien traverse son enclave d'une poussée et ferme le bas : la jambière contre le poteau, la crosse devant l'ouverture.\n\nD'abord au ralenti, le tireur annonce qu'il fait le tour. Ensuite il a le choix : aller au bout, ou s'arrêter derrière et revenir. Cinq passages de chaque côté, trois ou quatre tireurs qui tournent. Le tireur reste au ras de la glace et ne touche pas le gardien.",
      points_cles: ["Suivre le palet par-dessus une épaule, puis changer d'épaule au milieu du trajet", "Pousser quand le palet passe derrière le milieu de la cage, pas quand il ressort", "Sceller le bas d'abord : le tour de cage se marque au sol"],
      corrections: ["Il tourne le dos au jeu pour suivre → la tête tourne, les épaules restent vers la glace", "Il part trop tôt et l'attaquant revient → attendre que le palet ait passé le milieu", "Un trou entre jambière et poteau → arriver, puis se coller, avant de descendre"],
      materiel: "10 palets",
      variantes: "Plus simple : le tireur marche. Plus dur : un deuxième joueur devant la cage peut recevoir la passe.",
      schema: {
        vue: "moitie",
        objets: [
          J(52, 164, "G"), J(80, 235, "X", "1"), P(72, 228), J(98, 245), J(114, 254),
          L("conduite", [[64, 222], [34, 200], [20, 150], [32, 112], [52, 114]]), L("tir", [[56, 118], [46, 138]], "rouge"),
          L("patin", [[62, 160], [64, 146], [58, 138]], "bleu"),
          T(90, 120, "Au poteau avant lui.\nPuis : il a le droit\nde s'arrêter et de revenir.", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_vers_la_cage_vide",
      forme: "duo",
      nom: "Le gardien : renvoyer dans la cage d'à côté",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Transformer un arrêt au sol en rebond choisi : orienter la crosse au lieu de subir.",
      description:
        "Une cage vide, ou deux plots, à trois mètres sur le côté du gardien, tournée vers lui. Un tireur à huit mètres envoie des palets au sol, de ce côté-là. Le gardien ne cherche pas seulement à arrêter : il incline sa palette pour envoyer le rebond dans la cage vide.\n\nTrois séries de cinq. À genoux d'abord, pour ne penser qu'à la crosse. Puis debout, en descendant sur le tir. Enfin après une avancée du tireur, comme sur une échappée. On compte les rebonds réussis, puis on passe la cage vide de l'autre côté.",
      points_cles: ["La palette fait un angle vers le coin, poignet ferme", "La crosse va un peu à la rencontre du palet, devant les patins", "Les yeux suivent le palet jusque dans la cage vide"],
      corrections: ["Le palet revient dans l'axe → palette trop à plat : l'incliner davantage", "La palette se soulève à l'impact → coude souple, bas de la lame collé à la glace", "Le tireur tire trop fort → passes appuyées : on cherche la répétition"],
      materiel: "1 cage mobile\n15 palets",
      variantes: "Plus simple : palets lentement glissés. Plus dur : le tireur vise un côté sans prévenir, une cage vide de chaque côté.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), CG(100, 215, "gauche"), J(155, 135), P(146, 139), P(166, 128), P(168, 138), P(166, 148),
          L("tir", [[138, 142], [70, 160]], "rouge"), L("passe", [[64, 166], [72, 196], [90, 214]], "bleu"),
          T(118, 220, "la cage vide, cible du rebond", "bleu", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_balles_a_travers",
      forme: "duo",
      nom: "Le gardien : attraper à travers l'écran",
      categorie: "gardien",
      niveau: "debutant",
      duree: 5,
      objectif: "Trouver la balle tard, derrière quelque chose, et mettre la main dessus.",
      description:
        "Sans cage, n'importe où sur la glace ou au vestiaire. Le gardien enlève ses gants et sa crosse. Un faux joueur, un sac ou un partenaire debout se tient à un mètre devant lui. Le coach, à quatre ou cinq mètres, lance des balles de tennis en cloche ou tendues, à gauche, à droite, par-dessous.\n\nLe gardien se penche d'un côté ou de l'autre pour voir, attrape d'une main et rend la balle. Vingt lancers, une pause, puis vingt autres en remettant le gant. Le coach commence à ne pas lancer tout droit dès que ça devient facile.",
      points_cles: ["Bouger la tête et les épaules, pas les pieds, pour voir", "Main ouverte devant soi, attraper loin du corps", "Regarder la balle entrer dans la main"],
      corrections: ["Il recule pour gagner du temps → un repère au sol sous les patins", "Il attrape contre lui → bras presque tendus avant le lancer", "Il ferme les yeux → balles plus lentes, une série de dix réussies avant d'accélérer"],
      materiel: "10 balles de tennis\n1 faux joueur",
      variantes: "Plus simple : sans écran. Plus dur : deux balles de couleurs différentes, le coach annonce laquelle attraper pendant le vol.",
      schema: {
        vue: "moitie",
        objets: [
          J(90, 150, "G"), FT(120, 150), J(210, 150, "C"), P(199, 146), P(199, 156), P(222, 144), P(222, 154),
          L("passe", [[192, 140], [150, 112], [102, 132]], "rouge"), L("passe", [[192, 160], [150, 190], [102, 168]], "rouge"),
          T(80, 225, "Balles de tennis, sans gants, sans crosse", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_tir_contre",
      forme: "duo",
      nom: "Le gardien : le tir contré",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 6,
      objectif: "Repartir de travers : descendre pour un tir qui n'arrive jamais, et jouer le palet suivant.",
      description:
        "Un passeur caoutchouc, ou une crosse posée sur deux palets, à deux mètres devant la cage : c'est le défenseur qui bloque. Le coach tire dedans, au sol. Le gardien descend comme pour un vrai tir. Le palet rebondit sur l'obstacle, le coach ou un joueur le récupère et attaque aussitôt d'un côté.\n\nLe gardien est au sol, le palet bouge : il tourne la tête et les épaules, ramène la jambe éloignée et pousse vers le nouveau palet, à genoux si c'est près, debout si c'est loin. Six répétitions, repos, puis six autres. Le tireur attend que le gardien soit vraiment descendu.",
      points_cles: ["Retrouver le palet des yeux avant de bouger", "Pousser avec la jambe opposée au côté où l'on va", "Mains devant pendant tout le déplacement"],
      corrections: ["Il plonge à l'aveugle → deux temps : voir, puis pousser", "Il se relève toujours, trop tard → à moins de deux mètres, glisser à genoux", "Il ne descend plus parce qu'il a compris → un vrai tir sur quatre passe à côté de l'obstacle"],
      materiel: "1 passeur caoutchouc\n15 palets",
      variantes: "Plus simple : le côté est annoncé. Plus dur : l'attaquant peut passer sous la ligne de but et faire le tour.",
      schema: {
        vue: "moitie",
        nomPhase: "Le tir contré",
        objets: [
          J(54, 150, "G"), PC(85, 150, 90), J(170, 150), P(160, 150), L("tir", [[152, 150], [92, 150]], "rouge"),
          T(80, 100, "L'obstacle remplace le défenseur", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Le deuxième palet",
            objets: [
              J(54, 150, "G"), PC(85, 150, 90), P(106, 158), J(120, 162), L("conduite", [[104, 168], [96, 184], [82, 188]]), L("tir", [[76, 186], [54, 168]], "rouge"),
              L("patin", [[56, 162], [62, 172]], "bleu"), T(100, 220, "Voir le palet, puis pousser vers lui", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_gardien_trois_palets",
      forme: "duo",
      nom: "Le gardien : trois palets, un gagnant",
      categorie: "gardien",
      niveau: "tous",
      duree: 6,
      objectif: "Ne jamais lâcher un arrêt : le deuxième et le troisième palet valent autant que le premier.",
      description:
        "Trois palets devant l'enclave, à trois ou quatre mètres : un à gauche, un au milieu, un à droite. Le tireur choisit l'ordre sans le dire. Il joue le premier, tir ou feinte, prend le rebond s'il y en a un, puis passe tout de suite au suivant. Le gardien se replace entre deux, il n'a qu'une seconde.\n\nBut : un point pour le tireur. Arrêt : un point pour le gardien. On joue en trois palets, puis un autre tireur arrive pendant que le gardien souffle. Quatre tireurs au plus par gardien.",
      points_cles: ["Après chaque palet : debout, au milieu, les yeux sur le tireur", "Sortir d'un pas vers chaque palet, ne pas rester sur la ligne", "Jouer jusqu'au sifflet, même à plat ventre"],
      corrections: ["Il regarde où est parti le rebond → le tireur est déjà au palet suivant", "Il reste au sol entre deux → se relever à chaque fois, même mal", "Le tireur enchaîne trop vite → une seconde pleine entre deux palets"],
      materiel: "15 palets",
      variantes: "Plus simple : ordre annoncé. Plus dur : deux tireurs, qui peuvent se passer le palet.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), P(90, 110), P(105, 150), P(90, 190), J(130, 150), J(200, 130), J(216, 130), J(232, 130),
          T(100, 108, "?", "rouge", "grand"), T(100, 170, "?", "rouge", "grand"), T(100, 200, "?", "rouge", "grand"),
          L("patin", [[128, 138], [116, 122], [104, 118]]), L("tir", [[82, 114], [64, 138]], "rouge"),
          T(120, 235, "Le tireur choisit l'ordre\net ne l'annonce pas", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_chat",
      forme: "duo",
      nom: "Le chat des gardiens",
      categorie: "gardien",
      niveau: "tous",
      duree: 5,
      objectif: "Travailler ses déplacements sans compter les répétitions, parce qu'on est poursuivi.",
      description:
        "Deux gardiens, une cage déplacée loin des bandes ou un carré de quatre plots. L'un poursuit, l'autre fuit, en tournant autour. On touche de la main, jamais de la crosse, et on échange les rôles.\n\nPremière manche en patinant comme on veut. Deuxième manche : seulement des poussées latérales et des pas chassés, toujours face à l'autre. Troisième : à genoux, en se tirant avec les carres. Vingt secondes par manche, quarante de repos : c'est court, et c'est épuisant. S'il n'y a qu'un gardien, un joueur prend l'autre rôle.",
      points_cles: ["Rester bas : on repart plus vite", "Feinter avec la tête, partir de l'autre côté", "Freiner avec le bon patin pour pouvoir changer de sens"],
      corrections: ["On patine en avant dans la deuxième manche → on doit toujours voir l'autre", "On s'accroche à la cage → les mains restent libres", "Ça dure trop et la technique part → vingt secondes, pas plus"],
      materiel: "4 plots",
      variantes: "Plus simple : première manche seulement. Plus dur : garder sa crosse au sol et ses mains en position tout du long.",
      schema: {
        vue: "moitie",
        objets: [
          K(120, 115), K(190, 115), K(190, 185), K(120, 185), J(100, 150, "G"), J(210, 130, "G", "", "bleu"),
          L("patin", [[100, 136], [106, 104], [140, 95], [172, 96]]), L("patin", [[212, 144], [212, 180], [196, 204], [160, 208]], "bleu"),
          T(90, 245, "1. libre  2. poussées latérales  3. à genoux", "noir", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_palet_qui_circule",
      forme: "actif",
      nom: "Le gardien : quand le palet fait le tour",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Se déplacer peu et souvent, rester détendu, et être en place au moment du tir.",
      description:
        "Trois joueurs autour de la zone : un sur la bande de chaque côté, à mi-hauteur, un au milieu de la ligne bleue. Le palet circule de l'un à l'autre par le haut, sans traverser devant la cage. Chacun suit sa passe et prend la place suivante, ce qui fait tourner aussi les joueurs : quatre ou cinq suffisent.\n\nLe gardien suit, debout, genoux à demi pliés, par petits pas. Quand le coach crie « tir ! », celui qui a le palet tire. Le gardien a eu le temps de se placer : il se fixe, s'abaisse et arrête. Dix tirs, puis on ajoute un joueur devant lui.",
      points_cles: ["À demi plié pendant la circulation, bien plié sur le tir", "Petits pas pour une petite passe, une grande poussée pour un renversement", "La poitrine face au palet, à chaque instant"],
      corrections: ["Il reste accroupi tout le temps et s'épuise → se redresser d'un cran quand le danger est loin", "Il est encore en mouvement au moment du tir → arriver plus tôt, quitte à en faire moins", "Il suit le joueur et pas le palet → le palet seul compte"],
      materiel: "15 palets",
      variantes: "Plus simple : le palet s'arrête une seconde sur chaque joueur. Plus dur : un ou deux joueurs masquent devant la cage.",
      schema: {
        vue: "moitie",
        objets: [
          J(54, 150, "G"), J(120, 265, "X", "1"), P(131, 262), J(222, 150, "X", "2"), J(120, 35, "X", "3"), J(262, 230, "C"),
          L("passe", [[138, 256], [214, 164]], "rouge"), L("passe", [[214, 138], [132, 44]], "rouge"), L("patin", [[136, 270], [200, 240], [232, 172]]), L("tir", [[114, 46], [64, 138]], "orange"),
          L("patin", [[66, 164], [72, 150], [66, 136]], "bleu"),
          T(120, 146, "Petits pas,\ntoujours face\nau palet", "bleu", "petit"), T(236, 256, "« Tir ! »", "orange", "petit"),
        ],
      },
    }),

    ex({
      id: "cat_gardien_premiere_relance",
      forme: "groupes3",
      nom: "Le gardien : arrêter, regarder, relancer",
      categorie: "gardien",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Devenir le premier relanceur : arrêter le palet derrière sa cage et choisir une passe.",
      description:
        "Le coach, à la ligne rouge, envoie un palet qui longe la bande. Le gardien quitte sa cage, l'arrête derrière contre la bande avec la crosse, et lève la tête. Trois joueurs lui proposent une solution : un à la bande du même côté, un à la bande opposée, un au milieu, plus haut.\n\nPremière série : personne ne le gêne, il a le temps, il appelle son choix. Deuxième série : un joueur arrive sur lui, il doit choisir plus vite. Troisième série : trop de pression, il joue haut et fort le long de la bande, ou laisse le palet et rentre. Cinq palets de chaque côté.",
      points_cles: ["Un regard par-dessus l'épaule avant de sortir : ai-je le temps ?", "Arrêter d'abord, passer ensuite, deux mains sur la crosse", "Dans le doute : rentrer dans sa cage"],
      corrections: ["Il sort sur tous les palets → s'il n'est pas sûr d'arriver premier, il reste", "Il passe devant sa cage → les bandes d'abord, le milieu seulement si c'est vide", "Il regarde sa passe → il est déjà en train de rentrer"],
      materiel: "15 palets",
      variantes: "Plus simple : le palet est posé derrière la cage. Plus dur : les trois joueurs se déplacent, un seul est vraiment libre.",
      schema: {
        vue: "moitie",
        nomPhase: "Arrêter derrière",
        objets: [
          J(54, 150, "G"), J(290, 250, "C"), P(279, 254), J(95, 268), J(95, 32), J(190, 150),
          L("passe", [[270, 262], [180, 292], [70, 278], [14, 200], [10, 160]], "rouge"), L("patin", [[52, 138], [44, 126], [24, 132], [18, 148]], "bleu"),
        ],
        suite: [
          {
            nom: "Relancer",
            objets: [
              J(22, 150, "G"), P(18, 162), J(95, 268), J(95, 32), J(190, 150), J(130, 205, "O", "", "bleu"),
              L("passe", [[20, 172], [36, 236], [82, 264]], "rouge"), L("passe", [[22, 136], [36, 70], [82, 38]], "rouge"), L("passe", [[32, 172], [110, 176], [180, 156]], "orange"),
              L("patin", [[120, 200], [80, 192], [50, 184]], "bleu"),
              T(110, 60, "Les bandes d'abord,\nle milieu s'il est vide", "noir", "petit"),
            ],
          },
        ],
      },
    }),
    /* ── Défendre à plusieurs, loin du palet (24 décembre) ────────── */

    ex({
      id: "cat_presser_et_couvrir",
      forme: "vagues",
      nom: "Défendre à deux : celui qui presse, celui qui couvre",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Ne jamais aller à deux sur le porteur : l'un presse, l'autre couvre, et les rôles s'échangent à chaque passe.",
      description:
        "Dans un coin de la zone, deux attaquants, deux défenseurs et le gardien. Première série, au pas : les attaquants se passent le palet entre la bande et le bas du cercle, sans chercher à passer. Le défenseur le plus proche du porteur presse, crosse sur le palet, sans charge. L'autre se tient une longueur de crosse derrière lui, du côté de la cage, crosse au sol.\n\nÀ chaque passe, les rôles s'échangent : celui qui couvrait part presser le nouveau porteur, celui qui pressait recule en ligne droite vers la cage et devient le couvreur. Deuxième série, en jeu : vingt secondes, les attaquants cherchent à tirer, les défenseurs gagnent s'ils sortent le palet au-dessus du haut du cercle. Puis deux nouveaux attaquants et deux nouveaux défenseurs.",
      points_cles: ["Le presseur annonce « j'ai le porteur », le couvreur « je suis derrière »", "Couvreur : une longueur de crosse derrière, côté cage, jamais à la hauteur de son partenaire", "Changer de rôle en ligne droite, pas en arc"],
      corrections: ["Les deux vont au porteur → un seul presse, l'autre s'arrête une crosse derrière", "Le couvreur se colle au presseur → il garde l'espace d'une crosse, pour reprendre le porteur s'il passe", "L'ancien presseur suit la passe des yeux et des patins → il recule vers la cage"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : les attaquants restent sur place et se passent le palet à l'arrêt. Plus dur : un troisième attaquant attend au poteau opposé ; les défenseurs décident ensemble quand le lâcher.",
      schema: {
        vue: "moitie",
        nomPhase: "L'un presse, l'autre couvre",
        objets: [
          J(54, 150, "G"), J(66, 272), P(74, 278), J(132, 252),
          J(86, 256, "O", "P", "bleu"), J(84, 222, "O", "C", "bleu"),
          L("passe", [[80, 276], [124, 256]], "rouge"),
          T(120, 128, "P presse le porteur.\nC couvre, une crosse\nderrière, côté cage.", "noir", "petit"),
        ],
        suite: [
          {
            nom: "La passe : on échange",
            objets: [
              J(54, 150, "G"), J(66, 272), J(132, 252), P(126, 258),
              J(114, 240, "O", "P", "bleu"), J(94, 212, "O", "C", "bleu"),
              L("patin", [[86, 224], [110, 238]], "bleu"), L("patin", [[86, 254], [92, 218]], "bleu"),
              T(120, 128, "Celui qui couvrait\npresse ; l'autre\nrecule, tout droit.", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_glisser_vers_le_troisieme",
      forme: "vagues",
      nom: "Devant la cage : glisser vers le troisième attaquant",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Défendre loin du palet : se décaler à mi-chemin vers l'attaquant libre sans abandonner l'enclave.",
      description:
        "Trois attaquants, trois défenseurs, le gardien. Deux contre deux dans un coin, comme dans « Défendre à deux » ; le troisième attaquant se promène sans palet dans le haut de l'enclave et vers le poteau opposé. Le troisième défenseur garde le devant de la cage.\n\nIl ne suit pas le troisième attaquant : il se décale à mi-chemin vers lui, assez près pour couper une passe, assez près de la cage pour aider dans le coin. Quand l'attaquant bouge, il bouge. Première série au pas, les attaquants du coin se passent le palet sans attaquer ; deuxième série en jeu, vingt secondes, le palet peut sortir du coin vers le troisième. Les défenseurs gagnent s'ils sortent le palet au-dessus du haut du cercle.",
      points_cles: ["À mi-chemin : ni collé à l'attaquant, ni planté devant le gardien", "La tête tourne : le palet, son joueur, le palet", "On ne quitte l'enclave que si un partenaire l'a reprise"],
      corrections: ["Il colle le troisième attaquant → il revient à mi-chemin, l'enclave d'abord", "Il ne regarde que le coin → un coup d'œil derrière lui toutes les deux secondes", "Le palet sort du coin et il reste figé → il se décale avec la passe, crosse dans la ligne"],
      materiel: "10 palets\nChasubles",
      variantes: "Plus simple : le troisième attaquant reste immobile, le coach le déplace d'un geste. Plus dur : le troisième attaquant peut entrer dans le coin et créer un trois contre deux ; le défenseur devant la cage annonce s'il le suit.",
      schema: {
        vue: "moitie",
        nomPhase: "Le palet au coin",
        objets: [
          J(54, 150, "G"), J(66, 272), P(74, 278), J(132, 252),
          J(86, 256, "O", "", "bleu"), J(84, 222, "O", "", "bleu"),
          J(150, 110, "X", "3"), J(86, 136, "O", "D", "bleu"),
          L("patin", [[72, 152], [86, 138]], "bleu"),
          T(125, 158, "D se décale à\nmi-chemin vers 3,\nsans quitter\nl'enclave", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Le troisième file au poteau",
            objets: [
              J(54, 150, "G"), J(66, 272), P(74, 278), J(132, 252),
              J(86, 256, "O", "", "bleu"), J(84, 222, "O", "", "bleu"),
              J(66, 104, "X", "3"), J(70, 128, "O", "D", "bleu"),
              L("patin", [[146, 112], [96, 96], [70, 102]]), L("patin", [[86, 136], [72, 130]], "bleu"),
              L("libre", [[80, 272], [70, 112]], "orange"),
              T(125, 158, "D reste entre 3\net la cage, crosse\ndans la passe", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_marquer_a_l_ombre",
      forme: "groupes3",
      nom: "Marquer à l'ombre : chacun son joueur, pas le palet",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Suivre son joueur et couper les passes plutôt que courir après le palet.",
      description:
        "Une zone, trois contre trois, sans tir : la cage de la zone ne sert que de repère. L'équipe qui a le palet essaie de le garder trente secondes en se faisant des passes. Chaque défenseur a son joueur, annoncé au départ, et le suit comme son ombre : toujours entre lui et la cage de la zone, à deux ou trois mètres loin de la cage et de plus en plus près en s'en approchant, collé dans l'enclave, la crosse tenue d'une main et la palette au sol dans la ligne de passe.\n\nPremière manche : les défenseurs n'ont pas le droit de prendre le palet au porteur, seulement de couper une passe. Une passe touchée vaut un point. Deuxième manche : on joue le palet normalement, sans charge ; l'équipe qui le récupère le garde à son tour. On change de rôle à chaque manche. Au Québec, ce rôle porte un nom : le surveillant, celui qui marque le non-porteur.",
      points_cles: ["Entre son joueur et la cage, jamais derrière lui", "Palette au sol, du côté où la passe va arriver", "Quand son joueur s'arrête, on s'arrête aussi : on garde la distance"],
      corrections: ["Les trois défenseurs regardent le palet → chacun regarde son joueur, le palet du coin de l'œil", "Il se jette sur une passe et laisse son joueur → il coupe seulement si la passe passe à portée de crosse", "Il se fait semer dans un virage → croisés, et l'on garde l'intérieur"],
      materiel: "6 palets\nChasubles\n4 plots pour borner la zone si besoin",
      variantes: "Plus simple : deux contre deux, et le porteur ne peut pas bouger. Plus dur : on ajoute les deux cages ; marquer exige trois passes de suite.",
      schema: {
        vue: "moitie",
        nomPhase: "Chacun son ombre",
        objets: [
          J(180, 70), P(188, 76), J(200, 220), J(110, 180),
          J(160, 82, "O", "", "bleu"), J(178, 210, "O", "", "bleu"), J(92, 172, "O", "", "bleu"),
          L("libre", [[190, 82], [200, 212]], "orange"), L("libre", [[184, 80], [114, 176]], "orange"),
          T(56, 252, "Entre son joueur\net la cage", "bleu", "petit"),
        ],
        suite: [
          {
            nom: "Couper la passe",
            objets: [
                  J(180, 70), J(200, 220), P(194, 160), J(110, 180),
              J(160, 82, "O", "", "bleu"), J(192, 166, "O", "", "bleu"), J(92, 172, "O", "", "bleu"),
              L("passe", [[186, 80], [194, 156]], "rouge"), L("patin", [[178, 210], [190, 172]], "bleu"),
              T(56, 252, "Passe touchée :\nun point", "bleu", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_defenseur_dirige_le_repli",
      forme: "vagues",
      nom: "Deux contre un : le défenseur dirige celui qui revient",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Transformer un deux contre un en deux contre deux : celui qui voit le jeu de face dit à celui qui revient qui prendre.",
      description:
        "Deux attaquants partent de la ligne rouge avec un palet, un défenseur les attend à sa ligne bleue, le gardien en cage. Un troisième joueur, le revenant, part en même temps qu'eux mais depuis la bleue opposée : il a quelques mètres de retard.\n\nLe défenseur recule et parle : « prends le porteur » ou « prends le deuxième », à voix haute, dès qu'il voit le revenant arriver. Le revenant prend celui qu'on lui a donné, le défenseur l'autre. L'action va jusqu'au tir ou jusqu'à la récupération du palet. Ensuite, trois contre deux avec un revenant : les deux défenseurs se mettent d'accord, l'un des deux parle.",
      points_cles: ["Le défenseur parle tôt et fort, avant la bleue", "Le revenant revient par le milieu et ne quitte plus le joueur qu'on lui a donné", "Tant que le revenant n'est pas là, le défenseur protège la cage, il ne va pas au porteur"],
      corrections: ["Le défenseur ne dit rien → un mot imposé, « porteur » ou « deuxième »", "Le revenant fonce sur le palet → il prend celui qu'on lui a annoncé, même sans palet", "Le défenseur sort sur le porteur trop tôt → il attend d'entendre le revenant arriver"],
      materiel: "15 palets",
      variantes: "Plus simple : le revenant part en même temps que les attaquants, sans retard. Plus dur : le revenant part plus loin ; le défenseur doit tenir seul plus longtemps et choisir au dernier moment.",
      schema: {
        vue: "entiere",
        nomPhase: "Le défenseur parle",
        objets: [
          J(54, 150, "G"), J(296, 100), P(304, 106), J(296, 205),
          J(220, 150, "O", "D", "bleu"), J(372, 150, "O", "R", "bleu"),
          L("conduite", [[296, 106], [220, 100], [150, 110]]), L("patin", [[296, 205], [220, 205], [150, 190]]),
          L("arriere", [[214, 150], [150, 150]], "bleu"), L("patin", [[364, 150], [300, 152], [230, 160]], "bleu"),
          T(160, 40, "« Prends le deuxième ! »", "bleu", "moyen"),
        ],
        suite: [
          {
            nom: "Chacun le sien",
            objets: [
              J(54, 150, "G"), J(120, 112), P(114, 118), J(118, 196),
              J(104, 130, "O", "D", "bleu"), J(130, 182, "O", "R", "bleu"),
              L("patin", [[190, 170], [150, 178], [132, 180]], "bleu"),
              T(160, 40, "D sur le porteur, R sur le deuxième", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_echec_avant_a_deux",
      forme: "vagues",
      nom: "Échec avant à deux : le premier coupe la glace en deux",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 10,
      objectif: "Presser la relance à deux, avec un plan : le premier pousse le porteur vers une bande, le second ferme cette bande.",
      description:
        "Deux relanceurs défendent la cage avec le gardien. Le coach envoie le palet dans un coin. Les relanceurs le récupèrent et veulent sortir de la zone avec le palet, par une passe ou en patinant. Deux joueurs d'échec avant partent de la ligne bleue dès que le palet est envoyé.\n\nLe premier arrive sur le porteur en courbe, de l'intérieur vers l'extérieur : il lui enlève le retour derrière la cage et le milieu, et le pousse vers une bande. Le second lit le côté choisi et ferme cette bande, un peu plus haut, sur la passe ou sur le porteur. Sans charge : on joue le palet et la crosse. Dix secondes : palet repris ou bloqué en zone, l'échec avant gagne ; palet sorti, la relance gagne. Rotation des quatre rôles.",
      points_cles: ["Le premier arrive en courbe, un peu derrière l'épaule du porteur : il doit pouvoir lire son numéro", "Sa crosse ferme le milieu ; son corps ferme le retour derrière la cage", "Le second ne suit pas le premier : il attend plus haut, du côté où le porteur est poussé"],
      corrections: ["Le premier arrive tout droit et se fait contourner → courbe large, il ralentit avant le contact", "Les deux vont au palet → le second s'arrête à hauteur du point de mise au jeu", "Le premier laisse le milieu ouvert → crosse au sol côté intérieur"],
      materiel: "15 palets\nChasubles",
      variantes: "Plus simple : un seul relanceur, le second joueur d'échec avant reste au haut du cercle. Plus dur : un troisième relanceur au centre ; le premier joueur d'échec avant revient le couvrir dès que le second a pris la bande.",
      schema: {
        vue: "moitie",
        nomPhase: "Le premier pousse vers la bande",
        objets: [
          J(54, 150, "G"), J(36, 214), P(42, 220), J(94, 100),
          J(118, 220, "O", "1", "bleu"), J(200, 250, "O", "2", "bleu"),
          L("patin", [[210, 170], [150, 200], [120, 216]], "bleu"), L("conduite", [[42, 222], [62, 262]]),
          T(120, 125, "1 arrive en courbe :\nni retour derrière\nla cage, ni milieu", "noir", "petit"),
        ],
        suite: [
          {
            nom: "Le second ferme la bande",
            objets: [
              J(54, 150, "G"), J(72, 268), P(78, 274), J(94, 100),
              J(88, 250, "O", "1", "bleu"), J(150, 272, "O", "2", "bleu"),
              L("patin", [[200, 250], [170, 266], [156, 270]], "bleu"), L("libre", [[82, 270], [150, 280]], "orange"),
              T(120, 125, "2 ferme la bande,\nplus haut, sur la\npasse ou le porteur", "noir", "petit"),
            ],
          },
        ],
      },
    }),

    ex({
      id: "cat_revenir_par_le_milieu",
      forme: "vagues",
      nom: "Revenir par le milieu après le tir",
      categorie: "jeu",
      niveau: "intermediaire",
      duree: 8,
      objectif: "Passer de l'attaque au repli sans attendre : cinq poussées, par le milieu, crosse au sol.",
      description:
        "Une file à chaque bout, en diagonale. Le premier de la file A descend le long de la bande avec un palet et tire sur la cage d'en face. Au moment où il tire, le premier de la file B part en sens inverse avec un palet et attaque l'autre cage.\n\nLe tireur se retourne aussitôt : cinq poussées fortes, puis il revient entre les points de mise au jeu de la zone neutre, par le milieu, crosse au sol. Il vient reprendre le porteur par derrière, du côté de la crosse, et ne touche que le palet. Le porteur va jusqu'au tir. Puis on inverse les files.",
      points_cles: ["Pas de glisse après le tir : cinq poussées tout de suite", "Revenir par le milieu, entre les points, pas le long de la bande", "Reprendre le porteur côté crosse, palette sur le palet"],
      corrections: ["Il regarde son tir avant de repartir → il se retourne dès que le palet est parti", "Il revient le long de la bande → il coupe vers le milieu dès la ligne bleue", "Il arrive dans le dos et pousse → il vise le palet, jamais les jambes"],
      materiel: "20 palets",
      variantes: "Plus simple : le porteur part une seconde après le tir. Plus dur : le porteur a un partenaire, et le revenant doit choisir qui prendre.",
      schema: {
        vue: "entiere",
        nomPhase: "Tirer, puis revenir",
        objets: [
          J(54, 150, "G"), J(546, 150, "G", "", "bleu"),
          J(380, 272, "X", "A"), J(220, 28, "X", "B"), P(232, 34),
          L("conduite", [[388, 270], [500, 262]]), L("tir", [[500, 262], [552, 156]], "rouge"), L("patin", [[500, 262], [440, 220], [380, 160], [300, 150], [240, 150]], "bleu"),
          L("conduite", [[232, 36], [160, 70], [110, 120]]),
          T(300, 120, "Cinq poussées,\npar le milieu", "bleu", "petit"),
        ],
      },
    }),
  ];
}
