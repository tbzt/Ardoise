# Tri des 89 fiches ajoutées après la base v2

**Validé et appliqué le 24 décembre 2026.** Les nouveaux exercices sont dans `source/8-complements.mjs`, le reste dans les sources existantes. Un ajout touchant une étape ou une consigne est décrit ici tel qu'il a été décidé ; le texte qui fait foi est celui de `base.json`.

| Décision | Fiches | Travail |
|---|---|---|
| Fusionner, déjà couvert | 39 | aucun, sinon déclarer la fiche dans `remplace` |
| Fusionner, consigne à préciser | 6 | une phrase dans une étape existante |
| Fusionner, étape à ajouter | 10 | 10 étapes à écrire et dessiner |
| Regrouper dans un nouveau programme | 22 | 8 programmes à écrire |
| Refaire seule | 7 | 7 exercices à écrire |
| Retirer | 5 | un motif dans `retraits.mjs` |

La v2 passe de 143 à 158 exercices. Règles suivies : celles de [NORMALISATION.md](NORMALISATION.md), et quatre étapes au plus par programme, le maximum actuel. Le tri est fait sur les textes ; les schémas des fiches fusionnées n'ont pas été comparés. Les 41 schémas nouveaux ont été regardés au rendu.

⚑ : structure proche d'un jeu publié, à arbitrer avant diffusion (voir [quarantaine.md](../bibliotheque/quarantaine.md)).

## Points tranchés ou à garder en tête

1. **Le replieur prend-il le porteur ?** La v2 dit « jamais le porteur » (`evo_deux_contre_un`, étape 4). La fiche « Deux contre un : le défenseur dirige celui qui revient » laisse le défenseur en décider. Retenu : la règle simple reste à l'étape 4, et l'annonce remplace l'actuel « plus dur » (cinq secondes pour tirer).
2. **Les fusions avec perte.** Quand une fusion fait disparaître quelque chose, le motif le dit (« Se perd »). Une perte jugée importante sur la glace suffit à rouvrir la décision.
3. **Le niveau.** Ces fiches sont surtout « intermédiaire ». Plusieurs cibles v2 sont réservées aux confirmés : les fusionner relève le niveau demandé.

## Nouveaux programmes (22 fiches)

### Sortir de sa zone : les solutions

`evo_sortir_de_zone` · `collectif/relance` · Quatre étapes : quatre mots pour quatre sorties, en deux étapes, le centre lancé sous le palet, l'échange par-dessous entre défenseurs. `evo_relancer` a déjà quatre étapes et ne nomme pas les sorties.

- **Sortie de zone : le partenaire annonce, le porteur exécute** (`cat_sortie_annoncee`) : Étapes 1 et 2, deux mots chacune ; ses quatre schémas sont ramenés à deux.
- **Sortie de zone : le centre vient chercher le palet en bas** (`cat_soutien_bas_du_centre`) : Étape « le centre sous le palet », en direct puis par l'ailier.
- **Le défenseur emmène, son partenaire passe dessous** (`cat_defenseurs_echange_dessous`) : Étape « l'échange par-dessous ».

### Défendre loin du palet

`evo_defendre_loin_du_palet` · `collectif/defense_zone` · Deux étapes : suivre son joueur et couper la passe, puis se décaler à mi-chemin devant la cage. La v2 travaille surtout le défenseur au palet.

- **Devant la cage : glisser vers le troisième attaquant** (`cat_glisser_vers_le_troisieme`) : Étape « à mi-chemin devant la cage ».
- **Marquer à l'ombre : chacun son joueur, pas le palet** (`cat_marquer_a_l_ombre`) : Étape « comme son ombre », manche sans droit de prendre le palet au porteur.

### Tirer avec la pointe

`evo_tirer_avec_la_pointe` · `tir/en_mouvement` · Quatre étapes : glisser le long de la bleue et tirer bas, passer puis aller devant la cage, enchaîner les tirs à deux, échanger les places. La v2 n'a rien sur le tir du défenseur en mouvement.

