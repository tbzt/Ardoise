/* Exercices en une seule situation. Les identifiants `cat_*` sont ceux de la v1 :
   même exercice, texte et réglages refaits. Les `ex_*` sont nouveaux. */
import { fiche, S, M, E, J, O, G, C, P, PS, K, CG, T, L, pat, patO, con, arr, arrO, pas, tir, arc, travers } from "./lib.mjs";
const conO = (...p) => L("conduite", p, "bleu");
const pasO = (...p) => L("passe", p, "bleu");
/* Écriture courte : une seule étape, schéma en dernier. */
const un = (id, nom, cat, niv, eff, esp, mat, but, org, min, consigne, critere, schema, pc, er, simple, dur, x = {}) =>
  fiche(id, nom, cat, niv, eff, esp, mat, but, org, [["Déroulé", min, consigne, null, schema]], pc, er, simple, dur, { ...x, critere });

export default [
  /* ── Conservés de la v1, réécrits ──────────────────────────── */
  fiche("evo_conduire", "Conduire le palet : slalom, portes, course", ["maniement", "conduite"], [1, 2], "4-20~12", "zone", "plot:6/file; palet:1/joueur",
    "Tourner avec le palet des deux côtés, puis le pousser devant soi quand il y a de la place.",
    "Files de trois au plus. Départ quand le précédent est au deuxième plot. Retour par l'extérieur.",
    [
      ["Slalom", 5, "Cinq plots en ligne. On passe large, le palet reste devant soi ; on accélère au dernier plot.", "Un passage sans palet perdu.", S("slalom_cones")],
      ["Les portes", 5, "Des portes décalées, dont certaines fermées par une crosse. Porte ouverte : on passe avec le palet. Porte fermée : le palet dedans, le joueur autour.", "Trois portes de suite sans ralentir.", M(J(280, 150), P(269, 154), ...[[225, 105], [225, 135], [170, 165], [170, 195], [115, 90], [115, 120], [60, 150], [60, 180]].map(([x, y]) => K(x, y)), L("depose", [[170, 168], [170, 192]], "rouge"), con([264, 150], [226, 120], [196, 150], [182, 178]), pas([180, 180], [146, 176]), pat([186, 190], [170, 214], [146, 182]), con([142, 170], [116, 106], [90, 130], [60, 165]), T(120, 236, "Porte fermée : le palet\ndedans, le joueur autour"))],
      ["Course en ligne droite", 4, "De la bande au milieu, palet poussé loin devant, d'une main. On touche le palet le moins possible.", null, E(...[80, 150, 220].flatMap((y) => [J(420, y), P(405, y + 4), con([398, y + 4], [330, y - 4], [240, y + 2], [180, y])]), T(440, 84, "Cinq touches au plus\nsur cette distance", "noir", "moyen"))],
    ],
    ["Mains loin du corps", "Regard sur le plot suivant", "Une main quand la glace est libre, deux dès que quelqu'un approche"],
    [["Le palet reste derrière dans les virages", "passer plus large, palet d'abord"], ["Dribble permanent en ligne droite", "pousser et patiner"]],
    "Plots écartés de quatre mètres.", "Retour en marche arrière, avec le palet.",
    { rempl: ["slalom_cones"], tech: ["TS.M 1", "TS.M 3.2"], src: ["USP:Parcours de maniement (portes ouvertes et fermées)", "HPU:Speed, open ice carry"] }),

  fiche("evo_freiner_arriere", "Freiner en reculant", ["patinage", "freinage"], [2, 3], "4-20~10", "largeur", "",
    "S'arrêter en marche arrière et repartir vers l'avant sans temps mort.",
    "Sur la largeur, encadrant derrière la ligne d'arrêt. Vitesse faible jusqu'à l'étape 3.",
    [
      ["En V", 4, "On recule, on se grandit un peu, on écarte les patins pointes dehors, on fléchit. Les deux carres intérieures raclent la glace.", "Trois arrêts sur la ligne.", S("freinage_arriere_v")],
      ["Repartir", 4, "Même arrêt ; la jambe qui a le plus freiné pousse aussitôt vers l'avant.", "Aucun arrêt complet entre les deux.", M(J(80, 90, "D"), arr([92, 90], [140, 90], [190, 90]), L("freinage", [[190, 90], [215, 90]]), L("acceleration", [[212, 104], [150, 112], [80, 112]]), J(80, 200, "D"), arr([92, 200], [140, 200], [190, 200]), L("freinage", [[190, 200], [215, 200]]), L("acceleration", [[212, 214], [150, 222], [80, 222]]), T(60, 146, "Reculer, freiner, repartir :\nune seule respiration"))],
      ["Suivre un attaquant", 5, "Par deux. L'attaquant avance et s'arrête quand il veut ; le défenseur recule, freine et referme la distance.", null, M(J(270, 150), O(215, 150), con([260, 158], [225, 170], [190, 176]), arrO([204, 150], [150, 152], [120, 156]), L("freinage", [[120, 156], [100, 158]], "bleu"), T(96, 110, "Il freine quand\nl'attaquant freine"))],
    ],
    ["Le poids descend vers l'arrière des patins, sans basculer", "Regard devant", "Fléchir pour appuyer"],
    [["On tombe en arrière", "bras devant, poitrine au-dessus des genoux"], ["Les patins continuent de glisser", "ouvrir davantage les pointes et fléchir encore"]],
    "Pousser contre la bande pour partir lentement.", "Freinage des deux patins en travers.",
    { rempl: ["freinage_arriere_v"], tech: ["TS.P 17", "TS.P 18"], src: ["HSK:Backward one-leg and two-leg stops", "ALT:Backward stops"] }),

  un("cat_horloge_passes", "L'horloge", ["passe", "technique"], [2, 3], "5-14~6", "cercle", "palet:5/cercle",
    "Recevoir et rendre vite dans toutes les directions.", "Un joueur au centre du cercle, les autres autour, un palet chacun. Trente secondes au centre, puis on change.", 6,
    "Le joueur du centre reçoit, rend, se tourne vers le suivant. Un tour dans un sens, un tour dans l'autre. Puis le coach annonce l'ordre : un numéro, une couleur, un prénom.", "Douze passes rendues en trente secondes.", S("horloge_passes"),
    ["Les patins tournent avant les mains", "Le passeur attend la palette", "Passes courtes et fermes"], [["Le centre reste sur place, droit", "deux petits pas entre chaque passe"], ["Un seul côté de réception", "changer de sens toutes les quinze secondes"]],
    "Trois passeurs, à l'arrêt.", "Une touche, ordre au hasard.", { rempl: ["passe_autour_cercle", "passes_cercle_coach"], tech: ["TS.P 7"], rythme: "30/60x6" }),

  un("cat_tir_frappe", "Le tir frappé : premier essai", ["tir", "frappe"], [3, 3], "2-8~6", "zone", "palet:20; plot:2",
    "Transférer son poids dans le palet avec un élan court.", "Joueurs alignés, à cinq mètres les uns des autres, cage vide. Tous tirent dans le même sens, au signal ; on ramasse ensemble.", 8,
    "Palet au niveau du patin avant. La palette monte à la hanche, pas plus, touche la glace juste avant le palet, puis finit bas vers la cible. Dix tirs, avec une pause après cinq.", "Six tirs cadrés sur dix, au sol.", S("tir_frappe"),
    ["Mains écartées, bras du bas ferme", "Toucher la glace avant le palet", "Finir bas"], [["Élan au-dessus de l'épaule", "un partenaire tient une crosse à hauteur de hanche : ne pas la toucher"], ["Le palet n'est pas touché", "revenir à un tir balayé, puis raccourcir encore l'élan"]],
    "Tir balayé, très appuyé.", "Sur un palet qui roule lentement.", { secu: "Réservé aux groupes à l'aise. Jamais avec un joueur devant la cage, jamais dans une file.", src: ["HSH:Slap shot"], tech: ["TF.A 2"] }),

  un("cat_echauffement_gardien", "L'échauffement du gardien", ["gardien", "arret"], [1, 3], "1-4~2 g1", "enclave", "palet:20",
    "Préparer le gardien avant les premiers tirs du groupe.", "Un tireur calme, à sept mètres. Le gardien dit quand il est prêt à passer à la suite.", 8,
    "Une minute de déplacements sans palet. Dix tirs dans les jambières, dix dans les gants, cinq au choix. Quinze secondes entre deux séries. Les tirs montent en vitesse, jamais en difficulté.", "Le gardien a touché le palet sur presque tous les tirs.", S("echauffement_gardien"),
    ["Tirer pour qu'il arrête", "Suivre chaque palet jusqu'à la fin", "Position reprise entre deux tirs"], [["Le tireur cherche à marquer", "il vise le gardien, pas la cage"], ["Tout va trop vite", "vingt-cinq tirs en cinq minutes suffisent"]],
    "Avec des balles, à la main.", "Une passe avant chaque tir.", { src: ["BER:Start of practice"] }),

  un("cat_test_patinage_chrono", "Le test du mois", ["patinage", "enchainement"], [1, 3], "4-24~12", "glace_entiere", "plot:4; chronometre:2",
    "Mesurer ses progrès avec un parcours qui ne change jamais.", "Deux parcours identiques pour diviser l'attente. Les autres travaillent dans une zone. Deux essais chacun, on garde le meilleur.", 12,
    "Slalom de trois plots, virage serré, arrêt sur la ligne, marche arrière jusqu'à la rouge, retournement, sprint. On note le temps et une remarque : « freinage », « marche arrière »…", "Un temps noté pour chacun, comparé au mois précédent.", S("parcours_agilite"),
    ["Même parcours, mêmes repères, à chaque fois", "Un essai d'échauffement", "Se comparer à soi"], [["Les plots bougent d'un mois à l'autre", "les placer par rapport aux lignes et le noter"], ["On ne garde que le temps", "ajouter ce qui a gêné"]],
    "Sans marche arrière.", "Un second passage avec le palet.", { rempl: ["parcours_agilite"], tech: ["TS.P 7", "TS.P 15", "TS.P 19"] }),

  un("cat_passe_a_l_aveugle_appel", "Appeler le palet", ["passe", "technique"], [1, 2], "3-15~9", "zone", "palet:1/trio",
    "Se faire voir et entendre avant de recevoir.", "Par trois : un passeur, deux receveurs en mouvement. Une minute, puis on tourne.", 6,
    "Le passeur garde les yeux sur son palet. Un receveur se démarque, dit un mot et tape la glace : le passeur lève la tête et lui donne. Pas d'appel, pas de passe.", "Dix passes demandées et reçues.", S("passe_a_l_aveugle_appel"),
    ["Un mot court, au bon moment", "La palette montre où passer", "Être en mouvement en appelant"], [["Les deux appellent ensemble", "celui qui est le plus démarqué appelle, l'autre s'éloigne"], ["On appelle derrière un joueur", "le passeur doit voir la palette"]],
    "Receveurs à l'arrêt.", "Appel sans la voix, palette seulement.", { src: ["OMH:communication"] }),

  un("cat_passe_diagonale", "Changer de côté d'un coup", ["passe", "longue"], [3, 3], "6-15~9", "glace_entiere", "palet:10",
    "Voir et servir le côté libre au lieu d'insister.", "Par trois, en largeur. On monte jusqu'à la bleue d'en face, retour par la bande.", 8,
    "Deux passes courtes du même côté, puis une passe qui traverse jusqu'au troisième. Il est légèrement en retrait, jamais sur la même ligne que le passeur.", "Quatre passes traversantes sur cinq reçues sans freiner.", E(J(110, 80), P(122, 84), J(180, 50), J(170, 230), pat([190, 50], [300, 48], [420, 52]), pat([120, 76], [230, 84], [350, 88]), pat([180, 232], [300, 238], [440, 236]), pas([134, 82], [226, 58]), pas([244, 60], [306, 82]), pas([330, 94], [380, 160], [446, 226]), T(400, 130, "Deux passes courtes,\npuis tout de l'autre côté", "noir", "moyen")),
    ["Regarder l'autre côté avant de recevoir", "Passe forte, à plat", "Le receveur lointain reste en retrait"], [["La passe est coupée", "avancer d'une poussée pour ouvrir l'angle"], ["Le receveur s'est arrêté", "il ajuste sa vitesse, il n'attend pas"]],
    "Relais au milieu autorisé.", "Un défenseur entre les couloirs.", { src: ["HPU:Lateral seam pass"] }),

  un("cat_ressortir_avant_attaquer", "Derrière sa cage avant d'attaquer", ["jeu", "jeu_reduit"], [2, 3], "8-18~12 g2?", "zone", "palet:20; cage_mobile:2; chasuble:6",
    "Construire une sortie au lieu de tirer sur le premier palet gagné.", "Trois contre trois en travers. Présences de quarante secondes.", 10,
    "Palet gagné : il doit passer derrière sa propre cage, en conduite ou en passe, avant toute attaque. Pendant ce temps, l'autre équipe choisit : presser ou se replacer.", "Une solution prête avant de passer derrière la cage.", S("ressortir_avant_attaquer"),
    ["Un partenaire de chaque côté de la cage", "Lever la tête derrière la cage", "Changer de rythme en ressortant"], [["Tous descendent derrière", "un seul, les autres s'écartent"], ["On contourne au pas", "quatre secondes pour ressortir"]],
    "Interdit de presser derrière la cage.", "Passe obligatoire derrière la cage.", { rempl: ["recuperer_passer_attaquer"], rythme: "40/60x8", src: ["U12:Breakout Game", "U14:Breakout Game"] }),

  fiche("cat_equipe_qui_grandit", "L'équipe qui grandit", ["jeu", "transition"], [2, 3], "8-20~12 g2?", "zone", "palet:15; cage_mobile:2; chasuble:8",
    "Faire entrer du renfort par la passe et s'adapter à un nombre qui change.",
    "En travers, deux contre deux au départ. Chaque équipe a sa réserve à la bleue. Nouveau départ après chaque but ou au bout de deux minutes.",
    [
      ["Gagner un partenaire", 5, "Deux échanges avec le premier de sa réserve et il entre en jeu.", "Un renfort entré avant le premier tir.", S("equipe_qui_grandit")],
      ["Jouer le surnombre", 6, "Les entrées continuent : à trois ou quatre contre deux, il faut écarter le jeu et conclure.", null, S("equipe_qui_grandit", 1)],
    ],
    ["Échanger vite avec la réserve", "Celui qui entre va vers la cage", "La défense gêne la passe, pas la réserve"], [["On oublie de tirer", "après trois entrées, dix secondes pour marquer"], ["La réserve bavarde", "elle doit appeler"]],
    "Une seule passe pour faire entrer.", "Palet perdu : le dernier entré ressort.", { rempl: ["joueur_a_activer"], src: ["OMH:Build Up Game"] }),

  un("cat_deux_cages_au_choix", "Marquer dans les deux cages", ["jeu", "jeu_reduit"], [1, 3], "8-16~12 g2?", "zone", "palet:15; cage_mobile:2; chasuble:6",
    "Regarder derrière soi : l'espace est souvent à l'opposé.", "Trois contre trois en travers. Présences de quarante secondes.", 8,
    "Les deux équipes peuvent marquer dans les deux cages. Une passe après chaque récupération. Si un côté est plein, on tourne le dos et on joue l'autre.", "Un but sur deux vient d'un changement de cage.", S("deux_cages_au_choix"),
    ["Un joueur reste du côté opposé", "Freiner et repartir dans l'autre sens", "Regarder les deux cages en recevant"], [["Tout le monde garde une cage", "but double dans la cage la moins défendue"], ["On fait le tour en courbe", "arrêt et demi-tour obligatoires"]],
    "Quatre contre deux.", "Jamais deux buts de suite dans la même cage.", { src: ["OMH:Two-net game"] }),

  un("cat_cages_dos_a_dos", "Cages dos à dos", ["jeu", "jeu_reduit"], [2, 3], "6-14~10 g2", "zone", "palet:15; cage_mobile:2; chasuble:6",
    "Jouer derrière et autour du but.", "Les deux cages au milieu de la zone, dos à dos, deux mètres entre elles. Trois contre trois, trente-cinq secondes.", 10,
    "Chaque équipe attaque une cage. On peut passer entre les cages, par la bande ou autour. Le but vaut deux points sur une passe venue de l'autre côté.", "Une passe par le couloir central à chaque présence.", S("cages_dos_a_dos"),
    ["Couper devant, puis derrière", "Le gardien annonce où est le palet", "S'arrêter souvent"], [["On tourne sans fin dans le même sens", "changer de sens au sifflet"], ["Personne devant la cage", "un joueur désigné y reste"]],
    "Deux contre deux et un joueur libre.", "Marquer dans les deux cages.", { secu: "Cages bien posées ; arrêt du jeu dès que l'une bouge.", src: ["US2:Backdoor 3 on 3", "OFS:Buts dos à dos"] }),

  un("cat_cage_vers_la_bande", "La cage tournée vers le coin", ["jeu", "jeu_reduit"], [2, 3], "5-12~8 g1", "zone", "palet:15; cage_mobile:1; chasuble:4",
    "Protéger, passer court, tirer vite dans très peu d'espace.", "Une cage au bord du cercle, tournée vers le coin. Deux contre deux, vingt-cinq secondes, repos double.", 8,
    "Les deux équipes attaquent la même cage. Un palet gagné ressort d'abord au-dessus du cercle.", "Un tir toutes les dix secondes.", S("cage_vers_la_bande"),
    ["Patins toujours en mouvement", "Tirer sans préparer", "Le partenaire est derrière, pas à côté"], [["Mêlée", "le palet immobile deux secondes appartient au coach"], ["Contacts contre la bande", "freiner à une crosse"]],
    "Un joueur libre pour les deux équipes.", "Un contre un.", { rythme: "25/50x8", src: ["USC:Net facing the corner"] }),

  un("cat_regle_qui_change", "La règle qui change", ["jeu", "jeu_reduit"], [1, 3], "8-18~14 g2?", "zone", "palet:15; cage_mobile:2; chasuble:8",
    "Écouter, comprendre, s'adapter sans que le jeu s'arrête.", "Trois ou quatre contre quatre en travers. Une nouvelle règle toutes les minutes.", 10,
    "Le coach annonce, deux joueurs répètent tout haut. Quatre règles possibles : deux passes avant le tir ; revers seulement ; un joueur par équipe reste devant ; le but compte double sur rebond. À la fin, chaque équipe en invente une.", "Tout le monde applique la règle en dix secondes.", S("regle_qui_change"),
    ["Une règle courte", "La répéter en jouant", "Aider celui qui l'a oubliée"], [["Le jeu s'arrête à chaque règle", "annoncer pendant qu'un palet neuf entre"], ["Trop de règles", "la nouvelle remplace l'ancienne"]],
    "Deux règles, connues avant.", "Une règle différente par équipe.", { rempl: ["couleur_du_palet"], src: ["U12:whistle change", "USB:puck color game"] }),

  fiche("cat_couper_la_sortie", "Couper la sortie", ["duel", "orientation"], [2, 3], "4-16~8", "zone", "palet:15; plot:2",
    "Lire un virage et arriver à temps à la bande.",
    "Deux files à la bleue, une paire à la fois de chaque côté de la zone.",
    [
      ["Trouver le bon moment", 5, "Le porteur contourne le plot du bas et remonte la bande. Le défenseur pivote au plot du haut et l'attend, à l'intérieur.", "Arriver en même temps que le porteur, pas avant.", S("couper_la_sortie")],
      ["Choisir son départ", 5, "Plus de plot en haut : le défenseur règle seul sa course. Le porteur peut repartir vers l'intérieur s'il voit un trou.", null, S("couper_la_sortie", 1)],
    ],
    ["Épaule intérieure en face de l'épaule extérieure du porteur", "Crosse dans la passe du milieu", "Glisser avant le contact"], [["On arrive trop tôt", "ralentir au plot du haut"], ["Le porteur passe à l'intérieur", "partir plus au centre"]],
    "Le porteur reste contre la bande.", "Un partenaire du porteur attend au milieu.", { tech: ["TS.P 19"], secu: "On ferme la route ; on ne termine pas la course dans le joueur.", src: ["SCH:Open Ice Angling"] }),

  un("cat_crosse_sur_palet", "Quatre façons de prendre un palet", ["duel", "crosse"], [1, 3], "4-20~12", "zone", "palet:1/duo",
    "Récupérer avec la crosse, sans toucher le joueur.", "Par deux, partout. Trois minutes par geste : lent, puis réel. On échange les rôles à chaque minute.", 12,
    "Piquer : bras qui se détend, palette au sol. Soulever : le manche adverse, par le bas. Appuyer : sa palette sur la sienne. Balayer : la crosse à plat, un genou plié. Le porteur protège de plus en plus.", "Chaque geste réussi deux fois sur un porteur qui bouge.", S("crosse_sur_palet"),
    ["Les patins d'abord, la crosse ensuite", "Garder la crosse basse", "Revenir en équilibre aussitôt"], [["On se jette bras tendu", "poids sur les deux patins avant de piquer"], ["La crosse monte", "geste sous la hauteur des gants, toujours"]],
    "Porteur immobile.", "Le défenseur choisit, le porteur devine.", { secu: "Une crosse soulevée ne dépasse jamais la taille.", src: ["STK:poke, lift, press, sweep", "CHK:Stick checks"] }),

  un("cat_traverser_l_axe", "Traverser l'axe avant de tirer", ["jeu", "jeu_reduit"], [3, 3], "6-15~10 g1", "zone", "palet:20; plot:3",
    "Déplacer le gardien d'un poteau à l'autre avant le tir.", "Trois attaquants, deux défenseurs, trois plots marquent l'axe de la cage. Vingt-cinq secondes par action.", 8,
    "Le tir ne compte que si la passe d'avant a traversé l'axe. Les défenseurs ferment donc le milieu : il faut attirer d'un côté, attendre, puis traverser.", "Trois tirs valables sur cinq actions.", S("traverser_l_axe"),
    ["Attirer un défenseur de plus", "Palette prête de l'autre côté", "Passe à plat ou levée, jamais lente"], [["Passe interceptée", "bouger le palet d'un mètre avant de donner"], ["Le receveur est trop près de la cage", "à hauteur du point"]],
    "Trois contre un.", "Tir en une touche seulement.", { src: ["U14:Royal Road 3v2", "HSH:East-west"] }),

  un("cat_traverser_le_carre", "Traverser le carré", ["passe", "conservation"], [2, 3], "8-16~8", "zone", "palet:10; plot:4; chasuble:4",
    "Avancer par le milieu sous pression.", "Deux contre deux dans un carré de dix mètres, deux relais par équipe à l'extérieur. Une minute, puis dedans et dehors échangent.", 8,
    "Un point quand le palet va d'un relais à l'autre en passant par un partenaire du milieu.", "Trois traversées par minute.", S("traverser_le_carre"),
    ["Recevoir de profil", "S'éloigner avant de demander", "Le relais prépare déjà la passe suivante"], [["Les deux du milieu sont au même endroit", "chacun une moitié"], ["Relais immobiles", "ils glissent le long de leur côté"]],
    "Trois contre deux au milieu.", "Deux touches au plus.", { src: ["USB:Sideline game", "OFS:Partage le puck"] }),

  un("cat_passe_et_chasse", "Passe, puis chasse", ["passe", "mouvement"], [1, 3], "6-16~10", "moitie", "palet:4; plot:2",
    "Contrôler vite parce que quelqu'un arrive.", "Deux files face à face, quatre joueurs au plus par file. Ouvrir une deuxième station plutôt que d'allonger.", 7,
    "On passe, puis on poursuit celui à qui l'on a donné. Il contrôle, contourne les plots, donne à la file d'en face, et poursuit à son tour.", "Contrôle et départ en moins d'une seconde.", S("passe_et_chasse"),
    ["Premier contact orienté vers le départ", "Regarder le chasseur, pas le palet", "Passer avant d'être touché"], [["Le receveur attend le palet", "il fait un pas vers lui"], ["Le chasseur rattrape toujours", "il part au contact du palet"]],
    "Chasseur qui part plus tard.", "Chasseur avec sa crosse.", { src: ["U12:Pass and Chase"] }),

  un("cat_dedans_dehors", "Dedans, dehors", ["passe", "mouvement"], [1, 3], "8-24~16", "zone", "palet:1/duo",
    "Passer en mouvement, au milieu du trafic, à quelqu'un que l'on a choisi.", "Une moitié du groupe autour de la zone, l'autre à l'intérieur. Quarante-cinq secondes, puis on échange.", 8,
    "Ceux de l'intérieur ont un palet, appellent un joueur du bord, donnent, reçoivent, repartent. Jamais deux fois de suite le même. Au signal, ce sont ceux du bord qui ont les palets.", "Dix échanges en quarante-cinq secondes.", S("dedans_dehors"),
    ["Le nom avant la passe", "Repartir dans une autre direction", "Tête haute entre deux passes"], [["Files devant un joueur", "aller vers celui qui n'a rien fait depuis longtemps"], ["Passes en marchant", "deux poussées avant et après"]],
    "La moitié des palets.", "Une touche dehors.", { rythme: "45/45x6", src: ["OFS:Attention au trafic", "OMH:give and go in traffic"] }),

  fiche("cat_reculer_remiser_repartir", "Reculer, remiser, repartir", ["passe", "mouvement"], [3, 3], "8-16~12 g1?", "glace_entiere", "palet:20",
    "Garder ses patins en mouvement pendant les passes et les retournements.",
    "Quatre files aux coins de la zone neutre. Deux départs opposés à la fois. L'étape 2 s'ajoute quand la première coule.",
    [
      ["Autour du rond", 5, "Une poussée, on se retourne, on échange avec sa file en reculant. On contourne le rond en arrière, puis on repart en avant.", "Le tour complet sans arrêt des patins.", S("reculer_remiser_repartir")],
      ["Jusqu'au tir", 5, "Passe à la file d'en face, retour dans la course, tir.", null, S("reculer_remiser_repartir", 1)],
    ],
    ["Rester face au palet en tournant", "Palette au sol en marche arrière", "Accélérer après la dernière passe"], [["On s'arrête pour recevoir", "passe plus lente, mais dans le mouvement"], ["Les deux joueurs se gênent", "chacun fait le tour par sa droite"]],
    "Tout en marche avant.", "Tout en une touche.", { tech: ["TS.P 3", "TS.P 19", "TS.P 20"], src: ["OMH:Four corners series"] }),

  un("cat_partir_au_bon_moment", "Partir au bon moment", ["passe", "mouvement"], [2, 3], "6-14~10 g1", "moitie", "palet:20",
    "Se lancer quand le passeur lève la tête.", "Deux files à la rouge, une réserve de palets dans chaque coin. Le tireur devient passeur pour l'autre côté.", 8,
    "Après son tir, le joueur ramasse un palet dans le coin. Le suivant attend qu'il lève les yeux, puis part à fond et reçoit entre la bleue et le cercle.", "Réception à pleine vitesse quatre fois sur cinq.", S("partir_au_bon_moment"),
    ["Bouger avant de partir", "Le regard du passeur est le signal", "Passe devant, forte"], [["On part trop tôt et on attend", "faire une courbe au lieu de freiner"], ["Le passeur donne sans regarder", "un contact visuel obligatoire"]],
    "Le coach passe.", "Passe en diagonale vers l'autre file.", { src: ["USC:timing drills", "OMH:timing"] }),

  fiche("cat_bande_en_zone_neutre", "La bande en zone neutre", ["passe", "bande"], [3, 3], "4-14~8 g1?", "glace_entiere", "palet:15",
    "Rester face au palet et trouver son partenaire par la bande quand le direct est fermé.",
    "Par deux, départ d'un coin. Le coach est au bord de la zone neutre.",
    [
      ["S'ouvrir vers le palet", 5, "Passes courtes jusqu'à la bleue, puis au coach. Les deux tournent après la rouge, poitrine vers lui, et repartent sur sa passe.", "Aucun dos tourné au passeur.", S("bande_en_zone_neutre")],
      ["Par la planche", 5, "Celui qui reçoit près de la bande remise au milieu par la planche ou directement, selon la place d'un défenseur.", null, S("bande_en_zone_neutre", 1)],
    ],
    ["Tourner en arc, sans freiner", "Un joueur à la bande, un au milieu", "Passe indirecte loin devant"], [["Les deux restent sur la même ligne", "décalage d'une longueur"], ["Palet trop près du joueur", "viser la planche plus loin"]],
    "Le coach donne au joueur du milieu.", "Un adversaire à la bleue.", { tech: ["TS.P 23"], src: ["OMH:bump and support"] }),

  un("cat_moins_de_palets", "Toujours un palet de moins", ["jeu", "jeu_traditionnel"], [1, 3], "6-20~12", "zone", "palet:15",
    "Garder son palet dans la foule, ou en reprendre un tout de suite.", "Tout le groupe dans une zone. Manches de vingt-cinq secondes, sans élimination.", 6,
    "On commence avec un palet de moins que de joueurs. Sans palet, on va en chercher un, avec la crosse seulement. À la fin de la manche, un palet dans la crosse vaut un point. On en retire un à chaque manche.", "Tenter une reprise dans les cinq secondes après une perte.", S("moins_de_palets"),
    ["Corps entre le palet et les autres", "Regarder qui arrive", "Reprendre sans attendre"], [["Certains se cachent dans un coin", "la zone rétrécit à chaque manche"], ["Contacts", "crosse contre crosse seulement"]],
    "Trois palets de moins seulement à la fin.", "Une seule main sur la crosse.", { rempl: ["roi_du_cercle"], rythme: "25/20x8", src: ["OMH:Knock-out puck", "U12:Ducks on the Pond"] }),

  un("cat_quatre_relais_un_tir", "Quatre relais, un tir", ["passe", "appui"], [3, 3], "8-16~12 g1", "glace_entiere", "palet:20",
    "Donner et recevoir à pleine vitesse.", "Quatre files de trois ou quatre aux coins de la zone neutre. Les deux cages si possible, départs opposés.", 8,
    "Un joueur part avec un palet et fait un une-deux avec chaque file avant d'aller tirer. Aucune touche entre deux passes.", "Quatre une-deux sans rupture de vitesse.", S("quatre_relais_un_tir"),
    ["Passer avant d'arriver à la file", "Croiser dans les courbes", "Palette au sol en permanence"], [["Vitesse qui tombe au deuxième relais", "supprimer un relais"], ["Relais distraits", "la file entière a la palette au sol"]],
    "Deux relais.", "Deux joueurs en même temps.", { rempl: ["montreal_quatre_passes"], src: ["OMH:Give & go x 4", "U14:Quad passing"] }),

  un("cat_autour_de_sa_crosse", "Autour de sa crosse", ["patinage", "carres"], [1, 3], "1-24~14", "zone", "crosse_au_sol:1/joueur",
    "Sentir ses carres dans trois mètres carrés, sans attendre.", "Chacun sa crosse au sol, trois mètres entre deux joueurs. Vingt secondes par consigne, dix de repos.", 8,
    "Tour sur la carre intérieure, un pied qui pousse. Tour sur la carre extérieure. Un huit autour des deux bouts. Puis passer d'un côté à l'autre sans toucher le manche. Dans les deux sens.", "Un tour complet sans poser l'autre patin.", S("autour_de_sa_crosse"),
    ["Genou au-dessus de la pointe", "Bras calmes", "Regarder un point à l'intérieur du tour"], [["Le pied d'appui se redresse", "ralentir, fléchir, recommencer"], ["Toujours le même sens", "compter les tours de chaque côté"]],
    "À deux patins.", "En marche arrière.", { tech: ["TF.M 2", "TF.A 1"], rythme: "20/10x12", src: ["U12:Edge control around sticks", "HSK:Edge control"] }),

  un("cat_palets_musicaux", "Les palets musicaux", ["echauffement", "reaction"], [1, 2], "6-20~12", "zone", "palet:1/joueur",
    "Patiner tête haute, puis s'arrêter net au bon endroit.", "Des palets éparpillés, deux de moins que de joueurs. Six manches de vingt secondes.", 6,
    "On circule entre les palets sans y toucher. Au signal, on s'arrête devant l'un d'eux. Sans palet : un aller-retour à la bleue, puis on revient pour la manche suivante.", "Arrêt complet, des deux côtés.", S("palets_musicaux"),
    ["Repérer deux palets d'avance", "Freiner, ne pas tourner autour", "Alterner le côté du freinage"], [["On ralentit près d'un palet", "au moins deux poussées entre deux palets"], ["Deux joueurs sur le même", "le premier arrêté le garde"]],
    "Autant de palets que de joueurs.", "Côté faible seulement.", { tech: ["TS.P 15"], src: ["USP:Chaises musicales"] }),

  un("cat_baseball_sur_glace", "Le baseball sur glace", ["jeu", "jeu_traditionnel"], [1, 3], "8-14~10", "moitie", "palet:5; plot:3",
    "Finir par une course et des passes utiles.", "Deux équipes de quatre à sept. On change de rôle après trois frappeurs, pas après une élimination.", 10,
    "Le frappeur envoie le palet au sol vers le fond et fait le tour des trois plots. L'autre équipe doit réussir trois passes et marquer avant son retour. Le coureur gagne un point par plot franchi.", "Tout le monde a frappé deux fois.", S("baseball_sur_glace"),
    ["S'organiser avant de ramasser", "Passes à celui qui avance", "Virages serrés autour des plots"], [["Deux joueurs font tout", "trois passeurs différents"], ["Longue attente", "deux coureurs en même temps"]],
    "Deux passes au lieu de trois.", "Une base en marche arrière.", { secu: "Palet joué au sol uniquement.", src: ["USB:Baseball"] }),

  un("cat_curling_de_palets", "Le curling de palets", ["retour", "calme"], [1, 3], "4-20~10", "zone", "palet:10",
    "Finir par un geste lent et précis.", "Deux équipes par point de mise au jeu, de la bleue. Trois manches.", 5,
    "Chacun fait glisser un palet vers le point, à son tour. Le plus proche marque. On peut déplacer un palet adverse.", "Un palet dans le cercle sur deux.", S("curling_de_palets"),
    ["Accompagner longtemps", "Finir la palette vers le point", "Doser avec les jambes, pas avec les bras"], [["Palet trop fort", "partir plus près du patin, geste plus lent"]],
    "Depuis le haut du cercle.", "En revers.", { src: ["OMH:Curling"] }),

  /* ── Nouveaux ──────────────────────────────────────────────── */
  un("ex_echange_au_vol", "Échanger au vol", ["echauffement", "coordination"], [1, 2], "6-24~14", "zone", "balle:1/duo; palet:1/duo",
    "Lever la tête pour croiser quelqu'un et échanger ce que l'on porte.", "Libre dans une zone. La moitié a une balle à la main, l'autre un palet sur la crosse.", 5,
    "On patine, on croise un regard, on échange : la balle à la main, le palet par une passe courte. Jamais deux fois de suite la même personne.", "Six échanges par minute sans chute d'objet.", M(J(90, 80), J(150, 110), P(140, 114), J(210, 210), P(200, 206), J(140, 220), pat([100, 84], [128, 94]), con([136, 116], [112, 104]), L("libre", [[152, 216], [196, 212]], "rouge"), T(170, 70, "Un regard, puis\nun échange"), T(110, 250, "Balle à la main contre palet")),
    ["Regard avant geste", "Ralentir à deux, repartir vite", "Annoncer le prénom"], [["On s'arrête pour échanger", "glisser côte à côte pendant l'échange"]],
    "Seulement des balles.", "Deux balles, l'une lancée pendant l'échange.", { tech: ["TF.A 2"], src: ["OMH:Initiation, exchange objects"] }),

  un("ex_loup_position_basse", "Le loup et la position basse", ["jeu", "jeu_traditionnel"], [1, 1], "6-20~12", "zone", "chasuble:2",
    "Apprendre à fléchir en glissant parce que cela protège.", "Une zone, deux loups sans crosse. Ils changent toutes les quarante secondes.", 5,
    "Les loups touchent de la main. On est protégé tant qu'on glisse accroupi, sur deux patins ; dès qu'on se relève, on peut être pris. Pris : on devient loup à la place de l'autre.", "Glisser accroupi trois secondes sans tomber.", M(O(145, 130), O(200, 190), J(80, 90), J(100, 220), J(240, 80), L("glisse", [[90, 92], [120, 100], [150, 100]]), pat([110, 214], [150, 210], [170, 230]), patO([154, 136], [190, 110], [228, 88]), T(60, 60, "Accroupi : protégé"), T(180, 226, "Debout : on peut\nêtre pris")),
    ["Genoux au-dessus des pointes", "Bras devant", "Se relever en poussant"], [["On reste accroupi à l'arrêt", "la protection dure tant que l'on glisse"], ["Chutes en arrière", "mains sur les genoux d'abord"]],
    "Loups en trottinette seulement.", "Protégé sur un seul patin.", { tech: ["TS.P 1", "TF.M 3"], src: ["USP:Loup glissé"] }),

  un("ex_croiser_les_yeux", "Un signe, une réponse", ["echauffement", "reaction"], [1, 3], "4-24~12", "largeur", "",
    "Réagir avec les patins à un signal que l'on doit interpréter.", "Tous face au coach, sur la largeur. Cinq secondes d'effort, dix de repos.", 5,
    "Bras droit : départ à droite. Deux bras : marche arrière. Bras croisés : chute et relevé. Puis on inverse : on fait le contraire du bras montré.", "Deux erreurs au plus sur dix signaux.", M(C(60, 150), ...[70, 125, 180, 235].map((y) => J(170, y)), L("libre", [[74, 150], [120, 150]], "vert"), pat([180, 70], [200, 40]), arr([182, 125], [240, 125]), arr([182, 180], [240, 180]), T(80, 190, "Bras droit, deux bras,\nbras croisés"), T(196, 262, "Puis le contraire")),
    ["Fléchi pendant l'attente", "Regarder tout le corps du coach", "Repartir avant de réfléchir"], [["On copie son voisin", "une ligne sur deux regarde un joueur différent"]],
    "Deux signaux seulement.", "Le signal vient d'un joueur qui patine.", { rythme: "5/10x16", tech: ["TS.P 11", "TS.P 12"] }),

  un("ex_palet_cache", "Couvrir sans regarder", ["maniement", "vision"], [2, 3], "4-16~8", "zone", "palet:1/duo; balle:1/duo",
    "Manier pendant que les yeux suivent autre chose.", "Par deux, à trois mètres. Trente secondes chacun.", 5,
    "L'un manie sur place. L'autre lance une balle en cloche ; il l'attrape d'une main, continue à manier de l'autre, puis la rend. Ensuite, les deux avancent lentement.", "Huit balles attrapées sans perdre le palet.", M(J(90, 90), P(100, 96), J(200, 90), L("libre", [[190, 84], [145, 62], [102, 82]], "vert"), J(90, 210), P(100, 216), J(200, 210), con([98, 222], [120, 236], [140, 224]), arr([210, 210], [250, 210]), T(110, 124, "Balle en cloche,\nune main"), T(110, 176, "Puis en avançant")),
    ["Les yeux sur la balle", "La main du haut garde la crosse", "Rester fléchi"], [["Le palet s'arrête pendant le lancer", "lancer plus haut, manier plus lentement"]],
    "Une balle qui rebondit d'abord.", "Deux balles qui se croisent.", { tech: ["TS.M 1", "TF.A 2"], rythme: "30/30x6", src: ["DRY:reaction ball", "HPU:Creativity"] }),

  un("ex_double_conduite", "Deux conduites, une passe", ["maniement", "conduite"], [2, 3], "6-16~8", "moitie", "palet:2/duo; plot:4",
    "Finir une conduite par une passe précise à quelqu'un qui conduit aussi.", "Par deux, un de chaque côté, un palet chacun.", 6,
    "Les deux partent ensemble, contournent chacun deux plots, puis s'échangent leurs palets en même temps au milieu. Ils continuent avec le palet de l'autre jusqu'au tir ou à la bande.", "Deux passes simultanées qui ne se touchent pas.", M(J(280, 70), P(269, 74), J(280, 230), P(269, 226), K(225, 60), K(180, 90), K(225, 240), K(180, 210), con([264, 74], [226, 84], [200, 72], [176, 70], [150, 92]), con([264, 226], [226, 216], [200, 228], [176, 230], [150, 208]), pas([146, 98], [132, 200]), pas([142, 204], [122, 102]), T(166, 142, "Deux passes en\nmême temps")),
    ["Lever la tête au dernier plot", "Décaler sa passe vers l'avant", "Recevoir en gardant sa vitesse"], [["Les palets se touchent", "l'un passe devant, l'autre un mètre derrière : le dire avant"]],
    "Un seul palet.", "Passe levée d'un côté.", { src: ["OMH:Double stickhandling exchange"] }),

  un("ex_trois_buts_devant", "Le numéro appelé", ["duel", "un_contre_un"], [1, 3], "6-16~8", "zone", "palet:10; plot:4; chasuble:8",
    "Partir vite sur un palet, protéger, et marquer au contrôle.", "Deux équipes de quatre, face à face, chacun un numéro. Deux terrains pour huit joueurs de plus.", 7,
    "Le coach appelle un numéro : les deux joueurs concernés vont au palet, au centre. On marque en conduisant le palet dans la porte adverse, sans tirer. Puis deux numéros à la fois.", "Gagner un duel sur deux contre un joueur de même niveau.", M(...[70, 120, 170, 220].map((y, i) => J(70, y, "X", String(i + 1))), ...[70, 120, 170, 220].map((y, i) => O(250, y, String(i + 1))), P(160, 150), K(150, 40), K(178, 40), K(150, 262), K(178, 262), pat([80, 124], [120, 140], [150, 148]), patO([240, 124], [200, 140], [170, 148]), T(188, 36, "Porte bleue"), T(188, 266, "Porte noire")),
    ["Ralentir avant le palet", "Mettre la hanche entre lui et soi", "Regarder la porte"], [["Tir de loin", "le palet doit traverser la porte sur la crosse"], ["Niveaux inégaux", "refaire les numéros après deux tours"]],
    "Le palet part dans un camp.", "Trois numéros appelés : trois contre trois.", { rythme: "12/36x8", src: ["USP:Le béret"] }),

  un("ex_prisonniers_du_cercle", "Les prisonniers du cercle", ["passe", "conservation"], [2, 3], "5-20~10", "cercle", "palet:4/cercle; chasuble:4",
    "Garder le palet à deux dans un espace minuscule.", "Cinq par cercle : deux contre deux et un joueur neutre qui joue avec le porteur et compte.", 8,
    "Trois passes de suite : un point. À trois points, la paire sort et une autre entre. Palet qui sort du cercle : il change de camp.", "Trois passes sous pression par manche.", M(J(74, 62), J(126, 98), P(84, 58), O(100, 62), O(98, 104), J(130, 64, "X", "N", "vert"), pas([86, 54], [122, 60]), pas([130, 74], [130, 88]), T(160, 90, "N joue avec\nle porteur"), J(74, 202), J(126, 238), P(84, 198), O(100, 202), O(98, 244), J(130, 204, "X", "N", "vert")),
    ["Demander la passe des deux côtés du défenseur", "Corps bas pour protéger", "Une touche si c'est possible"], [["Les deux porteurs se collent", "chacun un bord du cercle"], ["Le neutre se cache", "il bouge toutes les deux passes"]],
    "Deux neutres.", "Sans neutre.", { rythme: "40/40x6", src: ["OFS:Prisonniers de la sphère"] }),

  un("ex_navire", "Charger le navire", ["jeu", "jeu_traditionnel"], [1, 2], "8-24~14", "moitie", "palet:20; cage_mobile:1; plot:4",
    "Transporter un palet en évitant des défenseurs, de plus en plus libres.", "Une réserve à un bout, une cage retournée à l'autre. Trois défenseurs qui changent à chaque manche.", 8,
    "Un palet par voyage. Première manche, défenseurs figés ; deuxième, sur une ligne ; troisième, libres. Palet pris : on repart de la réserve. Le groupe essaie de battre son nombre.", "Dix palets en deux minutes à la deuxième manche.", M(CG(70, 150, "gauche"), PS(280, 140, 9), J(255, 90), J(262, 210), P(246, 94), O(190, 100), O(160, 200), O(130, 140), con([240, 94], [200, 130], [170, 150], [140, 180], [92, 160]), L("libre", [[190, 40], [190, 260]], "bleu"), T(200, 272, "Manche 2 : sur la ligne")),
    ["Regarder deux défenseurs d'avance", "Changer de côté", "Accélérer dans l'espace"], [["Les transporteurs attendent", "partir par deux, de deux côtés"], ["Palet jeté dans la cage", "le poser, arrêté"]],
    "Sans crosse, une balle à la main.", "Un défenseur de plus toutes les minutes.", { src: ["OFS:Chargez le navire ; Matelots, attention ; À l'abordage"] }),

  un("ex_couloir_retourne", "Donner, se retourner, attaquer", ["duel", "un_contre_un"], [2, 3], "4-16~8", "moitie", "palet:15; plot:8",
    "Recevoir en reculant, se retourner et attaquer le passeur.", "Un couloir de six mètres par quatre joueurs. Les deux suivants se préparent.", 7,
    "Le premier recule et reçoit du deuxième. Il se retourne en gardant le palet et l'attaque. Le passeur a eu le temps d'avancer : il défend en reculant. On reste dans le couloir.", "Se retourner sans tourner le dos au palet.", M(...[70, 120, 170, 220, 270].flatMap((x) => [K(x, 95), K(x, 205)]), J(200, 150), O(110, 150), P(122, 154), arr([190, 144], [220, 136], [248, 140]), pasO([128, 154], [180, 166], [236, 150]), con([244, 158], [200, 176], [150, 172]), patO([112, 138], [136, 126], [150, 134]), T(80, 72, "1. il recule et reçoit"), T(120, 236, "2. il se retourne et attaque")),
    ["Palette au sol en reculant", "Pivoter du côté libre", "Le passeur avance sur sa passe"], [["Le défenseur attend", "il doit franchir deux plots avant de reculer"]],
    "Défenseur sans crosse.", "Couloir de quatre mètres.", { tech: ["TS.P 20", "TS.P 21"], src: ["CHK:One vs. One in a Narrow Lane"] }),

  un("ex_sortir_par_la_porte", "Par quel côté sort-il ?", ["duel", "orientation"], [3, 3], "4-14~8", "zone", "palet:15; plot:4",
    "Obliger un porteur qui passe derrière la cage à prendre le chemin le plus long.", "Une file de porteurs au point d'un côté, une file de presseurs au haut du même cercle.", 7,
    "Au signal, le porteur file derrière la cage et veut ressortir entre le point et la bande marquée par un plot. Le presseur coupe devant la cage et le force à l'extérieur.", "Trois sorties larges sur quatre.", M(J(100, 232), P(90, 236), O(130, 190), K(100, 106), K(100, 60), con([84, 238], [44, 224], [22, 170], [22, 110], [46, 72]), patO([122, 182], [100, 150], [84, 110]), T(120, 78, "Entre les plots :\n2 points"), T(60, 26, "Dehors : 0")),
    ["Partir en même temps, pas après", "Couper devant la cage", "Crosse dans le chemin intérieur"], [["Le presseur suit derrière la cage", "passer devant, toujours"], ["Il arrive trop vite", "glisser les deux derniers mètres"]],
    "Le porteur n'a pas le droit de freiner.", "Le porteur choisit de faire demi-tour.", { secu: "Aucun contact derrière la ligne de but.", src: ["CHK:Wheel by the Hash Mark"] }),

  un("ex_deux_contre_un_reprendre", "Reprendre à deux", ["duel", "coin"], [3, 3], "6-15~9", "zone", "palet:15; chasuble:4",
    "Partager le travail : un ferme, l'autre prend le palet.", "Trois joueurs par action, deux coins en alternance. Dix secondes.", 7,
    "Le porteur récupère le palet dans le coin. Le premier défenseur ferme la route et le tient d'un côté, sans pousser. Le second arrive et prend le palet, puis sort de la zone.", "Le second touche le palet avant cinq secondes.", M(G(), J(80, 262), P(72, 268), O(108, 240, "1"), O(150, 200, "2"), patO([100, 246], [92, 252]), patO([142, 206], [120, 256], [90, 274]), conO([86, 280], [140, 286], [210, 270]), T(156, 172, "2 arrive au palet"), T(120, 224, "1 ferme")),
    ["Le premier ne cherche pas le palet", "Le second passe côté bande", "Parler : « je ferme »"], [["Les deux au même endroit", "deux mètres entre eux à l'arrivée"], ["Appui trop dur", "avant-bras seulement, sans élan"]],
    "Le porteur ne peut pas sortir du quart de cercle.", "Un partenaire du porteur arrive en appui.", { secu: "Le premier s'appuie sur le côté, jamais dans le dos.", src: ["CHK:Pin and Pry 2 vs. 1"] }),

  un("ex_passe_puis_duel", "Passe, passe, duel", ["duel", "un_contre_un"], [2, 3], "4-16~8", "zone", "palet:2/atelier",
    "Garder un bon duel malgré la fatigue, et des passes propres entre deux.", "Quatre joueurs par quart de zone. Deux jouent, deux tournent autour en passant. Vingt secondes, on échange.", 8,
    "Pendant que deux joueurs s'échangent un palet en mouvement, les deux autres jouent un contre un au milieu. Au sifflet, les passeurs jettent leur palet au centre et deviennent duellistes.", "Aucun arrêt entre deux séquences.", M(J(60, 60), J(240, 60), P(72, 64), O(130, 140), J(170, 160), P(180, 164), pas([78, 60], [228, 56]), pat([60, 72], [56, 120], [66, 170]), pat([240, 72], [246, 120], [236, 170]), con([184, 168], [200, 190], [180, 210]), T(90, 240, "Dedans : duel. Dehors : passes")),
    ["Changer de rôle immédiatement", "Passes longues et simples", "Duels courts, pleins"], [["Les passeurs se reposent", "au moins huit passes par séquence"]],
    "Quinze secondes.", "Les passeurs peuvent servir d'appuis.", { rythme: "20/20x8", src: ["U12:1v1 + passing, continuous"] }),

  un("ex_zone_a_huit", "Huit petits duels", ["duel", "un_contre_un"], [1, 3], "8-20~16", "glace_entiere", "palet:1/duo",
    "Donner à tout le monde des duels en même temps, contre des adversaires différents.", "La glace est divisée en huit cases avec les lignes et les points. Un duo par case, sept manches.", 8,
    "Quinze secondes : garder le palet, ou le reprendre. Celui qui l'a à la fin marque un point. Un joueur de chaque duo change de case dans le sens de la montre.", "Avoir rencontré cinq adversaires.", E(L("libre", [[300, 6], [300, 294]]), L("libre", [[60, 150], [540, 150]]), L("libre", [[171, 6], [171, 294]]), L("libre", [[429, 6], [429, 294]]), ...[[110, 60], [235, 60], [365, 60], [490, 60], [110, 240], [235, 240], [365, 240], [490, 240]].flatMap(([x, y]) => [J(x - 14, y), O(x + 16, y)]), T(190, 112, "Un joueur sur deux\nchange de case\nà chaque manche", "noir", "moyen")),
    ["Tourner autour de son palet", "Pas de fuite hors de la case", "Attaquer la crosse, pas le corps"], [["Duels déséquilibrés", "au bout de trois manches, regrouper par niveau"]],
    "Sans crosse pour celui qui défend.", "Deux contre deux dans des cases doubles.", { rythme: "15/20x7", src: ["OMH:8 zone 1v1 puck protection"] }),

  un("ex_bande_statique", "Un partenaire que l'on ne voit pas", ["passe", "bande"], [2, 3], "3-15~9", "bande", "palet:1/trio",
    "Régler l'angle d'une passe par la bande.", "Par trois le long de la bande : passeur, obstacle, receveur. Deux minutes, on tourne.", 6,
    "L'obstacle tient sa crosse au sol dans la ligne directe. Le passeur trouve le point d'impact, à mi-chemin. Puis le receveur se rapproche, l'obstacle bouge : il faut recalculer.", "Cinq passes de suite sur la palette.", M(J(270, 230), P(260, 238), O(170, 228), J(70, 230), pas([254, 244], [166, 290], [80, 242]), L("libre", [[170, 238], [170, 262]], "bleu"), T(110, 196, "L'impact est à mi-chemin\nsi les deux sont à la\nmême distance de la bande")),
    ["Viser la planche, pas le partenaire", "Frapper bas", "Le receveur s'ouvre vers la bande"], [["Passe trop courte", "plus d'appui, pas plus d'élan"]],
    "Sans obstacle.", "Tout le monde patine.", { src: ["OMH:Atom, Stationary board passes"] }),

  un("ex_activer_la_ligne", "Deux passes pour partir", ["collectif", "relance"], [3, 3], "8-20~12 g2?", "glace_entiere", "palet:15; chasuble:10",
    "Mettre en mouvement tous ses partenaires en deux passes.", "Deux équipes. Cinq joueurs partent contre deux qui reculent ; les autres attendent à la rouge.", 8,
    "Le défenseur donne au centre, le centre à l'ailier : à la deuxième passe, les cinq doivent être en mouvement vers l'avant. Le coach siffle : celui qui est arrêté fait repartir l'action.", "Cinq joueurs lancés à la deuxième passe.", E(G(548, 150), J(500, 215, "D"), P(489, 218), J(500, 95, "D"), J(440, 150, "C"), J(400, 60, "F"), J(400, 245, "F"), O(270, 110), O(270, 195), pas([484, 214], [450, 162]), pas([430, 146], [350, 70]), pat([392, 58], [340, 56], [250, 50]), pat([430, 160], [360, 170], [290, 158]), pat([392, 246], [320, 250], [240, 244]), arrO([260, 110], [190, 116]), arrO([260, 195], [190, 188]), T(60, 40, "À la 2e passe, tout le monde avance", "noir", "moyen")),
    ["Partir avant de recevoir", "Le centre reste au milieu", "Les défenseurs suivent"], [["Un joueur regarde sa passe", "trois poussées après avoir donné"]],
    "Sans adversaire.", "Trois adversaires, dont un qui presse.", { src: ["OMH:Activate your line, two passes"] }),

  un("ex_pit", "Deux secondes pour servir", ["collectif", "superiorite"], [3, 3], "5-14~9 g1", "zone", "palet:20",
    "Trouver le partenaire démarqué avant que le défenseur ait choisi.", "Trois attaquants, un défenseur, sous le haut des cercles. Dix secondes, nouveau trio.", 7,
    "Le palet ne reste pas plus de deux secondes sur une crosse. Trois passes au plus avant le tir. Le défenseur gagne s'il touche le palet ou fait durer dix secondes.", "Un tir de près sur chaque possession.", M(G(), J(150, 230), P(140, 226), J(150, 70), J(100, 150), O(118, 178), pas([136, 220], [108, 158]), pas([102, 140], [142, 78]), tir([144, 82], [70, 142]), T(168, 140, "Deux secondes au\nplus par joueur")),
    ["Former un triangle qui bouge", "Palet de face à la cage", "Tirer dès que la passe est fermée"], [["Passes pour passer", "un tir obligatoire après trois passes"]],
    "Quatre attaquants.", "Un défenseur supplémentaire arrive après cinq secondes.", { rythme: "10/30x8", src: ["U14:3v1 Pit Game", "OMH:Two puck, 3-second game"] }),

  un("ex_replieur_couleur", "Qui prend qui ?", ["collectif", "repli"], [3, 3], "8-18~12 g1", "moitie", "palet:15; chasuble:9",
    "Annoncer son joueur en revenant, et ne plus le quitter.", "Trois attaquants, un défenseur, deux replieurs qui partent en retard.", 8,
    "Chaque attaquant a une couleur. En revenant, chaque replieur crie celle qu'il prend. Le défenseur prend le porteur. Si deux crient la même, on recommence.", "Trois joueurs pris avant le haut des cercles.", M(G(), O(110, 150, "D"), J(200, 60), P(190, 64), J(205, 150), J(200, 240), O(275, 120, "R"), O(275, 185, "R"), con([186, 68], [150, 86], [130, 100]), pat([194, 150], [150, 156]), pat([192, 236], [140, 210]), patO([266, 122], [210, 132], [160, 144]), patO([266, 190], [210, 222], [150, 222]), T(214, 24, "Le défenseur\nprend le porteur"), T(214, 274, "R crie une couleur")),
    ["Regarder par-dessus l'épaule", "Rester côté cage", "Crosse sur la crosse"], [["Les deux reviennent sur le porteur", "le porteur appartient au défenseur"]],
    "Deux attaquants seulement.", "Les attaquants se croisent.", { src: ["U14:Backchecking game", "OMH:Double backcheck"] }),

  un("ex_debordement_plot", "La course du bord", ["patinage", "enchainement"], [2, 3], "4-16~8", "zone_neutre", "plot:4; palet:4",
    "Choisir entre accélérer et couper, à pleine vitesse.", "Deux joueurs, deux couloirs, une porte au bout. Repos long.", 6,
    "Départ ensemble, de deux côtés d'un plot. Le porteur doit passer la porte ; l'autre veut la fermer avec son corps, sans toucher. On échange.", "Une accélération nette dans les cinq derniers mètres.", E(J(395, 60), P(385, 64), O(395, 125), K(250, 40), K(250, 90), K(340, 92), con([380, 62], [340, 54], [290, 56], [236, 62]), L("patin", [[386, 122], [330, 118], [290, 100], [262, 92]], "bleu"), J(395, 240), P(385, 236), O(395, 175), K(250, 260), K(250, 210), K(340, 208), con([380, 238], [340, 246], [290, 244], [236, 238]), L("patin", [[386, 178], [330, 182], [290, 200], [262, 208]], "bleu"), T(150, 154, "Passer la porte\navant l'autre", "noir", "moyen")),
    ["Palet du côté extérieur", "Pousser long, puis court", "Regarder la porte dès le départ"], [["On se regarde l'un l'autre", "la porte seule compte"]],
    "Le défenseur part d'une ligne derrière.", "Deux portes au choix.", { tech: ["TS.P 2", "TS.P 9"], rythme: "6/40x8", src: ["CHK:Wide Drive Race"] }),

  un("ex_poursuite_chronometree", "Quatre lignes, un relais", ["patinage", "enchainement"], [2, 3], "6-20~12", "glace_entiere", "chronometre:1",
    "Travailler la vitesse avec un vrai repos, sans aller jusqu'à l'épuisement.", "Équipes de trois : un travaille, deux récupèrent. Deux séries, trois minutes entre elles.", 8,
    "Départ de la ligne de but, sprint à la première bleue, arrêt, retour à la ligne de but, arrêt, sprint à la rouge. Le suivant part quand le premier franchit la rouge. Quatre passages par série.", "Le quatrième temps n'est pas plus lent de deux secondes.", E(J(560, 90), J(576, 120), J(576, 145), L("acceleration", [[548, 84], [380, 84]]), L("acceleration", [[380, 100], [536, 100]]), L("acceleration", [[536, 116], [310, 116]]), K(371, 70), T(330, 62, "Arrêt", "noir", "moyen"), T(180, 180, "Le suivant part quand le premier\nfranchit la rouge", "noir", "moyen")),
    ["Pousser à fond, récupérer en bougeant", "Changer de côté pour freiner", "Arrêter la série si la technique lâche"], [["Tout le monde se ménage", "comparer au premier temps, pas aux autres"], ["Repos trop court", "équipes de quatre"]],
    "Jusqu'à la bleue seulement.", "Avec un palet au dernier passage.", { rythme: "12/36x8", secu: "Arrêt immédiat en cas de douleur dans la poitrine, de vertige ou d'essoufflement inhabituel.", tech: ["TS.P 11", "TS.P 15"] }),

  un("ex_match_du_silence", "Le match du silence", ["jeu", "match"], [2, 3], "8-20~12 g2?", "zone", "palet:10; cage_mobile:2; chasuble:8",
    "Mesurer ce que la parole apporte au jeu.", "Trois ou quatre contre quatre en travers. Trois manches de deux minutes.", 7,
    "Première manche, interdit de parler : on se cherche des yeux et de la crosse. Deuxième, on parle normalement. Troisième, seuls ceux qui n'ont pas le palet parlent.", "Chacun peut citer deux mots utiles.", M(...travers(), J(100, 100), J(150, 120), J(200, 96), P(110, 106), O(105, 200), O(150, 186), O(200, 205), L("libre", [[162, 114], [190, 100]], "vert"), T(212, 146, "Montrer sa\npalette")),
    ["Des mots courts : « seul », « derrière », « tourne »", "Regarder avant de recevoir", "Palette au sol pour demander"], [["On se met à crier tout le temps", "trois mots autorisés"]],
    "Une manche muette de trente secondes.", "Seul le gardien parle.", {}),

  un("ex_gagner_dun_but", "Mener d'un but, deux minutes à jouer", ["jeu", "match"], [3, 3], "10-20~14 g2", "glace_entiere", "palet:10; chasuble:10; chronometre:1",
    "Prendre de bonnes décisions selon le score et le temps.", "Match à effectif réel. Deux scénarios de deux minutes, puis on inverse.", 10,
    "Une équipe mène d'un but. Elle décide comment garder l'avantage ; l'autre peut remplacer son gardien par un joueur pour la dernière minute. Trente secondes de discussion entre les scénarios.", "Chaque banc sait dire son plan en une phrase.", E(G(), J(110, 110, "D"), J(110, 190, "D"), J(180, 150, "C"), O(230, 60), O(230, 240), O(160, 110), O(160, 195), O(90, 150), O(250, 150), P(240, 156), T(330, 100, "Les bleus jouent sans gardien :\nun joueur de plus", "noir", "moyen"), T(330, 200, "Les noirs mènent d'un but", "noir", "moyen")),
    ["Palet dans les couloirs, pas au milieu", "Changer plus court", "Prendre la mise au jeu au sérieux"], [["Dégagements au hasard", "chercher la rouge, puis la bande"], ["On panique", "une voix sur la glace, une sur le banc"]],
    "Quatre contre quatre.", "Moins d'une minute, mise au jeu en zone.", { src: ["U14:One Up and Hang On"] }),

  un("ex_souffle_et_carres", "Glisser sans bruit", ["retour", "calme"], [1, 3], "2-30~15", "largeur", "",
    "Redescendre en travaillant encore l'équilibre.", "Toute la ligne ensemble, sur la largeur, sans crosse si l'on veut.", 4,
    "Deux poussées, puis on glisse sur un pied jusqu'à l'arrêt. L'autre pied au retour. On respire lentement ; on essaie de ne plus entendre ses patins.", "Une largeur par pied, en moins de poussées qu'au début.", M(...[60, 120, 180, 240].map((y) => J(40, y)), ...[60, 120, 180, 240].map((y) => L("glisse", [[52, y], [150, y - 6], [260, y]])), T(170, 90, "Deux poussées,\npuis glisser")),
    ["Longue expiration pendant la glisse", "Épaules relâchées", "Genou souple"], [["On repart trop vite", "attendre l'arrêt complet"]],
    "Sur deux pieds.", "Yeux au loin, sans regarder la glace.", { tech: ["TF.A 1", "TF.M 3"] }),

  un("cat_gardien_depannage", "Tenir la cage sans être gardien", ["gardien", "jeu"], [1, 1], "2-8~4 g1", "enclave", "palet:20; masque:1",
    "Permettre au groupe de jouer quand il n'y a pas de gardien, sans mettre personne en danger.", "Un volontaire équipé au complet. Dix minutes au plus, on ne désigne pas quelqu'un d'office.", 6,
    "Cinq minutes d'apprentissage : position, pas de côté, crosse au sol. Tirs glissés seulement, depuis le cercle. Le volontaire dit « stop » quand il veut.", "Le volontaire se dit à l'aise ; sinon on joue sans gardien.", S("gardien_depannage"),
    ["Rester debout et large", "Suivre le palet des yeux", "Sortir d'un mètre devant la cage"], [["Les tireurs oublient", "un tir levé : palet à l'autre équipe"], ["Il se couche", "rester debout, la crosse arrête le bas"]],
    "Cage vide, but au ras du poteau.", "Jeu réduit, tirs au sol conservés.", { secu: "Masque de gardien, jambières, plastron, gants, protection de cou : s'il manque une pièce, personne ne va dans la cage. Une crosse et un casque de joueur ne suffisent pas.", tech: ["TS.P 1"] }),
];
