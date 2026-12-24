/* Recherche — atteindre une chose en disant son nom.

   C'était le manque net de l'appli : un seul champ de recherche dans
   toute l'interface, qui ne cherchait que des exercices, et seulement
   depuis deux écrans. Pour retrouver « la séance de mardi dernier avec
   les ados » il fallait naviguer, changer d'onglet, et faire défiler.

   Trois types d'objets, et des ACTIONS sur le résultat — pas seulement
   une destination : « Ajouter au déroulé du 30 sept. » est ce qu'on
   veut faire neuf fois sur dix quand on cherche un exercice, et cela
   n'existait nulle part. C'est aussi ce qui autorise la barre à ne
   garder que trois entrées : « Bibliothèque » et « Groupes » cessent
   d'être des endroits où il faut se rendre à la main. */

import { Store } from "../core/store.js";
import { blocPourSeance } from "../core/progression.js";
import { esc, statut, formaterDuree, formaterJour, sansAccents, debounce } from "../core/dom.js";
import { pastille, mention, exporterFicheAtelier } from "./communs.js";
import { estFaite, libelleUsage, usageExercices, seancesFaites, formaterCourt } from "../core/analyse.js";
import { Navigation } from "../core/navigation.js";
import { fiche } from "../data/referentiel.js";

const MAX = 6;

/* La séance vers laquelle « ajouter » pointe : la prochaine non faite,
   celle qu'on est en train de préparer neuf fois sur dix. */
function prochaine() {
  return Store.seances
    .toutes()
    .filter((s) => !estFaite(s) && !s.modele)
    .sort((a, b) => (a.date || "").localeCompare(b.date || ""))[0];
}

/* Tous les mots doivent être présents, chacun où il veut, et sans
   accents : un coach tape « echauffement » et « tir revers ». Même
   règle que la bibliothèque — une seule façon de chercher dans
   l'appli. */
function correspond(meule, mots) {
  const m = sansAccents(meule);
  return mots.every((x) => m.includes(x));
}

/* Le rang d'un exercice pour une recherche. Tous les mots doivent s'y
   trouver ; le nom compte d'abord — « revers » donnait « Triangle de
   passes, en revers » après huit exercices qui disaient « revers »
   quelque part dans leur description —, puis l'objectif et les
   techniques travaillées, puis le reste du texte. 0 : hors sujet. */
function rangExercice(e, mots) {
  const nom = sansAccents(e.nom || "");
  const titre = sansAccents([e.objectif, ...(e.techniques || []).map((c) => (fiche(c) || {}).nom || ""), ...(e.collections || [])].join(" "));
  const reste = sansAccents(
    [e.description, e.materiel, e.variantes, (e.points_cles || []).join(" "), (e.corrections || []).join(" ")].join(" "),
  );
  let rang = 0;
  for (const x of mots) {
    if (nom.includes(x)) rang += new RegExp(`(^|[^a-z0-9])${x.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`).test(nom) ? 4 : 3;
    else if (titre.includes(x)) rang += 2;
    else if (reste.includes(x)) rang += 1;
    else return 0;
  }
  return rang;
}

function usageCible() {
  const cible = prochaine();
  return cible && cible.groupeId ? usageExercices(seancesFaites(cible.groupeId)) : null;
}

const SEP = `<span class="sep">·</span>`;

function itemExercice(e, usage) {
  return {
    type: "exercice",
    id: e.id,
    nom: e.nom || "Sans nom",
    detail: `${pastille(e.categorie)}${SEP}${mention(formaterDuree(e.duree))}${
      usage ? `${SEP}${mention(libelleUsage(usage.get(e.id)), usage.get(e.id) ? "" : "attire")}` : ""
    }`,
  };
}

