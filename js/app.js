/* App — le démarrage et le routage. Un écran à la fois, choisi par le
   fragment d'URL : #/exercices, #/exercice/<id>, #/seances,
   #/seance/<id>, #/seance/<id>/imprimer, #/seance/<id>/glace. Le bouton « précédent » du
   navigateur marche donc tout seul. */
import { Storage } from "./core/storage.js";
import { Store } from "./core/store.js";
import { Theme } from "./core/theme.js";
import { Archive } from "./core/archive.js";
import { statut, transition } from "./core/dom.js";
import { exercicesDeBase, seancesDeBase, nouveautesDuCatalogue } from "./data/catalogue.js";
import { Exercices } from "./widgets/exercices.js";
import { Exercice } from "./widgets/exercice.js";
import { Seances } from "./widgets/seances.js";
import { Seance } from "./widgets/seance.js";
import { Impression } from "./widgets/impression.js";
import { Glace } from "./widgets/glace.js";
import { Bilan } from "./widgets/bilan.js";
import { Groupes } from "./widgets/groupes.js";
import { Groupe } from "./widgets/groupe.js";
import { choisir } from "./widgets/dialogue.js";
import { brancherCompte } from "./widgets/compte.js";
import { brancherRecherche } from "./widgets/recherche.js";
import { Installation } from "./core/installation.js";
import { Navigation } from "./core/navigation.js";
import { misesAJour, signature } from "./core/empreinte.js";
import { EMPREINTES_ANCIENNES } from "./data/empreintes-anciennes.js";

const main = document.getElementById("main");
let ecran = null;

function installerCatalogue(silencieux = false) {
  const n = Store.exercices.installer(exercicesDeBase()).ajoutes;
  const s = Store.seances.installer(seancesDeBase()).ajoutes;
  suivreCatalogue({ toujours: true });
  if (silencieux) return;
  if (n || s) statut(`Catalogue installé : ${n} exercice${n > 1 ? "s" : ""}${s ? ` et ${s} séance${s > 1 ? "s" : ""} type` : ""}.`, { duree: 4000 });
  else statut("Le catalogue est déjà entièrement présent.");
}

/* Les fiches du catalogue que le coach n'a pas touchées prennent la
   version du catalogue quand elle change ; celles qu'il a retouchées
   restent les siennes (voir core/empreinte.js). La nouvelle version
   garde la date de création et les collections de l'ancienne, et
   porte une date de modification neuve pour que la synchro la
   transmette. Rend le nombre de fiches remplacées. */
function suivreCatalogue({ toujours = false } = {}) {
  const base = exercicesDeBase();
  const sig = signature(base);
  const retenues = Storage.lire("catalogue_empreintes", null);
  if (!toujours && retenues && Storage.lire("catalogue_signature", "") === sig) return 0;
  const presents = new Map(Store.exercices.tous().map((e) => [e.id, e]));
  const { remplacer, suivi } = misesAJour(base, presents, retenues || {}, EMPREINTES_ANCIENNES);
  const maintenant = Date.now();
  const fiches = remplacer.map((neuve) => {
    const ici = presents.get(neuve.id);
    const f = { ...neuve, cree: ici.cree, modifie: maintenant };
    if (ici.collections) f.collections = ici.collections;
    return f;
  });
  const n = fiches.length ? Store.exercices.installer(fiches, { mettreAJour: true }).misAJour : 0;
  Storage.ecrire("catalogue_empreintes", suivi);
  Storage.ecrire("catalogue_signature", sig);
  return n;
}

function router() {
  // Le montage d'un écran est un remplacement brutal du contenu de
  // <main>. Enveloppé dans une transition de vue, il devient un fondu ;
  // sans elle, c'est exactement le comportement d'avant.
  transition(monter);
}

