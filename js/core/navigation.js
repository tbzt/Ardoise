/* Navigation — d'où l'on vient, et où l'on en était.

   Deux manques que tout le monde sent sans les nommer. Le retour était
   écrit en dur : une fiche ouverte depuis la séance qu'on prépare
   ramenait à « ← Bibliothèque », une séance ouverte depuis son groupe
   ramenait à « ← Séances ». Et chaque changement d'écran remontait en
   haut de page : revenir à la bibliothèque après avoir lu une fiche
   faisait perdre l'endroit où l'on cherchait.

   On garde donc la pile des écrans traversés, et pour chacun la hauteur
   où l'on était. Revenir à l'écran précédent — par le retour ou par le
   bouton du navigateur — retrouve sa position. Rouvrir un écran visité
   plus tôt par un autre chemin (un onglet, un lien) est une nouvelle
   visite : elle part du haut et s'empile, sinon on perdrait le chemin
   réel (groupe → séance devenait bibliothèque → séance, parce que la
   séance avait été vue une heure avant). La pile vit en mémoire : après
   un rechargement, les retours reprennent leur destination par défaut,
   ce qui est exactement le comportement d'avant.

   Les écrans récemment ouverts (séances, exercices, groupes), eux, se
   gardent d'une visite à l'autre : c'est ce que la palette ⌘K propose
   avant même qu'on tape. */
import { Storage } from "./storage.js";
import { Store } from "./store.js";
import { formaterCourt } from "./analyse.js";
import { esc } from "./dom.js";

const pile = []; // [{ hash, y }]
const PROFONDEUR = 40;
const MAX_RECENTS = 8;

/* « #/seance/abc/glace?x=1 » → { nom: "seance", id: "abc", action: "glace" } */
export function lireRoute(hash) {
  const [h] = String(hash || "").replace(/^#\/?/, "").split("#")[0].split("?");
  const [nom = "", id = "", action = ""] = h.split("/");
  return { nom, id, action };
}

/* Ce qu'un écran s'appelle quand on y retourne : court, et le nom de la
   chose plutôt que celui de la catégorie (« ← Ados mercredi » plutôt
   que « ← Groupe »). */
export function nomDeRoute(hash) {
  const { nom, id, action } = lireRoute(hash);
  if (nom === "exercices") return "Bibliothèque";
  if (nom === "seances" || !nom) return "Séances";
  if (nom === "groupes") return "Groupes";
  if (nom === "groupe") {
    const g = Store.groupes.get(id);
    return g ? g.nom || "Groupe sans nom" : "Groupe";
  }
  if (nom === "exercice") {
    const ex = Store.exercices.get(id);
    return ex ? ex.nom || "Exercice" : "Exercice";
  }
  if (nom === "seance") {
    if (action === "glace") return "Bord de glace";
    if (action === "bilan") return "Bilan";
    if (action === "imprimer") return "Feuille imprimée";
    const s = Store.seances.get(id);
    if (!s) return "Séance";
    return s.titre || (s.date ? `Séance du ${formaterCourt(s.date)}` : "Séance");
  }
  return "Retour";
}

export const Navigation = {
  /* Appelé par le routeur avant de monter un écran. Renvoie la hauteur
     où reprendre si l'on revient à un écran déjà dans la pile, sinon
     null (on part du haut). */
  arriver(hash) {
    const n = pile.length;
    if (n && pile[n - 1].hash === hash) return window.scrollY; // le même écran, repeint
    if (n) pile[n - 1].y = window.scrollY;
    if (n >= 2 && pile[n - 2].hash === hash) {
      pile.pop();
      return pile[n - 2].y;
    }
    pile.push({ hash, y: 0 });
    if (pile.length > PROFONDEUR) pile.shift();
    noterRecent(hash);
    return null;
  },

  /* L'écran d'où l'on vient, en sautant les autres vues de la même
     chose : quitter le bord de glace pour la préparation de la même
     séance, puis revenir, ne doit pas proposer « ← Bord de glace ». */
  provenance() {
    const ici = lireRoute(pile.length ? pile[pile.length - 1].hash : location.hash);
    for (let k = pile.length - 2; k >= 0; k--) {
      const r = lireRoute(pile[k].hash);
      if (r.id && r.id === ici.id && r.nom === ici.nom) continue;
      // l'éditeur d'un exercice n'est pas une destination de retour
      if (r.action === "modifier") continue;
      return { hash: pile[k].hash, direct: k === pile.length - 2 };
    }
    return null;
  },

  /* Le lien « ← … » d'un écran : vers d'où l'on vient si on le sait,
     sinon vers la destination par défaut. `accepte` filtre les
     provenances qui ont un sens pour cet écran. */
  lienRetour(defaut, libelleDefaut, accepte = () => true) {
    const p = this.provenance();
    const hash = p && accepte(lireRoute(p.hash)) ? p.hash : defaut;
    const libelle = hash === defaut ? libelleDefaut : nomDeRoute(hash);
    return `<a class="retour" href="${esc(hash)}" data-retour title="${esc(`Revenir à ${libelle}`)}">← ${esc(libelle)}</a>`;
  },

  /* Le clic sur un lien de retour qui mène à l'écran précédent recule
     dans l'historique du navigateur plutôt que d'y ajouter une entrée :
     le bouton « précédent » du téléphone reste cohérent. */
  estPrecedent(hash) {
    const p = this.provenance();
    return !!(p && p.direct && p.hash === hash);
  },

  recents() {
    return Storage.lire("recents", []);
  },
};

function noterRecent(hash) {
  const { nom, id, action } = lireRoute(hash);
  const type = { seance: "seance", exercice: "exercice", groupe: "groupe" }[nom];
  if (!type || !id || action === "modifier") return;
  const liste = Storage.lire("recents", []).filter((r) => !(r.type === type && r.id === id));
  liste.unshift({ type, id });
  Storage.ecrire("recents", liste.slice(0, MAX_RECENTS));
}