function itemSeance(s, extrait = "") {
  return {
    type: "seance",
    id: s.id,
    nom: s.titre || "Séance sans titre",
    detail: `${mention(s.modele ? "modèle" : formaterJour(s.date) || "sans date")}${s.groupe ? `${SEP}${mention(s.groupe)}` : ""}${
      estFaite(s) ? `${SEP}${mention("faite")}` : ""
    }`,
    extrait,
  };
}

/* Une séance se cherchait à son titre, son groupe, son lieu, son
   objectif et sa date — pas à ce qu'on y a fait ni à ce qu'on en a dit.
   « Quand ai-je fait les croisés ? », « où avais-je noté que c'était
   trop long ? » restaient sans réponse. Elle se cherche aussi aux
   titres de ses blocs et à son bilan ; son en-tête compte d'abord, et
   quand c'est le contenu qui répond, la ligne dit où : le bloc, ou la
   phrase du bilan. 0 : hors sujet. */
function rangSeance(s, mots) {
  const tete = sansAccents([s.titre, s.groupe, s.date, formaterJour(s.date)].join(" "));
  const second = sansAccents([s.objectif, s.lieu].join(" "));
  const blocs = (s.blocs || []).map((b) => b.titre || "");
  const notes = (s.bilan && s.bilan.blocs) || {};
  const dits = [s.bilan && s.bilan.retenir, ...(s.blocs || []).map((b) => notes[b.id] && notes[b.id].commentaire)].filter(Boolean);
  const contenu = sansAccents([...blocs, ...dits].join(" "));
  let rang = 0;
  const parContenu = [];
  for (const x of mots) {
    if (tete.includes(x)) rang += 3;
    else if (second.includes(x)) rang += 2;
    else if (contenu.includes(x)) {
      rang += 1;
      parContenu.push(x);
    } else return { rang: 0 };
  }
  if (!parContenu.length) return { rang, extrait: "" };
  // le passage qui répond : un bloc d'abord, sinon ce que dit le bilan
  const tient = (t) => parContenu.some((x) => sansAccents(t).includes(x));
  const bloc = blocs.find(tient);
  if (bloc) return { rang, extrait: `bloc « ${bloc} »` };
  const dit = dits.find(tient) || "";
  const i = Math.max(0, sansAccents(dit).indexOf(parContenu.find((x) => sansAccents(dit).includes(x)) || ""));
  const debut = Math.max(0, i - 24);
  const passage = (debut ? "…" : "") + dit.slice(debut, debut + 64).trim() + (debut + 64 < dit.length ? "…" : "");
  return { rang, extrait: `bilan : « ${passage} »` };
}

function itemGroupe(g) {
  return {
    type: "groupe",
    id: g.id,
    nom: g.nom || "Groupe sans nom",
    detail: mention(`${seancesFaites(g.id).length} séances faites`),
  };
}

/* LES COMMANDES. La palette ne savait que trouver ; elle sait aussi
   faire ce qu'on vient y chercher le plus souvent sans avoir à le
   nommer : préparer la prochaine séance, la mener, créer quelque chose.
   Elles s'affichent avant toute frappe, et se retrouvent ensuite par
   leurs mots (« nouv », « glace », « sombre »). */