- **Le défenseur descend, l'attaquant monte à la pointe** (`cat_cycle_par_la_pointe`) : Étape « échanger les places » le long de la bande.
- **Glisser le long de la bleue avant de tirer** (`cat_glisser_sur_la_bleue`) : Première étape, glisser puis tirer bas.
- **Le double J : tourner autour du point, recevoir du défenseur** (`cat_double_j`) : Étape « passer puis aller devant la cage » ; le virage autour du point sert d'entrée.
- **Quatre tirs à deux : la pointe, l'enclave, la pointe, le tour de cage** ⚑ (`cat_quatre_tirs_a_deux`) : Étape « enchaîner à deux ».

### À un de plus : circuler, remonter, garder

`evo_superiorite_garder` · `collectif/superiorite` · Trois étapes, avant et autour de `evo_superiorite`, qui commence une fois l'attaque installée et a déjà quatre étapes.

- **Avantage numérique : relâcher la pression le long de la bande** (`cat_avantage_relacher_pression`) : Étape « garder sous pression », bande et arrière de la cage seulement.
- **Avantage numérique : deux palets, une seconde** (`cat_avantage_deux_palets`) : Étape « deux palets », sans adversaire.
- **Avantage numérique : s'étirer ou soutenir** (`cat_avantage_remonter_la_glace`) : Étape « remonter » : s'étirer ou soutenir.

### À un de moins : orienter avant de subir

`evo_inferiorite_orienter` · `collectif/inferiorite` · Deux étapes : freiner la remontée en zone neutre, puis renvoyer la pointe vers la bande. `evo_inferiorite` a déjà quatre étapes et commence dans la zone.

- **Infériorité numérique : ne pas laisser glisser la pointe** (`cat_inferiorite_fermer_la_pointe`) : Étape « la pointe » : lui ôter le milieu.
- **Infériorité numérique : un seul presse et oriente, trois attendent** (`cat_inferiorite_un_seul_oriente`) : Étape « en zone neutre » : un presse, trois ferment.

### Se défaire d'un défenseur avec ses patins

`evo_semer_avec_les_patins` · `maniement/feinte` · Trois étapes : montrer un côté avec le poids, ralentir puis repartir, déborder puis tourner court. `evo_feinter` passe par le palet et les épaules, pas par la vitesse.

- **Changer de rythme : ralentir pour faire venir, accélérer pour passer** (`cat_changer_de_rythme`) : Étape « ralentir puis repartir ».
- **Montrer un côté avec les patins, partir de l'autre** (`cat_feinte_de_poids`) : Première étape, sans palet.
- **Déborder, puis tourner court vers l'arrière pour créer de l'espace** (`cat_deborder_puis_tourner_court`) : Étape « déborder puis tourner court ».

### Le défenseur relance, puis suit

`evo_defenseur_relance_et_suit` · `collectif/relance` · Trois étapes : pivoter et recevoir en reculant, défendre celui qu'on a servi, se joindre à l'attaque. Aucun programme v2 ne suit le défenseur après sa passe.

- **Le défenseur monte, pivote, reçoit et relance** (`cat_defenseur_pivote_et_relance`) : Première étape : monter, pivoter, recevoir en reculant, relancer.
- **Le défenseur relance, puis défend celui qu'il a servi** (`cat_relancer_puis_defendre`) : Étape « défendre celui qu'on a servi ».
- **Le défenseur se joint à l'attaque** (`cat_defenseur_se_joint`) : Étape « se joindre », quatrième en retard.

### Gardien : se relever ou glisser

`evo_gardien_relever_ou_glisser` · `gardien/deplacement` · Trois étapes : la glissade à genoux sans tir, puis avec deux tireurs, puis le choix selon le temps. `evo_gardien_rebonds` évoque ce choix sans apprendre le geste.

- **Le gardien : glisser en papillon d'un poteau à l'autre** (`cat_gardien_glissade_papillon`) : Étape « glisser », sans tir puis avec deux tireurs.
- **Le gardien : après l'arrêt, se relever ou glisser** (`cat_gardien_rebond_selon_le_temps`) : Étape « loin ou près », annoncée puis lue.

## Refaire seules (7)