function monter() {
  // un second « # » désigne une ancre dans l'écran (#/seance/x/bilan)
  const [h, requete = ""] = location.hash.replace(/^#\/?/, "").split("#")[0].split("?");
  const [nom, id, action] = h.split("/");
  if (ecran && ecran.detruire) ecran.detruire();
  ecran = null;
  // revenir à un écran déjà traversé reprend où l'on en était ; un
  // écran neuf part du haut (sauf ancre interne : #/seance/x#bilan)
  const reprise = Navigation.arriver(location.hash || "#/seances");

  /* L'accueil est « Séances », et non plus la bibliothèque : on ouvre
     Ardoise pour préparer ou mener sa prochaine séance, pas pour
     parcourir toute la bibliothèque. */
  let actif = "seances";
  if (nom === "exercices") {
    // « #/exercices?categorie=tir&groupe=…&usage=jamais » : un lien qui
    // promet « 4 tirs jamais faits » ouvre la bibliothèque déjà filtrée
    ecran = Exercices.afficher(main, new URLSearchParams(requete));
    actif = "exercices";
  } else if (nom === "exercice" && id) {
    ecran = Exercice.afficher(main, id, action);
    actif = "exercices";
  } else if (nom === "seances") {
    ecran = Seances.afficher(main);
    actif = "seances";
  } else if (nom === "seance" && id && action === "imprimer") {
    ecran = Impression.afficher(main, id);
    actif = "seances";
  } else if (nom === "seance" && id && action === "glace") {
    // l'ancienne ancre #bilan menait au bas du bord de glace ; le bilan
    // a maintenant son écran, et les liens d'avant continuent d'y mener
    if (location.hash.endsWith("#bilan")) {
      location.replace(`#/seance/${id}/bilan`);
      return;
    }
    ecran = Glace.afficher(main, id);
    actif = "seances";
  } else if (nom === "seance" && id && action === "bilan") {
    ecran = Bilan.afficher(main, id);
    actif = "seances";
  } else if (nom === "seance" && id) {
    ecran = Seance.afficher(main, id);
    actif = "seances";
  } else if (nom === "groupes") {
    ecran = Groupes.afficher(main);
    actif = "groupes";
  } else if (nom === "groupe" && id) {
    ecran = Groupe.afficher(main, id);
    actif = "groupes";
  } else ecran = Seances.afficher(main);

  document.querySelectorAll("#modes a").forEach((a) => a.classList.toggle("actif", a.dataset.ecran === actif));
  /* Le mode « Entraîner » masque la barre de l'appli : il lui faut donc
     un nom à lui, et non celui de la première partie de l'adresse, qui
     vaut « seance » aussi bien pour la préparation que pour le banc. */
  document.body.dataset.ecran = (nom === "seance" && action) || nom || "seances";
  if (!location.hash.includes("#", 1)) window.scrollTo(0, reprise || 0);
}

/* Le navigateur sait aussi restaurer le défilement d'une entrée
   d'historique, mais avant que l'écran ne soit remonté — donc sur
   l'ancien contenu. C'est la pile de Navigation qui s'en charge. */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

/* « ← … » vers l'écran d'où l'on vient : un pas en arrière dans
   l'historique, plutôt qu'une entrée de plus. */
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-retour]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  if (Navigation.estPrecedent(a.getAttribute("href"))) {
    e.preventDefault();
    history.back();
  }
});


/* ── Démarrage ─────────────────────────────────────────────────── */

Theme.brancher(document.getElementById("act-theme"));
brancherRecherche(document.getElementById("act-recherche"));

/* ── Ardoise comme application ─────────────────────────────────── */

const boutonInstaller = document.getElementById("act-installer");
/* L'entrée reste visible même là où le navigateur ne propose rien de
   lui-même — Safari, donc l'iPhone, donc l'appareil du bord de la
   glace. Il n'y a alors qu'un geste à décrire ; le taire reviendrait
   à réserver l'installation à ceux qui savaient déjà. */
const montrerInstaller = () => (boutonInstaller.hidden = Installation.autonome());
Installation.brancher({ auChangement: montrerInstaller });
montrerInstaller();

boutonInstaller.addEventListener("click", async () => {
  if (Installation.proposable()) {
    const issue = await Installation.proposer();
    if (issue === "accepted") statut("Ardoise est installée : elle s'ouvre depuis l'écran d'accueil, même sans réseau.", { duree: 6000 });
    return;
  }
  await choisir({
    titre: "Installer Ardoise",
    texte: `${Installation.gesteManuel()} Elle s'ouvrira alors sans barre d'adresse, et démarrera même sans réseau — ce qui est l'état normal d'une patinoire.`,
    options: [{ id: "ok", libelle: "J'ai compris" }],
    annuler: "",
  });
});

/* Le compte est facultatif : sans lui, rien de ce qui suit ne
   s'exécute et l'appli est exactement celle d'avant. */
brancherCompte({
  bouton: document.getElementById("act-compte"),
  indicateur: document.getElementById("etat-synchro"),
  entree: document.getElementById("entree-compte"),
});

