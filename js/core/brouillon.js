/* Brouillon — propose un déroulé de séance à partir de la bibliothèque
   et de l'historique du groupe. Ce n'est pas une IA : c'est une suite
   de règles qu'un coach reconnaît, et chaque choix vient avec sa raison.

   La structure est celle d'une séance de débutants bien construite :
   échauffement court, un gros bloc de patinage, trois habiletés
   (palet, passes, tirs), du jeu, un retour au calme. Les parts de temps
   viennent de CIBLE, corrigées par ce que le groupe a peu travaillé
   récemment. Dans chaque catégorie, on préfère ce qui n'a jamais été
   fait, ce que le dernier bilan a marqué « à revoir », ce qui est du
   niveau du groupe — et on évite ce qu'on a fait la dernière fois. */
import { Store, blocDepuisExercice, blocLibre, estPause } from "./store.js";
import { CATEGORIES } from "../data/catalogue.js";
import { fiche } from "../data/referentiel.js";
import { etapesDe, libelleEtapes, minutesDesEtapes } from "./etapes.js";
import { progression, etapesAJouer, tientEncore, tientEnPlus } from "./progression.js";
import { CIBLE, seancesFaites, repartition, usageExercices, formaterCourt, cycleCourant } from "./analyse.js";

const ORDRE = ["echauffement", "patinage", "maniement", "passe", "tir", "jeu", "retour"];
const MAXIMUM = { echauffement: 1, patinage: 3, maniement: 2, passe: 2, tir: 2, jeu: 2, retour: 1 };

function melange(n) {
  return (Math.random() - 0.5) * n;
}

/* Les minutes visées par catégorie : la cible, corrigée par les
   déficits des quatre dernières séances, puis ramenée au temps dispo. */
function objectifsMinutes(dispo, faites, cycle) {
  const recentes = faites.slice(-4);
  const { minutes, total } = repartition(recentes);
  // une seule séance d'historique ne justifie pas de tout basculer :
  // la correction monte en puissance avec le nombre de séances connues
  const confiance = Math.min(1, recentes.length / 3);
  const poids = {};
  const accents = [];
  for (const cat of ORDRE) {
    let p = CIBLE[cat];
    if (total && CIBLE[cat] >= 10) {
      const part = ((minutes[cat] || 0) / total) * 100;
      const ecart = (CIBLE[cat] - part) / CIBLE[cat]; // > 0 : sous-servi
      const correction = Math.max(-0.3, Math.min(0.5, ecart)) * confiance;
      p = CIBLE[cat] * (1 + correction);
      if (correction >= 0.25) accents.push(cat);
    }
    // le patinage est le socle des débutants : jamais sous 22 % du temps
    if (cat === "patinage") p = Math.max(p, 22);
    // le cycle en cours pousse ses catégories
    if (cycle && (cycle.categories || []).includes(cat)) p *= 1.5;
    poids[cat] = p;
  }
  const somme = Object.values(poids).reduce((a, b) => a + b, 0);
  const out = {};
  for (const cat of ORDRE) out[cat] = (poids[cat] / somme) * dispo;
  return { objectifs: out, accents };
}

function score(ex, u, groupe, nbFaites, p) {
  let s = 0;
  const raisons = [];
  if (!u) {
    s += 3;
    raisons.push("jamais fait avec ce groupe");
  } else if (p && p.reprise) {
    // commencé et pas fini : la suite d'une progression n'est pas une
    // répétition, même la semaine d'après. À égalité avec un exercice
    // neuf, pour qu'une séance fasse un peu des deux
    s += 4;
    const e = etapesDe(ex)[p.reprise - 1];
    raisons.push(p.revoir ? `étape ${e.n} à revoir : ${e.nom.toLowerCase()}` : `le groupe en est à l'étape ${e.n} : ${e.nom.toLowerCase()}`);
  } else {
    if (p) {
      s -= 2;
      raisons.push(p.acquises.includes(p.total) ? "étapes acquises" : "étapes toutes jouées");
    }
    if (u.rang === 0) {
      s -= 3;
      raisons.push("fait la dernière fois");
    } else if (u.rang === 1) s -= 1;
    else if (u.rang >= 3) {
      s += 1;
      raisons.push(`pas fait depuis ${u.rang + 1} séances`);
    }
    const derniereNote = u.notes[u.notes.length - 1];
    if (derniereNote === 1 && u.rang <= 1) {
      s += 3;
      raisons.push(`« à revoir » au bilan du ${formaterCourt(u.derniere)}`);
    } else if (u.notes.length >= 2 && u.notes.every((n) => n === 3) && u.fois >= 3) {
      s -= 1;
      raisons.push("déjà bien acquis");
    }
  }
  const niveauGroupe = groupe ? groupe.niveau : "debutant";
  if (ex.niveau === "intermediaire" && niveauGroupe === "debutant") {
    s -= nbFaites >= 6 ? 1.5 : 4;
    if (nbFaites >= 6) raisons.push("intermédiaire : le groupe a déjà six séances");
  } else if (ex.niveau === "debutant" && niveauGroupe === "intermediaire") s -= 1;
  else if (ex.niveau === niveauGroupe || ex.niveau === "tous") s += 0.5;
  s += melange(1.2); // un peu de hasard : deux propositions ne sont pas identiques
  return { s, raisons };
}

