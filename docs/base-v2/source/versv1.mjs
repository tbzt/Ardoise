/* Projette une fiche v2 dans le modèle actuel de l'appli. Les champs v1 sont remplis pour que
   tous les écrans marchent sans changement ; les champs v2 voyagent à côté, dans `v2`
   (le réparateur du Store conserve les champs qu'il ne connaît pas). */
import { CATEGORIE_V1 } from "./lib.mjs";
const NOMS = { palet: ["palet", "palets"], plot: ["plot", "plots"], crosse_au_sol: ["crosse au sol", "crosses au sol"], cage_mobile: ["cage mobile", "cages mobiles"], petite_cage: ["petite cage", "petites cages"], chasuble: ["chasuble", "chasubles"], balle: ["balle", "balles"], ballon: ["ballon", "ballons"], separateur: ["boudin de séparation", "boudins de séparation"], cerceau: ["cerceau", "cerceaux"], chronometre: ["chronomètre", "chronomètres"], cible: ["cible", "cibles"], echelle: ["échelle au sol", "échelles au sol"], corde: ["corde", "cordes"], masque: ["masque de gardien", "masques de gardien"], obstacle: ["obstacle", "obstacles"] };
export const texteMateriel = (l) => l.map((m) => `${m.quantite} ${NOMS[m.article][m.quantite > 1 ? 1 : 0]}${m.par === "seance" ? "" : " par " + (m.par === "equipe" ? "équipe" : m.par)}`).join("\n") || "Aucun";
const cap = (s) => s[0].toUpperCase() + s.slice(1);
export function forme(f) {
  if (f.theme === "relais") return "relais";
  if (f.materiel.some((m) => m.par === "duo") || /par deux|duos/i.test(f.organisation)) return "duo";
  if (/\bfiles?\b/i.test(f.organisation)) return "vagues";
  return "actif";
}
const etat = (e) => { const p = [`${e.effectif.min === e.effectif.max ? e.effectif.min : `${e.effectif.min} à ${e.effectif.max}`} patineurs`]; if (e.effectif.gardiens) p.push(`${e.effectif.gardiens} gardien${e.effectif.gardiens > 1 ? "s" : ""}${e.effectif.gardien_facultatif ? " (facultatif)" : ""}`); return p.join(", "); };
export function versV1(f, date) {
  const evo = f.type === "evolutif";
  const description = [
    `${cap(etat(f))}. ${f.organisation}`,
    ...f.etapes.map((e) => (evo ? `${e.n}. ${e.nom} (${e.minutes} min). ${e.consigne}${e.passage ? `\nOn passe à la suite quand : ${e.passage[0].toLowerCase()}${e.passage.slice(1)}` : ""}` : e.consigne)),
    f.critere_reussite && !evo && `Réussi quand : ${f.critere_reussite[0].toLowerCase()}${f.critere_reussite.slice(1)}`,
    f.rythme && `Rythme : ${f.rythme.effort_s} s d'effort, ${f.rythme.repos_s} s de repos, ${f.rythme.series} séries.`,
    f.securite && `Sécurité : ${f.securite}`,
  ].filter(Boolean).join("\n\n");
  const vue = f.etapes.some((e) => e.schema.vue === "entiere") ? "entiere" : "moitie";
  const [un, ...suite] = f.etapes;
  const schema = { vue, objets: un.schema.objets };
  if (suite.length) { schema.nomPhase = un.nom; schema.suite = suite.map((e) => ({ nom: e.nom, objets: e.schema.objets })); }
  const { id, nom, etapes, points_cles, techniques, objectif, duree, ...reste } = f;
  return {
    id, nom, categorie: CATEGORIE_V1[f.categorie],
    niveau: f.niveau.a - f.niveau.de === 2 ? "tous" : f.niveau.de === 3 || f.niveau.de + f.niveau.a >= 5 ? "intermediaire" : "debutant",
    duree, objectif, description, points_cles, corrections: f.erreurs.map((e) => `${e.constat} → ${e.correction}`), techniques,
    forme: forme(f), materiel: texteMateriel(f.materiel), variantes: `Plus simple : ${f.plus_simple}\nPlus dur : ${f.plus_dur}`,
    schema, collections: ["Base v2"], cree: date, modifie: date,
    v2: { ...reste, etapes: etapes.map(({ schema: _, ...e }) => e) },
  };
}