| Fiche | Catégorie et thème | Motif |
|---|---|---|
| Le gardien : le harponnage<br>`cat_gardien_harponnage` | `gardien/arret` | Le harponnage n'existe nulle part en v2. À faire relire par quelqu'un qui connaît le poste. |
| Trois contre trois : un reste toujours derrière<br>`cat_un_reste_derriere` | `jeu/jeu_reduit` | Les joueurs décident eux-mêmes qui couvre. `evo_jeu_travers` fait l'inverse : un joueur désigné reste devant. |
| Le gardien : la ruche ⚑<br>`cat_gardien_la_ruche` | `gardien/jeu` | Fait travailler gardien et joueurs ensemble dès le premier niveau ; `evo_gardien_combine` est réservé aux confirmés. |
| Mise au jeu en zone offensive : gagner vers l'arrière, tirer à travers<br>`cat_mise_au_jeu_offensive` | `collectif/mise_au_jeu` | `evo_mise_au_jeu` a déjà quatre étapes et ne détaille aucun jeu offensif. |
| Hors glace : le gainage du patineur<br>`cat_hors_glace_gainage` | `physique/force` | La v2 ne donne au tronc qu'une planche parmi d'autres. À faire relire. |
| Hors glace : la corde à sauter<br>`cat_hors_glace_corde_a_sauter` | `physique/appuis` | Aucune corde à sauter en v2 ; faisable chez soi, pour tous les niveaux. |
| Fermer le couloir de tir sans se jeter<br>`cat_fermer_le_couloir_de_tir` | `collectif/defense_zone` | Se placer dans la ligne sans se jeter : règle de sécurité qu'`evo_inferiorite`, étape 2, ne donne pas. |

## Ajouter une étape (10)

| Fiche | Programme v2 | Motif |
|---|---|---|
| Déposer derrière le défenseur, et aller le reprendre<br>`cat_deposer_et_reprendre` | Passer à l'extérieur, finir au milieu<br>`evo_passer_a_l_exterieur` | Quatrième étape : le palet par la bande, le joueur par l'intérieur, contre un défenseur qui s'avance. |
| Armer le tir, puis contourner le gardien<br>`cat_feinte_de_tir` | Changer l'angle avant de tirer<br>`evo_changer_angle` | Quatrième étape : armer un tir crédible, déplacer le palet, finir. Tirer pour de vrai si le gardien ne bouge pas. |
| Le gardien parle à ses défenseurs<br>`cat_gardien_parle_a_ses_defenseurs` | Gardien : premier relanceur<br>`evo_gardien_relance` | Quatrième étape : le gardien dit au défenseur « bande », « derrière » ou « laisse ». |
| Le gardien : se retourner au signal et faire face ⚑<br>`cat_gardien_se_retourner` | Gardien : trouver le palet dans le trafic<br>`evo_gardien_masque` | Étape à placer en premier : dos au jeu, se retourner au signal, trouver le palet. |
| Fermer à la ligne bleue : avancer au bon moment<br>`cat_fermer_a_la_bleue` | Régler sa distance<br>`evo_regler_distance` | Quatrième étape : avancer à la bleue sur trois signaux, avec une couverture. |
| Hors glace : la navette avant-arrière<br>`cat_hors_glace_navette` | Des pieds rapides<br>`evo_pieds_rapides` | Quatrième étape : navette avant, arrière, pas chassés, avec un vrai repos. |
| Hors glace : le sol brûlant, des sauts courts et vifs<br>`cat_hors_glace_sol_brulant` | Des jambes de patineur<br>`evo_jambes_de_patineur` | Quatrième étape : sauts brefs. Sécurité à écrire, et à faire relire. |
| Deux contre deux : redoubler ou lancer devant<br>`cat_deux_contre_deux_redoubler_ou_lancer` | La longue passe<br>`evo_longue_passe` | Quatrième étape : rendre tout de suite, ou conduire et lancer devant. |
| Retour au calme : la phrase pour la prochaine erreur<br>`cat_retour_phrase_prochaine_erreur` | Finir la séance<br>`evo_retour_au_calme` | Quatrième étape, au choix avec la troisième : transformer une erreur en consigne courte. |
| Patiner hanches ouvertes, le palet protégé<br>`cat_hanches_ouvertes_avec_palet` | Le point comme axe<br>`evo_pivots_autour_point` | Quatrième étape : hanches ouvertes le long de la bleue, palet du côté libre. |

## Préciser une consigne (6)

