/* Assemble la base v2, la contrôle et écrit ../base.json, ../correspondance.json, ../audit.csv,
   puis ce que l'appli livre : js/data/base2.js et js/data/correspondance.js.
   Usage : node docs/base-v2/source/construire.mjs   (code de sortie 1 au moindre défaut) */
import fs from "node:fs";
import { V1, THEMES, ESPACES, ARTICLES, PAR, SOURCES, CATEGORIE_V1 } from "./lib.mjs";
import * as pat from "../../../js/widgets/patinoire.js";
import { FICHES } from "../../../js/data/referentiel.js";
import { placer, boiteTexte, cout } from "./placer.mjs";
import seances from "./seances.mjs";
import { versV1 } from "./versv1.mjs";
import { page } from "./apercu.mjs";
import legendes from "./legendes.mjs";
import retraits from "./retraits.mjs";

const lots = ["1-patinage", "2-maniement-passe", "3-tir", "4-duel-collectif", "5-gardien", "6-jeux-physique-retour", "7-exercices", "8-complements"];
const base = [];
for (const l of lots) base.push(...(await import(`./${l}.mjs`)).default);
const ordre = Object.keys(THEMES);
base.sort((a, b) => ordre.indexOf(a.categorie) - ordre.indexOf(b.categorie) || THEMES[a.categorie].indexOf(a.theme) - THEMES[b.categorie].indexOf(b.theme) || a.niveau.de - b.niveau.de);

const defauts = [];
for (const [cle, l] of Object.entries(legendes)) {
  const [id, n] = cle.split(" "), s = base.find((f) => f.id === id)?.etapes[n - 1]?.schema;
  for (const [debut, texte] of l) {
    const o = s?.objets.find((o) => o.t === "texte" && o.texte.startsWith(debut));
    if (!o) defauts.push(`légende introuvable : ${cle} « ${debut} »`);
    else if (texte) o.texte = texte; else s.objets.splice(s.objets.indexOf(o), 1);
  }
}
{ const s = base.find((f) => f.id === "evo_un_patin_deux_carres").etapes[0].schema; s.objets = s.objets.filter((o) => !(o.t === "trait" && o.style === "libre")); }
const ko = (id, m) => defauts.push(`${id} : ${m}`);
const ids = new Set(), noms = new Set(), codes = new Set(FICHES.map((f) => f.code));
const INTERDITS = /\b(bâtons?|mitaines?|boucliers?|cônes?|suicides?|mise en échec|rondelles?)\b/i;

function controlerSchema(id, n, s) {
  const m = (x) => ko(id, `étape ${n}, ${x}`);
  if (!s || !["moitie", "entiere"].includes(s.vue)) return m("schéma absent ou vue inconnue");
  if (s.suite) m("un schéma d'étape ne contient pas de suite");
  if (!s.objets.length) m("schéma vide");
  const max = s.vue === "moitie" ? 310 : 600;
  placer(s);
  s.objets.forEach((o, i) => {
    if (o.t === "trait") {
      if (!pat.STYLES_TRAIT[o.style]) m("style " + o.style);
      if (!pat.COULEURS[o.couleur]) m("couleur " + o.couleur);
      for (const q of o.pts) if (!(q.x >= 4 && q.x <= max && q.y >= 4 && q.y <= 296)) m(`trait hors cadre ${q.x},${q.y}`);
      return;
    }
    if (!(o.x >= 4 && o.x <= max && o.y >= 4 && o.y <= 297)) m(`${o.t} hors cadre ${o.x},${o.y}`);
    if (o.t === "texte") {
      if (INTERDITS.test(o.texte)) m("vocabulaire : " + o.texte);
      const c = cout(s, i, boiteTexte(o)); if (c >= 60) m(`légende mal placée (${c}) « ${o.texte.replaceAll("\n", " ")} »`);
    }
    if (o.t === "joueur" || o.t === "cone") for (const q of s.objets.slice(i + 1)) if ((q.t === "joueur" || q.t === "cone") && Math.abs(q.x - o.x) < 11 && Math.abs(q.y - o.y) < 11) m(`${o.t} ${o.x},${o.y} sur ${q.t} ${q.x},${q.y}`);
  });
}

