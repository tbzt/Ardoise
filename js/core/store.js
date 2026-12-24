/* Store — la vérité de l'appli : les exercices et les séances.
   Deux collections en mémoire, recopiées dans Storage à chaque
   écriture, et un signal « ça a changé » pour les écrans. */
import { Storage } from "./storage.js";
import { nouvelId } from "./ids.js";
import { aujourdhuiIso, sansAccents } from "./dom.js";
import { CORRESPONDANCE } from "../data/correspondance.js";

/* Les trois collections sont assainies à la lecture : une donnée
   revenue amputée de la synchro se répare à la première ouverture,
   sans que le coach ait à réimporter quoi que ce soit. */
let exercices = [];
let seances = [];
let groupes = [];
const abonnes = new Set();

function notifier(quoi) {
  for (const f of abonnes) f(quoi);
}

function persisterExercices() {
  Storage.ecrire("exercices", exercices);
  notifier("exercices");
}
function persisterSeances() {
  Storage.ecrire("seances", seances);
  notifier("seances");
}
function persisterGroupes() {
  Storage.ecrire("groupes", groupes);
  notifier("groupes");
}


/* Un exercice vide, complet : chaque champ existe, même vide, pour que
   les écrans n'aient jamais à tester l'absence. */
export function exerciceVierge() {
  return {
    id: nouvelId("ex"),
    nom: "",
    categorie: "patinage",
    niveau: "debutant",
    duree: 10,
    objectif: "",
    description: "",
    points_cles: [],
    corrections: [],
    techniques: [],
    forme: "",
    materiel: "",
    variantes: "",
    schema: { vue: "entiere", objets: [] },
    cree: Date.now(),
    modifie: Date.now(),
  };
}

/* La durée de glace d'une séance sans groupe. Avec un groupe, c'est
   la sienne qui vaut : un créneau ne change pas d'une semaine sur
   l'autre, et la retaper à chaque fois est une corvée qui finit par
   se tromper. */
export const GLACE_PAR_DEFAUT = 60;

export function seanceVierge() {
  return {
    id: nouvelId("se"),
    titre: "",
    date: aujourdhuiIso(),
    heure: "",
    groupe: "",
    groupeId: null,
    lieu: "",
    duree_glace: GLACE_PAR_DEFAUT,
    objectif: "",
    notes: "",
    blocs: [],
    bilan: null,
    cree: Date.now(),
    modifie: Date.now(),
  };
}

/* Un groupe (une équipe, une section) : c'est par lui qu'on garde
   l'historique — ce qu'on a déjà fait ensemble, comment ça s'est passé. */
export function groupeVierge() {
  return {
    id: nouvelId("gr"),
    nom: "",
    niveau: "debutant",
    description: "",
    // le créneau du groupe : repris par toutes ses séances
    duree_glace: GLACE_PAR_DEFAUT,
    cycles: [],
    cree: Date.now(),
    modifie: Date.now(),
  };
}

/* Un cycle : quelques semaines avec un thème, des catégories à
   pousser et des techniques à viser. Le brouillon s'y cale. */
export function cycleVierge() {
  return { id: nouvelId("cy"), nom: "", debut: "", fin: "", categories: [], techniques: [], note: "" };
}

/* Le bilan d'une séance, rempli après coup. Par bloc : fait ou non,
   une note à trois crans (1 à revoir, 2 correct, 3 bien) et un mot.
   Global : présents, une note sur cinq, et ce qu'il faut retenir. */
export function bilanVierge() {
  return { fait: false, date: null, presents: null, note: null, retenir: "", blocs: {} };
}

/* Un bloc de séance : soit un exercice de la bibliothèque (exerciceId
   renseigné, titre recopié pour survivre à sa suppression), soit un
   bloc libre (pause, échauffement hors glace, mot du coach). */
