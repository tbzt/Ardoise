# Architecture d'Ardoise — la carte du code

Ce document répond à une seule question : **« où est quoi, et qui appelle qui ? »**

---

## 1. Le modèle mental en 30 secondes

- **Vanilla JavaScript, aucun build.** Pas de bundler, pas de `npm`. On sert le dossier, ça marche. Déploiement GitHub Pages : on édite, on pousse, terminé.
- **Chaque fichier est un module ES natif**, qui `export`e son objet et `import`e ses dépendances par chemin relatif explicite. Pour savoir de quoi dépend un fichier, lisez ses `import`.
- **Un fichier = un domaine = un objet**, du nom du fichier : `store.js` exporte `Store`, `patinoire.js` exporte les fonctions de dessin.
- **Les dépendances ne descendent que vers le bas.** Une couche basse ne connaît jamais une couche haute.
- **100 % local.** Toute la persistance est dans le `localStorage`, derrière `Storage`, et nulle part ailleurs.

Le patron vient de [GNomon](https://github.com/tbzt/GNomon) et de [ShadowHerds](https://github.com/tbzt/ShadowHerds) : mêmes couches, même idiome de store, même thème à trois états. C'est une copie, pas un fork.

---

## 2. Les couches

```
4. Orchestration   js/app.js               démarrage, routage par fragment d'URL, barre
3. Écrans          js/widgets/seances.js    l'ACCUEIL : à venir, passées, et ce qui reste à faire
                   js/widgets/groupes.js    la liste des groupes
                   js/widgets/groupe.js     PROGRESSER : ce qui vient, ce qu'on a fait, ce qu'on n'a pas fait
                   js/widgets/exercices.js  la bibliothèque : une PLANCHE-CONTACT, rayons par catégorie, filtres du groupe
                   js/widgets/recherche.js  ⌘K : exercices, séances, groupes — et des ACTIONS sur le résultat
                   js/widgets/exercice.js   la fiche en LECTURE ; l'éditeur derrière /modifier
                   js/widgets/seance.js     PRÉPARER : l'ÉTABLI — frise, déroulé en document, colonne bibliothèque
                   js/widgets/glace.js      ENTRAÎNER : un mode plein écran, un bloc par écran, rail et recalage
                   js/widgets/bilan.js      DÉBRIEFER : son propre écran, atteint par la fin de la séance
                   js/widgets/impression.js la feuille posée en HTML (elle s'imprime)
                   js/widgets/feuillepdf.js la MÊME feuille posée en PDF (schémas rendus en JPEG via canvas)
2. Composants      js/widgets/editeur.js    l'éditeur de schéma (outils, gestes, historique,
                                            sélection multiple, presse-papiers, zoom ;
                                            sa géométrie — aligner, répartir, borner,
                                            lasso, cadreZoom — est pure et éprouvée)
                   js/widgets/patinoire.js  le rendu SVG : la glace et les objets
                   js/widgets/communs.js    pastilles, filtres, vignettes partagés
                   js/widgets/dialogue.js   une boîte de choix modale
                   js/widgets/compte.js     la porte, l'indicateur de synchro, l'arbitrage des conflits
                   js/widgets/partage.js    confier un groupe : coachs, invitations, réception
1. Noyau           js/core/brouillon.js     propose un déroulé : structure, parts de temps, cycle, score des exercices, raisons
                   js/core/feuille.js       ce que porte une feuille de séance, et dans quel ordre — sans savoir la poser
                   js/core/materiel.js      lit « 10 plots », « 1 palet par joueur » et cumule le matériel d'une séance
                   js/core/analyse.js       ce qu'un groupe a fait : répartition, usage, répétition, conseils
                   js/core/pdf.js           un générateur PDF minimal : Helvetica, traits, rectangles, JPEG
                   js/core/store.js         la vérité : exercices + séances, signal de changement
                   js/core/synchro.js       le local d'abord : miroir, file d'attente, conflits, groupes confiés
                   js/core/distant.js       le SEUL module qui parle au réseau : comptes, jetons, base, invitations
                   js/core/storage.js       la seule porte vers localStorage
                   js/core/etapes.js        les étapes d'un exercice, lues dans sa description, et celles que joue un bloc
                   js/core/progression.js  où en est un groupe dans chaque exercice à étapes, et le bloc qui reprend là
                   js/core/livraison.js     accorde la bibliothèque au catalogue : nouveautés, corrections, fiches remplacées
                   js/core/empreinte.js     le contenu d'une fiche en quelques caractères : a-t-elle été retouchée ?
                   js/core/archive.js       export / import JSON
                   js/core/theme.js         clair / sombre / système
                   js/core/dom.js           esc, debounce, formats de date et de durée, statut (avec « Annuler »), transition de vue, recherche sans accents
                   js/core/ids.js           identifiants courts
                   js/core/installation.js  l'appli installée : service worker, invite d'installation
0. Données         js/data/catalogue.js     catégories, niveaux, exercices et séances fournis
                   js/data/base2.js         les 158 exercices et six séances types — PRODUIT par docs/base-v2/source/construire.mjs
                   js/data/correspondance.js  ce que chaque fiche du premier catalogue est devenue — PRODUIT, lui aussi
                   js/data/empreintes-anciennes.js  les versions du premier catalogue, pour reconnaître une fiche jamais touchée
                   js/data/referentiel.js   fiches techniques (codes, points clés, corrections), formes de travail

hors couches       sw.js                    le service worker : réseau d'abord, cache en secours
                   manifest.webmanifest     nom, icônes, démarrage en application
                   icones/                  la marque (SVG source + PNG), et dessiner.py qui les refait
```

`sw.js` n'est **pas une couche** : il tourne dans son propre contexte,
n'importe rien et ne connaît ni le Store ni les écrans. Il ne sait qu'une
chose — rendre à l'appli ses propres fichiers quand le réseau ne répond pas.
Il ne touche jamais à ce qui sort vers Firebase (origine différente, donc
jamais intercepté) : la synchro a sa file d'attente et sait déjà être hors
ligne ; un cache qui s'en mêlerait lui mentirait sur l'état du réseau.

`patinoire.js` ne connaît ni le DOM interactif ni le Store : il transforme un schéma en chaîne SVG. L'éditeur, les vignettes des cartes, l'impression et le PDF s'en servent tous — un seul dessin, quatre usages. Les zones de saisie et halos de sélection ne sont émis qu'en mode interactif (`objet(o, uid, true)`), si bien que le SVG reste juste même sans la feuille de style — c'est ce qui permet de le rendre dans un `<img>` puis un canvas pour le PDF.

`pdf.js` écrit le fichier à la main : polices standard (jamais embarquées), texte encodé en Windows-1252, images en `DCTDecode` (les octets JPEG tels quels), table `xref` calculée. Il ne sait rien d'une séance ; `feuillepdf.js` fait la mise en page.

---

## 3. Le modèle de données

### Exercice
```js
{
  id, nom, categorie, niveau, duree,          // durée en minutes
  objectif, description, points_cles: [],     // texte
  corrections: [],                            // « erreur → correction »
  techniques: [],                             // codes de fiches techniques : "TS.P 15", "TS.M 1"…
  forme: "" | actif|vagues|groupes3|parcours|duo|relais,   // forme de travail
  materiel, variantes,
  schema: { vue: "entiere" | "moitie" | "sol" | "demi_sol",   // sol : hors glace, sans lignes
            objets: [ ... ],                                   // objets = la phase 1
            nomPhase?, suite?: [ { nom?, vue?, objets } ] },     // phases suivantes, absentes s'il n'y en a pas
  collections?: ["Mes classiques", …],        // absent quand vide
  cree, modifie                               // horodatages
}
```

`collections` range l'exercice dans les listes du coach, retrouvées en filtre dans la bibliothèque (`#/exercices?collection=…`). Comme `modele` et `verrou`, le champ n'existe que s'il porte quelque chose : `exerciceSain()` retire un tableau vide, et `Store.exercices.ranger(id, nom, dedans)` le supprime quand le dernier nom part. Une collection n'existe que par ses exercices.

Un schéma peut se dessiner en **phases** (mise en place, rotation, sortie…). La première reste `schema.objets` : tout ce qui lisait un schéma — vignettes, cadrage, aperçus, anciennes sauvegardes — lit la mise en place sans rien savoir des suivantes. Les suivantes vivent dans `schema.suite`, et le nom de la première dans `schema.nomPhase` ; les deux n'existent que s'il y a plus d'une phase, si bien qu'un schéma d'une phase s'écrit exactement comme avant. `phasesDe()`, `avecPhases()` et `schemaDePhase()` (patinoire.js) passent d'une forme à l'autre ; l'éditeur travaille sur la liste, la fiche, la feuille imprimée, les deux PDF et le bord de glace montrent chaque phase sous son numéro et son nom.

Les vignettes de la bibliothèque et de la colonne de Préparer se cadrent sur ce qui est posé (`cadrage()` dans `patinoire.js`, passé à `svg()` en `opts.cadre`) ; la fiche, l'éditeur, l'impression et les PDF gardent la patinoire entière.

Une phase porte sa propre `vue` quand ce n'est pas celle du schéma : un exercice commence sur une demi-glace et finit sur la glace entière. Seules les phases qui partagent une vue se cadrent ensemble (`reunion()` dans `patinoire.js`).

### Le catalogue change, pas le travail du coach
Le premier catalogue (351 fiches) a laissé la place à 158 exercices le 24 décembre 2026. `accorder()` (`core/livraison.js`) passe au démarrage, après un import et après un tirage qui apporte des exercices ; il se rejoue sans effet.

- Une ancienne fiche **jamais retouchée** s'efface si l'exercice qui la reprend est là, et lui laisse ses collections. Une fiche **retouchée** reste, sous son identifiant. « Retouchée » se juge au contenu (`empreinte.js`), jamais à la date.
- Les séances ne sont **pas réécrites** : un bloc garde l'ancien `exerciceId` et son titre. `Store.exercices.get(id)` rend la fiche si elle existe, sinon l'exercice qui la reprend. Pour **comparer** deux blocs, passer par `idActuel(id)` ; pour la fiche elle-même et rien d'autre (synchro, suppression), par `exact(id)`.
- Un exercice supprimé par le coach ne revient pas : `catalogue_livres` retient ce qui a été livré. Une bibliothèque vidée reste vide.

### Objets d'un schéma
Le repère est la patinoire entière en décimètres : `600 × 300`, origine en haut à gauche. La vue n'est qu'un cadrage (`viewBox`).

| `t`       | champs                                                   |
|-----------|----------------------------------------------------------|
| `joueur`  | `x, y, forme: X\|O\|F\|D\|G\|C, label, couleur`           |
| `palet`   | `x, y`                                                   |
| `cone`    | `x, y, couleur`                                          |
| `cerceau` | `x, y, couleur`                                          |
| `passeur` | `x, y, angle: 0\|45\|90\|135, couleur`                  |
| `separateur` | `x, y, angle: 0\|45\|90\|135, couleur` — le boudin de mousse |
| `fantome` | `x, y, couleur`                                          |
| `cage`    | `x, y, sens: gauche\|droite\|haut\|bas`                  |
| `texte`   | `x, y, texte, taille: petit\|moyen\|grand, couleur`       |
| `trait`   | `pts: [{x,y}…], style, couleur`                          |

Styles de trait, d'après la légende usuelle des schémas : `patin`, `conduite` (ondulé), `arriere` (ondulation large), `arriere_palet` (boucles), `freinage` (flèche et deux barres), `glisse` (double trait sans flèche), `acceleration` (hachures), `pivot` (boucle en bout), `passe` (pointillé), `echange` (pointillé à deux pointes), `tir` (double trait), `depose` (palet et barre), `libre`. `separateur` est deux fois plus long que `passeur` et creux plutôt que plein : sur un schéma, il faut voir tout de suite que l'un renvoie le palet et que l'autre ferme un couloir. Personne ne sait comment ça s'appelle — les coachs disent « boudin », les catalogues « séparateur » ou « bande souple » — alors la légende donne les deux, comme elle le fait pour « Cerceau, cercle à la bombe ».

`legende()` rend chaque symbole en vignette pour l'éditeur et la feuille imprimée. Les points d'un trait sont ceux que l'utilisateur a tracés, simplifiés (Ramer-Douglas-Peucker) ; le lissage, l'ondulation et les arcs sont recalculés au rendu.

### Séance
```js
{
  id, titre, date: "AAAA-MM-JJ", heure: "HH:MM", groupe, groupeId, lieu,
  duree_glace, objectif, notes,
  blocs: [ { id, exerciceId | null, titre, duree, note, etapes?: [1, 2], verrou?: true } ],
  bilan: null | { fait, date, presents, note (1-5), retenir,
                  blocs: { [blocId]: { fait, note (1-3), commentaire, etapes?: { e1: true, e2: false } } } },
  cree, modifie,
  modele?: true          // absent sur une séance ordinaire
}
```
`modele: true` fait d'une séance un **modèle** : jamais « faite », jamais « à venir », hors de l'historique de tout groupe (`estFaite`, `seancesDuGroupe`), ni rattachée par `rattacherGroupes()`. On en tire une vraie séance par `Store.seances.depuisModele(id)`, et on en crée un depuis une séance par `Store.seances.enModele(id, { titre, blocs })` — sans date ni groupe, éventuellement réduit aux blocs cadenassés : un modèle de trois blocs tient lieu de « séquence », et « + Depuis un modèle… » insère ses blocs dans un déroulé. Le champ n'est écrit que là où il vaut vrai : l'ajouter partout changerait l'empreinte de chaque séance et la synchro les réécrirait toutes. Les deux séances types du catalogue le portent ; installées avant lui, elles le reçoivent dans `seanceSaine()` tant qu'elles gardent leur date d'origine et n'ont pas de bilan.

`etapes` dit ce qu'un bloc joue d'un exercice en plusieurs étapes (numéros à partir de 1) ; absent, le bloc joue tout. Les étapes ne sont pas un champ de l'exercice : `core/etapes.js` les **lit dans la description**, comme `materiel.js` lit le matériel — « `2. Dissocier (3 min). Consigne.` », puis, à la ligne, « `On passe à la suite quand : …` ». Le texte que le coach retouche reste donc la seule vérité, et ses propres exercices gagnent des étapes en s'écrivant ainsi. Des phases dessinées sans ces lignes ne sont pas des étapes. Pour montrer un bloc, partir de `exerciceDuBloc(b).joue` : le même exercice, réduit au texte, aux dessins et à la durée des étapes jouées. Un bloc qui nomme une fiche de l'ancien catalogue joue l'étape qu'elle est devenue.

`verrou: true` marque un bloc **cadenassé** : `proposerDeroule()` le garde tel quel (exercice, durée, consigne), compte ses minutes dans sa catégorie, ne propose pas son exercice une seconde fois, et le remet à son rang dans l'ordre de la séance ; « Proposer » devient alors « Compléter autour des N cadenas ». Comme `modele`, le champ n'existe que là où il vaut vrai — on le supprime en ouvrant le cadenas — et un bloc dupliqué ne l'hérite pas.

Un bloc recopie le **titre** de l'exercice au moment de l'ajout : si l'exercice est supprimé plus tard, la séance garde son sens. `groupe` (le nom en texte) reste renseigné à côté de `groupeId` : l'impression et le PDF le lisent, et c'est par lui que les séances d'avant les groupes ont été rattachées (`Store.rattacherGroupes()`, idempotent, appelé au démarrage).

### Groupe
```js
{ id, nom, niveau, description,
  duree_glace,                                 // le créneau habituel, en minutes
  cycles: [ { id, nom, debut, fin, categories: [], techniques: [], note } ],
  cree, modifie }
```
`duree_glace` est le **créneau du groupe** : un créneau ne change pas d'une
semaine sur l'autre, et le retaper à chaque séance est une corvée qui finit
par se tromper. `Store.seances.creer({ groupeId })` le reprend, et rattacher
une séance à un groupe le reprend aussi — mais **seulement si la durée vaut
encore `GLACE_PAR_DEFAUT`**. Un défaut qui écrase une décision n'est plus un
défaut, c'est une surprise.

Supprimer un groupe détache ses séances, il ne les efface pas. Un **cycle** est une période avec un thème ; `cycleCourant(groupe, date)` donne celui qui couvre une date, et le brouillon multiplie par 1,5 le poids de ses catégories et favorise les exercices qui visent ses techniques.

### Matériel
Le champ `materiel` d'un exercice reste du texte, **une ligne par objet et rien
d'autre** : « 20 palets », « Chasubles », pas « 2 plots pour marquer le haut du
cercle » — l'analyseur en ferait un objet nommé « plots pour marquer le haut du
cercle ». L'explication va dans la description.

`js/core/materiel.js` y lit une quantité, un objet et un éventuel « par joueur /
duo / équipe… ». `cumulMateriel()` regroupe **par objet seul**, et le chiffre ne
s'affiche que s'il est honnête : quand toutes les demandes d'un objet sont des
comptes absolus, on donne le **maximum** (on sort les plots une fois, il en faut
autant que l'exercice le plus gourmand) ; dès qu'une demande est « par joueur »,
le total dépend d'un effectif qu'on n'a pas, et on nomme simplement l'objet.

Le cumul se faisait par objet **et par unité**, si bien qu'une séance ordinaire
affichait trois lignes de palets. Or au vestiaire la question n'est pas
« combien » — un coach ne compte pas ses palets, il prend le seau — mais
**quoi** : ai-je besoin de chasubles, de crosses à poser au sol, des gros
boudins de mousse ? Ce sont ces objets-là qu'on oublie. Le détail sous la ligne
dit qui demande quoi ; la liste est triée alphabétiquement, parce qu'un tri par
quantité mettait « 1 sifflet » avant « chasubles ».

### Brouillon
`js/core/brouillon.js` compose un déroulé en trois temps : (1) les minutes visées par catégorie — `CIBLE` corrigée par l'écart des quatre dernières séances, correction amortie tant que l'historique est court, patinage jamais sous 22 % ; (2) dans chaque catégorie, les exercices classés par un score lisible (jamais fait +3, fait la dernière fois −3, « à revoir » au dernier bilan +3, niveau inadapté −4, un peu de hasard) et pris tant que le temps reste ; (3) un ajustement au temps de glace qui donne le reste à la catégorie la plus en dessous de son objectif et rogne celles qui dépassent le plus. Chaque bloc ressort avec ses raisons, affichées au coach.

Un exercice en étapes se reprend là où le groupe en est (`etapesAJouer()`), une ou deux étapes à la fois selon le temps disponible, et l'ajustement final en retire ou en ajoute une quand la durée a bougé. Une progression commencée et pas finie vaut +4 : elle échappe au « fait la dernière fois −3 », puisque la continuer n'est pas la répéter. Terminée, elle perd 2 points.

### Référentiel
`js/data/referentiel.js` décrit les fiches techniques de patinage et de maniement : code, nom, points clés, corrections, et un drapeau `socle` pour celles par lesquelles on commence avec des débutants. Il est purement descriptif : les exercices s'y rattachent par code, et tout ce qui en découle (affichage, couverture par groupe, bonus dans le brouillon) se calcule.

### Analyse
`js/core/analyse.js` ne stocke rien : tout se recalcule depuis les séances et leurs bilans. Une séance est **faite** si son bilan le dit, ou si sa date est passée avec un déroulé. Les blocs décochés dans le bilan sont exclus des comptes. `CIBLE` donne la part de temps conseillée par catégorie pour des adultes débutants ; chaque conseil de `conseils()` vient d'une règle nommée (équilibre, absence, répétition, à revoir).

### Progression
`js/core/progression.js` dit, pour un groupe et chaque exercice à étapes, lesquelles sont **acquises**, **à revoir** ou **jouées**, et à laquelle reprendre. Rien n'est stocké : tout se déduit des séances faites et de la note du bloc au bilan. « Bien » acquiert toutes les étapes jouées ; « correct », toutes sauf la dernière ; « à revoir », aucune ; sans note, elles sont seulement jouées, et l'on passe à la suite après deux fois. Le dernier avis l'emporte, mais rejouer sans noter ne fait rien perdre.

Au bilan, le coach peut cocher étape par étape : `etapes` n'existe dans la ligne que s'il l'a fait, et l'emporte alors sur la note. Les clés sont `e1`, `e2` : la base distante changerait des clés numériques en tableau. Un bloc qui nomme une ancienne fiche dont l'étape est inconnue ne crédite rien ; un bloc sans `etapes`, plus court que l'exercice, ne crédite que ce qui tenait dans sa durée.

Tout ajout d'un exercice à une séance passe par `blocPourSeance(ex, se)`, qui choisit ces étapes-là. `recouvrement()` ne compte pas comme répétition le même exercice à d'autres étapes.

### Le distant — facultatif, et jamais dans le chemin d'affichage

Sans compte, rien de cette couche ne s'exécute et l'appli est celle
d'avant : cent pour cent locale. Avec un compte, `localStorage` **reste
la vérité de l'appli qui tourne** ; le distant n'est qu'une couche de
synchronisation. On ne lit jamais le réseau pour peindre un écran — le
mode bord de glace fonctionne intégralement hors ligne, bilan compris.

`distant.js` parle à Firebase en REST pur (Realtime Database, pas
Firestore : son API se consomme au simple `fetch`, donc pas de SDK et
pas d'étape de build). La clé API et l'URL sont en clair : dans une
application web, c'est un identifiant, pas un secret. Ce qui protège est
dans `firebase.rules.json`, appliqué côté serveur.

```
/espaces/$uid/                     un espace par coach ; sa clé EST son compte
    identite                       { nom }
    exercices/$id                  ma bibliothèque — moi seul
    groupes/$g                     la fiche du groupe
    coachs/$g/$uid                 qui co-coache — écriture réservée au propriétaire
    bibliotheques/$g/$exId         les exercices employés par les séances du groupe
    seances/$g/$s                  les séances, rangées PAR GROUPE
    invitations/$g/<courriel>      mon souvenir de ce que j'ai envoyé
    corbeille/$type/$id            purge à 30 jours

/invitations/<courriel>/$espace/$g le jeton, trouvable par l'invité seul
/confies/$uid/$espace/$g           les groupes qu'on m'a confiés
```

Deux rangements qui ne sont pas des détails de stockage :

- **Les séances sont sous leur groupe.** Une base Realtime accorde une
  permission sur un *chemin*, pas sur le résultat d'une requête :
  demander « les séances dont le groupe est X » suppose de lire la
  collection entière, ce qu'il faut justement interdire. Ranger les
  séances sous leur groupe met la frontière là où la règle sait la
  poser, et le co-coach lit tout son groupe en une requête.
- **Les invitations sont à la racine, indexées par adresse.** Sous
  l'espace, l'invité ne pourrait pas les trouver : il faudrait qu'il
  connaisse d'avance l'identifiant de compte de celui qui l'invite.

**Deux objets identiques ne sont pas un conflit.** La file dit « j'ai quelque
chose à pousser », pas « le contenu diverge » : après un miroir vide — nouvel
appareil, navigateur changé, `oublier()` puis reconnexion — *tout* part en
file, et le premier tirage demandait de trancher entre deux versions
rigoureusement identiques, autant de fois qu'il y a d'objets. `memeContenu()`
compare les deux côtés avant de déranger, **en passant par les réparateurs du
Store des deux côtés** (une base Realtime ne renvoie ni tableau vide ni `null`,
donc une séance identique revient sans son `blocs`) et en ignorant `rev`,
`updatedBy` et `modifie`. Elle n'ignore rien d'autre : dans le doute les
empreintes diffèrent et le conflit s'affiche — on ne se tait que lorsqu'on est
sûr.

Chaque objet porte `rev` et `updatedBy`, que la règle contrôle
(`rev === ancien + 1`) et que `synchro.js` retire avant de faire entrer
l'objet dans le Store — ils appartiennent au transport, pas à
l'exercice, et ressortiraient sinon dans l'export JSON. **Aucune fusion
automatique** : un conflit ouvre une boîte où le coach tranche.

### Persistance
Clés `ardoise_v1_exercices`, `ardoise_v1_seances`, `ardoise_v1_groupes`, `ardoise_v1_theme`, `ardoise_v1_initialise`, `ardoise_v1_installation_vue` (le mot dit une seule fois à la première ouverture de l'application installée) `ardoise_v1_coches_<id de séance>` pour la liste de matériel cochée au bord de la glace (rangée par libellé, plus par rang), et `ardoise_v1_menee_<id de séance>` pour la séance en cours de menée : bloc courant et chrono de chaque bloc, valables le jour même — c'est ce qui fait reprendre au bon bloc après un appel ou un rechargement. `ardoise_v1_recents` garde les huit dernières séances, exercices et groupes ouverts (`{type, id}`), que la palette ⌘K propose avant toute frappe (`core/navigation.js`). Aucune de ces trois ne se synchronise : elles disent ce qui se passe sur CET appareil. L'export JSON porte `format: "ardoise/1"`.

---

## 4. Les conventions

- **Pas d'accès direct à `localStorage` hors de `js/core/storage.js`.**
- **Ni `confirm()`, ni `alert()`, ni `prompt()` du navigateur.** Un geste destructeur s'exécute, et `statut(message, { annuler })` laisse cinq secondes pour le défaire ; un choix se pose avec `choisir()` de `dialogue.js`, dont les boutons portent le nom de ce qu'ils font. Seul « Tout effacer » garde une confirmation : il est global et n'a rien à ramener. (Reste deux `prompt()` pour nommer un groupe depuis une séance ; ils disparaissent avec le `<select>` Groupe.)
- **Le mouvement passe par les jetons de `:root`** (`--dur-*`, `--sortie`, `--spring`) et jamais par une durée écrite en dur : `prefers-reduced-motion` est traité une seule fois, sur les jetons. Même règle pour `z-index`, qui prend une bande nommée (`--plan-*`).
- **Un rendu d'écran passe par `transition(rendre)`** : le fondu est gratuit là où le navigateur le sait, et identique à avant ailleurs.
- **Un champ de saisie ne se reconstruit pas sous les doigts.** Une liste filtrable se peint en deux temps : le cadre (champ, filtres) une fois, la liste à chaque frappe.
- **Pas de `onclick` dans les gabarits** : délégation d'événements sur `data-act`, `data-outil`, `data-prop`.
- **Les écrans rendent des chaînes** (`innerHTML`) et échappent tout texte utilisateur avec `esc()`. Les identifiants internes ne sont jamais saisis par l'utilisateur.
- **L'accueil est « Séances ».** On ouvre Ardoise pour préparer ou mener sa prochaine séance ; la bibliothèque est une ressource où l'on pioche, pas une porte d'entrée.
- **Un document se décide à un seul endroit.** `core/feuille.js` dit ce que porte une feuille de séance et dans quel ordre ; `impression.js` la pose en HTML, `feuillepdf.js` en PDF. Tant que chacun décidait de son côté, les deux ont dérivé — le PDF avait perdu les fiches techniques et les corrections. Ce qu'un moteur omet volontairement est écrit dans son en-tête, pour que ça ne repasse pas pour un oubli.
- **Un manque porte le geste qui le comble.** La matrice des techniques était un tableau de bord ; elle mène maintenant à la bibliothèque filtrée ou à la création d'un cycle. Un constat qu'on ne peut pas traiter d'un clic n'a rien à faire à l'écran.
- **Une pause n'a pas de bilan.** `estPause(bloc)` (dans `store.js`) est vrai
  pour un bloc libre dont l'intitulé se lit comme une pause. Le bilan lui garde
  sa place et son numéro — il doit se lire dans l'ordre de la séance — mais pas
  ses contrôles : « Pause eau — à revoir » ne veut rien dire, et la ligne
  encombrait un bilan qu'on remplit debout, en deux minutes, avec des gants.
  La reconnaissance passe par le titre et non par un champ de type : un bloc
  libre n'a que son titre, donc rien à migrer, et les séances déjà bilanées se
  corrigent toutes seules — `aRevoir()` écarte les pauses à la lecture.
- **Un chiffre trop mince ne s'affiche pas.** L'équilibre se tait sous trois séances faites : une moyenne sur une séance décrit cette séance et la présente comme une tendance. Mieux vaut dire pourquoi on se tait.
- **« Entraîner » est un mode, pas un écran.** Il masque la barre de l'appli (`body[data-ecran="glace"]`), un bloc occupe l'écran entier, et tout ce qui s'y actionne fait `--tap` — on le tient d'une main gantée.
- **L'horloge est un conseil, jamais une autorité.** Une séance ne se déroule pas à l'heure ; le rail montre à la fois le bloc qu'on regarde et celui où l'horloge en est, et une bande propose de se recaler. Le coach reste maître de la position.
- **Une séance a trois moments** — préparer, mener, débriefer — et l'écran les nomme. Le reste (feuille, PDF, carte de poche, fiche atelier) est une sortie, pas un moment : ça vit dans un menu « Exporter ».
- **Une information du groupe ne s'affiche qu'à un endroit.** La bande de contexte d'une séance réunit cycle, dernière fois, à revoir et répétition ; il y en avait quatre affichages concurrents et on ne savait pas lequel faisait autorité.
- **Lire n'est pas modifier.** Une fiche s'ouvre en lecture ; l'édition a sa propre adresse, si bien que le bouton « précédent » du navigateur en sort, et qu'elle peut s'annuler.
- **Une vignette annonce son format** (`vignette-entiere` / `vignette-moitie`). C'est ce qui permet de sauter le rendu des schémas hors champ sans que la page s'allonge sous le pouce pendant qu'on descend.
- **Un écran renvoie `{ detruire() }`** ; le routeur l'appelle avant d'en monter un autre (désabonnement du Store, sauvegarde en attente, écouteurs clavier).
- **Le catalogue a des identifiants fixes** (`cat_…`) : le réinstaller ajoute ce qui manque et n'écrase rien. Au lancement, l'appli livre ce qui s'est ajouté à la fin du catalogue (`nouveautesDuCatalogue`), puis met à jour les fiches que le coach n'a pas touchées : `core/empreinte.js` retient l'empreinte du contenu de chaque fiche livrée, et une fiche qui la porte encore prend la nouvelle version, en gardant sa date de création et ses collections. Une installation d'avant ce suivi reconnaît ses fiches intactes à `data/empreintes-anciennes.js`, les empreintes de toutes les versions passées du catalogue. Le tour ne se fait que si l'empreinte du catalogue entier a changé. L'import d'un fichier, lui, ajoute ce qui manque **et** remplace ce dont la version importée est plus récente (`modifie`) — c'est ce qui permet d'exporter un exercice seul, de le retoucher ailleurs et de le rapporter.
- **Ce qui entre dans le Store est complet.** Une base Realtime ne stocke ni
  tableau vide ni `null` : une séance au déroulé vide part avec `blocs: []` et
  revient **sans** `blocs`, et un tableau à trous revient en objet indexé. Les
  écrans font `se.blocs.length` — la TypeError emporte alors le rendu de tout
  l'écran Séances, et le coach voit une page blanche en croyant avoir perdu son
  groupe et sa séance. `seanceSaine()`, `groupeSain()` et `exerciceSain()`
  réparent à l'entrée, aux trois portes : le chargement, `sauver()` et
  `installer()` (import, catalogue, synchro). **Jamais par un `|| []` semé dans
  les écrans** : un seul oubli et la page blanche revient. Ce qui a dû être
  reconstruit au démarrage est réécrit, pour que la réparation soit durable et
  que l'export suivant soit propre. `sauver()` répare **en place**
  (`Object.assign`) : l'écran qui a ouvert l'objet en tient la référence.
- **Pas d'accès réseau hors de `js/core/distant.js`.** Même loi que pour `localStorage`, même raison : ce qui sort de l'appareil sort par une seule porte. `installation.js` et `sw.js` ne demandent à l'origine de l'appli que son propre code — ce que le navigateur fait déjà à chaque ouverture ; rien du coach n'y transite, et la loi tient entière.
- **L'appli démarre sans réseau.** Les données étaient locales, le code ne l'était pas : GitHub Pages sert en `max-age=600`, et au-delà de dix minutes une patinoire sans réseau donnait une page blanche. `sw.js` va au **réseau d'abord** et ne retombe sur le cache qu'en cas d'échec ou de lenteur — en ligne on a toujours la dernière version, jamais un code figé. Conséquence voulue : oublier de changer `VERSION` ne peut pas servir du périmé. **Tout module ajouté se met dans `COQUE`** ; une épreuve de `verifier.html` remonte le graphe des imports depuis `app.js` et refuse l'oubli, parce qu'un module manquant ne se voit nulle part ailleurs qu'au bord de la glace.
- **Rien du distant dans le chemin d'affichage.** Un écran se peint depuis le Store, toujours.
- **`verifier.html` est le filet.** Toute règle de sécurité ou de synchronisation ajoutée s'y accompagne d'une épreuve — une régression y est silencieuse et coûte des données. On y vérifie surtout ce qui doit être REFUSÉ : une épreuve qui passe alors qu'elle devrait échouer est le pire des cas.
- **La hiérarchie se fait par la typographie, pas par une boîte.** Six crans
  (`--t-titre`, `--t-section`, `--t-corps`, `--t-second`, `--t-mention`,
  `--t-micro`) et deux graisses. Il y en avait vingt-trois, dont cinq dans une
  bande de douze pour cent : indiscernables, mais chacune était une décision à
  reprendre. Aucune taille en dur ailleurs — sauf `html` et le point du
  `@media print`. Avant d'ajouter une bordure ou un fond, essayer un
  changement de graisse.
- **Trois voix, chacune son rôle.** `--serif` (Source Serif 4, rangée dans
  `polices/` sous licence OFL et listée dans `COQUE`) pour ce qu'on **lit** :
  `h1`, `h3`, le titre d'une séance, le fil rouge en italique. `--sans` (celle
  du système) pour ce qu'on **manipule** : boutons, champs, mentions.
  `--chiffres` (Barlow Condensed, 500 et 600, même dossier, même licence)
  pour ce qu'on **compte** — heures, durées — et
  pour les `h2`, qui sont des **surtitres** en capitales espacées et non des
  titres. `--mono` est un alias de `--chiffres`. Des filets plutôt que des
  boîtes, des coins à 2–3 px, l'encre (`--ink`) pour le bouton principal et le
  bleu (`--accent`) réservé à ce qui se clique en texte ; `--ombre` ne sert
  qu'à ce qui flotte (menus, dialogues, messages). Une épreuve de
  `verifier.html` refuse une `url()` de la feuille absente de `COQUE`.
- **Deux modes redéfinissent l'escalier, ils ne réécrivent pas leurs tailles.**
  `.ecran-glace` (on lit debout, à bout de bras) et `.ecran-impression` (c'est
  du papier) redéclarent les six jetons. Un seul vocabulaire, trois densités :
  *parcourir* (dense, sans chrome), *travailler* (aéré, contrôles à la
  demande), *glace* (énorme, `--tap` partout).
- **Deux marqueurs, pas six.** `pastille(categorie)` est le **seul élément
  coloré de l'interface** : elle porte le système de couleurs qui sert aussi de
  trait de marge au déroulé, de frise et de tête de rayon. Tout le reste —
  « prête », « jamais fait », « bilan à faire », « il y a 3 séances » — est une
  `mention()` : du texte, sans fond ni bordure. **Le ton (`attire`, `alerte`,
  `tiede`, `bien`) ne sert qu'à ce qui appelle un geste** ; une mention qui ne
  demande rien reste grise. Mettre un ton partout revient à n'en mettre nulle
  part. Il y avait `.chip`, `.etiquette`, `.indice`, `.marqueur`, `.compte` et
  `.note-*`, et une carte de séance en affichait jusqu'à huit.
- **Sur téléphone, la barre ENTIÈRE est en bas.** Les trois destinations
  occupaient 284 px au sommet d'un écran de 375 : la barre débordait sur trois
  rangées — 135 px, dix-sept pour cent de la hauteur. Descendues, il restait un
  bandeau de 61 px pour le nom de l'appli et deux boutons dans le coin le plus
  loin du pouce ; or ce nom, l'icône de l'écran d'accueil le dit déjà, et il
  doublonnait le titre de l'écran juste en dessous. Pire, son fond (`--panel`)
  est plus sombre que la page (`--ground`) : installée, avec la barre système
  d'Android qui reprend la même couleur, ça faisait une dalle noire au-dessus
  du contenu. Tout descend donc, en **cinq onglets** — les trois écrans, la
  recherche, les réglages — par `display: contents` sur le `<nav>`, sans rien
  dupliquer ni déplacer dans le document. **Sur PC la barre ne change pas** :
  à 1280 px elle tient sur une rangée, et un rail vertical coûterait une
  colonne à la planche-contact. Le mode « Entraîner » la masque.
  Sa hauteur est mesurée dans `app.js`, qui demande au navigateur **où elle a
  atterri** (`position: fixed` ou non) plutôt que de recopier le point de
  bascule de la feuille : `--haut-barre` et `--bas-barre` valent l'une ou
  l'autre, jamais les deux, et tout ce qui touche un bord de l'écran — les
  en-têtes de rayon, la réserve de défilement de `main`, le mot de l'appli —
  s'y accroche. `--teinte-systeme` suit la même logique pour la couleur de la
  barre système : c'est celle de ce qui occupe le HAUT de l'écran.
- **Ce que la feuille sait déjà ne se mesure pas.** Au bord de la glace, les
  deux hauteurs tombent à zéro par une règle (`body[data-ecran="glace"]`), et
  non par une mesure au changement d'écran : la transition de vue fige la page
  sur l'instantané d'avant, si bien que la barre y rendait la hauteur de
  l'écran précédent et que le jeton restait en retard d'un écran.
- **Une requête média n'ajoute aucune spécificité.** Trois fois de suite, une
  règle posée plus bas a repris la main sur une règle de téléphone écrite plus
  haut — le mot de l'appli recouvrant la barre d'onglets, la dernière vignette
  passant dessous, l'onglet « Chercher » gardant sa pilule bordée. D'où le bloc
  **en fin de feuille** : la barre d'onglets ne crée aucun composant, elle en
  RÉARRANGE cinq définis plus haut, et doit donc venir après eux.
- **Une rangée est un objet : toute sa largeur est la cible.** Il fallait
  viser le titre, ou l'un des liens soulignés du bas — treize pixels de haut,
  au doigt, avec des gants. `.rang-cible` + `.couvre-rang` étendent le lien à
  la rangée entière par un `::after` plutôt que par un `<a>` imbriqué, que le
  navigateur défait en silence. Ce qui mène **ailleurs** (le bilan, le bord de
  glace, « Proposer un déroulé ») reste écrit et passe au-dessus de la nappe ;
  seuls ont disparu les liens qui menaient à l'adresse de la rangée elle-même.
  Corollaire : **un état n'est pas un geste**. « N bilans à faire » pointait
  vers l'écran du groupe, comme la rangée : c'est une `mention()`, et pas au
  ton `attire`, qui est la couleur d'accent — donc celle d'un lien.
- **Une liste d'objets homogènes est une colonne, pas une grille de cartes.**
  Séances et groupes sont des `.rang` dans une `.spine`, où la marge porte la
  structure (la date, le nom). Les cartes restent là où la vignette EST le
  contenu — c'est-à-dire nulle part ailleurs que dans la bibliothèque, qui est
  une planche-contact sans cadre ni ombre.
- **Un déroulé est un document, pas un tableur.** L'heure en marge en chasse
  fixe, le titre en corps de texte, la note dessous, la couleur de catégorie en
  trait de marge. Un champ (note, durée, titre) ne montre sa bordure qu'au
  survol ou au focus : neuf blocs, c'était neuf cadres gris portant « Consigne,
  variante, remarque… ».
- **La frise et le trait de marge ne font pas le même métier.** La frise dit les
  PROPORTIONS et la limite de glace ; le trait dit la SUITE des catégories.
  Supprimer l'une au profit de l'autre est une perte de fonction, pas une épure.
- **Rien d'important ne se révèle au survol.** Un téléphone n'a pas de survol,
  et c'est l'appareil du bord de la glace. Ce qui apparaît au `:hover` doit être
  reposé en dur sous `@media (hover: none)`.
- **La colonne bibliothèque reste à demeure.** Une recherche au point
  d'insertion ne permet de choisir que ce qu'on sait déjà nommer ; un coach qui
  prépare cherche justement ce à quoi il n'a pas pensé. **Parcourir n'est pas
  chercher.** Sous 980 px elle ne tombe pas *sous* le déroulé — hors de portée
  quand l'écran est petit — elle devient un panneau qu'on appelle.
- **On atteint une chose en disant son nom.** `⌘K` (`recherche.js`) cherche les
  trois types d'objets et propose des **actions** sur le résultat, pas seulement
  une destination. C'est ce qui autorise la barre à rester mince.
- **Une classe d'un mot est un piège.** `.nom` habillait le champ de titre d'un
  écran en 1,5 rem, et attrapait au passage tout `<span class="nom">` ailleurs.
  Une classe porte le nom de ce qu'elle est (`.titre-champ`) ou vit sous une
  portée.
- **Un seul auteur dans l'historique git.** Pas de `Co-Authored-By`, pas de pied de message généré.

---

## 5. Vérifier

`verifier.html` est le filet : une page statique de plus, sans dépendance ni
build. Elle contrôle le catalogue, les doublons, les réparateurs du Store, les
conflits, la recherche, la coque hors ligne — et, si un compte est ouvert, les
règles de la base et l'aller-retour. Toute règle de sécurité ou de
synchronisation ajoutée s'y accompagne d'une épreuve.

Le reste se regarde : on ouvre l'appli, on dessine, on compose, on imprime, on
regarde la console. Les modules ES se mettent en cache : un rechargement forcé
(ou un autre port) avant de conclure qu'un changement « ne fait rien ». Depuis
qu'il y a un service worker, un `Ctrl+Maj+R` traverse aussi son cache ; en cas
de doute, l'onglet Application des outils du navigateur le désinscrit.
