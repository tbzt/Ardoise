/* Vérifier — la page de contrôle.

   `ARCHITECTURE.md` disait : « Il n'y a pas de suite de tests : on
   ouvre l'appli, on dessine, on compose, on imprime, on regarde la
   console. » C'est tenable pour du rendu, qui se voit. Ça ne l'est
   plus pour de la synchronisation, des conflits et des règles de
   sécurité : là, une régression est silencieuse et coûte des données.

   Cette page est donc le filet, dans l'idiome du projet : un fichier
   statique de plus, aucune dépendance, aucune étape de build. Elle
   vérifie trois choses :
   — le catalogue (intégrité, sans réseau) ;
   — la recherche (accents, mots) ;
   — les règles de la base et l'aller-retour, si un compte est ouvert.

   Les objets d'épreuve portent un identifiant en « _verif_ » et sont
   effacés dans tous les cas. S'il en reste un, la page le dit avec son
   identifiant plutôt que de faire comme si de rien n'était. */

import { CATEGORIES } from "./data/catalogue.js";
import { exercicesDeBase } from "./data/catalogue.js";
import { CORRESPONDANCE } from "./data/correspondance.js";
import { aRetirer, nouveautes } from "./core/livraison.js";
import { empreinte, misesAJour } from "./core/empreinte.js";
import { EMPREINTES_ANCIENNES } from "./data/empreintes-anciennes.js";
import { FICHES } from "./data/referentiel.js";
import { OBJETS, FORMES as FORMES_PATINOIRE, STYLES_TRAIT, cadrage, vueContenant } from "./widgets/patinoire.js";
import { filtrer } from "./widgets/communs.js";
import { seanceSaine, groupeSain, exerciceSain } from "./core/store.js";
import { memeContenu } from "./core/synchro.js";
import { estFaite, formaterCourt, coherence } from "./core/analyse.js";
import { aligner, repartir, bornerDeplacement, dansRectangle, copies, cadreZoom } from "./widgets/editeur.js";
import { VUES, phasesDe, avecPhases, schemaDePhase, vueDeLecture } from "./widgets/patinoire.js";
import { proposerDeroule } from "./core/brouillon.js";
import { etapesDe, etapesDuBloc, choisirEtapes, exerciceDuBloc, exerciceJoue, minutesDesEtapes } from "./core/etapes.js";
import { feuille } from "./core/feuille.js";
import { progression, etapesAJouer, jugerEtapes } from "./core/progression.js";
import { recouvrement } from "./core/analyse.js";
import { empreinteSeance } from "./core/empreinte.js";
import { Navigation, lireRoute } from "./core/navigation.js";
import { Store } from "./core/store.js";
import { seancesDeBase } from "./data/catalogue.js";
import { Distant, HorsLigne, clefCourriel } from "./core/distant.js";

/* Les listes viennent de patinoire.js, qui fait foi : recopiées ici,
   elles se seraient démenties au premier symbole ajouté — et l'épreuve
   aurait continué de passer en vert sur un schéma que plus rien ne
   dessine. Un objet dont le type est inconnu ne lève aucune erreur :
   il ne se rend simplement pas. */
const STYLES = Object.keys(STYLES_TRAIT);
const TYPES = ["joueur", "trait", ...Object.keys(OBJETS)];
const COULEURS = ["noir", "rouge", "bleu", "vert", "orange"];
const FORMES_JOUEUR = Object.keys(FORMES_PATINOIRE);
const FORMES = ["", "actif", "vagues", "groupes3", "parcours", "duo", "relais"];
const NIVEAUX = ["debutant", "intermediaire", "tous"];

let sortie = null;
let restes = [];

function groupe(titre) {
  const h = document.createElement("h2");
  h.textContent = titre;
  sortie.appendChild(h);
}

function dire(ok, titre, detail = "") {
  const li = document.createElement("li");
  li.className = ok === null ? "passe" : ok ? "vert" : "rouge";
  li.innerHTML = `<span class="marque">${ok === null ? "–" : ok ? "✓" : "✗"}</span><span><strong>${titre}</strong>${detail ? `<small>${detail}</small>` : ""}</span>`;
  (sortie.lastElementChild.tagName === "UL" ? sortie.lastElementChild : sortie.appendChild(document.createElement("ul"))).appendChild(li);
  return ok;
}

function compter() {
  const tous = [...sortie.querySelectorAll("li")];
  return {
    total: tous.length,
    ok: tous.filter((l) => l.classList.contains("vert")).length,
    ko: tous.filter((l) => l.classList.contains("rouge")).length,
    passes: tous.filter((l) => l.classList.contains("passe")).length,
  };
}

/* ── Les doublons ─────────────────────────────────────────────

   Deux cents exercices : personne ne peut plus tenir dans sa tête ce
   qui existe déjà, et on réécrit sans le savoir un atelier qui est
   là depuis un an. Le coach, lui, le voit tout de suite — il fait
   défiler sa bibliothèque et trouve deux cartes jumelles.

   Deux niveaux, et c'est volontaire. Un doublon FRANC est une faute :
   deux identifiants, deux noms, deux objectifs ou deux schémas
   identiques sont une erreur de copier-coller, l'épreuve échoue. Un
   doublon PROBABLE ne se décide pas par une machine : deux ateliers
   peuvent se ressembler beaucoup et être une progression voulue — le
   freinage en chasse-neige, puis contre la bande, puis en W. La page
   les liste pour qu'on les regarde, sans se prononcer. */