/* Ce qu'on prend d'un exercice pour un temps donné. Celui qui s'apprend
   en étapes se reprend là où le groupe en est, une ou deux à la fois
   (voir etapesAJouer dans progression.js) : « Lever le palet » dure 18 minutes en quatre étapes, et lui en donner quatre pour
   le tout ne voulait rien dire. */
function part(ex, temps, p) {
  const etapes = etapesAJouer(ex, p, temps);
  return { minutes: etapes ? minutesDesEtapes(ex, etapes) : Number(ex.duree) || 5, etapes };
}

/* L'ajustement au temps de glace a rogné ou allongé des blocs : on
   retire l'étape qui n'a plus la moitié de son temps, on ajoute celle
   dont le temps est presque là. */
function accorderEtapes(b, ex) {
  if (!b.etapes) return;
  const etapes = etapesDe(ex);
  const ns = b.etapes.slice();
  const derniere = () => etapes[ns[ns.length - 1] - 1];
  while (ns.length > 1 && !tientEncore(b.duree, minutesDesEtapes(ex, ns.slice(0, -1)), derniere())) ns.pop();
  while (derniere().n < etapes.length && tientEnPlus(b.duree, minutesDesEtapes(ex, ns), etapes[derniere().n])) ns.push(derniere().n + 1);
  b.etapes = ns;
}