/* ── Ce qui entre dans le Store est COMPLET ──────────────────────

   Une base Realtime ne stocke ni tableau vide ni `null` : une séance
   au déroulé vide part avec `blocs: []` et revient SANS `blocs`, et un
   tableau à trous revient en objet indexé par ses positions. La séance
   est alors amputée — et `se.blocs.length`, que font les écrans, lève
   une TypeError qui emporte le rendu de TOUT l'écran Séances. Le coach
   voit une page blanche et croit avoir perdu son groupe et sa séance,
   alors que tout est sagement dans le stockage.

   La vérité se répare donc ICI, à l'entrée, et non par un « || [] »
   semé dans chaque écran — un seul oubli et la page blanche revient.
   Trois portes, toutes couvertes : le chargement, l'enregistrement et
   l'installation (import, catalogue, synchro). */

function enTableau(v) {
  if (Array.isArray(v)) return v;
  // un tableau à trous revient d'une base Realtime en objet indexé
  if (v && typeof v === "object") return Object.values(v);
  return [];
}

/* Combien de champs ont dû être reconstruits. Sert à savoir s'il faut
   réécrire le stockage au démarrage : une donnée revenue amputée se
   répare alors une fois pour toutes, et l'export suivant est propre. */
let reparations = 0;

function saine(objet, vierge, tableaux) {
  if (!objet || typeof objet !== "object") return null;
  const v = vierge();
  const sortie = { ...v, ...objet, id: objet.id || v.id };
  for (const cle of tableaux) {
    if (!Array.isArray(objet[cle])) reparations++;
    sortie[cle] = enTableau(objet[cle]);
  }
  return sortie;
}

const DATES_DES_TYPES = { cat_seance_type: "2026-09-22", cat_seance_premiere_glace: "2026-09-15" };
const NOTE_MACHINE = "Brouillon proposé d'après l'historique du groupe. « Autre proposition » dans le déroulé en fait une autre.";

export function seanceSaine(se) {
  const s = saine(se, seanceVierge, ["blocs"]);
  if (!s) return null;
  s.blocs = s.blocs.map((b) => {
    const c = { ...b, id: b.id || nouvelId("bl") };
    // les étapes jouées (voir core/etapes.js) : le champ n'existe que
    // s'il porte quelque chose
    if ("etapes" in c) {
      const ns = [...new Set(enTableau(c.etapes).map(Number).filter((n) => Number.isInteger(n) && n > 0))].sort((x, y) => x - y);
      if (ns.length) c.etapes = ns;
      else delete c.etapes;
    }
    return c;
  });
  s.bilan = se && se.bilan ? se.bilan : null;
  // Les deux séances types du catalogue sont des MODÈLES. Datées de
  // septembre, elles passaient pour des séances faites et réclamaient
  // un bilan ; pire, leur nom de groupe en texte (« Adultes débutants »)
  // les faisait rattacher au démarrage à un groupe de ce nom, créé au
  // besoin, dont elles faussaient l'historique et les propositions.
  // On ne les marque qu'une fois, et seulement si personne ne s'en est
  // servi comme d'une vraie séance : un bilan, ou une autre date que
  // celle du catalogue. Le groupe ne compte pas — c'est le démarrage
  // qui l'a mis, pas le coach. Le champ n'existe que là où il vaut
  // vrai, pour ne pas faire réécrire toutes les séances par la synchro.
  if (s.modele === undefined && DATES_DES_TYPES[s.id] === s.date && !(s.bilan && s.bilan.fait)) {
    s.modele = true;
    reparations++;
  }
  if (!s.modele) delete s.modele;
  // « Proposer une séance » écrivait ce mode d'emploi dans les notes,
  // qui se relisent au bord de la glace. Mot pour mot, donc sans
  // risque de prendre une phrase du coach.
  if (s.notes === NOTE_MACHINE) {
    s.notes = "";
    reparations++;
  }
  return s;
}

export function groupeSain(g) {
  return saine(g, groupeVierge, ["cycles"]);
}

