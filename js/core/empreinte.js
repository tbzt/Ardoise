/* Tenir à jour les fiches du catalogue que le coach n'a pas touchées.

   Une fiche déjà installée n'était jamais réécrite : impossible de
   savoir si le coach l'avait retouchée, et l'écraser lui aurait fait
   perdre son travail. Une correction ou une variante ajoutée au
   catalogue n'atteignait donc jamais un téléphone en service.

   On retient désormais l'empreinte de chaque fiche telle qu'elle a été
   livrée. Au lancement, une fiche dont le contenu a toujours cette
   empreinte est intacte : si le catalogue en porte une autre version,
   on la remplace. Une fiche retouchée a une autre empreinte, on n'y
   touche pas.

   L'empreinte ne lit que le contenu de la fiche : ni ses dates, ni les
   collections où le coach l'a rangée (ranger n'est pas retoucher, et
   la nouvelle version garde ses collections), ni les identifiants des
   objets du schéma, qui ne sont que des numéros d'ordre. */

import { exerciceSain } from "./store.js";

const CONTENU = ["nom", "categorie", "niveau", "duree", "objectif", "description", "points_cles", "corrections", "techniques", "forme", "materiel", "variantes", "schema"];

function stable(v) {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object")
    return `{${Object.keys(v)
      .filter((k) => v[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stable(v[k])}`)
      .join(",")}}`;
  return JSON.stringify(v ?? null);
}

function sansIds(schema) {
  const objets = (l) => (l || []).map(({ id, ...o }) => o);
  const s = { ...schema, objets: objets(schema.objets) };
  if (schema.suite) s.suite = schema.suite.map((p) => ({ ...p, objets: objets(p.objets) }));
  return s;
}

// cyrb53 : court, sans dépendance, et largement assez pour distinguer
// deux versions d'une même fiche
export function hacher(texte) {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < texte.length; i++) {
    const c = texte.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}

export function empreinte(ex) {
  const e = exerciceSain(JSON.parse(JSON.stringify(ex)));
  if (!e) return "";
  const contenu = {};
  for (const k of CONTENU) contenu[k] = k === "schema" ? sansIds(e.schema) : e[k];
  return hacher(stable(contenu));
}

/* Le contenu d'une séance type : ce qu'elle dit et son déroulé. Sa
   date, son heure et son groupe n'en font pas partie — le démarrage a
   pu les changer sans que le coach y soit pour rien. */
export function empreinteSeance(se) {
  return hacher(JSON.stringify([se.titre, se.objectif, se.notes, (se.blocs || []).map((b) => [b.exerciceId || null, b.titre, b.duree, b.note || "", ...(b.etapes ? [b.etapes] : [])])]));
}

/* L'empreinte du catalogue entier, pour ne refaire le tour des fiches
   que lorsqu'il a changé : le tour coûte une cinquantaine de
   millisecondes sur un ordinateur, davantage sur un téléphone, et la
   plupart des lancements n'ont rien à mettre à jour. */
export function signature(base) {
  return hacher(JSON.stringify(base));
}

/* Ce qu'il faut remplacer, et les empreintes à retenir ensuite.

   `base` : le catalogue actuel. `presents` : les fiches installées, par
   id. `retenues` : les empreintes enregistrées à la livraison. Une
   installation d'avant ce suivi n'en a pas : `anciennes` donne, par
   fiche, les empreintes des versions déjà livrées — une fiche qui en
   porte une est intacte. Elles valent aussi quand il y a un suivi : un
   appareil en retard peut rapporter une vieille version par la synchro,
   et elle ne doit pas passer pour une retouche. */
export function misesAJour(base, presents, retenues = {}, anciennes = {}) {
  const remplacer = [];
  const suivi = { ...retenues };
  for (const neuve of base) {
    const ici = presents.get(neuve.id);
    if (!ici) continue;
    const actuelle = empreinte(neuve);
    const sienne = empreinte(ici);
    const intacte =
      sienne === actuelle || sienne === retenues[neuve.id] || (anciennes[neuve.id] || []).includes(sienne);
    if (!intacte) continue;
    if (sienne !== actuelle) remplacer.push(neuve);
    suivi[neuve.id] = actuelle;
  }
  return { remplacer, suivi };
}
