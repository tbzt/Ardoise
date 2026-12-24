/* Analyse — ce qu'un groupe a déjà fait, et ce que ça dit.
   Rien n'est stocké ici : tout se recalcule à partir des séances et des
   bilans. Les règles sont volontairement simples et lisibles ; un coach
   doit pouvoir comprendre pourquoi l'appli lui dit quelque chose. */
import { Store, estPause } from "./store.js";
import { etapesDuBloc } from "./etapes.js";
import { CATEGORIES } from "../data/catalogue.js";
import { aujourdhuiIso, sansAccents } from "./dom.js";

/* Part de temps de glace conseillée, par catégorie, pour un groupe
   d'adultes débutants. Ce n'est pas une loi : c'est le point de départ
   des conseils, et il se lit dans l'écran du groupe. */
export const CIBLE = { echauffement: 8, patinage: 30, maniement: 15, passe: 15, tir: 12, jeu: 15, retour: 5 };

/* Une séance compte comme faite si son bilan le dit, ou si sa date est
   passée et qu'elle avait un déroulé. */
export function estFaite(se) {
  if (se.modele) return false;
  if (se.bilan && se.bilan.fait) return true;
  return !!(se.date && se.date < aujourdhuiIso() && se.blocs && se.blocs.length);
}

/* Un modèle n'a pas lieu : il ne se fait pas, ne s'annonce pas « à
   venir » et ne réclame aucun bilan. On en part pour une vraie séance. */
export function estModele(se) {
  return !!(se && se.modele);
}

export function seancesDuGroupe(groupeId) {
  return Store.seances
    .toutes()
    .filter((s) => s.groupeId === groupeId && !s.modele)
    .sort((a, b) => (a.date || "").localeCompare(b.date || "") || a.cree - b.cree);
}

export function seancesFaites(groupeId) {
  return seancesDuGroupe(groupeId).filter(estFaite);
}

/* Les blocs réellement faits : le bilan peut en avoir décoché. */
export function blocsFaits(se) {
  const b = (se.bilan && se.bilan.blocs) || {};
  return (se.blocs || []).filter((x) => !(b[x.id] && b[x.id].fait === false));
}

/* Minutes par catégorie sur une liste de séances. Les blocs libres vont
   dans « libre ». */
export function repartition(seances) {
  const minutes = {};
  let total = 0;
  for (const se of seances) {
    for (const b of blocsFaits(se)) {
      const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
      const cat = ex ? ex.categorie : "libre";
      const d = Number(b.duree) || 0;
      minutes[cat] = (minutes[cat] || 0) + d;
      total += d;
    }
  }
  return { minutes, total };
}

/* Pour chaque exercice : combien de fois, la dernière date, il y a
   combien de séances, et les notes de bilan reçues. */
export function usageExercices(seances) {
  const faites = seances.filter(estFaite);
  const carte = new Map();
  faites.forEach((se, i) => {
    const rang = faites.length - 1 - i; // 0 = la plus récente
    const notes = (se.bilan && se.bilan.blocs) || {};
    for (const b of blocsFaits(se)) {
      if (!b.exerciceId) continue;
      const id = Store.exercices.idActuel(b.exerciceId);
      if (!carte.has(id)) carte.set(id, { exerciceId: id, titre: b.titre, fois: 0, derniere: null, rang: null, notes: [], minutes: 0 });
      const u = carte.get(id);
      u.fois++;
      u.minutes += Number(b.duree) || 0;
      u.derniere = se.date;
      u.rang = rang;
      u.titre = b.titre || u.titre;
      const n = notes[b.id] && notes[b.id].note;
      if (n) u.notes.push(n);
    }
  });
  return carte;
}

/* À quel point une séance ressemble aux autres du groupe : part des
   exercices déjà dans une même autre séance. Le même exercice à des
   étapes différentes n'est pas une répétition, c'est une progression. */
export function recouvrement(se, autres) {
  const idsDe = (s) =>
    new Map(
      (s.blocs || [])
        .filter((b) => b.exerciceId)
        .map((b) => {
          const ex = Store.exercices.get(b.exerciceId);
          return [ex ? ex.id : b.exerciceId, ex ? etapesDuBloc(b, ex) : null];
        }),
    );
  const pareilles = (x, y) => !x || !y || x.some((n) => y.includes(n));
  const ids = idsDe(se);
  if (!ids.size) return { ratio: 0, communs: 0, avec: null };
  let meilleur = { ratio: 0, communs: 0, avec: null };
  for (const autre of autres) {
    if (autre.id === se.id) continue;
    const autresIds = idsDe(autre);
    let communs = 0;
    for (const [id, ns] of ids) if (autresIds.has(id) && pareilles(ns, autresIds.get(id))) communs++;
    const ratio = communs / ids.size;
    if (ratio > meilleur.ratio) meilleur = { ratio, communs, avec: autre };
  }
  return meilleur;
}

