/* Étapes — ce qu'un bloc joue d'un exercice qui s'apprend en plusieurs
   temps.

   « Apprendre à freiner » dure 22 minutes en quatre étapes ; une séance
   en joue une ou deux. Un bloc dit donc lesquelles, dans `etapes` (des
   numéros à partir de 1). Le champ n'existe que si le coach a choisi :
   sans lui, le bloc joue tout.

   Les étapes se lisent dans la DESCRIPTION, comme le matériel se lit
   dans son champ : « 2. Dissocier (3 min). La consigne. », et, à la
   ligne, « On passe à la suite quand : … ». Le texte reste la seule
   vérité — celui que le coach retouche dans la fiche est celui que la
   séance montre — et un exercice à lui en gagne en les écrivant ainsi.
   Des phases dessinées sans ces lignes (mise en place, rotation, sortie)
   ne sont pas des étapes : ce sont les temps d'un même mouvement. */

import { Store } from "./store.js";
import { CORRESPONDANCE } from "../data/correspondance.js";

const TETE = /^(\d+)\.\s+(.+?)\s+\((\d+)\s*min\)\.?\s*(.*)$/;
const PASSAGE = /^On passe à la suite quand\s*:\s*(.+)$/i;

function decouper(ex) {
  const avant = [];
  const apres = [];
  const etapes = [];
  let ici = null;
  for (const ligne of String((ex && ex.description) || "").split("\n")) {
    const t = TETE.exec(ligne.trim());
    if (t && Number(t[1]) === etapes.length + 1 && Number(t[3]) > 0) {
      ici = { n: etapes.length + 1, nom: t[2], minutes: Number(t[3]), consigne: t[4], passage: "", lignes: [ligne] };
      etapes.push(ici);
    } else if (ici && ligne.trim()) {
      const p = PASSAGE.exec(ligne.trim());
      if (p) ici.passage = p[1];
      else ici.consigne = [ici.consigne, ligne.trim()].filter(Boolean).join("\n");
      ici.lignes.push(ligne);
    } else {
      ici = null;
      (etapes.length ? apres : avant).push(ligne);
    }
  }
  return etapes.length > 1 ? { avant, etapes, apres } : { avant: [], etapes: [], apres: [] };
}

/* Les étapes d'un exercice : { n, nom, minutes, consigne, passage }.
   Vide s'il se joue d'un seul tenant. */
export function etapesDe(ex) {
  return decouper(ex).etapes.map(({ lignes, ...e }) => e);
}

/* Les numéros que joue ce bloc, ou null s'il joue tout l'exercice (ou
   que l'exercice n'a pas d'étapes). Un bloc d'avant décembre 2026 nomme
   une ancienne fiche : il joue l'étape qu'elle est devenue. */
export function etapesDuBloc(b, ex) {
  const total = etapesDe(ex).length;
  if (!total) return null;
  let ns = b.etapes || [];
  if (!ns.length && b.exerciceId && !Store.exercices.exact(b.exerciceId)) ns = [(CORRESPONDANCE[b.exerciceId] || [])[1]];
  ns = ns.filter((n) => n >= 1 && n <= total);
  return ns.length && ns.length < total ? ns : null;
}

export function choisirEtapes(b, ex, ns) {
  const total = etapesDe(ex).length;
  // tout jouer ne s'écrit pas — sauf sous un ancien nom, où l'absence de
  // choix veut dire « l'étape que cette fiche est devenue »
  if (ns.length >= total && Store.exercices.exact(b.exerciceId)) delete b.etapes;
  else b.etapes = ns.slice().sort((x, y) => x - y);
}

export function minutesDesEtapes(ex, ns = null) {
  return etapesDe(ex).reduce((t, e) => t + (!ns || ns.includes(e.n) ? e.minutes : 0), 0);
}

/* « étapes 1 et 2 sur 4 » ; rien quand le bloc joue tout. */
export function libelleEtapes(ex, ns) {
  if (!ns) return "";
  const dits = ns.length > 1 ? `${ns.slice(0, -1).join(", ")} et ${ns[ns.length - 1]}` : ns[0];
  return `étape${ns.length > 1 ? "s" : ""} ${dits} sur ${etapesDe(ex).length}`;
}

/* L'exercice réduit aux étapes jouées : même fiche, avec le texte, les
   dessins et la durée de celles-là. Tout ce qui sait montrer un exercice
   (bord de glace, feuille, PDF) le montre donc sans rien savoir des
   étapes. `schema.numeros` garde leur numéro d'origine : l'étape 3
   s'appelle « 3 » même quand on la joue seule. */
export function exerciceJoue(ex, ns) {
  if (!ex || !ns) return ex;
  const { avant, etapes, apres } = decouper(ex);
  const jouees = etapes.filter((e) => ns.includes(e.n));
  if (!jouees.length) return ex;
  const bloc = (l) => l.join("\n").trim();
  const description = [bloc(avant), ...jouees.map((e) => bloc(e.lignes)), bloc(apres)].filter(Boolean).join("\n\n");
  const s = ex.schema || {};
  const phases = [{ nom: s.nomPhase, vue: s.vue, objets: s.objets }, ...(s.suite || []).map((p) => ({ ...p, vue: p.vue || s.vue }))];
  let schema = s;
  // un dessin par étape, sinon on ne sait pas lequel est à qui : on les
  // montre tous
  if (phases.length === etapes.length) {
    const [un, ...suite] = jouees.map((e) => phases[e.n - 1]);
    schema = { vue: un.vue, objets: un.objets, numeros: jouees.map((e) => e.n) };
    if (un.nom) schema.nomPhase = un.nom;
    if (suite.length) schema.suite = suite;
  }
  return { ...ex, description, duree: jouees.reduce((t, e) => t + e.minutes, 0), schema };
}

/* Tout ce qu'un écran veut savoir d'un bloc, en une fois. */
export function exerciceDuBloc(b) {
  const ex = b && b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
  const etapes = ex ? etapesDuBloc(b, ex) : null;
  return { ex, etapes, joue: exerciceJoue(ex, etapes) };
}
