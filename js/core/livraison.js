/* Livraison — accorder la bibliothèque du coach au catalogue fourni.

   Le 24 décembre 2026, les 351 fiches du premier catalogue ont laissé
   la place à 158 exercices, dont la plupart se jouent en plusieurs
   étapes. Une fiche d'avant que le coach n'a JAMAIS touchée s'efface
   au profit de l'exercice qui la reprend ; celle qu'il a retouchée est
   à lui, et reste. Les séances ne sont pas réécrites : elles gardent
   l'ancien identifiant, et Store.exercices.get() sait à quoi il
   correspond aujourd'hui.

   Tout se rejoue sans risque, et il le faut : une ancienne fiche peut
   revenir par la synchro (un autre appareil pas encore à jour), par un
   groupe confié ou par l'import d'une vieille archive. */

import { Store } from "./store.js";
import { Storage } from "./storage.js";
import { empreinte, empreinteSeance, misesAJour, signature } from "./empreinte.js";
import { exercicesDeBase, seancesDeBase } from "../data/catalogue.js";
import { CORRESPONDANCE } from "../data/correspondance.js";
import { EMPREINTES_ANCIENNES, SEANCES_ANCIENNES } from "../data/empreintes-anciennes.js";

const RIEN = { ajoutes: 0, misAJour: 0, retires: 0, gardes: 0, seances: 0 };

/* Ce qu'il faut ajouter à une bibliothèque déjà installée, sans
   ressusciter ce que le coach a supprimé.

   `livres` : les identifiants déjà livrés, ou null pour une
   installation du premier catalogue. Elle n'a retenu qu'un nombre,
   `rang` : combien de fiches de l'ancienne liste (`correspondance`,
   dans son ordre) elle a reçues — à défaut, le rang de la dernière
   présente. Un exercice arrive alors sauf si TOUT ce qu'il reprend
   avait été livré puis supprimé : ce sujet-là, le coach n'en veut
   pas. */
export function nouveautes(base, presents, livres = null, rang = null, correspondance = CORRESPONDANCE) {
  if (livres) {
    const deja = new Set(livres);
    return base.filter((e) => !presents.has(e.id) && !deja.has(e.id));
  }
  const ordre = Object.keys(correspondance);
  const n = Number.isInteger(rang) ? rang : ordre.reduce((r, id, i) => (presents.has(id) ? i + 1 : r), 0);
  const recues = new Set(ordre.slice(0, n));
  return base.filter((e) => {
    if (presents.has(e.id)) return false;
    const sources = ordre.filter((id) => correspondance[id][0] === e.id);
    return !sources.length || sources.some((id) => presents.has(id) || !recues.has(id));
  });
}

/* Parmi les fiches de l'ancien catalogue encore là, celles qui peuvent
   s'effacer : intactes, et remplacées par un exercice présent. Une
   fiche sans successeur ne s'efface que si le coach ne l'a rangée nulle
   part. */
export function aRetirer(fiches, basculees, existe, retenues = {}, anciennes = EMPREINTES_ANCIENNES, correspondance = CORRESPONDANCE) {
  const out = [];
  for (const e of fiches) {
    if (!correspondance[e.id] || basculees.has(e.id)) continue;
    const h = empreinte(e);
    if (h !== retenues[e.id] && !(anciennes[e.id] || []).includes(h)) continue;
    const vers = correspondance[e.id][0];
    if (vers ? existe(vers) : !e.collections) out.push({ fiche: e, vers });
  }
  return out;
}