function normaliser(t) {
  return String(t || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/* Les mots qui ne distinguent rien : ils sont dans un exercice sur
   deux et gonflent toutes les ressemblances. */
const MOTS_VIDES = new Set(
  ("le la les un une des de du dans sur sous pour par avec sans puis plus tout tous chaque est sont fait faire " +
    "on ne pas qui que deux trois quatre cinq minutes fois quand celui autre meme bien tres aussi alors donc mais " +
    "joueur joueurs palet palets glace coach exercice chacun")
    .split(" "),
);

function motsUtiles(e) {
  return new Set(
    normaliser([e.nom, e.objectif, e.description].join(" "))
      .split(" ")
      .filter((m) => m.length > 3 && !MOTS_VIDES.has(m)),
  );
}

const jaccard = (a, b) => {
  if (!a.size || !b.size) return 0;
  let n = 0;
  for (const x of a) if (b.has(x)) n++;
  return n / (a.size + b.size - n);
};

/* La forme d'un schéma, sans ses coordonnées exactes : deux dessins
   recopiés l'un sur l'autre portent les mêmes objets aux mêmes
   places. */
const formeSchema = (e) =>
  JSON.stringify(((e.schema && e.schema.objets) || []).map((o) => [o.t, o.x, o.y, o.forme, o.style, (o.pts || []).length]));

function doublesDe(liste, cle) {
  const m = new Map();
  for (const e of liste) {
    const k = cle(e);
    if (!k) continue;
    if (!m.has(k)) m.set(k, []);
    m.get(k).push(e.id);
  }
  return [...m.values()].filter((v) => v.length > 1);
}

function verifierDoublons() {
  groupe("Doublons");
  const ex = exercicesDeBase();

  const francs = [
    ["identifiant", doublesDe(ex, (e) => e.id)],
    ["nom", doublesDe(ex, (e) => normaliser(e.nom))],
    ["objectif", doublesDe(ex, (e) => normaliser(e.objectif))],
    ["début de description", doublesDe(ex, (e) => normaliser(e.description).slice(0, 160))],
    ["schéma", doublesDe(ex, formeSchema)],
  ];
  for (const [quoi, groupes] of francs) {
    dire(!groupes.length, `Aucun ${quoi} en double`, groupes.map((g) => g.join(" = ")).join(" · "));
  }

  /* Le soupçon : la catégorie, la forme de travail et les fiches
     techniques pèsent autant que les mots, parce que deux ateliers du
     même métier se décrivent rarement avec le même vocabulaire. */
  const t = ex.map((e) => ({ e, mots: motsUtiles(e), tech: new Set(e.techniques || []) }));
  const proches = [];
  for (let i = 0; i < t.length; i++) {
    for (let k = i + 1; k < t.length; k++) {
      const a = t[i];
      const b = t[k];
      let score = 0.9 * jaccard(a.mots, b.mots);
      if (a.e.categorie === b.e.categorie) score += 0.25;
      if (a.e.forme && a.e.forme === b.e.forme) score += 0.15;
      if (a.tech.size && b.tech.size) {
        const inter = [...a.tech].filter((x) => b.tech.has(x)).length;
        score += 0.25 * (inter / Math.max(a.tech.size, b.tech.size));
      }
      if (score >= 0.72) proches.push({ score, a: a.e, b: b.e });
    }
  }
  proches.sort((x, y) => y.score - x.score);

  dire(true, `${ex.length} exercices comparés deux à deux`, `${(ex.length * (ex.length - 1)) / 2} paires`);
  if (!proches.length) {
    dire(null, "Aucune paire à regarder");
    return;
  }
  for (const p of proches.slice(0, 15)) {
    dire(null, `${p.a.nom} ⟷ ${p.b.nom}`, `${p.score.toFixed(2)} · ${p.a.categorie} · à regarder, pas forcément à fusionner`);
  }
  if (proches.length > 15) dire(null, `… et ${proches.length - 15} autres paires moins proches`);
}

/* ── Ce qui entre dans le Store ───────────────────────────────

   Née d'un incident : une base Realtime ne stocke ni tableau vide ni
   `null`. Une séance au déroulé vide est repartie avec `blocs: []` et
   revenue SANS `blocs` ; `se.blocs.length` a levé une TypeError qui a
   emporté le rendu de tout l'écran Séances, et le coach a vu une page
   blanche avec son groupe et sa séance dedans. Une régression ici est
   silencieuse jusqu'à ce qu'elle coûte une soirée. */

function verifierAssainissement() {
  groupe("Ce qui entre dans le Store");

  const amputee = seanceSaine({ id: "se_x", titre: "Sans blocs", date: "2026-09-19" });
  dire(Array.isArray(amputee.blocs) && amputee.blocs.length === 0, "Séance sans « blocs » : tableau vide rendu");
  dire(amputee.bilan === null, "Séance sans « bilan » : null rendu");
  dire(amputee.id === "se_x", "L'identifiant est conservé");

  // une base Realtime rend un tableau à trous sous forme d'objet indexé
  const indexee = seanceSaine({ id: "se_y", blocs: { 0: { id: "b0", duree: 5 }, 2: { id: "b2", duree: 7 } } });
  dire(Array.isArray(indexee.blocs) && indexee.blocs.length === 2, "« blocs » en objet indexé : retransformé en tableau");

  const sansId = seanceSaine({ id: "se_z", blocs: [{ duree: 5 }] });
  dire(!!sansId.blocs[0].id, "Un bloc sans identifiant en reçoit un");

  const g = groupeSain({ id: "gr_x", nom: "A" });
  dire(Array.isArray(g.cycles), "Groupe sans « cycles » : tableau vide rendu");

  const e = exerciceSain({ id: "ex_x", nom: "A" });
  dire(
    Array.isArray(e.points_cles) && Array.isArray(e.corrections) && Array.isArray(e.techniques) && Array.isArray(e.schema.objets),
    "Exercice : points clés, corrections, techniques et objets du schéma sont des tableaux",
  );

  dire(seanceSaine(null) === null && groupeSain(undefined) === null, "Une entrée qui n'est pas un objet est écartée");

  // les séances types sont des modèles : ni faites, ni « bilan manquant »
  const types = seancesDeBase().map(seanceSaine);
  dire(types.every((s) => s.modele === true && !estFaite(s)), "Les séances types du catalogue sont des modèles, jamais « faites »");
  const ancienne = seanceSaine({ id: "cat_seance_type", date: "2026-09-22", blocs: [{ duree: 5 }] });
  dire(ancienne.modele === true, "Une séance type installée avant le champ « modele » le reçoit");
  const rattachee = seanceSaine({ id: "cat_seance_type", date: "2026-09-22", groupeId: "gr_auto", blocs: [{ duree: 5 }] });
  dire(rattachee.modele === true, "…même rattachée d'office au groupe « Adultes débutants » par le démarrage");
  const servie = seanceSaine({ id: "cat_seance_type", date: "2026-09-22", blocs: [{ duree: 5 }], bilan: { fait: true } });
  const redatee = seanceSaine({ id: "cat_seance_type", date: "2026-11-03", blocs: [{ duree: 5 }] });
  dire(servie.modele === undefined && estFaite(servie) && redatee.modele === undefined, "…sauf si le coach s'en est servi comme d'une vraie séance (bilan fait, ou redatée)");
  const connus = new Set(exercicesDeBase().map((e) => e.id));
  const orphelins = seancesDeBase().flatMap((s) => s.blocs.filter((b) => b.exerciceId && !connus.has(b.exerciceId)).map((b) => `${s.id} : ${b.exerciceId}`));
  dire(!orphelins.length, "Chaque bloc des séances types cite un exercice du catalogue", orphelins.join(", "));
  dire(!("modele" in seanceSaine({ id: "se_m", blocs: [] })), "Une séance ordinaire ne reçoit pas de champ « modele » (la synchro ne réécrit rien)");
  const machine = seanceSaine({ id: "se_n", notes: "Brouillon proposé d'après l'historique du groupe. « Autre proposition » dans le déroulé en fait une autre." });
  dire(machine.notes === "", "Le mode d'emploi écrit par « Proposer une séance » quitte les notes");

  // ce que l'écran Séances fait vraiment, et qui plantait
  const total = [amputee, indexee].reduce((t, s) => t + s.blocs.length, 0);
  dire(total === 2, "« blocs.length » ne lève plus sur une donnée revenue amputée");
}

/* ── La bibliothèque : filtres, cadrage, collections ──────────── */

function verifierBibliotheque() {
  groupe("Bibliothèque");
  const ex = exercicesDeBase();

  // les nouveaux filtres se cumulent, et chacun tient sa promesse
  const r = filtrer(ex, { q: "", categorie: "", niveau: "debutant", dureeMax: 6, materiel: "sans-plot" });
  const tient = r.every((e) => ["debutant", "tous"].includes(e.niveau) && Number(e.duree) <= 6 && !/plot|cone|cône/i.test(e.materiel || ""));
  const sansMat = filtrer(ex, { materiel: "aucun" });
  dire(
    tient && r.length > 0 && r.length < ex.length && sansMat.every((e) => !e.materiel || /^aucun/i.test(e.materiel)),
    "Niveau, durée et matériel filtrent ensemble, et « débutant » garde les « tous niveaux »",
    `${r.length} sur ${ex.length} débutant · ≤ 6 min · sans plots ; ${sansMat.length} sans matériel`,
  );
  const ancien = filtrer(ex, { q: "tir", categorie: "" }).length;
  const memeAvecVides = filtrer(ex, { q: "tir", categorie: "", niveau: "", dureeMax: "", materiel: "", technique: "", forme: "", collection: "" }).length;
  dire(ancien === memeAvecVides && ancien > 0, "Un filtre vide ne filtre rien (la colonne de Préparer n'en connaît que deux)", `${ancien} = ${memeAvecVides}`);

  // le cadrage : dans la glace, au format demandé, et seulement s'il gagne
  const coin = cadrage({ vue: "entiere", objets: [{ t: "joueur", x: 40, y: 40 }, { t: "trait", pts: [{ x: 40, y: 40 }, { x: 120, y: 90 }] }] });
  const partout = cadrage({ vue: "entiere", objets: [{ t: "joueur", x: 20, y: 20 }, { t: "joueur", x: 580, y: 280 }] });
  const vide = cadrage({ vue: "entiere", objets: [] });
  const dansLaGlace = coin && coin.x >= 0 && coin.y >= 0 && coin.x + coin.w <= 600.01 && coin.y + coin.h <= 300.01;
  dire(
    dansLaGlace && Math.abs(coin.w / coin.h - 1.6) < 0.01 && coin.x <= 16 && partout === null && vide === null,
    "La vignette se cadre sur ce qui est posé, sans sortir de la glace",
    coin ? `coin : ${coin.x},${coin.y} ${coin.w}×${coin.h} ; étalé partout et vide : glace entière` : "pas de cadrage",
  );

  // une demi-patinoire dont la consigne dépasse s'élargit juste assez ;
  // une qui tient, et une patinoire entière, ne bougent pas
  const deborde = vueContenant({ vue: "moitie", objets: [{ t: "texte", x: 200, y: 150, texte: "En revers uniquement, dans les deux sens" }] });
  const demiQuiTient = vueContenant({ vue: "moitie", objets: [{ t: "joueur", x: 100, y: 100 }] });
  const entiere = vueContenant({ vue: "entiere", objets: [{ t: "texte", x: 500, y: 150, texte: "Un texte long qui part loin" }] });
  dire(
    deborde && deborde.x === 0 && deborde.w > 310 && deborde.w <= 600 && deborde.h === 300 && demiQuiTient === null && entiere === null,
    "Une demi-patinoire s'élargit pour ne pas couper sa consigne, et rien d'autre ne bouge",
    deborde ? `demi qui déborde : ${deborde.w} de large ; demi qui tient, entière : inchangées` : "pas élargie",
  );

  // la cohérence d'un déroulé : muette sur un déroulé bien formé ou
  // trop court, une phrase par règle sinon ; pauses et blocs libres
  // ne coupent pas une suite
  {
    const un = (cat) => Store.exercices.tous().find((e) => e.categorie === cat);
    const b = (cat) => ({ id: `t_${cat}_${Math.random()}`, exerciceId: un(cat).id, titre: un(cat).nom, duree: 8 });
    const libre = (titre) => ({ id: `t_l_${Math.random()}`, exerciceId: null, titre, duree: 3 });
    const juste = coherence({ blocs: [libre("Échauffement hors glace"), b("patinage"), b("passe"), libre("Pause eau"), b("tir"), b("jeu"), libre("Étirements")] });
    const court = coherence({ blocs: [b("tir"), b("tir"), b("tir")] });
    const bancal = coherence(
      { blocs: [b("tir"), b("echauffement"), b("tir"), libre("Pause eau"), b("tir"), libre("Mot du coach"), b("tir"), b("jeu")] },
      { nom: "Passes", categories: ["passe"] },
    );
    const types = bancal.map((x) => x.type).sort().join(",");
    // les séances du catalogue sont des références : aucune remarque,
    // sauf la suite de jeu d'un « cycle duel ». Le duel se range dans
    // le jeu, et n'y travailler que cela est leur raison d'être
    const references = seancesDeBase().map((s) => coherence(s).filter((x) => !(s.id.startsWith("cat_cycle_duel_") && x.type === "suite")).length);
    const patinage = coherence({ blocs: [b("echauffement"), b("patinage"), b("patinage"), b("patinage"), b("passe"), b("retour")] });
    dire(
      juste.length === 0 && court.length === 0 && patinage.length === 0 && references.every((n) => n === 0) &&
        types === "cycle,ordre,ordre,suite" && /à froid/.test(bancal[0].texte) && /2ᵉ/.test(bancal[0].texte) &&
        /3 blocs de tirs d'affilée, du 3ᵉ au 6ᵉ/.test(bancal.find((x) => x.type === "suite").texte),
      "La cohérence du déroulé ne dit rien d'un déroulé bien formé ni des séances du catalogue, et une phrase par écart sinon",
      `bien formé : ${juste.length} ; trois patinages : ${patinage.length} ; catalogue : ${references.join(", ")} ; bancal : ${types}`,
    );
  }

  // les fiches ajoutées au catalogue arrivent sur une installation
  // existante, sans ressusciter celles que le coach a supprimées
  {
    const base = ["A", "B", "C", "d", "N"].map((id) => ({ id }));
    const ids = (l) => l.map((e) => e.id).join("");
    // a1 et a2 sont devenues A, b B, c C ; d s'est refaite sous son nom ; N est inédit
    const table = { a1: ["A", 1], a2: ["A", 2], b: ["B", 0], d: ["d", 1], c: ["C", 0] };
    const suivie = nouveautes(base, new Set(["A", "C"]), ["A", "B", "C", "d"], null, table); // B et d supprimés
    const ajour = nouveautes(base, new Set(["A", "B", "C", "d", "N"]), ["A", "B", "C", "d", "N"], null, table);
    // premier catalogue : quatre fiches reçues, a2, b et d supprimées, c jamais livrée
    const ancienne = nouveautes(base, new Set(["a1"]), null, 4, table);
    dire(
      ids(suivie) === "N" && ids(ajour) === "" && ids(ancienne) === "ACN",
      "Les nouvelles fiches du catalogue arrivent sur une installation existante, pas celles que le coach a supprimées",
      `depuis le premier catalogue : ${ids(ancienne)} ; installation suivie : ${ids(suivie)} ; à jour : ${ids(ajour) || "rien"}`,
    );
  }

  // une fiche du catalogue que le coach n'a pas touchée prend la
  // nouvelle version ; une fiche retouchée reste la sienne
  {
    const base = exercicesDeBase().slice(0, 4);
    const copie = (e) => JSON.parse(JSON.stringify(e));
    const vieille = (e) => ({ ...copie(e), variantes: e.variantes + " (avant)" });
    const [a, b, c, d] = base;
    // les dates, les collections et les numéros d'objets ne comptent pas
    const pareille = { ...copie(a), cree: 1, modifie: 2, collections: ["Mes classiques"] };
    pareille.schema.objets = pareille.schema.objets.map((o, i) => ({ ...o, id: "z" + i }));
    const stable = empreinte(pareille) === empreinte(a) && empreinte(vieille(a)) !== empreinte(a);
    // sans suivi : a ancienne version connue, b retouchée, c à jour, d ancienne inconnue
    const presents = new Map([a, b, c, d].map((e) => [e.id, e]));
    presents.set(a.id, vieille(a)).set(b.id, { ...copie(b), description: "à ma façon" }).set(d.id, vieille(d));
    const sansSuivi = misesAJour(base, presents, {}, { [a.id]: [empreinte(vieille(a))] });
    // avec suivi : d est la version livrée, b a été retouchée depuis
    const presents2 = new Map([[b.id, { ...copie(b), description: "à ma façon" }], [d.id, vieille(d)]]);
    const avecSuivi = misesAJour(base, presents2, { [b.id]: empreinte(b), [d.id]: empreinte(vieille(d)) });
    const ids = (r) => r.remplacer.map((e) => e.id).join(",");
    // un appareil en retard rapporte une vieille version malgré le suivi : ce n'est pas une retouche
    const enRetard = misesAJour(base, new Map([[a.id, vieille(a)]]), { [a.id]: empreinte(a) }, { [a.id]: [empreinte(vieille(a))] });
    // toutes les empreintes anciennes désignent une fiche dont on connaît la suite, et jamais une version actuelle
    const actuelles = new Map(exercicesDeBase().map((e) => [e.id, empreinte(e)]));
    const anciennesSaines = Object.entries(EMPREINTES_ANCIENNES).every(([id, l]) => CORRESPONDANCE[id] && !l.includes(actuelles.get(id)));
    dire(
      stable && ids(sansSuivi) === a.id && sansSuivi.suivi[c.id] === empreinte(c) && !(b.id in sansSuivi.suivi) && !(d.id in sansSuivi.suivi) &&
        ids(avecSuivi) === d.id && avecSuivi.suivi[d.id] === empreinte(d) && avecSuivi.suivi[b.id] === empreinte(b) && ids(enRetard) === a.id && anciennesSaines,
      "Une fiche du catalogue que le coach n'a pas touchée prend la nouvelle version, une fiche retouchée reste la sienne",
      `empreinte stable : ${stable} ; sans suivi : ${ids(sansSuivi) || "rien"} ; avec suivi : ${ids(avecSuivi) || "rien"} ; ${Object.keys(EMPREINTES_ANCIENNES).length} fiches aux versions anciennes connues`,
    );
  }

  // l'ancien catalogue s'efface : seules partent les fiches intactes
  // dont l'exercice qui les reprend est là
  {
    const f = (id, plus = {}) => ({ id, nom: id, ...plus });
    const h = (id) => empreinte(f(id));
    const table = { v1: ["N1", 1], v2: ["N1", 2], v3: ["N9", 0], v4: [null, 0], v5: [null, 0], v6: ["v6", 1], v7: ["N1", 0] };
    const livrees = { v1: [h("v1")], v3: [h("v3")], v4: [h("v4")], v5: [h("v5")], v6: [h("v6")], v7: [h("v7")] };
    const fiches = [
      f("v1", { collections: ["Ados"] }), // rangée, pas retouchée : part
      f("v2"), // jamais vue dans l'historique, mais suivie : part
      f("v3"), // l'exercice qui la reprend n'est pas là : reste
      f("v4"), // sans successeur : part
      f("v5", { collections: ["Ados"] }), // sans successeur, mais rangée : reste
      f("v6"), // refaite sous le même nom : ce n'est pas elle qui s'efface
      f("v7", { description: "à ma façon" }), // retouchée : reste
      f("ex_moi"), // celle du coach : reste
    ];
    const partent = aRetirer(fiches, new Set(["N1", "v6"]), (id) => id === "N1", { v2: h("v2") }, livrees, table).map((x) => x.fiche.id).join(",");
    dire(partent === "v1,v2,v4", "Du premier catalogue ne s'effacent que les fiches jamais retouchées et remplacées", partent);

    const actuels = new Map(exercicesDeBase().map((e) => [e.id, e]));
    const perdues = Object.entries(CORRESPONDANCE).filter(([, [vers, etape]]) => vers && (!actuels.has(vers) || etape > phasesDe(actuels.get(vers).schema).length));
    dire(!perdues.length, `Les ${Object.keys(CORRESPONDANCE).length} fiches du premier catalogue mènent à un exercice et une étape qui existent`, perdues.map(([id]) => id).join(", "));

    const vieux = Object.keys(CORRESPONDANCE).find((id) => !Store.exercices.exact(id) && Store.exercices.exact(CORRESPONDANCE[id][0]));
    if (!vieux) dire(null, "Ancien identifiant dans une séance", "épreuve non jouée : bibliothèque absente de ce navigateur");
    else {
      const vers = CORRESPONDANCE[vieux][0];
      dire(
        Store.exercices.get(vieux).id === vers && Store.exercices.idActuel(vieux) === vers && Store.exercices.exact(vieux) === null && Store.exercices.get("inconnu") === null && Store.exercices.get(null) === null,
        "Un bloc qui cite une ancienne fiche trouve l'exercice qui la reprend, et la synchro ne les confond pas",
        `${vieux} → ${vers}`,
      );
    }
  }

  // une collection vide n'est pas écrite (sinon la synchro réécrit tout)
  const sans = exerciceSain({ id: "ex_c", nom: "A", collections: [] });
  const avec = exerciceSain({ id: "ex_c", nom: "A", collections: [" Ados ", "Ados", "", 3] });
  dire(
    !("collections" in sans) && JSON.stringify(avec.collections) === '["Ados"]' && !("collections" in exerciceSain({ id: "ex_d", nom: "B" })),
    "Les collections ne s'écrivent que si elles portent quelque chose",
    `vide → absent ; [" Ados ","Ados","",3] → ${JSON.stringify(avec.collections)}`,
  );
}

/* Les dates courtes se lisent comme on les dit : « Le mettre au
   16 déc. », et l'année n'apparaît que si ce n'est pas celle-ci. */
function verifierDatesCourtes() {
  groupe("Dates");
  const an = new Date().getFullYear();
  const ici = formaterCourt(`${an}-12-16`);
  const ailleurs = formaterCourt(`${an - 1}-01-05`);
  dire(ici === "16 déc." && ailleurs === `5 janv. ${an - 1}` && formaterCourt("") === "", "Une date courte se lit « 16 déc. », l'année seulement si elle diffère", `${ici} · ${ailleurs}`);
}

/* L'éditeur : ce qu'on fait d'un groupe d'objets. */
function verifierEditeur() {
  groupe("Éditeur");
  const objs = [
    { id: "a", t: "cone", x: 100, y: 100 },
    { id: "b", t: "cone", x: 150, y: 110 },
    { id: "c", t: "cone", x: 260, y: 96 },
    { id: "t", t: "trait", style: "patinage", pts: [{ x: 10, y: 10 }, { x: 30, y: 30 }] },
  ];
  const ligne = aligner(objs, ["a", "b", "c"], "ligne");
  const ys = ligne.slice(0, 3).map((o) => o.y);
  dire(ys.every((y) => y === ys[0]) && ligne[3] === objs[3], "Aligner en ligne donne la même hauteur aux seuls objets choisis", ys.join(" / "));
  const rep = repartir(objs, ["a", "b", "c"]);
  dire(rep[0].x === 100 && rep[1].x === 180 && rep[2].x === 260, "Répartir garde les extrêmes et égalise les écarts", rep.slice(0, 3).map((o) => o.x).join(" / "));
  const b = bornerDeplacement(objs, -50, 0);
  dire(b.dx === -10, "Un groupe poussé contre la bande s'arrête d'un bloc, sans se tasser", `dx ${b.dx}`);
  const pris = objs.filter((o) => dansRectangle(o, { x1: 0, y1: 0, x2: 120, y2: 120 })).map((o) => o.id);
  dire(pris.join() === "a,t", "Le lasso prend les objets dont le centre est dedans", pris.join());
  const cs = copies([objs[0]], 12);
  dire(cs[0].id !== "a" && cs[0].x === 112 && objs[0].x === 100, "Une copie a son identifiant, se décale et laisse l'original", `${cs[0].id} ${cs[0].x}`);
  // les phases
  const simple = { vue: "entiere", objets: [objs[0]] };
  const rendu = avecPhases(simple, phasesDe(simple));
  dire(!("suite" in rendu) && !("nomPhase" in rendu) && rendu.objets.length === 1, "Un schéma d'une seule phase s'écrit exactement comme avant", Object.keys(rendu).join(","));
  const trois = avecPhases(simple, [
    { nom: "Mise en place", objets: [objs[0]] },
    { nom: "", objets: [objs[1]] },
    { nom: "Sortie", objets: [] },
  ]);
  const relu = phasesDe(trois);
  dire(
    trois.objets[0].id === "a" && trois.nomPhase === "Mise en place" && relu.length === 3 && relu[2].nom === "Sortie" && schemaDePhase(trois, 1).objets[0].id === "b",
    "Les phases font l'aller-retour, la première restant schema.objets",
    relu.map((p) => `${p.nom || "—"}:${p.objets.length}`).join(" "),
  );
  const sain = exerciceSain({ id: "x", nom: "x", schema: { vue: "entiere", objets: [], nomPhase: "seule", suite: { 0: { nom: " B ", objets: { 0: objs[0] } } } } });
  const vide = exerciceSain({ id: "y", nom: "y", schema: { vue: "entiere", objets: [], nomPhase: "seule", suite: [] } });
  dire(
    sain.schema.suite.length === 1 && sain.schema.suite[0].nom === "B" && sain.schema.suite[0].objets.length === 1 && sain.schema.nomPhase === "seule" && !("suite" in vide.schema) && !("nomPhase" in vide.schema),
    "Les phases revenues de la synchro sont remises en tableaux, et les vides effacées",
    JSON.stringify(sain.schema.suite),
  );
  // chaque phase peut avoir sa vue, et ne l'écrit que si elle diffère
  {
    const mixte = avecPhases({ vue: "moitie", objets: [] }, [
      { nom: "Un", vue: "moitie", objets: [{ t: "joueur", x: 100, y: 100 }] },
      { nom: "Deux", vue: "entiere", objets: [{ t: "joueur", x: 500, y: 100 }] },
      { nom: "Trois", vue: "moitie", objets: [{ t: "texte", x: 200, y: 150, texte: "En revers uniquement, dans les deux sens" }] },
    ]);
    const apres = exerciceSain({ id: "m", nom: "m", schema: JSON.parse(JSON.stringify(mixte)) }).schema;
    const vues = phasesDe(apres).map((_, i) => schemaDePhase(apres, i).vue).join(",");
    const [l0, l1, l2] = [0, 1, 2].map((i) => vueDeLecture(apres, i));
    dire(
      vues === "moitie,entiere,moitie" && !("vue" in apres.suite[1]) && l1 === null && l0 && l0.w === l2.w && l0.w < 600,
      "Une phase garde sa propre vue, et seules celles qui partagent la même se cadrent ensemble",
      `${vues} ; demi-glaces lues sur ${l0 && l0.w} de large`,
    );
  }
  const z = cadreZoom("entiere", 2, 500, -20);
  dire(z.w === 300 && z.h === 150 && z.x === 300 && z.y === 0, "Le zoom ne montre jamais au-delà de la glace", `${z.x} ${z.y} ${z.w} ${z.h}`);
}

/* ── D'où l'on vient ──────────────────────────────────────────

   Revenir à un écran déjà traversé doit le retrouver (et oublier ce
   qu'on a ouvert depuis) ; un écran neuf part du haut. Les routes de
   l'épreuve sont des listes : elles ne s'inscrivent pas dans les
   récents de l'utilisateur. */

function verifierNavigation() {
  groupe("Navigation");
  const r = lireRoute("#/seance/abc/glace?x=1#bilan");
  dire(r.nom === "seance" && r.id === "abc" && r.action === "glace", "Une adresse se lit en écran, objet et vue", `${r.nom} / ${r.id} / ${r.action}`);
  // la pile vit dans le module : un second tour d'épreuves dans la même
  // page partait de celle du premier. Deux écrans inédits l'en isolent.
  const t = Date.now();
  Navigation.arriver(`#/verifier-a-${t}`);
  Navigation.arriver(`#/verifier-b-${t}`);
  const neufs = [Navigation.arriver("#/seances"), Navigation.arriver("#/exercices?categorie=tir"), Navigation.arriver("#/groupes")];
  const retour = Navigation.arriver("#/exercices?categorie=tir");
  const p = Navigation.provenance();
  dire(
    neufs.every((x) => x === null) && typeof retour === "number" && p && p.hash === "#/seances" && p.direct,
    "Revenir à l'écran précédent reprend sa position",
    `neufs : ${JSON.stringify(neufs)} · retour : ${retour} · provenance : ${p && p.hash}`,
  );
  // rouvrir par un autre chemin un écran vu plus tôt est une visite
  // neuve : le chemin réel (groupes → séances) ne doit pas se perdre
  Navigation.arriver("#/groupes");
  const revisite = Navigation.arriver("#/seances");
  const q = Navigation.provenance();
  dire(
    revisite === null && q && q.hash === "#/groupes",
    "Rouvrir un écran vu plus tôt garde le chemin réel",
    `reprise : ${revisite} · provenance : ${q && q.hash}`,
  );
}

/* ── Compléter autour des cadenas ─────────────────────────────

   Ce que le coach a cadenassé est un choix : une proposition qui le
   rogne, le déplace hors de sa catégorie ou le propose une seconde
   fois trahit exactement ce que le cadenas promettait. */

function verifierCadenas() {
  groupe("Compléter autour des cadenas");
  if (Store.exercices.tous().length < 50 || !Store.exercices.get("evo_tir_poignet")) {
    return void dire(null, "Bibliothèque absente de ce navigateur", "épreuve non jouée : ouvrir l'appli une fois installe le catalogue");
  }
  const tir = Store.exercices.get("evo_tir_poignet");
  for (let essai = 0; essai < 40; essai++) {
    // la proposition tire au sort : on rejoue pour ne pas passer par
    // chance — à six tirages, un défaut qui touchait 3 % d'entre eux
    // (une minute de trop) passait cinq fois sur six
    const se = {
      id: "se_verif_cadenas",
      date: "2026-12-30",
      duree_glace: 60,
      groupeId: null,
      blocs: [
        { id: "bl_mot", exerciceId: null, titre: "Mot du coach", duree: 3, note: "", verrou: true },
        { id: "bl_x", exerciceId: "evo_mise_en_train", titre: "Tour", duree: 5, note: "" },
        { id: "bl_tir", exerciceId: tir.id, titre: tir.nom, duree: 13, note: "côté revers", verrou: true },
      ],
    };
    const r = proposerDeroule(se);
    const gardeTir = r.blocs.find((b) => b.id === "bl_tir");
    const total = r.blocs.reduce((t, b) => t + b.duree, 0);
    const iTir = r.blocs.findIndex((b) => b.id === "bl_tir");
    const patinages = r.blocs.map((b, i) => ({ b, i })).filter(({ b }) => (Store.exercices.get(b.exerciceId) || {}).categorie === "patinage");
    const ok =
      r.blocs[0].id === "bl_mot" &&
      gardeTir && gardeTir.duree === 13 && gardeTir.note === "côté revers" &&
      r.blocs.filter((b) => b.exerciceId === tir.id).length === 1 &&
      !r.blocs.some((b) => b.id === "bl_x") &&
      total === 60 &&
      patinages.every(({ i }) => i < iTir);
    if (!ok) {
      return void dire(false, "Un cadenas n'a pas été tenu", `essai ${essai + 1} : ${r.blocs.map((b) => `${b.titre} ${b.duree}′`).join(" · ")} (total ${total})`);
    }
  }
  // une glace courte où les cadenas prennent la moitié du temps : la
  // proposition en faisait 36 à 40 minutes pour 30
  for (let essai = 0; essai < 20; essai++) {
    const r = proposerDeroule({
      id: "se_verif_court",
      date: "2026-12-30",
      duree_glace: 30,
      groupeId: null,
      blocs: [
        { id: "bl_mot", exerciceId: null, titre: "Mot du coach", duree: 3, note: "", verrou: true },
        { id: "bl_tir", exerciceId: tir.id, titre: tir.nom, duree: 13, note: "", verrou: true },
      ],
    });
    const total = r.blocs.reduce((t, b) => t + b.duree, 0);
    if (total !== 30) return void dire(false, "Une glace courte déborde autour des cadenas", `essai ${essai + 1} : ${total}′ pour 30′`);
  }
  dire(true, "Les blocs cadenassés sont gardés tels quels, à leur rang, sans doublon", "quarante tirages : « Mot du coach » reste en tête, le tir garde ses 13′ et sa consigne, la séance tombe juste à 60′ — et à 30′ quand les cadenas en prennent la moitié");
}

/* ── Les étapes que joue un bloc ──────────────────────────────── */

function verifierEtapes() {
  groupe("Étapes jouées par un bloc");
  const base = exercicesDeBase();
  const evo = base.filter((e) => e.schema.suite);
  const ecarts = evo.filter((e) => {
    const l = etapesDe(e);
    return l.length !== phasesDe(e.schema).length || minutesDesEtapes(e) !== e.duree || l.some((x, i) => !x.consigne || x.nom !== phasesDe(e.schema)[i].nom || (i < l.length - 1 && !x.passage));
  });
  dire(evo.length > 100 && !ecarts.length, "Les étapes se lisent dans la description : nom, minutes, consigne, passage", ecarts.length ? ecarts.map((e) => e.id).join(", ") : `${evo.length} exercices, une étape par dessin, et leur somme fait la durée`);
  dire(base.filter((e) => !e.schema.suite).every((e) => !etapesDe(e).length) && !etapesDe({ description: "1. On se place.\n2. On tire." }).length, "Un exercice d'un seul tenant, ou une simple liste numérotée, n'a pas d'étapes");

  const ex = base.find((e) => e.id === "evo_mise_en_train");
  const joue = exerciceJoue(ex, [2, 4]);
  const phases = phasesDe(joue.schema);
  dire(
    joue.duree === 6 && /^4 à 30 patineurs/.test(joue.description) && /2\. Dissocier/.test(joue.description) && !/3\. Réagir/.test(joue.description) &&
      phases.map((p) => p.n).join() === "2,4" && phases[1].nom === "Avec le palet" && ex.schema.suite.length === 3,
    "Réduit aux étapes 2 et 4 : leur texte, leurs dessins, leur numéro, et la fiche intacte",
  );
  const mixte = evo.find((e) => e.schema.suite.some((p) => p.vue));
  const k = phasesDe(mixte.schema).findIndex((p) => p.vue);
  dire(schemaDePhase(exerciceJoue(mixte, [k + 1]).schema, 0).vue === mixte.schema.suite[k - 1].vue, "Une étape jouée seule garde sa propre vue");

  const garde = seanceSaine({ id: "se_e", blocs: [{ id: "b", exerciceId: "x", etapes: { 0: "3", 1: 1, 2: 3 } }, { id: "c", etapes: [] }] });
  dire(garde.blocs[0].etapes.join() === "1,3" && !("etapes" in garde.blocs[1]), "Le champ « etapes » revient propre de la synchro, et n'existe pas vide");
  const m = { titre: "A", blocs: [{ exerciceId: "x", titre: "X", duree: 5, note: "" }] };
  dire(empreinteSeance(m) !== empreinteSeance({ ...m, blocs: [{ ...m.blocs[0], etapes: [1] }] }), "Changer les étapes d'une séance type, c'est la retoucher");

  if (!Store.exercices.exact(ex.id)) return void dire(null, "Bibliothèque absente de ce navigateur", "suite non jouée : ouvrir l'appli une fois installe le catalogue");
  const b = { id: "b", exerciceId: ex.id, titre: ex.nom, duree: 6, note: "Doucement" };
  dire(etapesDuBloc(b, ex) === null && etapesDuBloc({ ...b, etapes: [1, 9] }, ex).join() === "1" && etapesDuBloc({ ...b, etapes: [9] }, ex) === null, "Sans choix, ou avec un numéro qui n'existe plus, rien ne se perd");
  choisirEtapes(b, ex, [4, 2]);
  const dit = b.etapes.join();
  choisirEtapes(b, ex, [1, 2, 3, 4]);
  dire(dit === "2,4" && !("etapes" in b), "Tout recocher efface le choix");
  if (!Store.exercices.exact("cat_grand_huit_echauffement")) {
    const [vers, n] = CORRESPONDANCE.cat_grand_huit_echauffement;
    const vieux = exerciceDuBloc({ id: "v", exerciceId: "cat_grand_huit_echauffement" });
    dire(vieux.ex.id === vers && (n ? vieux.etapes.join() === String(n) : vieux.etapes === null), "Un bloc d'avant la refonte joue l'étape que sa fiche est devenue", n ? `étape ${n}` : "étape non désignée : tout l'exercice");
  }
  const f = feuille({ titre: "A", duree_glace: 60, blocs: [{ ...b, etapes: [2, 4] }] });
  dire(f.plan.lignes[0].note === "Étapes 2 et 4 sur 4 — Doucement" && phasesDe(f.fiches[0].schema).length === 2 && !/Réagir/.test(f.fiches[0].description), "La feuille imprimée ne porte que les étapes jouées");

  // la proposition donnait 4 minutes à des exercices de 18 : sept blocs
  // sur dix recevaient moins des trois quarts de leur temps
  let vus = 0;
  let courts = 0;
  let faux = 0;
  for (let i = 0; i < 60; i++) {
    const r = proposerDeroule({ id: "se_verif_etapes", date: "2026-12-30", duree_glace: 60, groupeId: null, blocs: [] });
    if (r.blocs.reduce((t, x) => t + x.duree, 0) !== 60) faux++;
    for (const x of r.blocs) {
      const { ex: e, etapes } = exerciceDuBloc(x);
      if (!e || !etapesDe(e).length) continue;
      vus++;
      if (x.duree < minutesDesEtapes(e, etapes) * 0.75) courts++;
    }
  }
  dire(vus > 100 && courts / vus < 0.1 && !faux, "« Proposer » choisit des étapes qui tiennent dans le temps du bloc", `60 tirages : ${courts} bloc${courts > 1 ? "s" : ""} trop court${courts > 1 ? "s" : ""} sur ${vus}`);
}

/* ── Où en est un groupe ──────────────────────────────────────── */

function verifierProgression() {
  groupe("Suivi des étapes par groupe");
  const id = "evo_freiner";
  const ex = Store.exercices.exact(id);
  if (!ex) return void dire(null, "Bibliothèque absente de ce navigateur", "épreuve non jouée : ouvrir l'appli une fois installe le catalogue");
  let j = 0;
  const seance = (etapes, note, plus = {}) => {
    j++;
    const date = `2026-01-${String(j).padStart(2, "0")}`;
    return { id: `s${j}`, date, blocs: [{ id: "b", exerciceId: id, titre: "x", duree: 10, note: "", etapes, ...plus.bloc }], bilan: note === undefined ? null : { fait: true, blocs: { b: { fait: true, note, ...plus.bilan } } } };
  };
  const etat = (...l) => progression(l).get(id);
  const reprise = (...l) => (etat(...l) || {}).reprise;

  dire(reprise(seance([1, 2], 3)) === 3, "« Bien » sur les étapes 1 et 2 : on reprend à la 3");
  dire(reprise(seance([1, 2], 2)) === 2, "« Correct » : la dernière jouée se refait");
  dire(reprise(seance([1, 2], 1)) === 1 && etat(seance([1, 2], 1)).revoir, "« À revoir » : on reprend à la première des deux");
  dire(reprise(seance([1, 2], 2, { bilan: { etapes: { e1: false, e2: true } } })) === 1, "Ce que le coach coche l'emporte sur la note");
  dire(reprise(seance([1, 2])) === 2 && reprise(seance([1, 2]), seance([2, 3]), seance([3])) === 4, "Sans bilan, une étape se refait une fois, puis on avance");
  dire(reprise(seance([1, 2], 3), seance([2], null)) === 3 && reprise(seance([1, 2], 3), seance([2], 1)) === 2, "Rejouer sans noter ne fait rien perdre ; « à revoir » remet l'étape au travail");
  dire(reprise(seance([1, 3], 3)) === 4 && reprise(seance([3, 4], 3)) === null, "Une étape sautée n'est pas réclamée, et une progression se termine");
  dire(!etat(seance([1], 3, { bilan: { fait: false } })), "Un bloc décoché au bilan ne compte pas");
  dire(etat(seance(undefined, 3)).acquises.join() === "1,2", "Un bloc sans choix, en dix minutes pour vingt-deux : seulement ce qui y tenait");
  const [vague] = Object.entries(CORRESPONDANCE).find(([v, [vers, n]]) => vers === id && !n && !Store.exercices.exact(v)) || [];
  if (vague) dire(!progression([seance(undefined, 3, { bloc: { exerciceId: vague } })]).has(id), "Une ancienne fiche dont l'étape est inconnue ne crédite rien");

  dire(etapesAJouer(ex, null, 60).join() === "1,2" && etapesAJouer(ex, etat(seance([1, 2], 3)), 60).join() === "3,4" && etapesAJouer(ex, etat(seance([1, 2], 3)), 7).join() === "3" && etapesAJouer(ex, etat(seance([3, 4], 3))).join() === "4", "La suite proposée : l'étape due, et la suivante si le temps le permet");
  dire(Object.values(jugerEtapes([2, 3], JSON.parse(JSON.stringify({ note: null, etapes: { e2: true, e3: false } })))).join() === "acquise,revoir", "Les coches du bilan se relisent après un aller-retour");

  const trois = (n, id = `r${n}`) => ({ id, blocs: ["evo_freiner", "evo_conduire", "evo_tir_poignet"].map((e, i) => ({ id: `${i}`, exerciceId: e, etapes: [n] })) });
  dire(recouvrement(trois(2), [trois(1)]).communs === 0 && recouvrement(trois(2), [trois(2, "autre")]).communs === 3, "Continuer un exercice à l'étape suivante n'est pas répéter une séance");
}

/* ── Ce qui mérite qu'on dérange le coach ─────────────────────

   La file dit « j'ai quelque chose à pousser », pas « le contenu
   diverge ». Après un miroir vide, TOUT est en file : le premier
   tirage demandait de trancher entre deux versions identiques, autant
   de fois qu'il y a d'objets. On ne se tait QUE si l'on est sûr —
   l'épreuve vérifie les deux sens. */

function verifierConflits() {
  groupe("Conflits");

  const se = { id: "se_1", titre: "A", date: "2026-09-19", duree_glace: 60, blocs: [{ id: "b1", duree: 5 }], bilan: null, cree: 1, modifie: 10 };

  dire(memeContenu("seances", se, { ...se, rev: 7, updatedBy: "autre", modifie: 99 }), "Même contenu malgré rev, updatedBy et modifie différents : pas de conflit");

  // ce que rend vraiment une base Realtime : ni tableau vide ni null
  const vide = { id: "se_2", titre: "A", date: "2026-09-19", duree_glace: 60, blocs: [], bilan: null, cree: 1, modifie: 10 };
  const revenue = { id: "se_2", titre: "A", date: "2026-09-19", duree_glace: 60, cree: 1, modifie: 55, rev: 3 };
  dire(memeContenu("seances", vide, revenue), "Séance vide revenue sans « blocs » ni « bilan » : pas de conflit");

  dire(!memeContenu("seances", se, { ...se, titre: "B", rev: 7 }), "Un titre différent EST un conflit");
  dire(!memeContenu("seances", se, { ...se, blocs: [{ id: "b1", duree: 9 }], rev: 7 }), "Une durée de bloc différente EST un conflit");
  dire(!memeContenu("seances", se, { ...se, blocs: [], rev: 7 }), "Un déroulé vidé pour de bon EST un conflit");
  dire(!memeContenu("seances", se, null) && !memeContenu("seances", null, se), "Un côté absent n'est jamais « identique »");

  const g = { id: "gr_1", nom: "Adultes", niveau: "debutant", description: "", duree_glace: 60, cycles: [], cree: 1, modifie: 10 };
  dire(memeContenu("groupes", g, { id: "gr_1", nom: "Adultes", niveau: "debutant", description: "", duree_glace: 60, cree: 1, modifie: 88, rev: 2 }), "Groupe revenu sans « cycles » : pas de conflit");
  dire(!memeContenu("groupes", g, { ...g, nom: "Ados", rev: 2 }), "Un nom de groupe différent EST un conflit");

  const ex = { id: "ex_1", nom: "Tir", categorie: "tir", points_cles: [], corrections: [], techniques: [], schema: { vue: "entiere", objets: [] }, cree: 1, modifie: 10 };
  dire(memeContenu("exercices", ex, { id: "ex_1", nom: "Tir", categorie: "tir", schema: { vue: "entiere" }, cree: 1, modifie: 12, rev: 4 }), "Exercice revenu sans ses tableaux vides : pas de conflit");

  // l'ordre des clés d'un objet ne veut rien dire ; celui d'un tableau, si
  const a = { id: "se_3", titre: "A", blocs: [{ id: "b1" }, { id: "b2" }], cree: 1 };
  dire(memeContenu("seances", a, { blocs: [{ id: "b1" }, { id: "b2" }], titre: "A", id: "se_3", cree: 1, rev: 1 }), "L'ordre des champs n'invente pas un conflit");
  dire(!memeContenu("seances", a, { ...a, blocs: [{ id: "b2" }, { id: "b1" }], rev: 1 }), "Deux blocs intervertis SONT un conflit");
}

/* ── Le catalogue ─────────────────────────────────────────────── */

function verifierCatalogue() {
  groupe("Catalogue");
  const ex = exercicesDeBase();
  const codes = new Set(FICHES.map((f) => f.code));

  dire(ex.length > 0, `${ex.length} exercices chargés`);

  const ids = ex.map((e) => e.id);
  dire(new Set(ids).size === ids.length, "Identifiants uniques", doublons(ids));

  const cats = [...new Set(ex.map((e) => e.categorie))].filter((c) => !CATEGORIES[c]);
  dire(!cats.length, "Catégories connues", cats.join(", "));

  const tech = [...new Set(ex.flatMap((e) => e.techniques || []))].filter((t) => !codes.has(t));
  dire(!tech.length, "Codes de fiches techniques connus", tech.join(", "));

  const formes = [...new Set(ex.map((e) => e.forme))].filter((f) => !FORMES.includes(f));
  dire(!formes.length, "Formes de travail connues", formes.join(", "));

  const niv = [...new Set(ex.map((e) => e.niveau))].filter((n) => !NIVEAUX.includes(n));
  dire(!niv.length, "Niveaux connus", niv.join(", "));

  const sansSchema = ex.filter((e) => !e.schema || !Array.isArray(e.schema.objets) || !e.schema.objets.length);
  dire(!sansSchema.length, "Tous les exercices ont un schéma", sansSchema.map((e) => e.id).join(", "));

  const phaseVide = ex.filter((e) => phasesDe(e.schema).some((p) => !p.objets.length));
  dire(!phaseVide.length, "Aucune phase de schéma vide", phaseVide.map((e) => e.id).join(", "));

  const mauvaiseVue = new Set();
  const mauvaisStyle = new Set();
  const mauvaisType = new Set();
  const mauvaiseCouleur = new Set();
  const mauvaiseForme = new Set();
  const hors = [];
  for (const e of ex) {
    // toutes les phases, pas seulement la mise en place, chacune dans sa vue
    const objets = phasesDe(e.schema).flatMap((p, i) => {
      const vue = VUES[schemaDePhase(e.schema, i).vue];
      if (!vue) mauvaiseVue.add(e.id);
      return p.objets.map((o) => ({ o, limite: vue ? vue.w : 0 }));
    });
    for (const { o, limite } of objets) {
      if (!TYPES.includes(o.t)) mauvaisType.add(`${e.id} : ${o.t}`);
      if (o.t === "trait" && !STYLES.includes(o.style)) mauvaisStyle.add(o.style);
      if (o.couleur && !COULEURS.includes(o.couleur)) mauvaiseCouleur.add(o.couleur);
      if (o.t === "joueur" && !FORMES_JOUEUR.includes(o.forme)) mauvaiseForme.add(o.forme);
      const points = o.t === "trait" ? o.pts : [{ x: o.x, y: o.y }];
      for (const p of points || []) {
        if (p.x < 0 || p.x > limite || p.y < 0 || p.y > 300) hors.push(`${e.id} (${p.x},${p.y})`);
      }
    }
  }
  dire(!mauvaiseVue.size, "Vues connues", [...mauvaiseVue].join(", "));
  dire(!mauvaisType.size, "Types d'objet connus", [...mauvaisType].join(" · "));
  dire(!mauvaisStyle.size, "Styles de trait connus", [...mauvaisStyle].join(", "));
  dire(!mauvaiseCouleur.size, "Couleurs connues", [...mauvaiseCouleur].join(", "));
  dire(!mauvaiseForme.size, "Formes de joueur connues", [...mauvaiseForme].join(", "));
  dire(!hors.length, "Aucun objet hors du cadre de la patinoire", hors.slice(0, 5).join(" · "));

  const utilisees = new Set(ex.flatMap((e) => e.techniques || []));
  const jamais = FICHES.filter((f) => !utilisees.has(f.code));
  dire(
    !jamais.length,
    "Chaque fiche technique est atteignable",
    jamais.length ? `${jamais.length} fiche(s) qu'aucun exercice ne vise : ${jamais.map((f) => f.code).join(", ")} — le compteur du groupe ne pourra jamais se remplir` : "",
  );
}

function doublons(liste) {
  const vus = new Set();
  const deux = new Set();
  for (const x of liste) (vus.has(x) ? deux : vus).add(x);
  return [...deux].join(", ");
}

/* ── La recherche ─────────────────────────────────────────────── */

function verifierRecherche() {
  groupe("Recherche");
  const ex = exercicesDeBase();
  const combien = (q) => filtrer(ex, { q, categorie: "" }).length;

  const sansAccent = combien("echauffement");
  const avecAccent = combien("échauffement");
  dire(sansAccent > 0 && sansAccent === avecAccent, "Les accents ne comptent pas", `« echauffement » : ${sansAccent} · « échauffement » : ${avecAccent}`);

  const a = combien("tir revers");
  const b = combien("revers tir");
  dire(a > 0 && a === b, "L'ordre des mots ne compte pas", `« tir revers » : ${a} · « revers tir » : ${b}`);

  dire(combien("GARDIEN") === combien("gardien"), "La casse ne compte pas");
  dire(combien("") === ex.length, "Une recherche vide ne filtre rien");
  dire(combien("zzzzz") === 0, "Une recherche sans résultat n'en invente pas");
}

/* ── La coque hors ligne ──────────────────────────────────────────
   Le service worker ne peut pas suivre les imports : sa liste est
   écrite à la main, et un module oublié ne se voit nulle part — sauf
   au bord de la glace, sans réseau, là où l'appli reste blanche. On
   remonte donc le graphe depuis app.js et on exige que chaque module
   atteint figure dans sw.js. */

const RACINE = new URL("./", location.href);
const relatif = (u) => decodeURIComponent(new URL(u, RACINE).href.slice(RACINE.href.length));

async function texte(chemin) {
  const r = await fetch(chemin, { cache: "no-store" });
  if (!r.ok) throw new Error(String(r.status));
  return r.text();
}

async function verifierCoque() {
  groupe("La coque hors ligne");

  let sw;
  try {
    sw = await texte("sw.js");
  } catch (e) {
    return void dire(null, "sw.js illisible", `épreuve non jouée (${e.message})`);
  }
  const liste = (chemin) => sw.includes(`"./${chemin}"`);

  // 1. tout ce qu'on atteint depuis app.js
  const vus = new Set();
  const aVoir = ["js/app.js"];
  const illisibles = [];
  while (aVoir.length) {
    const chemin = aVoir.pop();
    if (vus.has(chemin)) continue;
    vus.add(chemin);
    let src;
    try {
      src = await texte(chemin);
    } catch {
      illisibles.push(chemin);
      continue;
    }
    for (const m of src.matchAll(/\bfrom\s*["']([^"']+)["']/g)) {
      if (m[1].startsWith(".")) aVoir.push(relatif(new URL(m[1], new URL(chemin, RACINE))));
    }
  }
  const oublies = [...vus].filter((c) => !liste(c));
  dire(!oublies.length, `Les ${vus.size} modules de l'appli sont dans sw.js`, oublies.length ? `manquent : ${oublies.join(", ")}` : "remontés depuis app.js par leurs imports");
  if (illisibles.length) dire(false, "Modules introuvables", illisibles.join(", "));

  // 2. ce que la page référence hors JavaScript
  let html = "";
  try {
    html = await texte("index.html");
  } catch {}
  const liens = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]).filter((u) => !/^(https?:|data:|#|\/)/.test(u));
  const horsListe = [...new Set(liens)].filter((u) => !liste(u));
  dire(!horsListe.length, "La feuille de style, le manifeste et les icônes aussi", horsListe.length ? `manquent : ${horsListe.join(", ")}` : liens.join(" · "));
  // les polices : sans elles hors ligne, les titres retombent sur une
  // autre famille au bord de la glace, et toute la mise en page bouge
  let css = "";
  try {
    css = await texte("css/ardoise.css");
  } catch {}
  const urls = [...new Set([...css.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => m[1]).filter((u) => !/^(https?:|data:)/.test(u)))].map((u) => relatif(new URL(u, new URL("css/ardoise.css", RACINE))));
  const urlsHors = urls.filter((u) => !liste(u));
  dire(!urlsHors.length, "Ce que la feuille de style charge (polices) aussi", urlsHors.length ? `manquent : ${urlsHors.join(", ")}` : urls.join(" · ") || "rien");
  dire(liste("") && liste("index.html"), "La page elle-même est dans la coque", "« ./ » et « ./index.html » — une adresse jamais visitée retombe dessus");

  // 3. la liste ne promet rien qui n'existe pas
  const promis = [...new Set([...sw.matchAll(/"\.\/([^"]*)"/g)].map((m) => m[1]))].filter(Boolean);
  const absents = [];
  for (const chemin of promis) {
    try {
      await texte(chemin);
    } catch {
      absents.push(chemin);
    }
  }
  dire(!absents.length, `Les ${promis.length} fichiers promis par sw.js existent`, absents.length ? `introuvables : ${absents.join(", ")}` : "");

  // 4. le manifeste
  try {
    const m = JSON.parse(await texte("manifest.webmanifest"));
    const perdues = [];
    for (const icone of m.icons || []) {
      try {
        await texte(icone.src);
      } catch {
        perdues.push(icone.src);
      }
    }
    dire(!perdues.length && m.start_url === "./" && m.display === "standalone", "Le manifeste tient debout", perdues.length ? `icônes introuvables : ${perdues.join(", ")}` : `${(m.icons || []).length} icônes · start_url « ${m.start_url} » · ${m.display}`);
    dire((m.icons || []).some((i) => (i.purpose || "").includes("maskable")), "Une icône « maskable »", "sans elle, Android recadre le dessin au petit bonheur");
  } catch (e) {
    dire(false, "Le manifeste ne se lit pas", e.message);
  }
}

/* ── Les règles et l'aller-retour ─────────────────────────────── */

async function verifierDistant() {
  groupe("Base distante");

  if (!Distant.configure()) return dire(false, "Configuration Firebase absente");
  if (!Distant.connecte()) {
    dire(null, "Aucun compte ouvert sur cet appareil", "Connectez-vous dans Ardoise, puis relancez cette page : les épreuves des règles seront jouées.");
    return;
  }

  const moi = Distant.monEspace();
  dire(true, "Session ouverte", `espace : ${moi}`);

  const id = `_verif_${Date.now().toString(36)}`;
  const chemin = `espaces/${moi}/exercices/${id}`;
  const objet = (rev, extra = {}) => ({ id, nom: "Vérification — à effacer", categorie: "patinage", duree: 5, rev, updatedBy: moi, modifie: Date.now(), ...extra });
  restes.push(chemin);

  try {
    // 1. écriture initiale
    await Distant.ecrire(chemin, objet(1));
    dire(true, "Écriture dans mon espace acceptée");

    // 2. relecture fidèle
    const relu = await Distant.lire(chemin);
    dire(relu && relu.id === id && relu.rev === 1, "Relecture fidèle", relu ? `rev ${relu.rev}` : "rien relu");

    // 3. la garde de révision refuse une révision qui ne progresse pas
    dire(await refuse(() => Distant.ecrire(chemin, objet(1))), "Une révision qui ne progresse pas est refusée", "c'est ce qui empêche deux appareils de s'écraser en silence");

    // 4. une révision qui saute est refusée aussi
    dire(await refuse(() => Distant.ecrire(chemin, objet(5))), "Une révision qui saute est refusée");

    // 5. la révision suivante passe
    await Distant.ecrire(chemin, objet(2));
    dire(true, "La révision suivante est acceptée", "rev 2");

    // 6. on ne peut pas signer à la place d'un autre
    dire(await refuse(() => Distant.ecrire(chemin, objet(3, { updatedBy: "quelquun-dautre" }))), "Signer au nom d'un autre est refusé");

    // 7. l'identifiant doit correspondre à sa clé
    dire(await refuse(() => Distant.ecrire(chemin, objet(3, { id: "autre-chose" }))), "Un identifiant qui ne correspond pas à sa clé est refusé");

    // 8. l'espace d'un autre reste fermé
    dire(await refuse(() => Distant.lire(`espaces/un-autre-coach/exercices`)), "L'espace d'un autre coach est fermé en lecture");
    dire(await refuse(() => Distant.ecrire(`espaces/un-autre-coach/exercices/${id}`, objet(1))), "L'espace d'un autre coach est fermé en écriture");

    // 9. l'envoi groupé — c'est ainsi que part la première synchronisation
    const lot = {};
    const cheminsLot = [];
    for (let i = 0; i < 3; i++) {
      const lid = `${id}_lot${i}`;
      lot[lid] = { ...objet(1), id: lid };
      cheminsLot.push(`espaces/${moi}/exercices/${lid}`);
      restes.push(`espaces/${moi}/exercices/${lid}`);
    }
    await Distant.fusionner(`espaces/${moi}/exercices`, lot);
    dire(true, "Envoi groupé accepté", "trois objets en une requête — la première synchronisation pousse toute la bibliothèque ainsi");

    // 10. un lot dont un membre est invalide est refusé EN ENTIER
    const lotSale = { [`${id}_sale`]: { ...objet(1), id: "pas-la-bonne-cle" } };
    dire(await refuse(() => Distant.fusionner(`espaces/${moi}/exercices`, lotSale)), "Un lot invalide est refusé en entier");

    // 11. effacement
    await Distant.fusionner(`espaces/${moi}/exercices`, Object.fromEntries(cheminsLot.map((c) => [c.split("/").pop(), null])));
    await Distant.effacer(chemin);
    const apres = await Distant.lire(chemin);
    dire(apres === null, "Effacement effectif", apres === null ? "" : "l'objet est encore là");
    restes = [];

    await verifierPartage(moi, id);
  } catch (e) {
    if (e instanceof HorsLigne) dire(false, "Pas de réseau", "impossible de jouer les épreuves des règles");
    else dire(false, "Épreuve interrompue", e.message);
  } finally {
    await nettoyer();
  }
}

/* ── Confier un groupe ────────────────────────────────────────
   Ces épreuves se jouent avec un seul compte : elles vérifient qu'on
   ne peut PAS faire ce qu'il ne faut pas. Le partage lui-même demande
   deux comptes ; ce qui se teste seul, c'est la fermeture. */
async function verifierPartage(moi, marque) {
  groupe("Confier un groupe");

  const groupeEpreuve = `_verif_g_${marque.slice(7)}`;
  const monMail = Distant.session().courriel;
  const cleMail = clefCourriel(monMail);
  const autreEspace = "un-autre-coach-imaginaire";
  const cheminJeton = `invitations/${cleMail}/${moi}/${groupeEpreuve}`;
  restes.push(cheminJeton);

  // j'invite chez moi : accepté
  await Distant.ecrire(cheminJeton, { nomGroupe: "Épreuve", par: moi, le: Date.now() });
  dire(true, "Je peux déposer une invitation dans mon espace");

  // et je la relis, parce que c'est mon adresse
  const relu = await Distant.lire(cheminJeton);
  dire(relu && relu.par === moi, "Je relis l'invitation qui m'est adressée", "c'est ce qui permet à l'invité de la trouver sans connaître l'identifiant de qui l'invite");

  // l'invitation de quelqu'un d'autre reste fermée
  dire(
    await refuse(() => Distant.lire(`invitations/${clefCourriel("quelquun-dautre@exemple.fr")}`)),
    "Les invitations adressées à un autre restent fermées",
  );

  // je ne peux pas inviter au nom d'un autre coach
  dire(
    await refuse(() => Distant.ecrire(`invitations/${cleMail}/${autreEspace}/${groupeEpreuve}`, { nomGroupe: "X", par: autreEspace, le: Date.now() })),
    "Inviter au nom d'un autre coach est refusé",
  );

  // ★ l'épreuve qui compte : se déclarer co-coach sans invitation
  dire(
    await refuse(() =>
      Distant.ecrire(`espaces/${autreEspace}/coachs/${groupeEpreuve}/${moi}`, { nom: "moi", courriel: monMail, depuis: Date.now() }),
    ),
    "Se déclarer co-coach sans invitation est refusé",
    "c'est la seule chose qui sépare un groupe privé d'un groupe ouvert à tous",
  );

  // les séances d'un groupe qu'on ne m'a pas confié
  dire(await refuse(() => Distant.lire(`espaces/${autreEspace}/seances/${groupeEpreuve}`)), "Les séances d'un groupe non confié sont fermées");
  dire(await refuse(() => Distant.lire(`espaces/${autreEspace}/bibliotheques/${groupeEpreuve}`)), "La bibliothèque d'un groupe non confié est fermée");
  dire(await refuse(() => Distant.lire(`confies/un-autre-identifiant`)), "La liste des groupes confiés à un autre est fermée");

  // je retire mon invitation d'épreuve
  await Distant.effacer(cheminJeton);
  dire((await Distant.lire(cheminJeton)) === null, "Une invitation s'annule");
  restes = restes.filter((c) => c !== cheminJeton);
}

/* Vrai si l'appel est refusé — c'est le résultat attendu de ces
   épreuves-là. Un appel qui PASSE alors qu'il devrait être refusé est
   le pire des cas : la règle ne protège pas ce qu'on croit. */
async function refuse(appel) {
  try {
    await appel();
    return false;
  } catch (e) {
    if (e instanceof HorsLigne) throw e;
    return true;
  }
}

async function nettoyer() {
  const echecs = [];
  for (const chemin of restes) {
    try {
      await Distant.effacer(chemin);
    } catch (e) {
      echecs.push(chemin);
    }
  }
  if (echecs.length) dire(false, "Objets d'épreuve non effacés", `à supprimer à la main : ${echecs.join(", ")}`);
  restes = [];
}

/* ── Le tour complet ──────────────────────────────────────────── */

export async function lancer(conteneur, resume) {
  sortie = conteneur;
  sortie.replaceChildren();
  restes = [];
  resume.textContent = "Épreuves en cours…";
  resume.className = "resume";

  verifierCatalogue();
  verifierDoublons();
  verifierAssainissement();
  verifierConflits();
  verifierCadenas();
  verifierEtapes();
  verifierProgression();
  verifierNavigation();
  verifierBibliotheque();
  verifierDatesCourtes();
  verifierEditeur();
  verifierRecherche();
  await verifierCoque();
  await verifierDistant();

  const c = compter();
  resume.textContent = c.ko
    ? `${c.ko} épreuve${c.ko > 1 ? "s" : ""} en échec sur ${c.total}.`
    : `${c.ok} épreuve${c.ok > 1 ? "s" : ""} passée${c.ok > 1 ? "s" : ""}${c.passes ? `, ${c.passes} non jouée${c.passes > 1 ? "s" : ""}` : ""}.`;
  resume.className = `resume ${c.ko ? "rouge" : "vert"}`;
}