function commandes() {
  const liste = [];
  const s = prochaine();
  if (s) {
    const quand = `${formaterJour(s.date) || "sans date"}${s.groupe ? ` · ${s.groupe}` : ""}`;
    liste.push({ id: "preparer", nom: "Préparer la prochaine séance", detail: mention(quand), mots: "preparer prochaine seance deroule", faire: () => (location.hash = `#/seance/${s.id}`) });
    if (s.blocs.length)
      liste.push({ id: "glace", nom: "Mener la prochaine séance au bord de la glace", detail: mention(quand), mots: "bord glace mener entrainer chrono", faire: () => (location.hash = `#/seance/${s.id}/glace`) });
  }
  liste.push(
    {
      id: "nouvelle-seance",
      nom: "Nouvelle séance",
      mots: "nouvelle creer seance ajouter",
      faire: () => (location.hash = `#/seance/${Store.seances.creer().id}`),
    },
    {
      id: "nouvel-exercice",
      nom: "Nouvel exercice",
      mots: "nouvel nouveau creer exercice dessiner schema",
      faire: () => (location.hash = `#/exercice/${Store.exercices.creer().id}/modifier`),
    },
    {
      id: "nouveau-groupe",
      nom: "Nouveau groupe",
      mots: "nouveau creer groupe equipe",
      faire: () => (location.hash = `#/groupe/${Store.groupes.creer().id}`),
    },
    { id: "theme", nom: "Changer de thème", detail: mention("clair, sombre, automatique"), mots: "theme sombre clair nuit jour couleur", faire: () => document.getElementById("act-theme")?.click() },
    { id: "exporter", nom: "Exporter mes données", detail: mention("un fichier JSON"), mots: "exporter sauvegarder archive json donnees", faire: () => document.getElementById("act-exporter")?.click() },
  );
  return liste.map((c) => ({ ...c, type: "commande", detail: c.detail || "" }));
}

/* Avant qu'on tape : ce qu'on a ouvert récemment, puis les commandes. */
function avantFrappe() {
  const usage = usageCible();
  const recents = Navigation.recents()
    .map((r) => {
      if (r.type === "exercice") {
        const e = Store.exercices.get(r.id);
        return e && itemExercice(e, usage);
      }
      if (r.type === "seance") {
        const s = Store.seances.get(r.id);
        return s && itemSeance(s);
      }
      const g = Store.groupes.get(r.id);
      return g && itemGroupe(g);
    })
    .filter(Boolean)
    .slice(0, 5);
  return { recents, commandes: commandes() };
}

function chercher(q) {
  const mots = sansAccents(q).split(/\s+/).filter(Boolean);
  if (!mots.length) return { exercices: [], seances: [], groupes: [], commandes: [] };

  const usage = usageCible();

  const exercices = Store.exercices
    .tous()
    .map((e) => ({ e, rang: rangExercice(e, mots) }))
    .filter((x) => x.rang > 0)
    .sort((a, b) => b.rang - a.rang || (a.e.nom || "").localeCompare(b.e.nom || "", "fr"))
    .slice(0, MAX)
    .map((x) => itemExercice(x.e, usage));

  const seances = Store.seances
    .toutes()
    .map((s) => ({ s, ...rangSeance(s, mots) }))
    .filter((x) => x.rang > 0)
    .sort((a, b) => b.rang - a.rang || (b.s.date || "").localeCompare(a.s.date || ""))
    .slice(0, MAX)
    .map((x) => itemSeance(x.s, x.extrait));

  const groupes = Store.groupes
    .tous()
    .filter((g) => correspond([g.nom, g.description].join(" "), mots))
    .slice(0, MAX)
    .map(itemGroupe);

  const cmds = commandes()
    .filter((c) => correspond(`${c.nom} ${c.mots}`, mots))
    .slice(0, 4);

  return { exercices, seances, groupes, commandes: cmds };
}

/* Les actions possibles sur un résultat. La première est celle
   qu'« Entrée » déclenche : ouvrir. Les autres s'atteignent par la
   flèche droite, et portent le nom de ce qu'elles font. */
function actions(r) {
  if (r.type === "exercice") {
    const cible = prochaine();
    const liste = [{ id: "ouvrir", libelle: "Ouvrir la fiche" }];
    if (cible)
      liste.push({
        id: "ajouter",
        libelle: `Ajouter au déroulé du ${formaterCourt(cible.date) || "prochain"}`,
      });
    liste.push({ id: "atelier", libelle: "Fiche atelier (PDF)" });
    return liste;
  }
  if (r.type === "seance") {
    const s = Store.seances.get(r.id);
    const liste = [{ id: "ouvrir", libelle: "Préparer" }];
    if (s && s.blocs.length) liste.push({ id: "glace", libelle: "Bord de glace" });
    liste.push({ id: "bilan", libelle: s && s.bilan && s.bilan.fait ? "Voir le bilan" : "Faire le bilan" });
    return liste;
  }
  if (r.type === "commande") return [{ id: "ouvrir", libelle: "Lancer" }];
  return [{ id: "ouvrir", libelle: "Ouvrir le groupe" }];
}