/* Les blocs notés « à revoir » dans les dernières séances faites. */
export function aRevoir(seances, n = 3) {
  const faites = seances.filter(estFaite).slice(-n);
  const out = [];
  for (const se of faites) {
    const notes = (se.bilan && se.bilan.blocs) || {};
    for (const b of se.blocs || []) {
      // une pause notée « à revoir » dans un ancien bilan ne doit pas
      // ressortir : la règle se tient ici, pas dans chaque écran
      if (estPause(b)) continue;
      const r = notes[b.id];
      if (r && r.note === 1) out.push({ titre: b.titre, exerciceId: b.exerciceId && Store.exercices.idActuel(b.exerciceId), date: se.date, commentaire: r.commentaire || "" });
    }
  }
  return out;
}

/* Note moyenne des blocs d'une séance (1 à 3), ou null. */
export function noteMoyenne(se) {
  const notes = Object.values((se.bilan && se.bilan.blocs) || {})
    .map((r) => r.note)
    .filter(Boolean);
  if (!notes.length) return null;
  return notes.reduce((a, b) => a + b, 0) / notes.length;
}

/* Les conseils : des phrases, chacune issue d'une règle nommée. */
export function conseils(groupeId) {
  const faites = seancesFaites(groupeId);
  const out = [];
  if (!faites.length) {
    out.push({ type: "info", texte: "Aucune séance faite avec ce groupe pour l'instant : l'analyse commencera après la première." });
    return out;
  }
  const recentes = faites.slice(-4);
  const { minutes, total } = repartition(recentes);
  if (total) {
    for (const [cat, cible] of Object.entries(CIBLE)) {
      if (cible < 10) continue;
      const part = ((minutes[cat] || 0) / total) * 100;
      if (part < cible / 2) {
        out.push({
          type: "equilibre",
          texte: `Peu de ${CATEGORIES[cat].libelle.toLowerCase()} ${recentes.length > 1 ? `sur les ${recentes.length} dernières séances` : "sur la dernière séance"} : ${Math.round(part)} % du temps, contre ${cible} % conseillé.`,
          categorie: cat,
        });
      }
    }
  }
  // une catégorie absente des trois dernières séances
  const trois = faites.slice(-3);
  if (trois.length >= 2) {
    for (const cat of ["patinage", "passe", "tir", "jeu"]) {
      const presente = trois.some((se) => blocsFaits(se).some((b) => {
        const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
        return ex && ex.categorie === cat;
      }));
      if (!presente) out.push({ type: "absence", texte: `Pas de ${CATEGORIES[cat].libelle.toLowerCase()} depuis ${trois.length} séances.`, categorie: cat });
    }
  }
  // répétition
  if (faites.length >= 2) {
    const derniere = faites[faites.length - 1];
    const r = recouvrement(derniere, faites.slice(0, -1));
    if (r.ratio >= 0.6) out.push({ type: "repetition", texte: `La dernière séance reprenait ${r.communs} exercice${r.communs > 1 ? "s" : ""} de celle du ${formaterCourt(r.avec.date)} : varier la prochaine.` });
  }
  // à revoir
  const rev = aRevoir(faites, 2);
  if (rev.length) out.push({ type: "revoir", texte: `À retravailler d'après les derniers bilans : ${[...new Set(rev.map((x) => x.titre))].slice(0, 4).join(", ")}.` });
  // exercices jamais faits
  const usage = usageExercices(faites);
  const jamais = Store.exercices.tous().filter((e) => !usage.has(e.id)).length;
  if (jamais) out.push({ type: "info", texte: `${jamais} exercice${jamais > 1 ? "s" : ""} de la bibliothèque n'${jamais > 1 ? "ont" : "a"} jamais été fait${jamais > 1 ? "s" : ""} avec ce groupe.` });
  // bilans manquants
  const sansBilan = faites.filter((se) => !(se.bilan && se.bilan.fait)).length;
  if (sansBilan) out.push({ type: "info", texte: `${sansBilan} séance${sansBilan > 1 ? "s" : ""} passée${sansBilan > 1 ? "s" : ""} sans bilan : deux minutes chacune suffisent pour nourrir l'historique.` });
  return out;
}

/* La cohérence d'un déroulé, au moment où on le prépare. Trois règles,
   pas davantage, et chacune sur ce que l'appli sait vraiment : la
   catégorie des exercices, leur ordre, le cycle en cours. Les
   séances du catalogue, écrites comme références, n'en déclenchent
   aucune, sauf les suites de jeu du « cycle duel » (une épreuve y
   veille). Pas de règle
   sur les techniques — 80 exercices du catalogue n'en portent aucune,
   elle se tromperait une fois sur deux. Rien n'est dit d'un déroulé
   trop court pour avoir une forme (moins de quatre blocs), ni quand
   tout va bien : ce n'est pas un écran qui gronde.

   Un bloc libre compte pour l'échauffement ou le retour au calme si
   son titre le dit (« Échauffement hors glace », « Étirements ») ; les
   pauses et les mots du coach ne coupent pas une suite. */
