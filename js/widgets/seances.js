/* Séances — l'écran d'accueil, et la réponse à « qu'est-ce qui vient ? ».

   C'est ici qu'on arrive, et non plus dans la bibliothèque : un coach
   ouvre Ardoise pour préparer ou pour mener sa prochaine séance, pas
   pour parcourir toute la bibliothèque.

   Trois choses que l'écran doit dire sans qu'on ouvre quoi que ce soit :
   — quelle est la prochaine séance, et est-elle prête ;
   — ce qui vient après, pour que « préparer les prochaines semaines »
     devienne un parcours et non une reconstitution ;
   — ce qui reste à faire, et qui se perd sinon.

   UNE COLONNE, PAS UNE GRILLE. C'étaient des cartes à bordure et
   ombre, portant jusqu'à huit atomes d'information pour répondre à
   une question qui en vaut deux. Une poignée de séances ordonnées
   par date n'est pas un catalogue à parcourir : c'est une liste, et
   c'est la DATE qui doit porter la structure. Elle passe donc en
   marge, et le reste se range derrière elle.

   LE GESTE DU JOUR. L'appli sait quel jour on est ; ses boutons
   doivent le dire. Le mardi à 19 h 40, « Bord de glace » n'est pas
   une action parmi d'autres, c'est la seule qui existe — elle devient
   le bouton principal, et seulement ce jour-là. */

import { Store, blocDepuisExercice, estPause } from "../core/store.js";
import { esc, formaterJour, formaterDuree, aujourdhuiIso, statut } from "../core/dom.js";
import { mention } from "./communs.js";
import { proposerDeroule } from "../core/brouillon.js";
import { estFaite, estModele, aRevoir, seancesFaites, cycleCourant, formaterCourt } from "../core/analyse.js";
import { cumulMateriel, libelleMateriel } from "../core/materiel.js";

let onglet = "avenir";

export const Seances = {
  afficher(main) {
    const sec = document.createElement("section");
    sec.className = "ecran ecran-liste ecran-seances";
    main.replaceChildren(sec);

    const rendre = () => {
      const toutes = Store.seances.toutes().filter((s) => !estModele(s));
      const modeles = Store.seances.toutes().filter(estModele).sort((a, b) => (a.titre || "").localeCompare(b.titre || "", "fr"));
      if (onglet === "modeles" && !modeles.length) onglet = "avenir";
      const avenir = toutes.filter((s) => !estFaite(s)).sort((a, b) => (a.date || "").localeCompare(b.date || ""));
      const passees = toutes.filter(estFaite).sort((a, b) => (b.date || "").localeCompare(a.date || ""));
      const liste = onglet === "avenir" ? avenir : onglet === "modeles" ? modeles : passees;

      sec.innerHTML = `
        <div class="entete">
          <h1>Séances</h1>
          <span class="spacer"></span>
          <button type="button" class="primaire" data-act="nouvelle">Nouvelle séance</button>
        </div>

        <div class="filtres filtres-seances" role="tablist">
          <div class="jeu">
            <button type="button" role="tab" data-onglet="avenir" class="${onglet === "avenir" ? "actif" : ""}" aria-selected="${onglet === "avenir"}">À venir ${mention(avenir.length)}</button>
            <button type="button" role="tab" data-onglet="passees" class="${onglet === "passees" ? "actif" : ""}" aria-selected="${onglet === "passees"}">Passées ${mention(passees.length)}</button>
            ${modeles.length ? `<button type="button" role="tab" data-onglet="modeles" class="${onglet === "modeles" ? "actif" : ""}" aria-selected="${onglet === "modeles"}">Modèles ${mention(modeles.length)}</button>` : ""}
          </div>
          <span class="spacer"></span>
          ${onglet === "avenir" ? ligneCycle(avenir[0]) : ""}
        </div>

        ${
          onglet === "modeles"
            ? `<div class="spine">${modeles.map(rangeeModele).join("")}</div>`
            : toutes.length === 0
            ? `<p class="vide">Aucune séance. Créez-en une : la proposition de déroulé la remplit d'un coup, et il n'y a plus qu'à retoucher.</p>`
            : liste.length === 0
              ? `<p class="vide">${onglet === "avenir" ? "Rien à venir. La prochaine séance se crée avec le bouton en haut." : "Aucune séance passée pour l'instant."}</p>`
              : `<div class="spine">${liste.map((s, i) => rangee(s, onglet === "passees", onglet === "avenir" && i === 0)).join("")}</div>`
        }

        ${aFaire(toutes, avenir)}`;
    };

    sec.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.act === "nouvelle") {
        const se = Store.seances.creer();
        location.hash = `#/seance/${se.id}`;
      } else if (b.dataset.act === "proposer" && b.dataset.id) {
        proposerPour(b.dataset.id);
      } else if (b.dataset.act === "depuis-modele") {
        const se = Store.seances.depuisModele(b.dataset.id);
        if (se) location.hash = `#/seance/${se.id}`;
      } else if (b.dataset.act === "reprendre") {
        reprendre(b.dataset.seance, b.dataset.exercice);
      } else if (b.dataset.onglet) {
        onglet = b.dataset.onglet;
        rendre();
      }
    });

    const off = Store.abonner(rendre);
    rendre();
    return { detruire: off };
  },
};