function agir(r, quoi, d) {
  if (r.type === "commande") {
    r.faire();
    return;
  }
  if (r.type === "exercice") {
    if (quoi === "ajouter") {
      const cible = prochaine();
      const ex = Store.exercices.get(r.id);
      if (!cible || !ex) return;
      const bloc = blocPourSeance(ex, cible);
      cible.blocs.push(bloc);
      Store.seances.sauver(cible);
      statut(`« ${ex.nom} » ajouté à la séance du ${formaterCourt(cible.date)}.`, {
        annuler: () => {
          cible.blocs = cible.blocs.filter((b) => b.id !== bloc.id);
          Store.seances.sauver(cible);
        },
      });
      return;
    }
    if (quoi === "atelier") {
      const ex = Store.exercices.get(r.id);
      if (ex) exporterFicheAtelier(ex, null);
      return;
    }
    location.hash = `#/exercice/${r.id}`;
    return;
  }
  if (r.type === "seance") {
    location.hash = quoi === "glace" ? `#/seance/${r.id}/glace` : quoi === "bilan" ? `#/seance/${r.id}/bilan` : `#/seance/${r.id}`;
    return;
  }
  location.hash = `#/groupe/${r.id}`;
}

/* ── La palette ──────────────────────────────────────────────── */

let ouverte = null;

