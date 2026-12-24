# La bibliothèque : état et progression

Dossier de travail, sans effet sur l'appli : ni importé, ni mis en cache hors ligne.

- [../base-v2](../base-v2/README.md) : **refonte complète**, 158 exercices normalisés, qui a remplacé les 351 fiches
- [candidats.md](candidats.md) : provenance, observé / déduit, notes, décisions
- [sources.md](sources.md) : documents consultés et droits
- [quarantaine.md](quarantaine.md) : ce qui reste hors bibliothèque, et les points à arbitrer

## Avant l'enrichissement (195 exercices)

Aucun objectif, description ni matériel vide ; 4 variantes vides ; environ la moitié des fiches sans corrections. Aucun doublon franc. Les 195 fiches n'ont pas été modifiées.

Lacunes relevées : défense (angle, écart, crosse), transitions et relances, entrées de zone, mises au jeu, jeux réduits à règle tactique, gardiens, hors glace, retour au calme, niveau intermédiaire.

## Répartition

| Catégorie | Avant | Ajoutés | Total |
|---|--:|--:|--:|
| Échauffement | 9 | 4 | 13 |
| Patinage | 47 | 4 | 51 |
| Maniement | 25 | 3 | 28 |
| Passes | 28 | 9 | 37 |
| Tirs | 26 | 4 | 30 |
| Jeu | 41 | 37 | 78 |
| Gardien | 15 | 11 | 26 |
| Retour au calme | 4 | 1 | 5 |

| Niveau | Avant | Ajoutés | Total |
|---|--:|--:|--:|
| Débutant | 153 | 17 | 170 |
| Intermédiaire | 39 | 47 | 86 |
| Tous | 3 | 9 | 12 |

Les catégories n'ont pas été multipliées : défense, transitions et tactique collective sont rangées sous « Jeu » ou « Passes », le hors glace sous l'échauffement, le patinage ou le maniement, avec « Hors glace » en tête du nom.

## Lots

| Lot | Contenu | Fiches |
|---|---|--:|
| 1 | Jeux réduits à règle | 13 |
| 2 | Duels et défense | 11 |
| 3 | Relances, transitions, attaque | 9 |
| 4 | Passes, maniement, tirs | 13 |
| 5 | Appuis, coordination, échauffement, retour au calme | 10 |
| 6 | Gardiens | 11 |
| 7 | Défendre à plusieurs, loin du palet (24 décembre) | 6 |

Bilan de sélection : 89 exercices notés, 22 écartés (14 doublons conceptuels, 1 pour intérêt pédagogique insuffisant, 7 pour sécurité, public ou matériel). Notes des retenus : de 81 à 91.

## Troisième passage : 83 fiches intermédiaires (24 décembre 2026)

Départ : 268 fiches, dont 86 intermédiaires, 170 pour débutants et 12 pour tous niveaux. Le catalogue savait le duel, les jeux réduits et le geste isolé ; il savait mal sortir et entrer en zone à plusieurs, jouer en zone offensive, les unités spéciales, le gardien au-delà des gestes de base, le hors glace et le retour au calme. Les 83 fiches sont dans `docs/base-v2/source/v1/complements2.js`, branché à la fin du catalogue. Aucune fiche existante n'a été touchée.

| Catégorie | Avant | Ajoutés | Total |
|---|--:|--:|--:|
| Échauffement | 13 | 5 | 18 |
| Patinage | 51 | 6 | 57 |
| Maniement | 28 | 7 | 35 |
| Passes | 37 | 8 | 45 |
| Tirs | 30 | 9 | 39 |
| Jeu | 78 | 32 | 110 |
| Gardien | 26 | 14 | 40 |
| Retour au calme | 5 | 2 | 7 |

| Niveau | Avant | Ajoutés | Total |
|---|--:|--:|--:|
| Débutant | 170 | 0 | 170 |
| Intermédiaire | 86 | 76 | 162 |
| Tous | 12 | 7 | 19 |

| Lot | Contenu | Fiches |
|---|---|--:|
| 1 | Sorties et entrées de zone | 8 |
| 2 | Zone offensive, avantage et infériorité numériques | 8 |
| 3 | Maniement et finition | 9 |
| 4 | Gardiens | 8 |
| 5 | Jeux réduits à règle, gardiens en jeu | 10 |
| 6 | Défenseurs, duels, mise au jeu offensive | 9 |
| 7 | Hors glace, échauffements, feinte de patinage | 8 |
| 8 | Passes en mouvement, regroupements, courses | 7 |
| 9 | Unités spéciales, retour au calme, gardiens, couloir de tir | 12 |
| 10 | Finition à deux, variété de tirs, hanches ouvertes | 4 |

Vingt-deux fiches ont plusieurs phases de schéma. Bilan de sélection et notes : [candidats.md](candidats.md#troisième-passage--83-fiches-intermédiaires-24-décembre-2026). Sources : [sources.md](sources.md#troisième-passage--83-fiches-intermédiaires-24-décembre-2026).

Contrôles joués :

- `verifier.html` : 81 épreuves passées, aucun échec, 17 non jouées (paires proches à regarder, règles de la base distante sans compte). Une paire trop proche est apparue entre deux fiches neuves ; la seconde est devenue une variante de la première.
- Les 268 fiches d'origine comparées à celles de `main` : identiques.
- Chaque phase de schéma regardée dans le rendu réel ; les dessins qui trahissaient le texte ont été corrigés (couleurs d'équipe, joueurs inversés, trajectoires à travers une cage, gardien dans une cage vide).
- Une installation existante reçoit les fiches qui lui manquent à l'ouverture (« 50 exercices de plus », 351 fiches ensuite) ; la recherche les trouve, une fiche s'ouvre avec son schéma, le filtre de niveau et les catégories comptent juste, l'archive JSON les contient toutes ; console sans erreur.

## Contrôles joués (premier et second passages)

- `verifier.html` : 77 épreuves passées, 0 échec, 18 non jouées (paires proches à regarder, règles de la base distante sans compte).
- Comparaison des 195 fiches d'origine avec un export antérieur : identiques.
- 67 fiches ouvertes dans l'appli, schémas et phases présents ; 67 trouvées par leur nom ; filtre de chaque catégorie exact.
- 67 fiches atelier PDF produites ; export JSON complet (262).
- Ouverture d'une fiche nouvelle serveur coupé : correcte.
- Schémas regardés un par un dans le rendu réel.

## Ce qui reste ouvert

- **Aucune fiche n'a été essayée sur la glace.** Dosages et distances sont à ajuster.
- Le retour au calme reste mince (7 fiches) : les documents lus en parlent peu, et les deux ajoutées viennent d'objectifs psychologiques, pas d'exercices décrits. Les unités spéciales ont désormais sept fiches, sans système complet ; l'échec avant n'a qu'une fiche, à deux.
- Les dosages hors glace viennent d'un seul document ([PNH](sources.md#pnh)).
- Physique : hors glace d'introduction seulement, pas de préparation de saison.
- Un appareil déjà installé reçoit les nouvelles fiches à l'ouverture suivante. Une fiche qu'il possède déjà n'est jamais réécrite : une correction ou une variante ajoutée à une fiche existante ne l'atteint pas.
