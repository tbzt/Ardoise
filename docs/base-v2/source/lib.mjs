/* Atelier d'écriture de la base v2 : raccourcis de saisie, lexique fermé,
   outils de dessin. Le résultat est `../base.json`, produit par construire.mjs. */
import { exercicesDeBase } from "../../../js/data/catalogue.js";

export const V1 = exercicesDeBase();
const parId = new Map(V1.map((e) => [e.id, e]));

/* ── Lexique fermé ─────────────────────────────────────────────── */
export const THEMES = {
  echauffement: ["mise_en_train", "coordination", "reaction"],
  patinage: ["equilibre", "carres", "poussee", "freinage", "demarrage", "virage", "croise", "arriere", "pivot", "enchainement"],
  maniement: ["mains", "vision", "feinte", "protection", "lever", "patins", "conduite"],
  passe: ["technique", "mouvement", "appui", "conservation", "bande", "longue"],
  tir: ["poignet", "revers", "frappe", "sur_passe", "en_mouvement", "trafic", "rebond", "duel_gardien", "precision"],
  duel: ["un_contre_un", "coin", "orientation", "surnombre", "crosse"],
  collectif: ["placement", "relance", "entree", "echec_avant", "repli", "defense_zone", "superiorite", "inferiorite", "mise_au_jeu"],
  jeu: ["jeu_reduit", "transition", "jeu_traditionnel", "relais", "match"],
  gardien: ["deplacement", "arret", "angle", "poteau", "rebond", "vision", "relance", "jeu"],
  physique: ["mise_en_route", "force", "appuis", "adresse"],
  retour: ["calme", "etirement"],
};
export const CATEGORIE_V1 = {
  echauffement: "echauffement", patinage: "patinage", maniement: "maniement", passe: "passe", tir: "tir",
  duel: "jeu", collectif: "jeu", jeu: "jeu", gardien: "gardien", physique: "echauffement", retour: "retour",
};
export const ESPACES = ["glace_entiere", "moitie", "zone", "zone_neutre", "cercle", "largeur", "couloir", "bande", "enclave", "hors_glace"];
export const ARTICLES = ["palet", "plot", "crosse_au_sol", "cage_mobile", "petite_cage", "chasuble", "balle", "ballon", "separateur",
  "cerceau", "chronometre", "cible", "echelle", "corde", "masque", "obstacle"];
export const PAR = ["seance", "joueur", "duo", "trio", "file", "equipe", "cercle", "atelier", "gardien"];
export const SOURCES = ["USC", "USB", "US2", "U12", "U14", "CHK", "DRY", "STK", "BER", "KOH", "OMH", "U17", "HSG", "HCI", "HDE", "HPU", "HSH", "HSK", "HCH", "HOF", "ALT", "AGO", "AU1", "SGO", "SCH", "OFS", "SWE", "USP",
  "HCT", "HQM", "HQC", "IIT", "UPM", "UPW", "USG", "SKR", "HN9", "PNH"];

/* ── Dessin (repère 600×300 ; vue moitié : x de 0 à 310) ───────── */
const o = (x) => x;
export const J = (x, y, forme = "X", label = "", couleur = "noir") => o({ t: "joueur", x, y, forme, label, couleur });
export const O = (x, y, label = "") => J(x, y, "O", label, "bleu");
export const G = (x = 60, y = 150, couleur = "noir") => J(x, y, "G", "", couleur);
export const C = (x, y) => J(x, y, "C", "", "vert");
export const P = (x, y) => o({ t: "palet", x, y });
export const PS = (x, y, n = 4) => Array.from({ length: n }, (_, i) => P(x + (i % 3) * 5, y + Math.floor(i / 3) * 5));
export const K = (x, y) => o({ t: "cone", x, y });
export const CG = (x, y, sens = "gauche") => o({ t: "cage", x, y, sens });
export const T = (x, y, texte, couleur = "noir", taille = "petit") => o({ t: "texte", x, y, texte, couleur, taille });
export const L = (style, pts, couleur = "noir") => o({ t: "trait", style, pts: pts.map(([x, y]) => ({ x, y })), couleur });
export const pat = (...pts) => L("patin", pts);
export const patO = (...pts) => L("patin", pts, "bleu");
export const con = (...pts) => L("conduite", pts);
export const arr = (...pts) => L("arriere", pts);
export const arrO = (...pts) => L("arriere", pts, "bleu");
export const pas = (...pts) => L("passe", pts, "rouge");
export const tir = (...pts) => L("tir", pts, "rouge");
export const frein = (...pts) => L("freinage", pts);
/* Un arc de cercle : angles en degrés, 0 à droite, sens des aiguilles. */
export const arc = (cx, cy, r, de, a, n = 8) => Array.from({ length: n + 1 }, (_, i) => {
  const t = ((de + ((a - de) * i) / n) * Math.PI) / 180;
  return [Math.round(cx + r * Math.cos(t)), Math.round(cy + r * Math.sin(t))];
});
/* Jeu en travers d'une zone : deux cages, deux gardiens. */
export const travers = (x = 145) => [CG(x, 28, "bas"), J(x, 44, "G"), CG(x, 272, "haut"), J(x, 256, "G", "", "bleu")];