for (const f of base) {
  const m = (x) => ko(f.id, x);
  if (ids.has(f.id)) m("identifiant en double"); ids.add(f.id);
  if (noms.has(f.nom.toLowerCase())) m("nom en double"); noms.add(f.nom.toLowerCase());
  if (!THEMES[f.categorie]?.includes(f.theme)) m(`thème ${f.categorie}/${f.theme}`);
  if (!ESPACES.includes(f.espace)) m("espace " + f.espace);
  if (!(f.niveau.de >= 1 && f.niveau.a <= 3 && f.niveau.de <= f.niveau.a)) m("niveau");
  const e = f.effectif;
  if (!(e.min <= e.ideal && e.ideal <= e.max)) m("effectif " + JSON.stringify(e));
  for (const x of f.materiel) if (!ARTICLES.includes(x.article) || !PAR.includes(x.par) || !(x.quantite > 0)) m("matériel " + JSON.stringify(x));
  for (const s of f.provenance.sources) if (!SOURCES.includes(s.code) || !s.reperes) m("source " + JSON.stringify(s));
  for (const c of f.techniques) if (!codes.has(c)) m("technique " + c);
  if (f.points_cles.length < 3 || f.points_cles.length > 4) m(f.points_cles.length + " points clés");
  if (f.erreurs.length < 1 || f.erreurs.some((x) => !x.constat || !x.correction)) m("erreurs");
  for (const k of ["objectif", "organisation", "plus_simple", "plus_dur"]) if (!f[k]) m(k + " vide");
  if (f.type === "evolutif" && f.etapes.length < 2) m("évolutif à une étape");
  if (f.type === "exercice" && !f.critere_reussite) m("critère de réussite absent");
  f.etapes.forEach((t, i) => {
    if (!t.consigne || !(t.minutes > 0)) m(`étape ${t.n} incomplète`);
    if (i < f.etapes.length - 1 && !t.passage) m(`étape ${t.n} sans critère de passage`);
    controlerSchema(f.id, t.n, t.schema);
  });
  const texte = JSON.stringify({ ...f, provenance: 0, etapes: f.etapes.map((t) => [t.nom, t.consigne, t.passage]) });
  const v = texte.match(INTERDITS); if (v) m("vocabulaire : " + v[0]);
  f.remplace = [...new Set([...f.remplace, ...(V1.some((e) => e.id === f.id) ? [f.id] : [])])];
}

/* Chaque fiche v1 a un sort, et un seul. */
const sort = {};
for (const f of base) for (const r of f.remplace) {
  if (!V1.some((e) => e.id === r)) ko(f.id, "remplace un inconnu : " + r);
  if (sort[r]) ko(r, `traité deux fois (${sort[r].vers}, ${f.id})`);
  sort[r] = { decision: r === f.id ? "refaite" : "fusionnee", vers: f.id, motif: null };
}
for (const [id, [motif, vers]] of Object.entries(retraits)) {
  if (sort[id]) ko(id, "retiré et repris à la fois");
  if (vers && !ids.has(vers)) ko(id, "successeur inconnu " + vers);
  sort[id] = { decision: "retiree", vers, motif };
}
for (const e of V1) if (!sort[e.id]) ko(e.id, "aucun sort");

for (const x of seances) for (const b of x.blocs) {
  if (!b.exerciceId) continue;
  const f = base.find((e) => e.id === b.exerciceId);
  if (!f) ko(x.id, "bloc inconnu " + b.exerciceId);
  else if (!b.etapes.length || b.etapes.some((n) => !f.etapes[n - 1])) ko(x.id, "étape inconnue de " + f.id);
}