/* ── Deux gestes que l'écran peut rendre lui-même ─────────────── */

/* Un déroulé vide porte le geste qui le remplit : on n'envoie pas le
   coach ouvrir la séance pour y trouver un bouton. */
function proposerPour(id) {
  const se = Store.seances.get(id);
  if (!se) return;
  const r = proposerDeroule(se);
  se.blocs = r.blocs;
  Store.seances.sauver(se);
  statut(`Déroulé proposé pour le ${formaterCourt(se.date)} — à retoucher.${r.objectif ? ` ${r.objectif}.` : ""}`, {
    annuler: () => {
      se.blocs = [];
      Store.seances.sauver(se);
    },
  });
}

/* « À revoir, et dans aucune séance à venir » : le geste qui comble
   ce manque est de le remettre au programme, pas d'aller consulter
   une fiche de groupe. */
function reprendre(seanceId, exerciceId) {
  const se = Store.seances.get(seanceId);
  const ex = Store.exercices.get(exerciceId);
  if (!se || !ex) return;
  const bloc = blocDepuisExercice(ex);
  // Ajouté en queue, l'exercice tombait APRÈS le retour au calme : on
  // le glisse devant les blocs de fin (retour au calme, et les pauses
  // qui les entourent), là où un coach l'aurait mis.
  let i = se.blocs.length;
  while (i > 0) {
    const b = se.blocs[i - 1];
    const ex2 = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
    if ((ex2 && ex2.categorie === "retour") || estPause(b)) i--;
    else break;
  }
  if (i === 0) i = se.blocs.length;
  const ou = i < se.blocs.length ? "avant le retour au calme" : "en fin de déroulé";
  se.blocs.splice(i, 0, bloc);
  Store.seances.sauver(se);
  const glace = Number(se.duree_glace) || 0;
  const total = Store.dureeSeance(se);
  const depasse = glace && total > glace ? ` La séance dépasse maintenant de ${formaterDuree(total - glace)} : à reprendre dans le déroulé.` : "";
  statut(`« ${ex.nom} » ajouté à la séance du ${formaterCourt(se.date)}, ${ou}.${depasse}`, {
    annuler: () => {
      se.blocs = se.blocs.filter((b) => b.id !== bloc.id);
      Store.seances.sauver(se);
    },
  });
}

/* ── L'état d'une séance, lisible sans l'ouvrir ───────────────── */

/* Le TON ne sert qu'à ce qui appelle un geste : « prête » se dit en
   vert parce que c'est une bonne nouvelle qu'on cherche du regard,
   le reste se tait. */
