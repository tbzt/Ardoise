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

- **Données.** `source/versv1.mjs` projette chaque fiche dans le modèle de l'appli. L'effectif, le rythme, la sécurité et les critères de passage passent dans le texte du déroulé ; l'espace et le thème ne sont pas livrés comme champs, faute d'écran pour les lire.
- **Étapes jouées par bloc**, dans Préparer, « Proposer », au bord de la glace et à l'impression. L'appli les relit dans le déroulé : garder la forme « 2. Nom (3 min). Consigne. » qu'écrit `versv1.mjs`, une épreuve y veille.
- **Suivi par groupe.** Les étapes acquises se déduisent des bilans, et la préparation reprend à la suivante ; règles dans `ARCHITECTURE.md`, « Progression ».
- **Vue par étape**, dans l'éditeur, la fiche, le bord de glace, l'impression et le PDF ; un sol sans lignes pour le hors-glace.
- **Migration** des bibliothèques installées : `js/core/livraison.js`, règles dans `ARCHITECTURE.md`.
- La fiche atelier en PDF passe sur deux pages quand il le faut, et le déroulé se lit au bord de la glace.

## Ce qui reste

1. **Filtres** : effectif, espace, avec ou sans gardien, onze catégories. Le duel et le jeu collectif se rangent aujourd'hui dans « Jeu », le hors-glace dans « Échauffement ».

## Ce qui n'est pas prouvé

Dosages, effectifs, durées, niveaux et critères de passage sont **proposés à la rédaction**, pas repris des sources ni éprouvés sur glace. Les fiches de gardien et de préparation physique méritent la relecture d'une personne compétente. Les sources servent d'inspiration : textes et dessins sont originaux.