const etapes = base.reduce((s, f) => s + f.etapes.length, 0);
const lignes = [["id_v1", "nom_v1", "categorie_v1", "decision", "id_v2", "nom_v2", "motif"], ...V1.map((e) => {
  const s = sort[e.id] || {}, f = base.find((x) => x.id === s.vers);
  return [e.id, e.nom, e.categorie, s.decision, s.vers || "", f?.nom || "", s.motif || (s.decision === "fusionnee" ? "Même thème qu'un programme : regroupée avec lui" : "Conservée, texte et réglages refaits")];
})];
if (process.argv.includes("--controle") === false) {
  const S = new URL("../", import.meta.url);
  fs.writeFileSync(new URL("base.json", S), JSON.stringify({ format: "ardoise-exercices", version: 2, lexique: { themes: THEMES, espaces: ESPACES, articles: ARTICLES, par: PAR, categorie_v1: CATEGORIE_V1 }, exercices: base, seances }, null, 1) + "\n");
  fs.writeFileSync(new URL("correspondance.json", S), JSON.stringify(sort, null, 1) + "\n");
  /* Ce que l'appli livre : une ligne par fiche, pour que les différences se relisent. */
  const DATE = Date.UTC(2026, 11, 24), JS = new URL("../../../js/data/", import.meta.url);
  const liste = (l) => `[\n${l.map((x) => JSON.stringify(x)).join(",\n")},\n]`;
  const PRODUIT = "PRODUIT par docs/base-v2/source/construire.mjs : ne pas modifier à la main.";
  const modeles = seances.map((x) => ({ id: x.id, modele: true, titre: x.titre, date: "", heure: "", groupe: "", lieu: "", duree_glace: x.duree, objectif: x.objectif, notes: x.notes, cree: DATE, modifie: DATE,
    blocs: x.blocs.map((b, i) => { const f = base.find((e) => e.id === b.exerciceId); return { id: `${x.id}_${i + 1}`, exerciceId: f ? f.id : null, titre: f ? f.nom : b.note, duree: b.duree, note: f ? [f.type === "evolutif" && `Étape${b.etapes.length > 1 ? "s" : ""} ${b.etapes.join(", ")}.`, b.note].filter(Boolean).join(" ") : "" }; }) }));
  fs.writeFileSync(new URL("base2.js", JS), `/* Les exercices et les séances types fournis avec l'appli.\n   ${PRODUIT} */\n\nexport const EXERCICES = ${liste(base.map((f) => versV1(f, DATE)))};\n\nexport const SEANCES = ${liste(modeles)};\n`);
  /* Dans l'ordre du premier catalogue : core/livraison.js y lit ce qu'une installation avait reçu. */
  const etapeDe = (id) => { const e = base.find((f) => f.id === sort[id].vers)?.etapes.find((t) => t.schema.repris_de === id); return e ? e.n : 0; };
  fs.writeFileSync(new URL("correspondance.js", JS), `/* Ce que chaque fiche du premier catalogue est devenue : [exercice qui la reprend, étape],\n   l'étape valant 0 quand elle ne se laisse pas désigner.\n   ${PRODUIT} */\n\nexport const CORRESPONDANCE = {\n${V1.map((e) => `  ${e.id}: ${JSON.stringify([sort[e.id].vers, etapeDe(e.id)])},`).join("\n")}\n};\n`);
  fs.writeFileSync(new URL("apercu.html", S), page(base));
  fs.writeFileSync(new URL("audit.csv", S), lignes.map((l) => l.map((c) => `"${String(c).replaceAll('"', '""')}"`).join(";")).join("\n") + "\n");
}
const n = (d) => Object.values(sort).filter((s) => s.decision === d).length;
console.log(`${base.length} fiches (${base.filter((f) => f.type === "evolutif").length} évolutives), ${etapes} étapes ; v1 : ${n("fusionnee")} fusionnées, ${n("refaite")} refaites, ${n("retiree")} retirées, sur ${V1.length}`);
console.log(ordre.map((c) => `${c} ${base.filter((f) => f.categorie === c).length}`).join(", "));
console.log(defauts.length + " défaut(s)"); for (const d of defauts) console.log("  " + d);
process.exitCode = defauts.length ? 1 : 0;
