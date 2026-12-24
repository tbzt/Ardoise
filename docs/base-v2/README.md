# Base d'exercices v2

Le catalogue de l'appli depuis le 24 décembre 2026. Elle remplace les 351 fiches du premier par **158 exercices, dont 105 évolutifs, soit 425 étapes dessinées**. Ce dossier en est la source ; l'appli lit `js/data/base2.js` et `js/data/correspondance.js`, produits d'ici.

| Fichier | Rôle |
|---|---|
| `base.json` | La base : lexique, exercices, six séances types |
| `schema.json` | Forme exacte (JSON Schema) |
| `NORMALISATION.md` | Règles de rédaction et sens des champs |
| `correspondance.json` | Sort de chaque fiche v1 : `fusionnee`, `refaite` ou `retiree`, avec l'identifiant v2 |
| `audit.csv` | La même chose pour un tableur, avec les motifs |
| `apercu.html` | Toute la base à feuilleter, hors ligne |
| `tri-89-fiches.md` | Sort des 89 fiches ajoutées après la première rédaction, et ce que chaque fusion fait perdre |
| `source/` | Fiches écrites à la main et outils |
| `source/v1/` | Le premier catalogue, gelé : ses dessins sont repris par `lib.mjs`. L'appli ne le charge plus |

**`base.json` ne se modifie pas à la main.** On modifie `source/1-…8-*.mjs`, puis :

```sh
node docs/base-v2/source/construire.mjs    # écrit tout, js/data compris ; sort en erreur au moindre défaut
node docs/base-v2/source/schema.mjs        # si le lexique change
node docs/base-v2/source/planches.cjs /tmp/planches   # rendu PNG, demande Playwright
```

Après une modification : changer `VERSION` dans `sw.js`, puis lancer `verifier.html`. Une fiche que le coach n'a pas touchée prend la nouvelle version à son prochain lancement.

## Ce qui est branché

- **Données.** `source/versv1.mjs` projette chaque fiche dans le modèle de l'appli. L'effectif, le rythme, la sécurité et les critères de passage passent dans le texte du déroulé ; l'espace, le thème et les étapes jouées par une séance ne sont pas livrés comme champs, faute d'écran pour les lire.
- **Vue par étape**, dans l'éditeur, la fiche, le bord de glace, l'impression et le PDF ; un sol sans lignes pour le hors-glace.
- **Migration** des bibliothèques installées : `js/core/livraison.js`, règles dans `ARCHITECTURE.md`.
- La fiche atelier en PDF passe sur deux pages quand il le faut, et le déroulé se lit au bord de la glace.

## Ce qui reste

1. **Étape par étape** sur l'écran exercice et au bord de la glace : schéma, consigne, critère de passage, bouton « suivante ».
2. **Séance.** Un bloc doit pouvoir dire quelles étapes il joue ; aujourd'hui les séances types l'écrivent dans la note (« Étapes 1, 2. »), et l'impression montre toutes les étapes.
3. **Suivi de groupe.** Retenir la dernière étape réussie par groupe et la proposer ensuite. C'est l'intérêt principal du format.
4. **Filtres** : effectif, espace, avec ou sans gardien, onze catégories. Le duel et le jeu collectif se rangent aujourd'hui dans « Jeu », le hors-glace dans « Échauffement ».

## Ce qui n'est pas prouvé

Dosages, effectifs, durées, niveaux et critères de passage sont **proposés à la rédaction**, pas repris des sources ni éprouvés sur glace. Les fiches de gardien et de préparation physique méritent la relecture d'une personne compétente. Les sources servent d'inspiration : textes et dessins sont originaux.