export function accorder({ toujours = false } = {}) {
  const base = exercicesDeBase();
  const ids = new Set(base.map((e) => e.id));
  let presents = new Map(Store.exercices.tous().map((e) => [e.id, e]));
  const anciennes = [...presents.keys()].some((id) => CORRESPONDANCE[id] && !ids.has(id));
  const neuves = [...presents.keys()].some((id) => ids.has(id) && !CORRESPONDANCE[id]);

  const sig = signature(base);
  const retenues = Storage.lire("catalogue_empreintes", null) || {};
  // une bibliothèque du premier catalogue, quoi que dise le suivi : elle
  // peut venir d'une archive qui a tout remplacé
  const livres = anciennes && !neuves ? null : Storage.lire("catalogue_livres", null);
  if (!toujours && !anciennes && livres && Storage.lire("catalogue_signature", "") === sig) return RIEN;

  // une bibliothèque vidée par le coach reste vide
  const vide = !presents.size;

  // 1. ce qui manque
  const nouveaux = vide ? [] : nouveautes(base, presents, livres, Storage.lire("catalogue_livre", null));
  const ajoutes = nouveaux.length ? Store.exercices.installer(nouveaux).ajoutes : 0;

  // 2. les fiches du catalogue actuel dont le contenu a changé. La
  // nouvelle version garde la date de création et les collections, et
  // porte une date de modification neuve pour que la synchro la passe
  presents = new Map(Store.exercices.tous().map((e) => [e.id, e]));
  const { remplacer, suivi } = misesAJour(base, presents, retenues, EMPREINTES_ANCIENNES);
  const maintenant = Date.now();
  const fiches = remplacer.map((neuve) => {
    const ici = presents.get(neuve.id);
    // (après celle d'ici, même si l'horloge d'un appareil avance)
    const f = { ...neuve, cree: ici.cree, modifie: Math.max(maintenant, (ici.modifie || 0) + 1) };
    if (ici.collections) f.collections = ici.collections;
    return f;
  });
  const misAJour = fiches.length ? Store.exercices.installer(fiches, { mettreAJour: true }).misAJour : 0;

  // 3. les fiches de l'ancien catalogue : l'exercice qui les reprend
  // hérite de leurs collections, puis elles s'effacent
  const sortantes = aRetirer(Store.exercices.tous(), ids, (id) => !!Store.exercices.exact(id), retenues);
  const heritage = new Map();
  for (const { fiche, vers } of sortantes) {
    if (!fiche.collections || !vers) continue;
    heritage.set(vers, new Set([...(heritage.get(vers) || []), ...fiche.collections]));
  }
  for (const [vers, noms] of heritage) {
    const ex = Store.exercices.exact(vers);
    const collections = [...new Set([...(ex.collections || []), ...noms])];
    if (collections.length !== (ex.collections || []).length) Store.exercices.sauver({ ...ex, collections });
  }
  if (sortantes.length) Store.exercices.retirer(sortantes.map((s) => s.fiche.id));
  for (const { fiche } of sortantes) delete suivi[fiche.id];
  const gardes = Store.exercices.tous().filter((e) => CORRESPONDANCE[e.id] && !ids.has(e.id)).length;

  // 4. les séances types : celles d'avant, si personne ne les a
  // retouchées, prennent la nouvelle version ; les autres arrivent
  let seances = 0;
  const modeles = seancesDeBase();
  const recues = (livres && Storage.lire("catalogue_seances", null)) || Object.keys(SEANCES_ANCIENNES);
  if (!vide) {
    const perimees = modeles.filter((m) => {
      const ici = Store.seances.get(m.id);
      return ici && ici.modele && SEANCES_ANCIENNES[m.id] === empreinteSeance(ici);
    });
    const inedites = modeles.filter((m) => !recues.includes(m.id));
    if (perimees.length) seances += Store.seances.installer(perimees.map((m) => ({ ...m, modifie: Math.max(maintenant, (Store.seances.get(m.id).modifie || 0) + 1) })), { mettreAJour: true }).misAJour;
    if (inedites.length) seances += Store.seances.installer(inedites).ajoutes;
  }

  Storage.ecrire("catalogue_empreintes", suivi);
  Storage.ecrire("catalogue_signature", sig);
  Storage.ecrire("catalogue_livres", [...ids]);
  Storage.ecrire("catalogue_seances", modeles.map((m) => m.id));
  return { ajoutes, misAJour, retires: sortantes.length, gardes, seances };
}