const MOTS_ECHAUFFEMENT = /(^|\W)(echauff|mise en route|activation)/;
const MOTS_RETOUR = /(^|\W)(retour au calme|etirement|recuperation active)/;

function categorieDe(b) {
  if (b.exerciceId) {
    const ex = Store.exercices.get(b.exerciceId);
    return ex ? ex.categorie : null;
  }
  const t = sansAccents(b.titre || "");
  if (MOTS_ECHAUFFEMENT.test(t)) return "echauffement";
  if (MOTS_RETOUR.test(t)) return "retour";
  return null;
}

export function coherence(se, cycle = null) {
  const out = [];
  const blocs = (se.blocs || []).filter((b) => !estPause(b));
  const suite = blocs.map((b) => ({ b, cat: categorieDe(b) })).filter((x) => x.cat);
  if (suite.length < 4) return out;
  const rang = (x) => {
    const n = blocs.indexOf(x.b) + 1;
    return n === 1 ? "1ᵉʳ" : `${n}ᵉ`;
  };

  // 1. on ne commence pas à froid, on finit par revenir au calme. Un
  // patinage lent ou des passes à l'arrêt en ouverture SONT un
  // échauffement (la « Première glace » du catalogue commence ainsi) :
  // ce qui compte, c'est de ne pas tirer ni sprinter avant.
  const premier = suite[0];
  if (premier.cat === "tir" || premier.cat === "jeu") {
    const ech = suite.findIndex((x) => x.cat === "echauffement");
    out.push({
      type: "ordre",
      texte: `La séance commence à froid par « ${premier.b.titre} » (${CATEGORIES[premier.cat].libelle.toLowerCase()})${ech > 0 ? ` ; l'échauffement n'arrive qu'en ${rang(suite[ech])} position` : ""}.`,
    });
  }
  const ret = suite.map((x) => x.cat).lastIndexOf("retour");
  if (ret === -1) out.push({ type: "ordre", texte: `Pas de retour au calme : la séance s'arrête sur « ${suite[suite.length - 1].b.titre} ».` });
  else if (ret < suite.length - 1) out.push({ type: "ordre", texte: `Le retour au calme est suivi de « ${suite[ret + 1].b.titre} ».` });

  // 2. le cycle en cours vise des catégories : la séance en sert-elle une ?
  const visees = (cycle && cycle.categories) || [];
  if (visees.length && !suite.some((x) => visees.includes(x.cat))) {
    const noms = visees.map((c) => (CATEGORIES[c] ? CATEGORIES[c].libelle.toLowerCase() : c));
    out.push({ type: "cycle", texte: `Le cycle « ${cycle.nom || "en cours"} » vise ${noms.join(", ")} : aucun bloc de la séance n'en est.` });
  }

  // 3. trois blocs ou plus de la même catégorie d'affilée. Pas le
  // patinage : c'est le socle d'une séance de débutants (30 % du temps
  // conseillé), et la « Séance type » du catalogue en enchaîne trois
  // courts, à raison. Ni l'échauffement ni le retour au calme.
  for (let i = 0; i < suite.length; ) {
    let j = i;
    while (j + 1 < suite.length && suite[j + 1].cat === suite[i].cat) j++;
    const n = j - i + 1;
    const cat = suite[i].cat;
    if (n >= 3 && cat !== "echauffement" && cat !== "retour" && cat !== "patinage") {
      const nom = CATEGORIES[cat] ? CATEGORIES[cat].libelle.toLowerCase() : cat;
      out.push({ type: "suite", texte: `${n} blocs de ${nom} d'affilée, du ${rang(suite[i])} au ${rang(suite[j])} : en intercaler un d'une autre catégorie ?` });
    }
    i = j + 1;
  }
  return out;
}

/* « 16 déc. », et l'année seulement si ce n'est pas celle-ci. C'était
   « 16/12/2026 » : une date de formulaire administratif, dans des
   phrases comme « Le mettre au 16/12/2026 » ou « à revoir au bilan du
   16/12/2026 », qui se lisent mieux comme on les dit. */
const MOIS_COURTS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
export function formaterCourt(iso) {
  if (!iso) return "";
  const [a, m, j] = String(iso).split("-");
  const mois = MOIS_COURTS[Number(m) - 1];
  if (!mois || !j) return String(iso);
  const annee = Number(a) !== new Date().getFullYear() ? ` ${a}` : "";
  return `${Number(j)} ${mois}${annee}`;
}

/* « fait il y a 2 séances », « jamais fait », pour la bibliothèque. */
export function libelleUsage(u) {
  if (!u) return "jamais fait";
  if (u.rang === 0) return `fait la dernière fois`;
  return `fait il y a ${u.rang + 1} séances · ${u.fois}×`;
}

/* Le cycle d'un groupe qui couvre une date (ou aujourd'hui). */
export function cycleCourant(groupe, date) {
  if (!groupe || !Array.isArray(groupe.cycles)) return null;
  const d = date || aujourdhuiIso();
  return groupe.cycles.find((c) => c.debut && c.fin && c.debut <= d && d <= c.fin) || null;
}