if (!Storage.lire("initialise", false)) {
  installerCatalogue(true);
  Storage.ecrire("initialise", true);
  Storage.ecrire("catalogue_livre", exercicesDeBase().length);
} else {
  // les fiches ajoutées au catalogue depuis la dernière visite
  const { nouveaux, livre } = nouveautesDuCatalogue(
    exercicesDeBase(),
    new Set(Store.exercices.tous().map((e) => e.id)),
    Storage.lire("catalogue_livre", null),
  );
  const n = nouveaux.length ? Store.exercices.installer(nouveaux).ajoutes : 0;
  Storage.ecrire("catalogue_livre", livre);
  // et les corrections apportées aux fiches qu'il n'a pas retouchées
  const m = suivreCatalogue();
  const dits = [
    n && `${n} exercice${n > 1 ? "s" : ""} de plus dans la bibliothèque`,
    m && `${m} fiche${m > 1 ? "s" : ""} du catalogue mise${m > 1 ? "s" : ""} à jour`,
  ].filter(Boolean);
  if (dits.length) statut(`${dits.join(", ")}.`, { duree: 5000 });
}
// les séances d'avant les groupes portaient un nom en texte libre
Store.rattacherGroupes();

/* Le menu se referme dès qu'on y a choisi quelque chose, et au clic
   dehors ou sur Échap : un <details> ouvert qui reste ouvert donne
   l'impression que le clic n'a pas été pris. */
const menuSysteme = document.getElementById("menu-systeme");
const fermerMenu = () => (menuSysteme.open = false);
menuSysteme.addEventListener("click", (e) => {
  if (e.target.closest(".menu-liste button")) fermerMenu();
});
document.addEventListener("click", (e) => {
  if (menuSysteme.open && !menuSysteme.contains(e.target)) fermerMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuSysteme.open) fermerMenu();
});
/* Même règle pour tous les autres menus « ⋯ » et « Exporter » : il y
   en a un par bloc du déroulé, et un menu resté ouvert à côté de celui
   qu'on ouvre ressemble à un clic perdu. */
document.addEventListener("click", (e) => {
  for (const d of document.querySelectorAll("details.menu[open]")) if (!d.contains(e.target)) d.open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  for (const d of document.querySelectorAll("details.menu[open]")) d.open = false;
});

/* Tous les menus déroulants (le système, « Exporter », « Autres
   actions »…) s'ancrent par défaut à droite de leur bouton. Sur un
   écran étroit, ce bouton se replie parfois en tête de ligne, près
   du bord gauche : ancré à droite, le panneau partirait alors hors
   de l'écran plutôt que de s'ouvrir vers l'intérieur. On le bascule
   du côté qui reste visible, au moment où il s'ouvre. */
document.addEventListener(
  "toggle",
  (e) => {
    const details = e.target;
    if (!(details instanceof HTMLDetailsElement) || !details.classList.contains("menu") || !details.open) return;
    const liste = details.querySelector(":scope > .menu-liste");
    if (!liste) return;
    liste.style.left = "";
    liste.style.right = "";
    if (liste.getBoundingClientRect().left < 8) {
      liste.style.left = "0";
      liste.style.right = "auto";
    }
  },
  true,
);

document.getElementById("act-exporter").addEventListener("click", () => Archive.exporter());
const fichier = document.getElementById("fichier-archive");
document.getElementById("act-importer").addEventListener("click", () => fichier.click());
fichier.addEventListener("change", async () => {
  const f = fichier.files[0];
  fichier.value = "";
  if (!f) return;
  // « OK pour remplacer, Annuler pour fusionner » : une confirmation qui
  // demande de choisir entre deux actions par oui et non se lit à
  // l'envers une fois sur deux. Deux boutons nommés, donc.
  const mode = await choisir({
    titre: "Importer ce fichier",
    options: [
      { id: "fusion", libelle: "Fusionner", detail: "ajoute ce qui manque et met à jour ce qui est plus récent — vos données restent" },
      { id: "remplacer", libelle: "Remplacer tout", detail: "efface vos exercices, séances et groupes, et met ceux du fichier à la place" },
    ],
  });
  if (!mode) return;
  try {
    const r = await Archive.importer(f, mode);
    const bilan = (c, mot) => `${c.ajoutes} ${mot}${c.ajoutes > 1 ? "s" : ""} ajouté${c.ajoutes > 1 ? "s" : ""}${c.misAJour ? `, ${c.misAJour} mis à jour` : ""}`;
    statut(`Import terminé : ${bilan(r.exercices, "exercice")} ; ${bilan(r.seances, "séance")}.`, { duree: 5000 });
    router();
  } catch (e) {
    statut(e.message, { duree: 6000 });
  }
});
document.getElementById("act-catalogue").addEventListener("click", () => installerCatalogue());
/* Le seul geste qui garde une confirmation explicite : il est global,
   il n'a pas d'objet à ramener, et un « Annuler » de cinq secondes ne
   protège pas d'une saison entière perdue. On propose d'exporter
   d'abord, dans le même dialogue. */