export function ouvrirRecherche(depart = "") {
  if (ouverte) return;
  const d = document.createElement("dialog");
  d.className = "palette";
  d.innerHTML = `
    <div class="palette-saisie">
      <span class="mention">⌘K</span>
      <input type="search" placeholder="Chercher un exercice, une séance, un groupe…" aria-label="Recherche" value="${esc(depart)}">
    </div>
    <div class="palette-corps" data-corps></div>
    <p class="palette-pied" data-pied></p>`;
  document.body.appendChild(d);
  ouverte = d;

  const champ = d.querySelector("input");
  const corps = d.querySelector("[data-corps]");
  const pied = d.querySelector("[data-pied]");

  let plats = [];
  let sel = 0;
  let mode = "resultats"; // "resultats" | "actions"
  let actionsEnCours = [];
  let selAction = 0;

  function peindre() {
    const vide = !champ.value.trim();
    if (vide) {
      const r = avantFrappe();
      plats = [...r.recents.map((x) => ({ ...x, groupe: "Récents" })), ...r.commandes.map((x) => ({ ...x, groupe: "Commandes" }))];
    } else {
      const r = chercher(champ.value);
      plats = [
        ...r.exercices.map((x) => ({ ...x, groupe: "Exercices" })),
        ...r.seances.map((x) => ({ ...x, groupe: "Séances" })),
        ...r.groupes.map((x) => ({ ...x, groupe: "Groupes" })),
        ...r.commandes.map((x) => ({ ...x, groupe: "Commandes" })),
      ];
    }
    if (sel >= plats.length) sel = Math.max(0, plats.length - 1);

    if (!plats.length) {
      corps.innerHTML = `<p class="palette-vide">Rien ne correspond.</p>`;
      pied.innerHTML = "";
      return;
    }

    let html = "";
    let dernier = null;
    plats.forEach((x, i) => {
      if (x.groupe !== dernier) {
        if (dernier) html += `</ul>`;
        html += `<p class="palette-groupe">${x.groupe}</p><ul>`;
        dernier = x.groupe;
      }
      html += `<li class="${i === sel ? "sel" : ""}" data-i="${i}"><span class="nom">${esc(x.nom)}</span><span class="detail">${x.detail}</span>${x.extrait ? `<span class="extrait">${esc(x.extrait)}</span>` : ""}</li>`;
    });
    html += `</ul>`;
    if (vide) html += `<p class="palette-vide">La recherche pardonne les accents et l'ordre des mots : « tir revers » trouve « Réception en revers et tir ».</p>`;
    corps.innerHTML = html;
    peindrePied();
    const el = corps.querySelector("li.sel");
    if (el) el.scrollIntoView({ block: "nearest" });
  }

  function peindrePied() {
    const r = plats[sel];
    if (!r) return (pied.innerHTML = "");
    actionsEnCours = actions(r);
    if (mode === "actions") {
      pied.innerHTML =
        `<span class="palette-touche"><kbd>↵</kbd>valider</span><span class="palette-touche"><kbd>←</kbd>retour</span>` +
        `<span class="palette-actions">${actionsEnCours
          .map((a, i) => `<button type="button" data-action="${a.id}" class="${i === selAction ? "sel" : ""}">${esc(a.libelle)}</button>`)
          .join("")}</span>`;
    } else {
      pied.innerHTML =
        `<span class="palette-touche"><kbd>↵</kbd>${esc(actionsEnCours[0].libelle)}</span>` +
        (actionsEnCours.length > 1 ? `<span class="palette-touche"><kbd>→</kbd>${actionsEnCours.length - 1} autre${actionsEnCours.length > 2 ? "s" : ""} action${actionsEnCours.length > 2 ? "s" : ""}</span>` : "");
    }
  }

  const rafraichir = debounce(peindre, 120);
  champ.addEventListener("input", () => {
    mode = "resultats";
    sel = 0;
    rafraichir();
  });

  function valider(quoi) {
    const r = plats[sel];
    if (!r) return;
    d.close();
    agir(r, quoi, d);
  }

  d.addEventListener("keydown", (e) => {
    if (mode === "actions") {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        selAction = (selAction + 1) % actionsEnCours.length;
        peindrePied();
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        if (selAction === 0) {
          mode = "resultats";
          peindrePied();
        } else {
          selAction--;
          peindrePied();
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        valider(actionsEnCours[selAction].id);
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      sel = Math.min(sel + 1, plats.length - 1);
      peindre();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      sel = Math.max(sel - 1, 0);
      peindre();
    } else if (e.key === "ArrowRight" && plats.length && actionsEnCours.length > 1) {
      // la flèche droite ne prend la main que si le curseur est au bout
      // du texte : sinon on empêche de se déplacer dans sa propre saisie
      if (champ.selectionStart !== champ.value.length) return;
      e.preventDefault();
      mode = "actions";
      selAction = 0;
      peindrePied();
    } else if (e.key === "Enter") {
      e.preventDefault();
      valider("ouvrir");
    }
  });

  corps.addEventListener("click", (e) => {
    const li = e.target.closest("li[data-i]");
    if (!li) return;
    sel = Number(li.dataset.i);
    valider("ouvrir");
  });
  pied.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-action]");
    if (b) valider(b.dataset.action);
  });

  // un changement d'écran qui ne vient pas d'elle (bouton précédent,
  // lien externe) referme la palette : elle restait ouverte par-dessus
  // un écran qui n'était plus celui où on l'avait appelée
  const fermerSurNavigation = () => d.open && d.close();
  window.addEventListener("hashchange", fermerSurNavigation);
  d.addEventListener("close", () => {
    window.removeEventListener("hashchange", fermerSurNavigation);
    d.remove();
    ouverte = null;
  });
  // cliquer dehors referme : la zone du ::backdrop est la boîte elle-même
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  });

  d.showModal();
  champ.focus();
  champ.select();
  peindre();
}

/* Le raccourci vit au niveau du document et non d'un écran : c'est la
   promesse de la chose — elle répond partout. */
export function brancherRecherche(bouton) {
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      ouvrirRecherche();
    }
  });
  if (bouton) bouton.addEventListener("click", () => ouvrirRecherche());
}
