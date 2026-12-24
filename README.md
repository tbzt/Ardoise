# Ardoise

**L'ardoise du coach de hockey — dessiner ses exercices, ranger sa bibliothèque, composer et imprimer ses séances.**

Application web à page unique, **100 % locale** : aucun serveur, aucune dépendance, aucune donnée transmise. Tout tourne dans le navigateur et se range dans son `localStorage`. Pensée pour préparer la séance à la maison sur l'ordinateur, et la relire au bord de la glace sur le téléphone — **elle s'installe sur l'écran d'accueil et démarre sans réseau**, ce qui est l'état normal d'une patinoire.

→ [tbzt.github.io/Ardoise](https://tbzt.github.io/Ardoise)

Livrée avec **158 exercices** et six séances types, pour adultes débutants comme pour joueurs et joueuses de niveau intermédiaire. Les deux tiers se jouent en deux à quatre **étapes**, avec le signe qui dit quand passer à la suivante, du tout premier pas sur la glace au match en travers : marcher puis glisser, tomber et se relever, pousser, freiner des deux côtés, reculer, croiser, conduire le palet tête haute et le protéger, passer (coup droit, revers, bande, une touche, amortir, contrôle orienté), tirer (poignet décomposé, revers, frappé, en mouvement, tête haute, en déviation), seize exercices de gardien, des duels et des relances, des jeux réduits où une seule règle fait le travail, du hors-glace, des jeux qui font travailler sans le dire (feu rouge feu vert, requins et sardines, chat glacé, gardez le palet), et finir au calme.

---

## Ce qu'on y fait

### Dessiner — l'éditeur de schémas
- Une patinoire aux proportions IIHF (60 × 30 m), **entière ou demi-glace**, ou un sol nu pour le hors-glace ; chaque phase d'un exercice peut avoir la sienne.
- Les symboles suivent la **légende usuelle des schémas de hockey**. On **pose** d'un clic : joueurs `X` et `O`, avant `F`, défenseur `D`, gardien `G`, entraîneur `C`, palets, plots, cerceaux, passeur caoutchouc, **séparateurs de glace** (les gros boudins de mousse), faux joueur, textes, et des **cages mobiles** orientables.
- On **trace** d'un glissé, au doigt, au stylet ou à la souris : patiner en avant sans ou avec palet, en arrière sans ou avec palet, patiner et freiner, glisser sur deux patins, accélérer, pivoter, passer, échange de passes, tirer, abandonner le palet sur place, trait libre.
- Un bouton **Légende** affiche ou masque chaque symbole avec son nom (le choix est mémorisé) ; la même légende peut figurer au bas de la feuille imprimée, pour que quelqu'un qui n'a jamais vu l'appli sache lire un schéma.
- Cinq couleurs, sélection, déplacement, étiquettes sur les joueurs, annuler / rétablir, raccourcis (`Suppr`, `Ctrl+Z`, `Ctrl+Y`, `Échap`).

### Ranger — la bibliothèque
- Chaque exercice a sa fiche : catégorie, niveau, durée, objectif, description, **points clés et corrections**, matériel (une ligne par objet, chiffrée : « 10 plots », « 1 palet par joueur »), variantes, **forme de travail** (six formes d'atelier : tout le monde actif, vagues, groupes de 3, parcours long, collaboration à 2, relais), et son schéma.
- Un exercice se rattache aux **fiches techniques** de patinage et de maniement (TF.M, TF.A, TS.P 1 à 23, TS.M 1 à 4), chacune avec ses points clés et ses corrections : leurs points clés et corrections s'affichent dans l'aperçu, au bord de la glace et sur la fiche atelier, et le groupe sait quelles techniques il a travaillées.
- **Fiche atelier (PDF)** : une page par exercice pour celui qui tient l'atelier — schéma en grand, organisation, points clés, corrections, matériel, forme de travail, et les repères pour bien le mener (quinze minutes avant, une consigne d'une phrase, temps d'attente limité, feedback un collectif trois individuels). Depuis une séance, la fiche reprend la note du bloc.
- Huit catégories : échauffement, patinage, maniement, passes, tirs, jeu, gardien, retour au calme.
- Recherche plein texte et filtre par catégorie ; duplication pour décliner un exercice.
- La liste **« à sortir »** du bord de glace donne **une ligne par objet** — chasubles, plots, boudins, crosses au sol — et ne chiffre que ce qui se chiffre honnêtement : on ne compte pas ses palets, on prend le seau.
- Tout s'enregistre tout seul, un instant après la frappe.

### Composer — les séances
- Date, heure, groupe, lieu, temps de glace, objectif, notes.
- **Proposer un déroulé** : un brouillon complet calé sur le temps de glace, dans une structure éprouvée (échauffement, patinage, palet, passes, tirs, pause, jeu, retour au calme), avec les parts de temps conseillées corrigées par ce que le groupe a peu travaillé, en préférant ce qui n'a jamais été fait et ce que le dernier bilan a marqué « à revoir ». Chaque choix est expliqué ; « Autre proposition » en fait une autre ; tout se retouche. Depuis un groupe, **Proposer une séance** crée directement la séance.
- Une séance se **pousse dans un groupe** : copie dans un groupe (sans bilan, datée du jour) ou déplacement ; depuis un groupe, on rattache une séance existante.
- Un **déroulé** de blocs : des exercices piochés dans la bibliothèque, ou des blocs libres (pause eau, mot du coach).
- **Étapes** : pour un exercice qui s'apprend en plusieurs temps, le bloc dit lesquelles il joue ; on coche, le critère qui dit qu'une étape est acquise sous les yeux, et la durée suit. « Proposer » et tout ajout reprennent là où le groupe en est ; chaque étape dit si elle est acquise, jouée ou à revoir, et celle qui a coincé s'accompagne de sa version plus simple.
- Durée par bloc, note par bloc, **réordonnancement par glisser-déposer** (ou avec les flèches), **heure de début calculée** pour chaque bloc.
- Depuis la bibliothèque, un clic sur un exercice ouvre son **aperçu** (schéma, objectif, description, points clés) avant de l'ajouter.
- Une **frise** colorée montre où passe le temps, et prévient quand on dépasse la glace.

### Au bord de la glace
- Une fois la séance prête, le mode **Bord de glace** la montre depuis le banc, sur téléphone : le **matériel à sortir** (une liste à cocher, chiffrée : par objet, le maximum qu'un exercice demande, puisqu'on ne sort les plots qu'une fois), les notes à avoir en tête, puis chaque bloc avec ses horaires, son objectif et ses **points clés** — le schéma et le déroulé complet restent à un clic. Un exercice en étapes montre celles que la séance joue, avec la consigne et le signe qui dit de passer à la suite ; les autres sont à un toucher.
- Si la séance a une heure et qu'on est le bon jour, le **bloc en cours** est mis en avant avec le temps restant, les blocs passés s'estompent, et l'écran reste allumé.

### Suivre — les groupes et leur historique
- Chaque séance se rattache à un **groupe** (une équipe, une section). Le groupe porte son **temps de glace habituel** : ses nouvelles séances partent de là, sans qu'on ait à le retaper. Il garde la mémoire : séances faites, temps de glace, exercices déjà faits (combien de fois, la dernière date, comment ça s'est passé), et ceux jamais essayés.
- Un **bilan** se remplit en deux minutes au bas du bord de glace : par bloc, fait ou non, à revoir / correct / bien, un mot — les pauses gardent leur place dans la liste mais ne se jugent pas ; pour la séance, présents, une note sur cinq, et ce qu'il faut retenir.
- Pour un exercice en étapes, le bilan rappelle le **critère** de chaque étape jouée. La note suffit : « bien » les acquiert, « correct » laisse la dernière à refaire, « à revoir » les remet toutes au travail ; on ne coche que pour corriger. La fiche du groupe liste les **progressions en cours** : ce qui est acquis, la prochaine étape, son critère, et le geste qui la met au programme.
- La fiche du groupe montre les **techniques travaillées** (et celles jamais abordées, le socle des débutants étant marqué) et **analyse** l'historique : équilibre du temps par catégorie face à une part conseillée pour des adultes débutants, catégories absentes depuis plusieurs séances, séance qui en répète une autre, blocs à retravailler d'après les bilans.
- Un groupe se planifie par **cycles** : quatre à six semaines avec un thème, des catégories à pousser et des techniques à viser. Le brouillon de séance s'y cale, et la séance affiche le cycle en cours.
- En préparant une séance, la bibliothèque indique **« jamais fait »** ou **« fait il y a N séances »** pour ce groupe, un panneau rappelle la **dernière fois** (ce qui a été fait, à retenir, à revoir), et une alerte signale une séance qui **répète** une précédente.

### Imprimer — la feuille de séance
- Le plan en tête (heure, durée, bloc, note), puis chaque exercice avec son schéma, sa description et ses points clés.
- Mise en page prévue pour A4 ; lisible aussi à l'écran, sur téléphone.
- **Export PDF** en un clic, fabriqué dans le navigateur sans aucune bibliothèque : la **feuille complète** (plan puis chaque exercice avec son schéma) ou la **carte de poche** (une seule page, gros caractères, sans schéma : horaires, deux points clés par bloc, matériel, à plier dans la poche).

### Installer
- Ardoise **s'installe** : menu **⋯**, « Installer l'application ». Sur iPhone, le bouton Partager puis « Sur l'écran d'accueil ».
- Une fois posée, elle s'ouvre sans barre d'adresse et **démarre sans réseau** : le code est gardé sur l'appareil, comme les données le sont déjà. Une patinoire ne capte pas.
- En ligne, c'est toujours la dernière version qui s'affiche — le réseau passe d'abord, le cache n'est qu'un secours.
- **Attention sur iPhone** : l'application installée reçoit son propre rangement, distinct de celui de Safari. Ce qui était dans le navigateur ne la suit pas. Ardoise le dit à la première ouverture et propose d'importer un fichier ou de se connecter.

### Système
- **Exporter / Importer** toutes les données en un fichier JSON (fusion ou remplacement), ou **un exercice seul** depuis sa fiche — le fichier se réimporte chez soi ou chez un autre coach, et met à jour l'exercice s'il est plus récent.
- **Catalogue** : réinstalle les exercices fournis sans toucher aux vôtres. Les nouveautés et les corrections du catalogue arrivent d'elles-mêmes au lancement ; une fiche que vous avez retouchée reste la vôtre.
- Toutes ces commandes tiennent dans le menu **⋯** : en haut à droite sur ordinateur, et sur téléphone dans la **barre d'onglets** du bas, où descend la barre entière — Séances, Bibliothèque, Groupes, Chercher, Réglages, sous le pouce. Le haut de l'écran appartient alors au contenu.
- Thème clair / sombre / automatique.

---

## Lancer en local

Site statique : servez le dossier avec n'importe quel serveur HTTP (les modules ES ne se chargent pas depuis `file://`).

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déployer

Sur GitHub Pages, branche `main`, dossier racine. Rien à construire.

---

## Licence

MIT — voir [LICENSE](LICENSE). Les exercices du catalogue sont libres de reprise et de modification ; ils sont écrits pour des adultes qui débutent, adaptez-les à votre groupe.