| Fiche | Programme v2 | Motif |
|---|---|---|
| Défendre à deux : celui qui presse, celui qui couvre<br>`cat_presser_et_couvrir` | Défendre sa zone<br>`evo_defendre_sa_zone` | Étape 2 : écrire la distance (une crosse derrière) et l'échange des rôles à chaque passe, pas seulement au changement de côté. |
| Deux contre un : le défenseur dirige celui qui revient<br>`cat_defenseur_dirige_le_repli` | Deux contre un<br>`evo_deux_contre_un` | Étape 4 : le défenseur annonce qui prendre. **Contradiction** : la v2 dit au replieur « jamais le porteur », cette fiche laisse le défenseur choisir. |
| Sortir sous pression, vague après vague<br>`cat_sortie_sous_pression_continue` | Récupérer et relancer<br>`evo_relancer` | Étape 4 : le coach annonce un, deux ou trois presseurs avant chaque palet. Se perd : le jeu en vagues à dix ; l'enchaînement sans pause devient le « plus dur ». |
| Cinq contre deux : choisir son entrée<br>`cat_cinq_contre_deux_entree` | Entrer en zone avec le palet<br>`evo_entrer_en_zone` | Étape 4 : ajouter le défenseur resté haut (croiser) et celui qui monte (déposer). Se perd : le cinq contre deux avec regroupement, proche de `evo_regrouper`. |
| Le gardien : le joueur qui sort du coin<br>`cat_gardien_joueur_sort_du_coin` | Gardien : quand le palet est derrière<br>`evo_gardien_poteau` | Étape 4 : dire quand quitter le poteau, au passage de la ligne de but. |
| Retour au calme : chacun s'évalue et se fixe un objectif<br>`cat_retour_auto_evaluation` | Finir la séance<br>`evo_retour_au_calme` | Étape 3 : un à trois doigts levés, puis un petit objectif pour la prochaine fois. |

## Déjà couvertes (39)

