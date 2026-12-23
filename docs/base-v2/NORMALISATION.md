# Normalisation des exercices, version 2

Une fiche répond toujours aux mêmes questions, dans les mêmes champs. Les listes fermées sont dans `base.json` (`lexique`), la forme exacte dans `schema.json`.

## Deux types

- **`evolutif`** : plusieurs étapes sur un même thème. Chaque étape a son nom, ses minutes, sa consigne, son schéma et un **critère de passage** observable. La dernière étape n'en a pas.
- **`exercice`** : une seule situation, avec un **critère de réussite**.

Un programme se joue rarement en entier : on prend une ou deux étapes par séance et on reprend à la dernière réussie.

## Champs

| Champ | Règle |
|---|---|
| `nom` | Ce que l'on fait, en français. Pas de sigle ni de mot anglais. |
| `categorie`, `theme` | Une catégorie, un thème de cette catégorie. |
| `niveau.de`, `niveau.a` | 1 débutant, 2 à l'aise sur ses patins, 3 confirmé (en loisir). |
| `effectif` | Patineurs `min`, `ideal`, `max`. Gardiens à part. `min` à 0 : le gardien travaille seul. |
| `espace` | Surface réellement occupée. |
| `duree` | Somme des minutes des étapes. |
| `rythme` | Secondes d'effort, secondes de repos, séries. `null` si l'exercice est libre. |
| `materiel` | Article, quantité, unité (`par` séance, joueur, duo, file…). Jamais de texte libre. |
| `objectif` | Une phrase, un seul but. |
| `organisation` | Qui est où, comment on tourne, temps d'attente. |
| `points_cles` | Trois ou quatre phrases à dire sur la glace. |
| `erreurs` | Couples `constat` et `correction`. |
| `plus_simple`, `plus_dur` | Une seule modification chacun. |
| `securite` | Seulement s'il y a un risque propre à l'exercice. |
| `techniques` | Codes du référentiel existant. |
| `provenance` | `inspire` avec codes de `docs/bibliotheque/sources.md`, ou `ardoise`. |
| `remplace` | Fiches v1 que celle-ci absorbe. |

## Catégories

| v2 | v1 |
|---|---|
| échauffement, patinage, maniement, passe, tir, gardien, retour | inchangées |
| duel, collectif, jeu | sorties de « jeu » |
| physique (hors glace) | sortie de « échauffement » |

## Règles de contenu

1. **Pas d'élimination.** Un joueur pris rejoue ou change de rôle.
2. **Pas de charge.** On ferme la route, on joue la crosse.
3. **Files de quatre au plus**, sinon on ouvre un second poste.
4. **Un critère se voit ou se compte.** « Trois arrêts sur quatre », pas « bien maîtrisé ».
5. **Un exercice ne diffère pas d'un autre par un seul détail** : ce détail devient une étape, un « plus simple » ou un « plus dur ».
6. **Vocabulaire** : crosse, gant, bloqueur, plot, palet.

## Schémas

Même dessin que l'appli : repère 600 × 300, `moitie` limitée à x ≤ 310, attaque vers la gauche. Joueurs en X noirs, adversaires en O bleus, coach en C vert, passes et tirs rouges. Une légende ne recouvre ni symbole ni tracé : `placer.mjs` la déplace si besoin.

Chaque étape a **sa propre vue**. Ce n'est pas le cas du modèle v1, où toutes les phases partagent la même.