export function exerciceSain(ex) {
  const e = saine(ex, exerciceVierge, ["points_cles", "corrections", "techniques"]);
  if (!e) return null;
  e.schema = e.schema && typeof e.schema === "object" ? e.schema : { vue: "entiere", objets: [] };
  e.schema.objets = enTableau(e.schema.objets);
  // les phases suivantes (voir phasesDe dans patinoire.js) : écrites
  // seulement s'il y en a, et chacune avec un tableau d'objets
  if ("suite" in e.schema) {
    const suite = enTableau(e.schema.suite)
      .filter((p) => p && typeof p === "object")
      .map((p) => {
        const q = { objets: enTableau(p.objets) };
        // la vue de cette phase, quand elle n'est pas celle du schéma
        if (typeof p.vue === "string" && p.vue && p.vue !== e.schema.vue) q.vue = p.vue;
        if (typeof p.nom === "string" && p.nom.trim()) q.nom = p.nom.trim();
        return q;
      });
    if (suite.length) e.schema.suite = suite;
    else delete e.schema.suite;
  }
  if ("nomPhase" in e.schema && (!e.schema.suite || typeof e.schema.nomPhase !== "string" || !e.schema.nomPhase.trim())) delete e.schema.nomPhase;
  // Les collections du coach (« Mes classiques », « Pour les ados »).
  // Le champ n'existe que s'il porte quelque chose : l'ajouter vide à
  // chaque exercice changerait l'empreinte de tout le catalogue et la synchro les
  // réécrirait tous — et Firebase ne garde de toute façon pas un
  // tableau vide.
  if ("collections" in e) {
    const propres = [...new Set(enTableau(e.collections).filter((c) => typeof c === "string" && c.trim()).map((c) => c.trim()))];
    if (propres.length) e.collections = propres;
    else delete e.collections;
  }
  return e;
}

/* Le 24 décembre 2026, les séances types ont dit leurs étapes dans la
   consigne (« Étapes 1, 2. »), faute de champ. On les y reprend, à
   l'entrée seulement : à l'enregistrement, ce serait sous les doigts du
   coach qui tape. */
const ETAPES_EN_NOTE = /^Étapes? (\d+(?:, \d+)*)\.(?: |$)/;

function etapesHorsNote(se) {
  for (const b of se.blocs) {
    const m = b.exerciceId && !b.etapes && ETAPES_EN_NOTE.exec(b.note || "");
    if (!m) continue;
    b.etapes = m[1].split(", ").map(Number);
    b.note = b.note.slice(m[0].length);
    reparations++;
  }
  return se;
}

function sainesSeances(l) {
  return enTableau(l).map(seanceSaine).filter(Boolean).map(etapesHorsNote);
}
function sainsGroupes(l) {
  return enTableau(l).map(groupeSain).filter(Boolean);
}
function sainsExercices(l) {
  return enTableau(l).map(exerciceSain).filter(Boolean);
}

// les collections ne sont peuplées qu'une fois les réparateurs connus
exercices = sainsExercices(Storage.lire("exercices", []));
seances = sainesSeances(Storage.lire("seances", []));
groupes = sainsGroupes(Storage.lire("groupes", []));

/* Si quelque chose a dû être reconstruit à la lecture, on réécrit : la
   réparation devient durable, et le prochain export ne reporte pas
   l'infirmité. Rien à faire pour le coach, aucun réimport à demander. */
if (reparations) {
  persisterExercices();
  persisterSeances();
  persisterGroupes();
}

export function blocDepuisExercice(ex) {
  return { id: nouvelId("bl"), exerciceId: ex.id, titre: ex.nom, duree: ex.duree || 5, note: "" };
}
export function blocLibre(titre = "", duree = 5) {
  return { id: nouvelId("bl"), exerciceId: null, titre, duree, note: "" };
}