/* Le brouillon : blocs, objectif suggéré, et une explication par bloc. */
export function proposerDeroule(se) {
  const groupe = se.groupeId ? Store.groupes.get(se.groupeId) : null;
  const faites = se.groupeId ? seancesFaites(se.groupeId).filter((s) => s.id !== se.id) : [];
  const usage = usageExercices(faites);
  const suivi = progression(faites);
  // les fiches techniques déjà travaillées par le groupe, via les exercices faits
  const techniquesVues = new Set();
  for (const u of usage.values()) {
    const ex = Store.exercices.get(u.exerciceId);
    for (const code of (ex && ex.techniques) || []) techniquesVues.add(code);
  }
  const cycle = cycleCourant(groupe, se.date);
  const D = Math.max(20, Number(se.duree_glace) || 60);

  /* LES CADENAS. Un bloc cadenassé est un choix du coach : la
     proposition le garde tel quel — même exercice, même durée, même
     consigne — et ne propose que le reste. Ses minutes comptent dans
     sa catégorie, son exercice n'est pas proposé une seconde fois, et
     il reprend sa place dans l'ordre de la séance. */
  const gardes = (se.blocs || []).filter((b) => b.verrou);
  const catDe = (b) => {
    const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
    return ex ? ex.categorie : null;
  };
  const minutes = (l) => l.reduce((t, b) => t + (Number(b.duree) || 0), 0);
  const pause = D >= 50 && !gardes.some(estPause) ? 2 : 0;
  const libresGardes = gardes.filter((b) => !ORDRE.includes(catDe(b)));
  const dispo = Math.max(0, D - pause - minutes(libresGardes));
  const { objectifs, accents } = objectifsMinutes(dispo, faites, cycle);
  for (const cat of ORDRE) objectifs[cat] = Math.max(0, objectifs[cat] - minutes(gardes.filter((b) => catDe(b) === cat)));

  const bibli = Store.exercices.tous().filter((e) => e.categorie !== "gardien");
  const pris = new Set(gardes.filter((b) => b.exerciceId).map((b) => Store.exercices.idActuel(b.exerciceId)));
  const blocs = [];
  const explications = [];
  const reprises = [];

  for (const cat of ORDRE) {
    let restant = objectifs[cat];
    let n = gardes.filter((b) => catDe(b) === cat).length;
    const candidats = bibli
      .filter((e) => e.categorie === cat && !pris.has(e.id))
      .map((e) => {
        const sc = score(e, usage.get(e.id), groupe, faites.length, suivi.get(e.id));
        const neuves = (e.techniques || []).filter((c) => !techniquesVues.has(c));
        if (neuves.length && faites.length) {
          sc.s += 1;
          sc.raisons.push(`technique pas encore travaillée : ${(fiche(neuves[0]) || { nom: neuves[0] }).nom.toLowerCase()}`);
        }
        if (cycle) {
          const visees = (e.techniques || []).filter((c) => (cycle.techniques || []).includes(c));
          if (visees.length) {
            sc.s += 2.5;
            sc.raisons.push(`technique visée par le cycle « ${cycle.nom || "en cours"} » : ${(fiche(visees[0]) || { nom: visees[0] }).nom.toLowerCase()}`);
          } else if ((cycle.categories || []).includes(e.categorie)) {
            sc.s += 0.5;
          }
        }
        return { e, ...sc };
      })
      .sort((a, b) => b.s - a.s);
    while (restant > 2 && n < MAXIMUM[cat] && candidats.length) {
      // le meilleur qui tient dans le temps restant (avec une tolérance
      // pour le premier bloc de la catégorie), sinon le meilleur tout court
      const tolerance = n === 0 ? 3 : 1;
      let i = candidats.findIndex((c) => part(c.e, restant + tolerance, suivi.get(c.e.id)).minutes <= restant + tolerance);
      // rien ne tient : on ne rogne un exercice que pour ne pas laisser la
      // catégorie vide ; sinon, l'ajustement rendra ce temps aux autres
      if (i < 0 && n > 0) break;
      if (i < 0) i = 0;
      // un exercice franchement déconseillé (niveau, fait la dernière fois)
      // ne sert pas à boucher un trou : on laisse le temps à l'ajustement
      if (n > 0 && candidats[i].s < -1.5) break;
      const [c] = candidats.splice(i, 1);
      const prise = part(c.e, restant + tolerance, suivi.get(c.e.id));
      const duree = Math.max(3, Math.min(prise.minutes, Math.round(restant + tolerance)));
      const b = blocDepuisExercice(c.e);
      b.duree = duree;
      if (prise.etapes) b.etapes = prise.etapes;
      blocs.push(b);
      pris.add(c.e.id);
      explications.push({ titre: c.e.nom, categorie: cat, raisons: c.raisons.length ? c.raisons : ["complète la catégorie"] });
      if (c.raisons.some((r) => r.startsWith("« à revoir »"))) reprises.push(c.e.nom);
      restant -= duree;
      n++;
    }
  }

  // la pause eau après les habiletés, avant le jeu
  if (pause) {
    const iJeu = blocs.findIndex((b) => {
      const ex = Store.exercices.get(b.exerciceId);
      return ex && ex.categorie === "jeu";
    });
    const p = blocLibre("Pause eau", pause);
    if (iJeu >= 0) blocs.splice(iJeu, 0, p);
    else blocs.splice(Math.max(0, blocs.length - 1), 0, p);
  }

  // ajuster au temps de glace : on donne le reste au jeu, on rogne sur
  // le patinage — jamais sur un bloc cadenassé, qui n'est pas dans
  // `blocs` et dont on ne compte que les minutes
  let total = blocs.reduce((t, b) => t + b.duree, 0) + minutes(gardes);
  const parCat = (cat) =>
    blocs.filter((b) => {
      const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
      return ex && ex.categorie === cat;
    });
  const sur = (cat) => parCat(cat).reduce((t, b) => t + b.duree, 0) - objectifs[cat];
  if (total > D) {
    // on rogne d'abord les catégories qui dépassent le plus leur objectif,
    // une minute à la fois, jamais sous quatre minutes par bloc — puis
    // trois, le plancher d'un bloc neuf, si c'est le seul moyen
    let exces = total - D;
    for (const plancher of [4, 3]) {
      let garde = 200;
      while (exces > 0 && garde-- > 0) {
        const depassements = ORDRE.filter((cat) => parCat(cat).some((b) => b.duree > plancher)).sort((a, b) => sur(b) - sur(a));
        if (!depassements.length) break;
        const bloc = parCat(depassements[0])
          .filter((b) => b.duree > plancher)
          .sort((a, b) => b.duree - a.duree)[0];
        bloc.duree -= 1;
        exces -= 1;
      }
    }
    /* Tout est au plancher et ça déborde encore : les cadenas ont pris
       la place que la proposition croyait avoir. On retire le plus
       court bloc de la catégorie la plus servie — 3 % des tirages à
       60 min laissaient sinon une minute de trop, et une glace de 30
       min autour de 16 min cadenassées en faisait 36 à 40. */
    let garde = 20;
    while (exces > 0 && garde-- > 0) {
      // d'abord une catégorie qui garde un bloc ; à défaut, n'importe
      // laquelle sauf l'échauffement et le retour au calme
      const parSurplus = (a, b) => sur(b) - sur(a);
      const cat =
        ORDRE.filter((c) => parCat(c).length > 1).sort(parSurplus)[0] ||
        ORDRE.filter((c) => parCat(c).length && c !== "echauffement" && c !== "retour").sort(parSurplus)[0];
      if (!cat) break;
      const bloc = parCat(cat).sort((a, b) => a.duree - b.duree)[0];
      blocs.splice(blocs.indexOf(bloc), 1);
      const k = explications.findIndex((x) => x.titre === bloc.titre);
      if (k >= 0) explications.splice(k, 1);
      exces -= bloc.duree;
    }
    total = D + Math.min(0, exces);
  }
  if (total < D) {
    // le reste va à ce qui est le plus en dessous de son objectif
    const sous = ORDRE.filter((cat) => parCat(cat).length).sort((a, b) => sur(a) - sur(b));
    const cible = sous.length ? parCat(sous[0])[0] : null;
    if (cible) cible.duree += D - total;
  }

  // les durées sont fixées : chaque bloc dit ce qu'il joue vraiment
  for (const b of blocs) {
    const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
    if (!ex || !b.etapes) continue;
    accorderEtapes(b, ex);
    const x = explications.find((e) => e.titre === b.titre);
    if (b.etapes.length === etapesDe(ex).length) delete b.etapes;
    else if (x) x.raisons = [libelleEtapes(ex, b.etapes), ...x.raisons];
  }

  // les cadenas reprennent leur place : chaque bloc se range au rang de
  // sa catégorie, les gardés d'abord dans la leur ; un bloc libre
  // cadenassé (« Mot du coach ») suit l'exercice qui le précédait
  if (gardes.length) {
    const rangCat = (c) => (c === "gardien" ? ORDRE.indexOf("tir") + 0.5 : ORDRE.indexOf(c));
    const rangs = new Map();
    let dernier = -1;
    for (const b of se.blocs) {
      const c = catDe(b);
      if (c) dernier = rangCat(c);
      if (b.verrou) rangs.set(b.id, c ? rangCat(c) : dernier + 0.5);
    }
    const rangGenere = (b) => (estPause(b) ? ORDRE.indexOf("jeu") - 0.25 : rangCat(catDe(b)));
    const tous = [...gardes.map((b, k) => ({ b, r: rangs.get(b.id), o: k })), ...blocs.map((b, k) => ({ b, r: rangGenere(b), o: 1000 + k }))];
    tous.sort((x, y) => x.r - y.r || x.o - y.o);
    blocs.splice(0, blocs.length, ...tous.map((x) => x.b));
    explications.unshift(...gardes.map((b) => ({ titre: b.titre || "Bloc", categorie: catDe(b) || "", raisons: ["cadenassé : gardé tel quel"] })));
  }

  const morceaux = [];
  if (cycle) morceaux.push(`Cycle « ${cycle.nom || "en cours"} »${cycle.categories && cycle.categories.length ? ` : ${cycle.categories.map((c) => (CATEGORIES[c] || {}).libelle || c).join(", ").toLowerCase()}` : ""}`);
  const lister = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} et ${l[l.length - 1]}` : l[0]);
  if (accents.length) morceaux.push(`Accent sur ${lister(accents.map((c) => CATEGORIES[c].libelle.toLowerCase()))} (peu travaillé récemment)`);
  if (reprises.length) morceaux.push(`reprise de « ${reprises.slice(0, 2).join(" », « ")} » (à revoir)`);
  if (!faites.length) morceaux.push("Première séance du groupe : une base équilibrée, à ajuster à ce que vous verrez");
  if (!morceaux.length) {
    const neufs = explications.filter((x) => x.raisons.includes("jamais fait avec ce groupe")).length;
    morceaux.push(`Séance équilibrée${neufs ? ` · ${neufs} exercice${neufs > 1 ? "s" : ""} jamais fait${neufs > 1 ? "s" : ""} avec ce groupe` : ""}`);
  }
  const objectif = morceaux.join(" · ");

  return { blocs, objectif, explications, accents, reprises, pause: !!pause, cycle };
}