const num = (l) => l.flat(3).map((x, i) => ({ id: `o${i + 1}`, ...x }));
export const M = (...objets) => ({ vue: "moitie", objets: num(objets) });
export const E = (...objets) => ({ vue: "entiere", objets: num(objets) });
/* Reprend le schéma d'une fiche v1 (phase i), déjà vérifié au rendu. */
const vocab = (t) => t.replaceAll("Thomas !", "Ici !").replaceAll("D-side", "côté cage").replaceAll("cône", "plot").replaceAll("Cône", "Plot").replaceAll("mitaine", "gant").replaceAll("bouclier", "bloqueur");
export function S(id, i = 0) {
  const f = parId.get("cat_" + id);
  if (!f) throw new Error("schéma v1 introuvable : " + id);
  const objets = i === 0 ? f.schema.objets : f.schema.suite[i - 1].objets;
  return { vue: f.schema.vue, objets: num(objets.filter((r) => !(r.t === "cage" && (r.x < 80 || r.x > 530) && Math.abs(r.y - 150) < 6)).map(({ id: _, ...r }) => (r.label === "PK" || r.label === "QB" ? { ...r, label: r.label === "QB" ? "P" : "" } : r.texte ? { ...r, texte: vocab(r.texte) } : structuredClone(r)))), repris_de: "cat_" + id };
}

/* ── Petites écritures ─────────────────────────────────────────── */
/* "4-16~8 g1" : de 4 à 16 patineurs, 8 idéalement, un gardien. */
export function effectif(s) {
  const m = /^(\d+)-(\d+)~(\d+)(?: g(\d)(\?)?)?$/.exec(s);
  if (!m) throw new Error("effectif illisible : " + s);
  return { min: +m[1], ideal: +m[3], max: +m[2], gardiens: +(m[4] || 0), gardien_facultatif: !!m[5] };
}
/* "palet:20; plot:4/file" */
export const materiel = (s) => (s ? s.split(";").map((x) => {
  const m = /^\s*(\w+):(\d+)(?:\/(\w+))?\s*$/.exec(x);
  if (!m) throw new Error("matériel illisible : " + x);
  return { article: m[1], quantite: +m[2], par: m[3] || "seance" };
}) : []);
/* "30/30x4" : effort, repos en secondes, séries. */
export const rythme = (s) => {
  if (!s) return null;
  const m = /^(\d+)\/(\d+)x(\d+)$/.exec(s);
  if (!m) throw new Error("rythme illisible : " + s);
  return { effort_s: +m[1], repos_s: +m[2], series: +m[3] };
};
export const sources = (l) => (l || []).map((s) => { const [code, ...r] = s.split(":"); return { code, reperes: r.join(":").trim() }; });

/* Une fiche écrite à la main. etapes : [nom, minutes, consigne, critère de passage, schéma]. */
export function fiche(id, nom, [categorie, theme], niveau, eff, espace, mat, objectif, organisation, etapes, points_cles, erreurs, plus_simple, plus_dur, x = {}) {
  const et = etapes.map(([n, minutes, consigne, passage, schema], i) => ({ n: i + 1, nom: n, minutes, consigne, passage: passage || null, schema }));
  return {
    id, nom, type: x.type || (et.length > 1 ? "evolutif" : "exercice"), categorie, theme,
    niveau: { de: niveau[0], a: niveau[1] }, effectif: effectif(eff), espace,
    duree: et.reduce((s, e) => s + e.minutes, 0), rythme: rythme(x.rythme), materiel: materiel(mat),
    objectif, organisation, etapes: et, points_cles,
    erreurs: erreurs.map(([constat, correction]) => ({ constat, correction })),
    plus_simple, plus_dur, securite: x.secu || null, techniques: x.tech || [],
    critere_reussite: x.critere || (et.at(-1).passage ?? null),
    provenance: { origine: (x.src || []).length ? "inspire" : "ardoise", sources: sources(x.src) },
    remplace: (x.rempl || []).map((r) => "cat_" + r),
  };
}
