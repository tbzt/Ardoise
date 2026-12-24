/* Progression — où en est un groupe dans chaque exercice à étapes.

   Rien n'est stocké ici, comme dans analyse.js : tout se relit dans les
   séances faites et leurs bilans. Le bilan note le BLOC, d'un toucher ;
   on en déduit ce que valent ses étapes :

   — bien : toutes sont acquises ;
   — correct : on est passé à la suivante, la dernière reste à refaire ;
   — à revoir : aucune n'est acquise ;
   — sans note : elles ont été jouées, on n'en sait pas plus.

   Le coach peut préciser étape par étape (`bilan.blocs[id].etapes`,
   { e1: true, e2: false }), et ce qu'il précise l'emporte. */

import { Store, blocDepuisExercice } from "./store.js";
import { etapesDe, etapesDuBloc, choisirEtapes, minutesDesEtapes } from "./etapes.js";
import { blocsFaits, seancesFaites } from "./analyse.js";
import { CORRESPONDANCE } from "../data/correspondance.js";

const REFONTE = "2026-12-24";

/* Une étape à ajouter doit avoir les trois quarts de son temps ; une
   étape qui n'en a plus la moitié s'en va. */
export const tientEncore = (temps, sans, etape) => temps >= sans + etape.minutes / 2;
export const tientEnPlus = (temps, avec, etape) => temps >= avec + etape.minutes * 0.75;

/* Les étapes que ce bloc a vraiment jouées, ou aucune si on ne le sait
   pas : on ne crédite pas un groupe d'étapes devinées. */
export function etapesJouees(se, b, ex) {
  const toutes = etapesDe(ex);
  if (!toutes.length) return [];
  const choisies = etapesDuBloc(b, ex);
  if (choisies) return choisies;
  // une ancienne fiche dont l'étape ne se laisse pas désigner ; ou le
  // même identifiant, joué avant que l'exercice n'ait des étapes
  if (!b.etapes && CORRESPONDANCE[b.exerciceId] && (!Store.exercices.exact(b.exerciceId) || (se.date || "") < REFONTE)) {
    const n = CORRESPONDANCE[b.exerciceId][1];
    return n && n <= toutes.length ? [n] : [];
  }
  // « tout », en huit minutes pour vingt-deux : ce qui y tenait
  let n = 1;
  let temps = toutes[0].minutes;
  while (n < toutes.length && tientEncore(Number(b.duree) || 0, temps, toutes[n])) temps += toutes[n++].minutes;
  return toutes.slice(0, n).map((e) => e.n);
}

/* { numéro: "acquise" | "revoir" | "jouee" }, d'après une ligne de bilan. */
export function jugerEtapes(ns, r) {
  const out = {};
  ns.forEach((n, i) => {
    const dit = r && r.etapes && r.etapes[`e${n}`];
    if (typeof dit === "boolean") out[n] = dit ? "acquise" : "revoir";
    else if (!r || !r.note) out[n] = "jouee";
    else if (r.note === 1) out[n] = "revoir";
    else out[n] = r.note === 3 || i < ns.length - 1 ? "acquise" : "jouee";
  });
  return out;
}

/* Par exercice à étapes : ce que vaut chacune ({ etat, date }), et
   `reprise`, le numéro où continuer — null quand il ne reste rien.
   `seances` va de la plus ancienne à la plus récente. */
export function progression(seances) {
  const carte = new Map();
  for (const se of seances) {
    const notes = (se.bilan && se.bilan.blocs) || {};
    for (const b of blocsFaits(se)) {
      const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
      const ns = ex ? etapesJouees(se, b, ex) : [];
      if (!ns.length) continue;
      if (!carte.has(ex.id)) carte.set(ex.id, { ex, etapes: {}, derniere: "", fois: 0 });
      const p = carte.get(ex.id);
      p.derniere = se.date || p.derniere;
      p.fois++;
      for (const [n, etat] of Object.entries(jugerEtapes(ns, notes[b.id]))) {
        // rejouer une étape acquise sans la noter ne la fait pas perdre
        if (etat === "jouee" && p.etapes[n] && p.etapes[n].etat === "acquise") continue;
        const deja = etat === "jouee" && p.etapes[n] && p.etapes[n].etat === "jouee" ? p.etapes[n].fois : 0;
        p.etapes[n] = { etat, date: se.date || "", fois: deja + 1 };
      }
    }
  }
  for (const p of carte.values()) {
    p.total = etapesDe(p.ex).length;
    const de = (etat) => Object.keys(p.etapes).filter((n) => p.etapes[n].etat === etat).map(Number);
    p.acquises = de("acquise");
    const haut = Math.max(0, ...p.acquises);
    const revoir = de("revoir");
    // une étape sautée sous une étape acquise ne se rattrape pas : si la
    // troisième tient, la deuxième n'a plus rien à apprendre
    const jouee = Math.max(0, ...de("jouee").filter((n) => n > haut));
    p.revoir = revoir.length > 0;
    // jouée sans avis, on la refait une fois, puis on avance : sans
    // bilan, un groupe referait sinon la même étape toute la saison
    const suite = jouee ? (p.etapes[jouee].fois > 1 ? jouee + 1 : jouee) : haut + 1;
    p.reprise = revoir.length ? Math.min(...revoir) : suite <= p.total ? suite : null;
  }
  return carte;
}

export function progressionDuGroupe(groupeId, sauf = null) {
  return groupeId ? progression(seancesFaites(groupeId).filter((s) => s.id !== sauf)) : new Map();
}

/* Ce que le groupe joue la prochaine fois : l'étape où il en est, et la
   suivante si le temps le permet. Tout est acquis : la dernière, qui est
   l'exercice complet. `p` absent : on commence au début. */
export function etapesAJouer(ex, p = null, temps = Infinity) {
  const etapes = etapesDe(ex);
  if (!etapes.length) return null;
  if (p && !p.reprise) return [etapes.length];
  const un = etapes[(p ? p.reprise : 1) - 1];
  const deux = etapes.find((e) => e.n > un.n && !(p && p.acquises.includes(e.n)));
  return deux && un.minutes + deux.minutes <= temps ? [un.n, deux.n] : [un.n];
}

/* « en est à l'étape 3 sur 4 » */
export function libelleProgression(p) {
  if (!p) return "";
  if (!p.reprise) return p.acquises.includes(p.total) ? "étapes acquises" : "étapes toutes jouées";
  return `${p.revoir ? "à revoir : étape" : "en est à l'étape"} ${p.reprise} sur ${p.total}`;
}

/* Un bloc pour cette séance. Le groupe a commencé cet exercice : le bloc
   reprend où il en est. Sinon il arrive entier, et le coach choisit. */
export function blocPourSeance(ex, se) {
  const b = blocDepuisExercice(ex);
  const p = se && !se.modele ? progressionDuGroupe(se.groupeId, se.id).get(ex.id) : null;
  if (p) {
    const ns = etapesAJouer(ex, p);
    choisirEtapes(b, ex, ns);
    b.duree = minutesDesEtapes(ex, ns);
  }
  return b;
}