document.getElementById("act-vider").addEventListener("click", async () => {
  const quoi = Store.tout();
  const choix = await choisir({
    titre: "Tout effacer de ce navigateur ?",
    options: [
      { id: "exporter", libelle: "Exporter d'abord", detail: `télécharge vos ${quoi.exercices.length} exercices, ${quoi.seances.length} séances et ${quoi.groupes.length} groupes, puis revient ici` },
      { id: "effacer", libelle: "Effacer maintenant", detail: "sans retour possible" },
    ],
  });
  if (choix === "exporter") {
    Archive.exporter();
    statut("Données exportées. Relancez « Tout effacer » si vous voulez toujours effacer.", { duree: 6000 });
    return;
  }
  if (choix !== "effacer") return;
  Store.vider();
  statut("Tout est vide. « Réinstaller le catalogue » remet les exercices fournis.", { duree: 5000 });
  location.hash = "#/exercices";
});

/* Les en-têtes de rayon de la bibliothèque collent SOUS la barre, dont
   la hauteur change quand elle se replie sur un téléphone. On la mesure
   plutôt que de l'écrire en dur, où elle se démentirait au premier
   changement de libellé.

   Même raison en bas : sur téléphone, la barre entière descend et
   devient une barre d'onglets posée au-dessus de l'encoche. Le
   contenu doit pouvoir finir de défiler par-dessus, et le mot de
   l'appli se poser au-dessus d'elle. Sa hauteur dépend de la police,
   de l'encoche et du zoom du système — donc elle se mesure, elle ne
   s'écrit pas. Et le haut de l'écran n'appartient alors plus à
   l'appli : --haut-barre tombe à zéro, et les en-têtes de rayon
   collent au bord. */
const barre = document.querySelector(".barre");
function mesurerLaBarre() {
  const style = document.documentElement.style;
  const haut = Math.round(barre.getBoundingClientRect().height);
  /* La MÊME barre est collée en haut sur PC et fixée en bas sur
     téléphone. On ne devine pas laquelle des deux d'après la largeur
     de la fenêtre — ce serait recopier le point de bascule de la
     feuille de style, et les deux se démentiraient au premier
     changement : on demande au navigateur où elle a atterri. */
  const enBas = getComputedStyle(barre).position === "fixed";
  style.setProperty("--haut-barre", enBas ? "0px" : `${haut}px`);
  style.setProperty("--bas-barre", enBas ? `${haut}px` : "0px");
}
mesurerLaBarre();
if (window.ResizeObserver) new ResizeObserver(mesurerLaBarre).observe(barre);
else window.addEventListener("resize", mesurerLaBarre);

window.addEventListener("hashchange", router);
router();

/* ── La première ouverture de l'application installée ──────────────
   Une application posée sur l'écran d'accueil peut recevoir son
   PROPRE rangement, distinct de celui du navigateur — c'est le cas
   sur iPhone. Le coach qui avait sa saison dans Safari ouvre alors
   une Ardoise vide et croit l'avoir perdue. On ne le laisse pas
   deviner, et on ne l'alarme pas non plus là où les données ont bien
   suivi : on ne dit quelque chose que s'il n'y a effectivement rien à
   travailler, et on dit « si », parce qu'on ne sait pas. */
async function accueillirLInstallation() {
  if (!Installation.autonome() || Storage.lire("installation_vue", false)) return;
  Storage.ecrire("installation_vue", true);
  const { seances, groupes } = Store.tout();
  // les séances du catalogue sont fournies : elles ne prouvent rien
  const siennes = seances.filter((se) => !String(se.id).startsWith("cat_"));
  if (groupes.length || siennes.length) return;
  const choix = await choisir({
    titre: "Ardoise est installée",
    texte: "Cette application a son propre rangement. Si vous aviez déjà des séances dans le navigateur, elles ne sont pas ici — voici comment les récupérer.",
    options: [
      { id: "connecter", libelle: "Se connecter", detail: "retrouve vos exercices, séances et groupes depuis votre espace" },
      { id: "importer", libelle: "Importer un fichier", detail: "le fichier JSON d'un « Exporter mes données »" },
      { id: "neuf", libelle: "Partir d'ici", detail: "la bibliothèque fournie est déjà en place" },
    ],
    annuler: "", // « Partir d'ici » EST le refus : deux mots pour le même geste
  });
  if (choix === "importer") fichier.click();
  else if (choix === "connecter") document.getElementById("entree-compte").click();
}
accueillirLInstallation();