/* Une pause occupe du temps de glace, mais il n'y a rien à y juger :
   « Pause eau — à revoir » ne veut rien dire, et la ligne encombrait un
   bilan qu'on remplit debout, en deux minutes, avec des gants.

   On la reconnaît à son intitulé plutôt qu'à un champ de type : un bloc
   libre n'a que son titre, et une pause écrite l'an dernier n'aurait
   pas eu le champ. Rien à migrer, donc, et les séances déjà bilanées se
   corrigent toutes seules. Un bloc rattaché à un exercice n'est jamais
   une pause, quel que soit son nom. */
const MOTS_PAUSE = /(^|\W)(pause|eau|boire|hydrat|recup|repos|souffler|gourde)/;

export function estPause(b) {
  return !!b && !b.exerciceId && MOTS_PAUSE.test(sansAccents(b.titre || ""));
}

export const Store = {
  abonner(f) {
    abonnes.add(f);
    return () => abonnes.delete(f);
  },

  exercices: {
    tous() {
      return exercices.slice();
    },
    /* L'exercice que désigne cet identifiant aujourd'hui. Une séance
       d'avant décembre 2026 nomme une fiche de l'ancien catalogue : si
       elle n'est plus là, c'est l'exercice qui la reprend. La fiche
       gardée par le coach, elle, passe toujours d'abord. */
    get(id) {
      return this.exact(id) || this.exact((CORRESPONDANCE[id] || [])[0]);
    },
    /* Cette fiche-là, et aucune autre : pour la synchro, qui compare
       des fiches, et pour savoir si l'une existe encore. */
    exact(id) {
      return (id && exercices.find((e) => e.id === id)) || null;
    },
    /* L'identifiant à comparer : deux blocs qui désignent le même
       exercice, l'un sous son ancien nom, sont le même exercice. */
    idActuel(id) {
      const ex = this.get(id);
      return ex ? ex.id : id;
    },
    /* L'étape (à partir de 0) que l'ancienne fiche est devenue dans
       l'exercice qui la reprend : c'est elle qu'on ouvre d'abord. */
    etapeDe(id) {
      if (this.exact(id)) return 0;
      return Math.max(0, ((CORRESPONDANCE[id] || [])[1] || 1) - 1);
    },
    sauver(ex) {
      ex.modifie = Date.now();
      const i = exercices.findIndex((e) => e.id === ex.id);
      if (i < 0) exercices.push(ex);
      else exercices[i] = ex;
      persisterExercices();
      return ex;
    },
    creer(base = {}) {
      return this.sauver({ ...exerciceVierge(), ...base });
    },
    dupliquer(id) {
      const src = this.get(id);
      if (!src) return null;
      const copie = JSON.parse(JSON.stringify(src));
      copie.id = nouvelId("ex");
      copie.nom = src.nom ? `${src.nom} (copie)` : "";
      copie.cree = Date.now();
      return this.sauver(copie);
    },
    supprimer(id) {
      this.retirer([id]);
    },
    retirer(ids) {
      const partis = new Set(ids);
      exercices = exercices.filter((e) => !partis.has(e.id));
      persisterExercices();
    },
    /* Les noms de collection en usage, dans l'ordre alphabétique. Une
       collection n'existe que par ses exercices : retirer le dernier la
       fait disparaître, il n'y a rien d'autre à ranger. */
    collections() {
      const noms = new Set();
      for (const e of exercices) for (const c of e.collections || []) noms.add(c);
      return [...noms].sort((a, b) => a.localeCompare(b, "fr"));
    },
    ranger(id, collection, dedans = true) {
      const ex = this.get(id);
      const nom = String(collection || "").trim();
      if (!ex || !nom) return null;
      const avant = ex.collections || [];
      const apres = dedans ? [...new Set([...avant, nom])] : avant.filter((c) => c !== nom);
      if (apres.length) ex.collections = apres;
      else delete ex.collections;
      return this.sauver(ex);
    },
    /* Ajoute les exercices absents (par id). Avec `mettreAJour`, remplace
       aussi ceux dont la version importée est plus récente — c'est le cas
       d'un exercice exporté seul, retouché ailleurs, puis rapporté. */
    installer(liste, { mettreAJour = false } = {}) {
      let ajoutes = 0;
      let misAJour = 0;
      for (const ex of sainsExercices(liste)) {
        const i = exercices.findIndex((e) => e.id === ex.id);
        if (i < 0) {
          exercices.push(ex);
          ajoutes++;
        } else if (mettreAJour && (ex.modifie || 0) > (exercices[i].modifie || 0)) {
          exercices[i] = ex;
          misAJour++;
        }
      }
      if (ajoutes || misAJour) persisterExercices();
      return { ajoutes, misAJour };
    },
  },

  seances: {
    toutes() {
      return seances.slice();
    },
    get(id) {
      return seances.find((s) => s.id === id) || null;
    },
    sauver(se) {
      // réparé EN PLACE : l'écran qui a ouvert cette séance en tient la
      // référence et continue de la modifier ; lui en substituer une
      // copie ferait diverger les deux au premier geste suivant
      Object.assign(se, seanceSaine(se));
      se.modifie = Date.now();
      const i = seances.findIndex((s) => s.id === se.id);
      if (i < 0) seances.push(se);
      else seances[i] = se;
      persisterSeances();
      return se;
    },
    /* Créée depuis un groupe, une séance prend son créneau. C'est le
       seul endroit où la valeur par défaut se décide : partout
       ailleurs (brouillon, frise, dépassement) elle est déjà là. */
    creer(base = {}) {
      const g = base.groupeId ? Store.groupes.get(base.groupeId) : null;
      const glace = g && Number(g.duree_glace) > 0 ? { duree_glace: Number(g.duree_glace) } : {};
      return this.sauver({ ...seanceVierge(), ...glace, ...base });
    },
    dupliquer(id) {
      const src = this.get(id);
      if (!src) return null;
      const copie = JSON.parse(JSON.stringify(src));
      copie.id = nouvelId("se");
      copie.titre = src.titre ? `${src.titre} (copie)` : "";
      copie.date = aujourdhuiIso();
      copie.blocs.forEach((b) => (b.id = nouvelId("bl")));
      copie.cree = Date.now();
      return this.sauver(copie);
    },
    /* Une vraie séance à partir d'un modèle : même déroulé, mêmes
       notes, mais datée d'aujourd'hui, sans bilan, et le modèle reste
       intact pour la fois suivante. */
    /* Un modèle tiré d'une séance : sans date, sans groupe (il n'est à
       personne en particulier, et reste dans l'espace de son auteur),
       sans bilan. `blocs` en restreint le contenu — les blocs
       cadenassés d'un échauffement qu'on refait chaque semaine, par
       exemple : un modèle de trois blocs est ce qu'ailleurs on
       appellerait une « séquence », et s'insère dans un déroulé. */
    enModele(id, { titre, blocs } = {}) {
      const src = this.get(id);
      if (!src) return null;
      const copie = JSON.parse(JSON.stringify(src));
      copie.id = nouvelId("se");
      copie.modele = true;
      copie.titre = titre || src.titre || "Modèle";
      copie.date = "";
      copie.heure = "";
      copie.groupeId = null;
      copie.groupe = "";
      copie.bilan = null;
      copie.blocs = (blocs || copie.blocs).map((b) => {
        const c = { ...JSON.parse(JSON.stringify(b)), id: nouvelId("bl") };
        delete c.verrou;
        return c;
      });
      copie.cree = Date.now();
      return this.sauver(copie);
    },
    depuisModele(id, base = {}) {
      const src = this.get(id);
      if (!src) return null;
      const copie = JSON.parse(JSON.stringify(src));
      delete copie.modele;
      copie.id = nouvelId("se");
      copie.date = aujourdhuiIso();
      copie.bilan = null;
      copie.blocs.forEach((b) => (b.id = nouvelId("bl")));
      copie.cree = Date.now();
      return this.creer({ ...copie, ...base });
    },
    supprimer(id) {
      seances = seances.filter((s) => s.id !== id);
      persisterSeances();
    },
    installer(liste, { mettreAJour = false } = {}) {
      let ajoutes = 0;
      let misAJour = 0;
      for (const se of sainesSeances(liste)) {
        const i = seances.findIndex((s) => s.id === se.id);
        if (i < 0) {
          seances.push(se);
          ajoutes++;
        } else if (mettreAJour && (se.modifie || 0) > (seances[i].modifie || 0)) {
          seances[i] = se;
          misAJour++;
        }
      }
      if (ajoutes || misAJour) persisterSeances();
      return { ajoutes, misAJour };
    },
  },

  groupes: {
    tous() {
      return groupes.slice().sort((a, b) => (a.nom || "").localeCompare(b.nom || "", "fr"));
    },
    get(id) {
      return groupes.find((g) => g.id === id) || null;
    },
    parNom(nom) {
      const n = (nom || "").trim().toLowerCase();
      return n ? groupes.find((g) => (g.nom || "").trim().toLowerCase() === n) || null : null;
    },
    sauver(g) {
      Object.assign(g, groupeSain(g));
      g.modifie = Date.now();
      const i = groupes.findIndex((x) => x.id === g.id);
      if (i < 0) groupes.push(g);
      else groupes[i] = g;
      persisterGroupes();
      return g;
    },
    creer(base = {}) {
      return this.sauver({ ...groupeVierge(), ...base });
    },
    /* Supprimer un groupe détache ses séances, il ne les efface pas. */
    supprimer(id) {
      groupes = groupes.filter((g) => g.id !== id);
      let touche = false;
      for (const se of seances) {
        if (se.groupeId === id) {
          se.groupeId = null;
          touche = true;
        }
      }
      if (touche) Storage.ecrire("seances", seances);
      persisterGroupes();
    },
    installer(liste, { mettreAJour = false } = {}) {
      let ajoutes = 0;
      let misAJour = 0;
      for (const g of sainsGroupes(liste)) {
        const i = groupes.findIndex((x) => x.id === g.id);
        if (i < 0) {
          groupes.push(g);
          ajoutes++;
        } else if (mettreAJour && (g.modifie || 0) > (groupes[i].modifie || 0)) {
          groupes[i] = g;
          misAJour++;
        }
      }
      if (ajoutes || misAJour) persisterGroupes();
      return { ajoutes, misAJour };
    },
  },

  /* Les séances qui ont encore un nom de groupe en texte libre (avant
     l'existence des groupes) sont rattachées à un groupe du même nom,
     créé au besoin. Idempotent : on peut l'appeler à chaque démarrage. */
  rattacherGroupes() {
    let n = 0;
    for (const se of seances) {
      if (se.modele) continue; // un modèle n'appartient à aucun groupe
      if (se.groupeId && this.groupes.get(se.groupeId)) continue;
      const nom = (se.groupe || "").trim();
      if (!nom) continue;
      let g = this.groupes.parNom(nom);
      if (!g) g = this.groupes.creer({ nom });
      se.groupeId = g.id;
      n++;
    }
    if (n) Storage.ecrire("seances", seances);
    return n;
  },

  /* Durée totale d'une séance, en minutes. */
  dureeSeance(se) {
    return (se.blocs || []).reduce((t, b) => t + (Number(b.duree) || 0), 0);
  },

  tout() {
    return { exercices: exercices.slice(), seances: seances.slice(), groupes: groupes.slice() };
  },

  remplacerTout({ exercices: ex = [], seances: se = [], groupes: gr = [] }) {
    exercices = ex;
    seances = se;
    groupes = gr;
    Storage.ecrire("exercices", exercices);
    Storage.ecrire("seances", seances);
    Storage.ecrire("groupes", groupes);
    notifier("tout");
  },

  vider() {
    this.remplacerTout({ exercices: [], seances: [], groupes: [] });
  },
};