| Fiche | Exercice v2 | Motif |
|---|---|---|
| Échec avant à deux : le premier coupe la glace en deux<br>`cat_echec_avant_a_deux` | Gêner la relance, ensemble<br>`evo_echec_avant` | Étapes 1 et 2 : le premier choisit un côté, le deuxième lit. Rien de notable ne se perd. |
| Revenir par le milieu après le tir<br>`cat_revenir_par_le_milieu` | Se replier sans se chercher<br>`evo_se_replier` | Étape 2, retour par le milieu et poussées à fond. Se perd : le départ juste après son propre tir, qui existe dans `evo_tir_et_pression`. |
| Sortir, puis deux trois contre deux de suite<br>`cat_sortie_puis_deux_trois_contre_deux` | Trois contre deux<br>`evo_trois_contre_deux` | Étape 3, reprise de la défense puis attaque dans l'autre sens. Se perd : les mêmes défenseurs dans les deux sens. |
| Entrer large, freiner, servir celui qui arrive<br>`cat_entree_large_et_retard` | Entrer en zone avec le palet<br>`evo_entrer_en_zone` | Étape 2, ralentir et servir : même situation. |
| Le croisement à la ligne bleue<br>`cat_croisement_ligne_bleue` | Deux files, trois solutions<br>`evo_deux_files` | Étapes 2 et 3, garder ou laisser puis contre un défenseur : même croisement. |
| Le cycle bas : protéger, remonter, laisser derrière soi<br>`cat_cycle_bas` | Garder le palet en zone d'attaque<br>`evo_tenir_la_zone_offensive` | Étape 1, laisser derrière soi. Se perd : le troisième joueur qui prend la place devant la cage. |
| Changer le côté de l'attaque<br>`cat_changer_cote_attaque` | Garder le palet en zone d'attaque<br>`evo_tenir_la_zone_offensive` | Étape 3, attirer puis renverser : même objectif. |
| Le chaos : tout le monde dans un espace qui rétrécit<br>`cat_chaos_tete_haute` | Conduire en regardant ailleurs<br>`evo_tete_haute` | Étapes 1 et 3, annoncer et carré qui rétrécit. Se perd : les gants posés comme obstacles. |
| La feinte de la tête et de l'épaule<br>`cat_feinte_tete_epaule` | Feinter pour de vrai<br>`evo_feinter` | Étapes 1 et 3 : même feinte d'épaules, même progression. |
| Lire la crosse du défenseur, passer de l'autre côté<br>`cat_lire_la_crosse` | Feinter pour de vrai<br>`evo_feinter` | Étape 2, contre une crosse tendue : même exercice. |
| Recevoir dos au jeu et se retourner du bon côté<br>`cat_recevoir_dos_au_jeu` | Recevoir déjà tourné<br>`evo_controle_oriente` | Étapes 2 et 3 : regard par-dessus l'épaule, puis défenseur collé d'un côté. |
| Le palet laissé en retrait, et le tir de celui qui arrive<br>`cat_passe_en_retrait_et_tir` | Entrer en zone avec le palet<br>`evo_entrer_en_zone` | Étape 3, donner en retrait. Se perd : le double retrait à trois. |
| Sortir du coin face au but et tirer<br>`cat_sortir_du_coin_et_tirer` | Décrocher un palet de la bande<br>`evo_decrocher_bande` | Étape 2, sortir du coin et tirer court. Se perd : le duel avec le gardien qui change de poteau. |
| Le gardien : de loin, de l'enclave, puis devant la cage<br>`cat_gardien_trois_menaces` | Gardien : quatre tirs, quatre problèmes<br>`evo_gardien_combine` | Étape 1, situations différentes enchaînées. Se perd : les tireurs qui restent ensuite devant la cage. |
| Le gardien : tire-t-il ou passe-t-il ?<br>`cat_gardien_tir_ou_passe` | Gardien : suivre la passe<br>`evo_gardien_lateral` | Étape 3, lire le tireur : même lecture tir ou passe. |
| Marquer contre la bande<br>`cat_marquer_contre_la_bande` | Marquer autrement<br>`evo_marquer_autrement` | Étape 1 : la même règle, trois passes et palet arrêté à la bande. |
| Seule la déviation compte ⚑<br>`cat_seule_la_deviation_compte` | Tirer dans le trafic<br>`evo_trafic` | Étape 4 : même jeu, buts déviés seulement. |
| Un contre un : passer par le plot avant de marquer<br>`cat_un_contre_un_par_le_plot` | Un contre un, encore et encore<br>`evo_survivre_a_un_contre_un` | Étape 3, un contre un autour des plots. Se perd : le tir en cage vide. |
| Deux contre deux, et le troisième qui entre quand on le sert<br>`cat_joueur_a_activer` | L'équipe qui grandit<br>`cat_equipe_qui_grandit` | Même principe, on entre en jeu en recevant une passe. Se perd : ressortir à la perte du palet. |
| Récupérer, réussir une passe, puis attaquer à trois<br>`cat_recuperer_passer_attaquer` | Derrière sa cage avant d'attaquer<br>`cat_ressortir_avant_attaquer` | Même idée, construire avant d'attaquer. Se perd : le trois contre deux dans l'autre zone. |
| Le gardien : le tennis des gardiens ⚑<br>`cat_gardien_tennis` | Gardien : se défier à deux<br>`evo_gardien_jouer` | Étape 2, le tennis. Se perd : le rebond sur la bande, lancé par les coachs. |
| Un contre un sur toute la longueur, à reculons jusqu'à la rouge<br>`cat_un_contre_un_toute_la_longueur` | Régler sa distance<br>`evo_regler_distance` | Étape 3, sur la longueur, recul jusqu'à la rouge. |
| Pas chassés en sens contraires, puis le duel<br>`cat_pas_chasses_puis_duel` | Le palet n'est à personne<br>`evo_palet_libre` | Étape 1, deux chemins puis un duel. Se perd : l'approche en pas chassés. |
| Le palet par la bande, le duel autour du plot<br>`cat_palet_par_la_bande_duel` | Le palet n'est à personne<br>`evo_palet_libre` | Étape 1, course au palet. Se perd : l'envoi par la bande. |
| Garder l'écart en reculant<br>`cat_garder_l_ecart` | Régler sa distance<br>`evo_regler_distance` | Étape 1, suivre une ombre : même exercice. |
| Hors glace : l'échauffement dynamique en quatre temps<br>`cat_hors_glace_echauffement_dynamique` | Dix minutes avant la glace<br>`evo_avant_la_glace` | Même déroulé, chauffer, ouvrir, réveiller. Se perd : le chat à deux pour finir. |
| Le double huit autour des points, puis le tir<br>`cat_double_h` | Les grandes courbes<br>`evo_grandes_courbes` | Étape 3, courbes enchaînées avec palet. Se perd : le tir et la remise à deux. |
| Quatre passes en traversant, puis le tir<br>`cat_montreal_quatre_passes` | Quatre relais, un tir<br>`cat_quatre_relais_un_tir` | Même suite de passes en course puis tir. Se perd : la version accessible au niveau 2, la fiche v2 étant pour confirmés. |
| Du coin à la pointe, d'une pointe à l'autre, et retour en bas<br>`cat_du_coin_a_la_pointe_et_retour` | Garder le palet en zone d'attaque<br>`evo_tenir_la_zone_offensive` | Étapes 2 et 3, passer par la pointe et renverser. Se perd : la version sans adversaire. |
| La passe et le remplacement : à qui je vais, il part<br>`cat_passe_et_remplace` | Donner un nom, prendre une place<br>`evo_passer_prendre_place` | Étapes 1 et 2 : passer, prendre une place, ajouter un palet. |
| Regrouper à cinq, vague après vague<br>`cat_regrouper_vague_apres_vague` | Repartir de la zone neutre<br>`evo_regrouper` | Étapes 1 et 2. Se perd : le rythme en vagues à deux équipes. |
| Courses au palet : virages serrés, croisés, puis le tir<br>`cat_courses_au_palet` | Tourner court sans ralentir<br>`evo_virages` | Étape 4, la course au palet : même duel. |
| Le palet fait le tour pendant que le passeur file<br>`cat_passe_tcheque` | Donner, puis repartir<br>`evo_donner_et_repartir` | Étape 3, deux relais. Se perd : le palet qui circule entre les relais pendant la course. |
| Avantage numérique : se placer dans les intervalles<br>`cat_avantage_dans_les_intervalles` | Jouer à un de plus<br>`evo_superiorite` | Étape 1, quatre contre deux et passe entre les défenseurs. Se perd : le tir imposé au sifflet. |
| Avantage numérique : trois contre deux du côté fort<br>`cat_avantage_trois_contre_deux_cote_fort` | Jouer à un de plus<br>`evo_superiorite` | Étape 2, trois solutions d'un côté contre deux défenseurs : même exercice. |
| La couleur du palet décide de la cage ⚑<br>`cat_couleur_du_palet` | La règle qui change<br>`cat_regle_qui_change` | Même principe. Se perd : la couleur annoncée à chaque palet. |
| Le gardien : regarder derrière la cage, puis choisir son tireur ⚑<br>`cat_gardien_regarder_derriere_puis_choisir` | Gardien : quand le palet est derrière<br>`evo_gardien_poteau` | Étape 3, passeur derrière et tireur devant : même exercice. |
| Le gardien : les tirs qui ricochent sur la bande ⚑<br>`cat_gardien_tirs_par_la_bande` | Gardien : après le premier arrêt<br>`evo_gardien_rebonds` | Étape 3, trajectoire déviée. Se perd : le ricochet sur la bande. |
| Un large, un au second poteau<br>`cat_un_large_un_au_second_poteau` | Une, deux, trois options<br>`evo_construire_attaque` | Étape 2, quelqu'un au second poteau : même situation. |