function etat(s) {
  const total = Store.dureeSeance(s);
  const glace = Number(s.duree_glace) || 0;
  if (!s.blocs.length) return { mot: "déroulé vide", ton: "attire" };
  if (glace && total > glace) return { mot: `dépasse de ${formaterDuree(total - glace)}`, ton: "alerte" };
  if (estFaite(s) && !(s.bilan && s.bilan.fait)) return { mot: "bilan à faire", ton: "tiede" };
  if (estFaite(s)) return { mot: s.bilan.note ? `${"★".repeat(s.bilan.note)}` : "bilan fait", ton: "" };
  return { mot: "prête", ton: "bien" };
}

/* ── Une rangée ───────────────────────────────────────────────── */

function rangee(s, passee, prochaine = false) {
  let e = etat(s);
  const pret = prochaine ? lignesPrete(s) : [];
  // « prête » en vert au-dessus d'une liste qui dit le contraire : le
  // mot suit la liste
  const manques = pret.filter((l) => !l.ok).length;
  if (e.mot === "prête" && manques) e = { mot: `presque prête — ${manques} chose${manques > 1 ? "s" : ""} à régler`, ton: "tiede" };
  const total = Store.dureeSeance(s);
  const aujourdhui = !passee && s.date === aujourdhuiIso();

  const meta = [
    s.groupe ? esc(s.groupe) : "",
    s.blocs.length ? `${s.blocs.length} bloc${s.blocs.length > 1 ? "s" : ""}` : "",
    s.blocs.length ? `${formaterDuree(total)}${s.duree_glace ? ` sur ${formaterDuree(s.duree_glace)}` : ""}` : "",
  ]
    .filter(Boolean)
    .map((x) => mention(x))
    .concat(mention(e.mot, e.ton))
    .join(`<span class="sep">·</span>`);

  return `
    <article class="rang rang-cible ${aujourdhui ? "aujourdhui" : ""} ${passee ? "passee" : ""}">
      <p class="quand">
        ${aujourdhui ? `<span class="jour">Aujourd'hui</span>` : `<span class="jour">${esc(formaterJour(s.date))}</span>`}
        ${aujourdhui ? `${esc(formaterJour(s.date))} · ` : ""}${s.heure ? esc(s.heure.replace(":", " h ")) : ""}
      </p>
      <div class="quoi">
        <h3><a class="couvre-rang" href="#/seance/${s.id}">${esc(s.titre) || "Séance sans titre"}</a></h3>
        <p class="ligne-meta">${meta}</p>
        ${s.objectif && !passee ? `<p class="objectif">${esc(s.objectif)}</p>` : ""}
        ${pret.length ? `<ul class="prete" aria-label="Est-elle prête ?">${pret.map((l) => `<li class="${l.neutre ? "neutre" : l.ok ? "ok" : "manque"}">${l.html}</li>`).join("")}</ul>` : ""}
        <p class="gestes">${gestes(s, aujourdhui, passee)}</p>
      </div>
      <span class="chevron" aria-hidden="true"></span>
    </article>`;
}

/* « PRÊTE ? » — pour la prochaine séance seulement. « prête » disait
   seulement que le déroulé n'était pas vide ; ce qui manque la veille
   au soir est ailleurs : l'heure qu'on n'a pas notée, le bilan de la
   semaine passée resté en plan (dont la proposition et les « à revoir »
   ont besoin), le matériel à sortir du local. Quatre lignes, chacune
   cochée ou non, et ce qui manque mène là où on le règle. */
function lignesPrete(s) {
  if (!s.blocs.length) return [];
  const lignes = [];
  const total = Store.dureeSeance(s);
  const glace = Number(s.duree_glace) || 0;
  // trop long, ou franchement court (moins des quatre cinquièmes) : la
  // glace est payée, une demi-séance n'est pas prête
  lignes.push(
    glace && (total > glace || total < glace * 0.8)
      ? { ok: false, html: `Déroulé : ${esc(formaterDuree(total))} pour ${esc(formaterDuree(glace))} de glace` }
      : { ok: true, html: `Déroulé : ${s.blocs.length} blocs, ${esc(formaterDuree(total))}` },
  );
  lignes.push(s.heure ? { ok: true, html: `Heure : ${esc(s.heure.replace(":", " h "))}` } : { ok: false, html: `Heure à noter` });
  if (s.groupeId) {
    const derniere = seancesFaites(s.groupeId)
      .filter((x) => x.id !== s.id)
      .sort((a, b) => (b.date || "").localeCompare(a.date || ""))[0];
    if (derniere)
      lignes.push(
        derniere.bilan && derniere.bilan.fait
          ? { ok: true, html: `Bilan du ${esc(formaterJour(derniere.date).toLowerCase())} fait` }
          : { ok: false, html: `<a href="#/seance/${derniere.id}/bilan">Bilan du ${esc(formaterJour(derniere.date).toLowerCase())} à faire</a>` },
      );
  } else lignes.push({ ok: false, html: `Sans groupe : la proposition ne connaît pas son historique` });
  const exos = s.blocs.map((b) => Store.exercices.get(b.exerciceId)).filter(Boolean);
  const materiel = cumulMateriel(exos.map((e) => ({ titre: e.nom, materiel: e.materiel })));
  if (materiel.length) lignes.push({ ok: true, neutre: true, html: `À sortir : ${materiel.map((c) => esc(libelleMateriel(c).toLowerCase())).join(", ")}` });
  return lignes;
}

/* Un modèle n'a pas de date qui compte : sa rangée dit ce qu'il
   contient, et son geste est d'en tirer une vraie séance. */
function rangeeModele(s) {
  const total = Store.dureeSeance(s);
  const meta = [
    s.blocs.length ? `${s.blocs.length} bloc${s.blocs.length > 1 ? "s" : ""}` : "",
    s.blocs.length ? formaterDuree(total) : "",
    s.groupe ? esc(s.groupe) : "",
  ]
    .filter(Boolean)
    .map((x) => mention(x))
    .join(`<span class="sep">·</span>`);
  return `
    <article class="rang rang-cible">
      <p class="quand"><span class="jour">Modèle</span></p>
      <div class="quoi">
        <h3><a class="couvre-rang" href="#/seance/${s.id}">${esc(s.titre) || "Modèle sans titre"}</a></h3>
        <p class="ligne-meta">${meta}</p>
        ${s.objectif ? `<p class="objectif">${esc(s.objectif)}</p>` : ""}
        <p class="gestes"><button type="button" class="lien" data-act="depuis-modele" data-id="${s.id}" title="Une séance datée d'aujourd'hui, avec ce déroulé — le modèle reste tel quel">Partir de ce modèle</button></p>
      </div>
      <span class="chevron" aria-hidden="true"></span>
    </article>`;
}

/* Un seul geste est primaire, et il dépend du jour.

   Chaque branche portait en plus un lien — « Préparer », « Revoir le
   déroulé » — qui menait à l'adresse de la rangée elle-même. Depuis
   que la rangée entière est la cible, c'est le même geste écrit deux
   fois : il ne reste que celui qui mène AILLEURS. */
function gestes(s, aujourdhui, passee) {
  if (passee || estFaite(s)) {
    const fait = s.bilan && s.bilan.fait;
    return `<a class="${fait ? "lien" : "bouton primaire"}" href="#/seance/${s.id}/bilan">${fait ? "Voir le bilan" : "Faire le bilan"}</a>`;
  }
  if (!s.blocs.length) {
    return `<button type="button" class="lien" data-act="proposer" data-id="${s.id}" title="Un déroulé complet calé sur le temps de glace et l'historique du groupe, à retoucher">✦ Proposer un déroulé</button>`;
  }
  return `<a class="${aujourdhui ? "bouton primaire" : "lien"}" href="#/seance/${s.id}/glace" title="La séance vue du banc">Bord de glace</a>`;
}

/* ── Le cycle en cours ────────────────────────────────────────── */

/* C'était une manchette encadrée en haut de l'écran. C'est du
   contexte : ça se range en fin de ligne de filtres, en gris. */
function ligneCycle(prochaine) {
  if (!prochaine || !prochaine.groupeId) return "";
  const g = Store.groupes.get(prochaine.groupeId);
  const cy = g && cycleCourant(g, prochaine.date);
  if (!cy) return "";
  const dans = Store.seances
    .toutes()
    .filter((s) => s.groupeId === g.id && s.date >= (cy.debut || "") && s.date <= (cy.fin || "9999"));
  const faites = dans.filter(estFaite).length;
  return `
    <p class="ligne-cycle">
      Cycle <b>« ${esc(cy.nom || "en cours")} »</b><span class="sep">·</span>${faites} sur ${dans.length}<span class="sep">·</span>jusqu'au ${esc(formaterCourt(cy.fin))}<span class="sep">·</span><a class="lien" href="#/groupe/${g.id}">le groupe</a>
    </p>`;
}

/* ── À faire ──────────────────────────────────────────────────── */

/* Le seul endroit où l'appli interpelle le coach. Trois motifs, pas un
   de plus, et chacun porte le geste qui le règle — le geste lui-même,
   pas un lien vers l'écran où il se trouve. */
function aFaire(toutes, avenir) {
  const lignes = [];

  for (const s of toutes.filter((s) => estFaite(s) && !(s.bilan && s.bilan.fait)).slice(-3)) {
    lignes.push(
      `<li><span>${mention("Bilan manquant", "tiede")}<span class="sep">·</span>${esc(formaterCourt(s.date))}${s.titre ? `<span class="sep">·</span>${esc(s.titre)}` : ""}</span><a class="lien" href="#/seance/${s.id}/bilan">Faire le bilan</a></li>`,
    );
  }

  for (const s of avenir.filter((s) => !s.blocs.length).slice(0, 2)) {
    lignes.push(
      `<li><span>${mention("Déroulé vide", "attire")}<span class="sep">·</span>${esc(formaterCourt(s.date))}${s.titre ? `<span class="sep">·</span>${esc(s.titre)}` : ""}</span><button type="button" class="lien" data-act="proposer" data-id="${s.id}">✦ Proposer un déroulé</button></li>`,
    );
  }

  // ce que le dernier bilan a marqué « à revoir » et qu'aucune séance à
  // venir ne reprend : c'est exactement ce qui se perd d'une semaine sur
  // l'autre, et l'appli est la seule à pouvoir s'en souvenir
  for (const g of Store.groupes.tous()) {
    const revoir = aRevoir(seancesFaites(g.id), 2);
    if (!revoir.length) continue;
    const suivantes = avenir.filter((s) => s.groupeId === g.id);
    const prevus = new Set(suivantes.flatMap((s) => (s.blocs || []).map((b) => b.exerciceId).filter(Boolean)));
    const oublies = revoir.filter((r) => r.exerciceId && !prevus.has(r.exerciceId));
    if (!oublies.length) continue;
    const cible = suivantes[0];
    const noms = [...new Set(oublies.map((r) => r.titre))].slice(0, 3).map(esc).join(" · ");
    lignes.push(
      `<li><span>${mention("↻ À revoir", "alerte")} avec ${esc(g.nom || "ce groupe")}, dans aucune séance à venir<span class="sep">·</span>${noms}</span>${
        cible
          ? `<button type="button" class="lien" data-act="reprendre" data-seance="${cible.id}" data-exercice="${oublies[0].exerciceId}" title="Ajouter « ${esc(oublies[0].titre)} » au déroulé">Le mettre au ${esc(formaterCourt(cible.date))}</button>`
          : `<a class="lien" href="#/groupe/${g.id}">Voir le groupe</a>`
      }</li>`,
    );
  }

  if (!lignes.length) return "";
  return `<section class="a-faire"><h2>À faire</h2><ul>${lignes.join("")}</ul></section>`;
}
