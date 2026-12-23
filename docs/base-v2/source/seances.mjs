/* Séances types bâties sur la base v2. Bloc : [exercice, étapes jouées, minutes, note]. */
const s = (id, titre, objectif, notes, blocs) => ({ id, titre, objectif, notes, duree: blocs.reduce((t, b) => t + b[2], 0), blocs: blocs.map(([exerciceId, etapes, duree, note = ""]) => ({ exerciceId, etapes, duree, note })) });
const pause = [null, [], 2, "Pause eau"];
export default [
  s("cat_seance_premiere_glace", "Première glace", "Tenir debout, tomber sans mal, s'arrêter, et déjà jouer un peu.", "Un encadrant pour six. Pas de crosse sur la première demi-heure pour ceux qui n'ont jamais patiné.",
    [["evo_debout_glisser", [1, 2, 3], 15], ["evo_poussee_complete", [1, 2], 8], ["evo_freiner", [1], 7, "Chasse-neige seulement"], pause, ["evo_mains", [1], 6], ["evo_ballon_sans_crosse", [1], 8], ["ex_loup_position_basse", [1], 6], ["evo_retour_au_calme", [1, 3], 5]]),
  s("cat_seance_type", "Séance type, soixante minutes", "De la glisse, du palet, un peu de jeu.", "Aucune file de plus de quatre joueurs.",
    [["evo_mise_en_train", [1, 2, 4], 8], ["evo_freiner", [2, 3], 9], ["evo_conduire", [1, 2], 9], pause, ["evo_passer_recevoir", [1, 2], 8], ["evo_tir_poignet", [1, 3], 9], ["evo_jeu_travers", [1, 2], 11], ["evo_retour_au_calme", [1, 3], 4]]),
  s("cat_seance_ateliers", "Quatre ateliers en rotation", "Beaucoup de répétitions, peu d'attente, quatre thèmes.", "Quatre groupes, neuf minutes par atelier, une minute pour tourner. Un encadrant par atelier, ou un joueur désigné pour lire la consigne.",
    [["evo_mise_en_train", [1, 3], 6], ["evo_virages", [1, 2], 10, "Atelier 1"], ["evo_feinter", [1, 2], 10, "Atelier 2"], ["evo_passer_prendre_place", [1, 2], 10, "Atelier 3"], ["evo_tir_sur_passe", [1, 2], 10, "Atelier 4"], pause, ["evo_appuis", [1], 8], ["ex_souffle_et_carres", [1], 4]]),
  s("cat_cycle_duel_1", "Cycle duel, séance 1 sur 3", "Se placer avant de vouloir le palet.", "Chaque séance reprend la dernière étape réussie. Étape non réussie : on la garde.",
    [["evo_a_deux", [1, 2], 6], ["evo_marche_arriere", [2, 3], 9], ["evo_proteger", [1, 2], 9], ["evo_un_contre_un", [1, 2], 10], pause, ["cat_crosse_sur_palet", [1], 8], ["evo_jeu_travers", [1, 2], 12], ["evo_retour_au_calme", [1, 3], 4]]),
  s("cat_cycle_duel_2", "Cycle duel, séance 2 sur 3", "Guider l'adversaire vers l'extérieur.", "",
    [["evo_mise_en_train", [1, 3], 6], ["evo_pivoter", [2, 3], 9], ["evo_un_contre_un", [2, 3], 10], ["evo_orienter", [1, 2], 10], pause, ["ex_zone_a_huit", [1], 7], ["evo_survivre_a_un_contre_un", [1], 10], ["evo_retour_au_calme", [1, 3], 5]]),
  s("cat_cycle_duel_3", "Cycle duel, séance 3 sur 3", "Tenir jusqu'à la fin de l'action, puis relancer.", "",
    [["evo_mise_en_train", [1, 4], 6], ["evo_un_contre_un", [3, 4], 12], ["evo_coin", [1, 2], 10], ["evo_deux_contre_un", [1, 2], 10], pause, ["evo_match_a_themes", [1, 4], 15], ["evo_retour_au_calme", [1, 3], 5]]),
];