## Retirer (5)

| Fiche | Exercice v2 le plus proche | Motif |
|---|---|---|
| Le gardien : le tour du cercle, un geste par station<br>`cat_gardien_cercle_des_gestes` | Gardien : quatre tirs, quatre problèmes<br>`evo_gardien_combine` | Empile des gestes déjà travaillés ailleurs, sans cage pour juger le placement. |
| Le relais qui grossit : un, puis deux, puis trois<br>`cat_relais_qui_grossit` | Relais : la technique sous pression<br>`evo_relais` | Un joueur tire jusqu'à marquer pendant que toute la file attend, et l'attente grandit avec l'effectif. |
| Les couloirs de maniement : une habileté par couloir<br>`cat_couloirs_de_maniement` | Conduire le palet : slalom, portes, course<br>`evo_conduire` | Une organisation en quatre couloirs plutôt qu'un exercice ; chaque geste a déjà son étape. |
| Le gardien : deux cages, deux tirs ⚑<br>`cat_gardien_deux_cages` | Gardien : suivre la passe<br>`evo_gardien_lateral` | Patiner d'une cage à une autre n'arrive pas en match ; se déplacer, s'arrêter, arrêter existe déjà. |
| Trois cages, trois tirs différents ⚑<br>`cat_trois_cages_trois_tirs` | Changer l'angle avant de tirer<br>`evo_changer_angle` | Trois cages et trois tirs empilés sans objectif propre ; chaque tir a son programme. |
