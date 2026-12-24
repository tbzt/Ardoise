# Base d'exercices v2 : à lire avant de coder

Remplace les 351 fiches actuelles par **158 exercices, dont 105 évolutifs, soit 425 étapes dessinées**. Rien n'est encore branché dans l'appli : ce dossier est inerte.

| Fichier | Rôle |
|---|---|
| `base.json` | La base : lexique, exercices, six séances types |
| `schema.json` | Forme exacte (JSON Schema) |
| `NORMALISATION.md` | Règles de rédaction et sens des champs |
| `correspondance.json` | Sort de chaque fiche v1 : `fusionnee`, `refaite` ou `retiree`, avec l'identifiant v2 |
| `audit.csv` | La même chose pour un tableur, avec les motifs |
| `apercu.html` | Toute la base à feuilleter, hors ligne |
| `essai-ardoise.json` | Archive importable dans l'appli actuelle, pour essayer |
| `tri-89-fiches.md` | Sort des 89 fiches ajoutées après la première rédaction, et ce que chaque fusion fait perdre |
| `source/` | Fiches écrites à la main et outils |

**`base.json` ne se modifie pas à la main.** On modifie `source/1-…8-*.mjs`, puis :

```sh
node docs/base-v2/source/construire.mjs    # écrit tout, sort en erreur au moindre défaut
node docs/base-v2/source/schema.mjs        # si le lexique change
node docs/base-v2/source/planches.cjs /tmp/planches   # rendu PNG, demande Playwright
```

Attention : `source/lib.mjs` lit le catalogue v1 pour reprendre 254 dessins. **Avant de supprimer `js/data/catalogue.js`, `complements.js` ou `complements2.js`, figer `base.json` comme source** ou déplacer ces schémas.

## Essayer sans rien coder

Importer `essai-ardoise.json` par le bouton Importer. Les fiches arrivent dans la collection « Base v2 », identifiants préfixés `v2_` : aucune fiche existante n'est écrasée. Le faire dans une fenêtre privée non synchronisée, sinon 158 fiches et 6 séances partent dans la synchro.

## Travail à faire

1. **Données.** Livrer la base en module (`js/data/base2.js`), ajouté à la `COQUE` de `sw.js`, avec un nouveau numéro de version. Faire passer `exercicesDeBase()` et `seancesDeBase()` sur la v2.
2. **Modèle.** Point de départ : `source/versv1.mjs`. Il remplit tous les champs v1, donc les écrans actuels marchent sans changement, et range le reste dans `v2`. Le réparateur du Store conserve ce champ ; c'est vérifié après rechargement. La synchronisation, elle, n'a pas été essayée.
3. **Vue par étape.** Aujourd'hui `schema.vue` vaut pour toutes les phases : 39 programmes mélangent demi-glace et glace entière, et sont élargis. Ajouter `vue` à chaque élément de `suite` (`phasesDe`, `schemaDePhase`, `exerciceSain`, éditeur, PDF).
4. **Écran exercice.** Étape par étape : schéma, consigne, critère de passage, bouton « suivante ».
5. **Séance.** Un bloc doit pouvoir dire quelles étapes il joue (`etapes: [2, 3]`), et sa durée en découler.
6. **Suivi de groupe.** Retenir la dernière étape réussie par groupe et par programme ; la proposer à la séance suivante. C'est l'intérêt principal du format.
7. **Filtres.** Nombre de joueurs présents, espace disponible, avec ou sans gardien, type, onze catégories. Le matériel structuré remplace l'analyse de texte de `core/materiel.js`.
8. **Hors glace.** Ne pas dessiner la patinoire quand `espace` vaut `hors_glace`.

## Migration des données des coachs

- Une fiche `cat_*` **modifiée par un coach** ne doit être ni écrasée ni supprimée. Comparer au texte livré, pas à la date.
- Une fiche `cat_*` intacte peut être retirée de la bibliothèque. Dans les séances, remplacer son identifiant par `correspondance.json[id].vers`, et garder le titre d'origine du bloc.
- `vers: null` (une seule fiche, `cat_stations_quatre_ateliers`) : le bloc devient libre. La séance `cat_seance_ateliers` prend le relais.
- Les bilans et l'historique suivent l'ancien identifiant : prévoir l'équivalence à la lecture plutôt que de réécrire le passé.
- 35 fiches gardent leur identifiant avec un contenu neuf : `installer()` ne remplace pas un identifiant présent, il faut donc une étape de migration explicite.

## Critères d'acceptation

- `construire.mjs` et `js/verifier.js` passent.
- Installation neuve : 158 exercices, 6 séances, aucun bloc orphelin.
- Mise à jour d'une installation existante avec une fiche modifiée, une séance passée bilanée et une collection : rien n'est perdu.
- Hors ligne, impression et PDF fonctionnent sur un programme à quatre étapes.

## Ce qui n'est pas prouvé

Dosages, effectifs, durées, niveaux et critères de passage sont **proposés à la rédaction**, pas repris des sources ni éprouvés sur glace. Les fiches de gardien et de préparation physique méritent la relecture d'une personne compétente. Les sources servent d'inspiration : textes et dessins sont originaux.
