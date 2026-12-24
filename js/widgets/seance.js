/* Séance — composer le déroulé : des blocs dans l'ordre, chacun avec
   sa durée, et la bibliothèque à côté pour piocher. La frise en haut
   du déroulé montre d'un coup d'œil où passe le temps de glace. */
import { Store, blocLibre, GLACE_PAR_DEFAUT } from "../core/store.js";
import { esc, debounce, statut, formaterDuree, heureA, formaterDate, aujourdhuiIso } from "../core/dom.js";
import { CATEGORIES } from "../data/catalogue.js";
import { pastille, mention, vignette, codesTechniques, barreFiltres, filtrer, trier, exporterPdf, exporterCarte, exporterFicheAtelier } from "./communs.js";
import { svg } from "./patinoire.js";
import { seancesDuGroupe, seancesFaites, usageExercices, recouvrement, aRevoir, libelleUsage, formaterCourt, estFaite, cycleCourant, coherence } from "../core/analyse.js";
import { apercu, choisir, demander } from "./dialogue.js";
import { proposerDeroule } from "../core/brouillon.js";
import { nouvelId } from "../core/ids.js";
import { progressionDuGroupe, libelleProgression, blocPourSeance } from "../core/progression.js";
import { etapesDe, etapesDuBloc, choisirEtapes, minutesDesEtapes, libelleEtapes, exerciceDuBloc } from "../core/etapes.js";
import { Navigation } from "../core/navigation.js";

/* Le cadenas, ouvert ou fermé : dessiné plutôt qu'en émoji, pour qu'il
   prenne la couleur du texte et la même taille partout. */
const CADENAS = (ferme) =>
  `<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="1"/><path d="${ferme ? "M5.5 7V5a2.5 2.5 0 0 1 5 0v2" : "M5.5 7V5a2.5 2.5 0 0 1 4.9-.7"}"/></svg>`;

const filtre = { q: "", categorie: "" };

export const Seance = {
  afficher(main, id) {
    const se = Store.seances.get(id);
    const sec = document.createElement("section");
    sec.className = "ecran ecran-seance";
    main.replaceChildren(sec);
    if (!se) {
      sec.innerHTML = `<p class="vide">Cette séance n'existe pas (ou plus). <a href="#/seances">Retour aux séances.</a></p>`;
      return { detruire() {} };
    }

    sec.innerHTML = `
      <div class="entete">
        ${Navigation.lienRetour("#/seances", "Séances", (r) => ["groupe", "groupes", "seances", "exercices", "exercice"].includes(r.nom))}
        <span class="spacer"></span>
        <span class="etat" data-etat>Enregistré</span>
        ${actionPrincipale(se)}
        <details class="menu">
          <summary class="bouton" title="Imprimer, télécharger">Exporter ▾</summary>
          <div class="menu-liste">
            <a href="#/seance/${se.id}/imprimer">Imprimer la feuille…</a>
            <button type="button" data-act="pdf" title="Le plan et chaque exercice avec son schéma">Feuille de séance (PDF)</button>
            <button type="button" data-act="carte" title="Une page, gros caractères, sans schéma : à plier dans la poche">Carte de poche (PDF)</button>
          </div>
        </details>
        <details class="menu">
          <summary class="bouton" aria-label="Autres actions" title="Autres actions">⋯</summary>
          <div class="menu-liste">
            ${se.modele ? "" : `<a href="#/seance/${se.id}/bilan">${se.bilan && se.bilan.fait ? "Modifier le bilan" : "Faire le bilan"}</a>`}
            <button type="button" data-act="dupliquer">Dupliquer</button>
            ${se.modele ? "" : `<button type="button" data-act="en-modele" title="Une copie sans date ni groupe, rangée sous Séances › Modèles, d'où l'on part ou qu'on insère dans un autre déroulé">Enregistrer comme modèle…</button>`}
            <button type="button" data-act="vers-groupe" title="Copier cette séance dans un groupe, ou la déplacer">Vers un groupe…</button>
            <hr />
            <button type="button" class="danger" data-act="supprimer">Supprimer la séance</button>
          </div>
        </details>
      </div>
      <nav class="moments" aria-label="Les trois moments de la séance">
        <span class="actif" aria-current="step">1 · Préparer</span>
        <a href="#/seance/${se.id}/glace">2 · Bord de glace</a>
        ${se.modele ? "" : `<a href="#/seance/${se.id}/bilan">3 · Bilan${se.bilan && se.bilan.fait ? " ✓" : ""}</a>`}
      </nav>
      ${se.modele ? `<p class="avis">Modèle : il ne se fait pas tel quel. « Partir de ce modèle » en tire une séance datée d'aujourd'hui ; lui reste intact pour la fois suivante.</p>` : ""}

      <input class="titre-champ" name="titre" placeholder="Titre de la séance" value="${esc(se.titre)}" aria-label="Titre de la séance">

      <!-- Les six champs administratifs se remplissent une fois et
           occupaient tout le premier écran, devant le déroulé, qui est
           le travail. Ils tiennent en une ligne, qu'on déplie. -->
      <details class="seance-reglages" data-reglages ${se.date && se.heure ? "" : "open"}>
        <summary><span data-resume></span><span class="crayon">✎</span></summary>
        <form class="seance-champs" autocomplete="off">
          <label>Date <input type="date" name="date" value="${esc(se.date)}"></label>
          <label>Heure <input type="time" name="heure" value="${esc(se.heure)}"></label>
          <label>Groupe <select name="groupeId" data-groupe>${optionsGroupes(se)}</select></label>
          <label>Lieu <input name="lieu" value="${esc(se.lieu)}" placeholder="Patinoire"></label>
          <label>Glace (min) <input type="number" name="duree_glace" min="5" max="240" value="${esc(se.duree_glace)}"></label>
        </form>
      </details>
      <label class="objectif-champ">Fil rouge <input name="objectif" value="${esc(se.objectif)}" placeholder="Le fil rouge de la séance"></label>

      <div class="contexte" data-contexte hidden></div>
      <div class="etabli">
        <div class="deroule">
          <div class="deroule-entete">
            <h2>Déroulé</h2>
            <span class="spacer"></span>
            <span class="total" data-total></span>
          </div>
          <!-- La frise dit les PROPORTIONS et la limite de glace ; le
               trait de couleur en marge d'un bloc dit la SUITE des
               catégories. Les deux ne font pas le même métier, et on a
               besoin des deux. La légende chiffre ce que la barre
               montre : « où passe le temps » devient une réponse, et
               plus une impression. -->
          <div class="frise-boite">
            <div class="frise" data-frise aria-hidden="true"></div>
            <i class="limite" data-limite hidden aria-hidden="true"></i>
            <p class="frise-legende" data-frise-legende></p>
          </div>
          <div class="explication" data-explication hidden></div>
          <ol class="blocs" data-blocs></ol>
          <div class="ajouts">
            <button type="button" class="proposer" data-act="proposer" title="Un déroulé complet, calé sur le temps de glace et l'historique du groupe, à retoucher">✦ Proposer un déroulé</button>
            <!-- Cinq boutons encadrés passaient sur deux lignes, « Depuis
                 un modèle… » seul sur la seconde, à égalité avec
                 « Proposer ». Un seul bouton porte le geste principal ;
                 les ajouts ponctuels se lisent comme une phrase. -->
            <p class="ajouts-mots"><span class="ajouts-dit">Ajouter :</span>
              <button type="button" class="mot" data-act="libre" data-titre="">bloc libre</button>
              <button type="button" class="mot" data-act="libre" data-titre="Pause eau" data-duree="2">pause eau</button>
              <button type="button" class="mot" data-act="libre" data-titre="Mot du coach" data-duree="3">mot du coach</button>
              <button type="button" class="mot" data-act="inserer-modele" title="Les blocs d'un modèle — un échauffement type, une séquence qu'on refait — au point d'insertion">un modèle…</button>
            </p>
          </div>
          <label class="notes">Notes <textarea name="notes" rows="4" placeholder="Matériel à sortir, joueurs à surveiller, ce qu'on refera…">${esc(se.notes)}</textarea></label>
        </div>
        <!-- La colonne reste, et elle reste à demeure : une recherche
             au point d'insertion ne permet de choisir que ce qu'on
             sait déjà nommer, et un coach qui prépare cherche
             justement ce à quoi il n'a pas pensé. Parcourir n'est pas
             chercher. Sous 980 px elle ne tombe plus SOUS le déroulé,
             hors de portée : elle devient un panneau qu'on appelle. -->
        <details class="bibli" data-panneau>
          <summary>
            <span class="bibli-nom">Bibliothèque</span>
            <span class="ou" data-ou></span>
            <span class="fleche" aria-hidden="true">▾</span>
          </summary>
          <div data-bibli></div>
        </details>
      </div>`;

    const etat = sec.querySelector("[data-etat]");
    const marquer = (t) => {
      etat.textContent = t;
      etat.classList.toggle("touche", t !== "Enregistré");
    };
    const sauver = debounce(() => {
      Store.seances.sauver(se);
      marquer("Enregistré");
    }, 400);
    const toucher = () => {
      marquer("Modification…");
      sauver();
    };

    /* Le « + » de la bibliothèque ajoutait toujours à la fin : pour
       glisser un exercice au milieu, il fallait l'ajouter puis le faire
       remonter à coups de flèche. On pose un point d'insertion entre
       deux blocs, et tout ce qu'on ajoute y va. */
    let insertion = null;
    /* Le bloc dont on règle la durée au doigt : sa réglette s'ouvre
       sous lui. Un seul à la fois. */
    let reglee = null;
    /* Le bloc dont on choisit les étapes, de la même façon. */
    let etapesOuvertes = null;

    const blocsEl = sec.querySelector("[data-blocs]");
    const friseEl = sec.querySelector("[data-frise]");
    const limiteEl = sec.querySelector("[data-limite]");
    const legendeEl = sec.querySelector("[data-frise-legende]");
    const totalEl = sec.querySelector("[data-total]");
    const bibliEl = sec.querySelector("[data-bibli]");

    /* ── Le déroulé ─────────────────────────────────────────── */

    function exerciceDe(b) {
      return b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
    }

    function peindreTemps() {
      const total = Store.dureeSeance(se);
      const glace = Number(se.duree_glace) || 0;
      const depasse = total > glace;
      totalEl.innerHTML = `<b>${esc(formaterDuree(total))}</b> sur ${esc(formaterDuree(glace))}${depasse ? " — dépassement" : glace - total > 0 ? ` — reste ${esc(formaterDuree(glace - total))}` : " — le compte est juste"}`;
      totalEl.classList.toggle("alerte", depasse);
      const base = Math.max(total, glace) || 1;
      friseEl.innerHTML = se.blocs
        .map((b) => {
          const ex = exerciceDe(b);
          const c = ex ? (CATEGORIES[ex.categorie] || {}).couleur : "#8a97a3";
          return `<i style="width:${((Number(b.duree) || 0) / base) * 100}%;background:${c}" title="${esc(b.titre)} — ${b.duree} min"></i>`;
        })
        .join("");
      limiteEl.hidden = !depasse;
      if (depasse) limiteEl.style.left = `${(glace / base) * 100}%`;

      /* Ce que la barre montre, chiffré : combien de minutes sont
         parties dans quoi. C'est la question qu'un coach se pose en
         relisant son déroulé, et la barre seule n'y répond pas. */
      const parCat = new Map();
      for (const b of se.blocs) {
        const ex = exerciceDe(b);
        const cle = ex ? ex.categorie : "libre";
        parCat.set(cle, (parCat.get(cle) || 0) + (Number(b.duree) || 0));
      }
      legendeEl.innerHTML = [...parCat]
        .sort((a, b) => b[1] - a[1])
        .map(([cle, min]) =>
          cle === "libre"
            ? `<span class="pastille" style="--c:#8a97a3">libre ${esc(formaterDuree(min))}</span>`
            : `<span class="pastille" style="--c:${(CATEGORIES[cle] || {}).couleur || "#888"}">${esc((CATEGORIES[cle] || {}).libelle || cle)} ${esc(formaterDuree(min))}</span>`,
        )
        .join("");

      let t = 0;
      // seules les rangées de bloc portent une heure — pas le message
      // « le déroulé est vide », qui est aussi un <li>
      blocsEl.querySelectorAll("li[data-id]").forEach((li) => {
        const b = se.blocs.find((x) => x.id === li.dataset.id);
        if (!b) return;
        li.querySelector(".heure").textContent = heureA(se.heure, t);
        t += Number(b.duree) || 0;
      });
    }

    /* Les blocs dépliés. Vérifier un exercice ne doit pas coûter
       l'écran : aujourd'hui il faut ouvrir la fiche — et perdre le
       déroulé, la frise et la colonne — ou passer par l'aperçu de la
       bibliothèque, qui ne parle que de ce qui n'est pas encore
       ajouté. Ici le bloc s'ouvre sur place. */
    const ouverts = new Set();

    function apercuBloc(b, ex) {
      const codes = codesTechniques(ex);
      const points = ex.points_cles || [];
      return `
        <li class="bloc-apercu" data-apercu-de="${b.id}" style="--c:${(CATEGORIES[ex.categorie] || {}).couleur || "#888"}">
          <div class="vue">${svg(exerciceDuBloc(b).joue.schema, { classe: "mini" })}</div>
          <div class="dit">
            ${ex.objectif ? `<p class="mini-titre">Objectif</p><p class="apercu-objectif">${esc(ex.objectif)}</p>` : ""}
            ${points.length ? `<p class="mini-titre">Points clés</p><ul>${points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${ex.materiel ? `<p class="mini-titre">Matériel</p><p>${esc(ex.materiel).replace(/\n/g, " · ")}</p>` : ""}
            ${codes.length ? `<p class="mini-titre">Fiches techniques</p><p>${codes.map((fi) => esc(fi.nom)).join(" · ")}</p>` : ""}
            <p class="liens">
              <a class="lien" href="#/exercice/${ex.id}">Ouvrir la fiche</a>
              <button type="button" class="lien" data-act="atelier">Fiche atelier (PDF)</button>
            </p>
          </div>
        </li>`;
    }

    /* UNE LIGNE DE DOCUMENT, PAS UNE RANGÉE DE TABLEUR.
       C'était une grille de six colonnes — poignée, heure, titre,
       [durée] min, note, quatre boutons — et chaque rangée portait
       fond, bordure et rayon : neuf boîtes empilées pour ce qui est
       un déroulé, c'est-à-dire un document avec un axe de temps.
       L'heure passe en marge ; le titre est du corps de texte ; la
       couleur de catégorie devient un trait de marge.

       L'ÉTABLI. Une rangée tient sur une ligne (≈ 44 px, contre 85) :
       ce qu'on fait sans arrêt reste visible — régler la durée d'une
       minute, cadenasser, déplier le schéma — et ce qu'on fait de temps
       en temps passe sous « ⋯ » : fiche atelier, consigne, dupliquer,
       monter, descendre, retirer. Rien n'a disparu ; tout a une place
       selon sa fréquence. La consigne ne prend une ligne que si elle
       existe — un champ vide sous chaque titre doublait la hauteur. */
    const notesOuvertes = new Set();

    /* RÉGLER UNE DURÉE AU DOIGT. Toucher « 4′ » ouvrait un champ de
       trente pixels et le clavier, pour taper un chiffre. La réglette
       garde la minute près (− et + larges) et met à portée les durées
       qu'on donne vraiment à un exercice. */
    const DUREES = [3, 5, 8, 10, 12, 15];
    function reglette(b, c) {
      const d = Number(b.duree) || 1;
      return `
        <li class="reglette" data-regle-de="${b.id}" style="--c:${c}">
          <div class="reglette-pas" role="group" aria-label="Durée du bloc">
            <button type="button" class="pas" data-act="moins" aria-label="Une minute de moins" ${d <= 1 ? "disabled" : ""}>−</button>
            <output aria-live="polite">${d} min</output>
            <button type="button" class="pas" data-act="plus" aria-label="Une minute de plus" ${d >= 120 ? "disabled" : ""}>+</button>
            <button type="button" class="fermer" data-act="regler">OK</button>
          </div>
          <div class="reglette-durees" role="group" aria-label="Durées courantes">
            ${DUREES.map((m) => `<button type="button" data-act="fixer" data-min="${m}" aria-pressed="${m === d}">${m}</button>`).join("")}
          </div>
        </li>`;
    }

    /* CE QUE LE BLOC JOUE. Un exercice qui s'apprend en quatre étapes
       dure vingt minutes ; une séance en prend une ou deux. On coche, et
       le critère de passage est là pour décider : « ce groupe-là en
       est-il déjà capable ? ». */
    function choixEtapes(b, ex, c) {
      const jouees = etapesDuBloc(b, ex);
      const prevu = minutesDesEtapes(ex, jouees);
      // ce que ce groupe en a déjà fait, et de quoi alléger ce qui a coincé
      const suivi = progressionDuGroupe(se.modele ? null : se.groupeId, se.id).get(ex.id);
      const passe = (n) => {
        const x = suivi && suivi.etapes[n];
        if (!x) return "";
        const quand = x.date ? ` le ${formaterCourt(x.date)}` : "";
        return x.etat === "acquise" ? mention(`acquise${quand}`, "bien") : x.etat === "revoir" ? mention(`à revoir${x.date ? ` depuis le ${formaterCourt(x.date)}` : ""}`, "alerte") : mention(`jouée${quand}`);
      };
      const simple = suivi && suivi.revoir && /^Plus simple : .+$/m.exec(ex.variantes || "");
      return `
        <li class="etapier" data-etapes-de="${b.id}" style="--c:${c}">
          <fieldset>
            <legend>Étapes jouées dans cette séance</legend>
            ${etapesDe(ex)
              .map((e) => {
                const jouee = !jouees || jouees.includes(e.n);
                const seule = jouee && jouees && jouees.length === 1;
                return `<label><input type="checkbox" data-etape="${e.n}" ${jouee ? "checked" : ""} ${seule ? 'disabled title="Un bloc joue au moins une étape"' : ""}><span class="etape-nom">${e.n}. ${esc(e.nom)} <small>${e.minutes} min</small> ${passe(e.n)}</span>${e.passage ? `<small class="etape-passage">Acquise quand : ${esc(e.passage)}</small>` : ""}</label>`;
              })
              .join("")}
          </fieldset>
          ${simple ? `<p class="etapier-simple">${esc(simple[0])}</p>` : ""}
          <p class="etapier-pied"><span>${jouees ? "Ces étapes prennent" : "L'exercice entier prend"} ${prevu} min.</span>
            ${prevu !== Number(b.duree) ? `<button type="button" data-act="caler" data-min="${prevu}">Régler le bloc sur ${prevu} min</button>` : ""}
            <button type="button" class="fermer" data-act="etapes">Fermer</button></p>
        </li>`;
    }

    /* Une durée change : la rangée et sa réglette se mettent à jour sur
       place, sans repeindre — le bouton garde le focus et se laisse
       marteler, au doigt comme au clavier. */
    function majDuree(b) {
      const d = Number(b.duree) || 1;
      const ligne = blocsEl.querySelector(`li[data-id="${b.id}"]`);
      if (ligne) {
        ligne.querySelector("input[name='duree']").value = d;
        ligne.querySelector("[data-act='moins']").disabled = d <= 1;
        const touche = ligne.querySelector(".duree-touche");
        touche.textContent = `${d} min`;
        touche.setAttribute("aria-label", `Durée : ${d} minutes — régler`);
      }
      const r = blocsEl.querySelector(`li[data-regle-de="${b.id}"]`);
      if (r) {
        r.querySelector("output").textContent = `${d} min`;
        r.querySelector("[data-act='moins']").disabled = d <= 1;
        r.querySelector("[data-act='plus']").disabled = d >= 120;
        for (const p of r.querySelectorAll("[data-act='fixer']")) p.setAttribute("aria-pressed", String(Number(p.dataset.min) === d));
      }
      const panneauEtapes = blocsEl.querySelector(`li[data-etapes-de="${b.id}"]`);
      const ex = panneauEtapes && exerciceDe(b);
      if (ex) panneauEtapes.outerHTML = choixEtapes(b, ex, (CATEGORIES[ex.categorie] || {}).couleur || "#888");
      peindreTemps();
      toucher();
    }

    function peindreBlocs() {
      blocsEl.innerHTML = se.blocs.length
        ? se.blocs
            .map((b, i) => {
              const ex = exerciceDe(b);
              const c = ex ? (CATEGORIES[ex.categorie] || {}).couleur || "#888" : "var(--rule)";
              const ouvert = ex && ouverts.has(b.id);
              const titre = ex
                ? `<a href="#/exercice/${ex.id}">${esc(b.titre || ex.nom)}</a>`
                : b.exerciceId
                  ? `<span>${esc(b.titre)}</span> ${mention("exercice supprimé", "alerte")}`
                  : `<input class="titre-libre" name="titre" value="${esc(b.titre)}" placeholder="Titre du bloc" aria-label="Titre du bloc">`;
              const avecNote = b.note || notesOuvertes.has(b.id);
              return `
                <li class="bloc ${b.exerciceId ? "" : "bloc-libre"} ${b.verrou ? "verrouille" : ""}" data-id="${b.id}" style="--c:${c}">
                  <button type="button" class="poignee" data-poignee title="Glisser pour déplacer" aria-label="Déplacer ce bloc">⋮⋮</button>
                  <span class="heure"></span>
                  <div class="bloc-titre">
                    ${ex ? `<button type="button" class="voir" data-act="voir" aria-expanded="${ouvert}" aria-label="${ouvert ? "Replier" : "Déplier"} le schéma" title="Le schéma et les points clés, sans quitter le déroulé">${ouvert ? "▾" : "▸"}</button>` : ""}
                    <span class="titre-texte">${titre}</span>
                    ${avecNote ? `<input class="note" name="note" value="${esc(b.note)}" placeholder="Une consigne, une variante…" aria-label="Consigne du bloc">` : ""}
                  </div>
                  <span class="duree">
                    ${ex && etapesDe(ex).length ? `<button type="button" class="etapes-touche" data-act="etapes" aria-expanded="${etapesOuvertes === b.id}" title="Choisir les étapes que joue ce bloc">${esc(libelleEtapes(ex, etapesDuBloc(b, ex)) || `${etapesDe(ex).length} étapes`)}</button>` : ""}
                    <button type="button" data-act="moins" aria-label="Une minute de moins" ${Number(b.duree) <= 1 ? "disabled" : ""}>−</button>
                    <input type="number" name="duree" min="1" max="120" value="${esc(b.duree)}" aria-label="Durée en minutes"><span class="unite">′</span>
                    <button type="button" data-act="plus" aria-label="Une minute de plus">+</button>
                    <button type="button" class="duree-touche" data-act="regler" aria-expanded="${reglee === b.id}" aria-label="Durée : ${esc(b.duree)} minutes — régler">${esc(b.duree)} min</button>
                  </span>
                  <button type="button" class="cadenas" data-act="verrou" aria-pressed="${!!b.verrou}" title="${b.verrou ? "Cadenassé : « Compléter » le garde tel quel" : "Cadenasser : « Proposer » gardera ce bloc et complétera autour"}" aria-label="Cadenasser ce bloc">${CADENAS(!!b.verrou)}</button>
                  <details class="menu bloc-menu">
                    <summary class="bouton" aria-label="Autres actions sur ce bloc" title="Autres actions">⋯</summary>
                    <div class="menu-liste">
                      ${ex ? `<button type="button" data-act="atelier">Fiche atelier (PDF)</button>` : ""}
                      ${b.note ? "" : `<button type="button" data-act="consigne">Ajouter une consigne</button>`}
                      <button type="button" data-act="inserer-apres">${insertion === i + 1 ? "Ne plus insérer après ce bloc" : "Insérer après ce bloc"}</button>
                      <button type="button" data-act="dupliquer-bloc">Dupliquer</button>
                      <button type="button" data-act="monter" ${i === 0 ? "disabled" : ""}>Monter</button>
                      <button type="button" data-act="descendre" ${i === se.blocs.length - 1 ? "disabled" : ""}>Descendre</button>
                      <hr />
                      <button type="button" class="danger" data-act="retirer">Retirer du déroulé</button>
                    </div>
                  </details>
                </li>
                ${reglee === b.id ? reglette(b, c) : ""}
                ${ex && etapesOuvertes === b.id && etapesDe(ex).length ? choixEtapes(b, ex, c) : ""}
                ${ouvert ? apercuBloc(b, ex) : ""}
                <li class="entre ${insertion === i + 1 ? "vise" : ""}"><button type="button" data-inserer="${i + 1}" title="Insérer ici ce qu'on ajoutera">${insertion === i + 1 ? "on insère ici — cliquer pour annuler" : "insérer ici"}</button></li>`;
            })
            .join("")
        : `<li class="vide">Le déroulé est vide : piochez dans la bibliothèque, ajoutez un bloc libre, ou faites-vous proposer un déroulé complet.</li>`;
      peindreTemps();
      peindreContexte();
      peindreActionPrincipale();
      peindreOu();
      peindreProposer();
    }

    /* « Proposer » remplace tout ; dès qu'un bloc est cadenassé, le
       même bouton devient « Compléter » et garde ce qu'on a choisi. */
    function peindreProposer() {
      const n = se.blocs.filter((b) => b.verrou).length;
      for (const bouton of sec.querySelectorAll(".ajouts [data-act='proposer']")) {
        bouton.textContent = n ? `✦ Compléter autour ${n > 1 ? `des ${n} cadenas` : "du cadenas"}` : "✦ Proposer un déroulé";
        bouton.title = n
          ? "Garde les blocs cadenassés, à leur place dans la séance, et propose le reste du temps de glace"
          : "Un déroulé complet, calé sur le temps de glace et l'historique du groupe, à retoucher";
      }
    }

    /* Le bouton primaire dépend de l'état de la séance : il change quand
       le déroulé se remplit ou quand le bilan se fait. */
    function peindreActionPrincipale() {
      const actuel = sec.querySelector(".entete .primaire");
      const html = actionPrincipale(se);
      if (!actuel || actuel.outerHTML === html) return;
      actuel.outerHTML = html;
    }

    /* Glisser-déposer : on attrape la poignée, la rangée suit le
       pointeur en se réinsérant dans la liste au fil du mouvement, et
       l'ordre du DOM devient l'ordre des blocs au relâcher. Les
       événements pointeur couvrent la souris, le doigt et le stylet ;
       les flèches ▲▼ restent pour le clavier. */
    blocsEl.addEventListener("pointerdown", (e) => {
      const poignee = e.target.closest("[data-poignee]");
      const li = poignee && poignee.closest("li[data-id]");
      if (!li) return;
      e.preventDefault();
      try {
        poignee.setPointerCapture(e.pointerId);
      } catch (err) {
        /* sans capture, les écouteurs sur le document suffisent */
      }
      li.classList.add("en-glisse");
      const deplacer = (ev) => {
        const sous = document.elementFromPoint(ev.clientX, ev.clientY);
        const autre = sous && sous.closest("li[data-id]");
        if (!autre || autre === li || autre.parentElement !== blocsEl) return;
        const r = autre.getBoundingClientRect();
        if (ev.clientY < r.top + r.height / 2) blocsEl.insertBefore(li, autre);
        else blocsEl.insertBefore(li, autre.nextSibling);
      };
      const finir = () => {
        document.removeEventListener("pointermove", deplacer);
        document.removeEventListener("pointerup", finir);
        document.removeEventListener("pointercancel", finir);
        li.classList.remove("en-glisse");
        const ordre = [...blocsEl.querySelectorAll("li[data-id]")].map((x) => x.dataset.id);
        insertion = null;
        const avant = se.blocs.map((b) => b.id).join();
        se.blocs.sort((a, b) => ordre.indexOf(a.id) - ordre.indexOf(b.id));
        if (se.blocs.map((b) => b.id).join() !== avant) {
          peindreBlocs();
          toucher();
        } else peindreTemps();
      };
      document.addEventListener("pointermove", deplacer);
      document.addEventListener("pointerup", finir);
      document.addEventListener("pointercancel", finir);
    });

    blocsEl.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && etapesOuvertes && e.target.closest("li.etapier")) return basculerEtapes(etapesOuvertes);
      if (e.key !== "Escape" || !reglee || !e.target.closest("li.reglette")) return;
      const id = reglee;
      reglee = null;
      peindreBlocs();
      blocsEl.querySelector(`li[data-id="${id}"] .duree-touche`)?.focus();
    });

    function basculerEtapes(id) {
      const ouvrir = etapesOuvertes !== id;
      etapesOuvertes = ouvrir ? id : null;
      peindreBlocs();
      blocsEl.querySelector(ouvrir ? `li[data-etapes-de="${id}"] input:not(:disabled)` : `li[data-id="${id}"] .etapes-touche`)?.focus();
    }

    /* La durée suit les étapes tant qu'elle leur correspondait. Réglée à
       la main, elle reste : le panneau propose alors de la recaler. */
    blocsEl.addEventListener("change", (e) => {
      const n = Number(e.target.dataset.etape);
      const li = n && e.target.closest("li[data-etapes-de]");
      const b = li && se.blocs.find((x) => x.id === li.dataset.etapesDe);
      const ex = b && exerciceDe(b);
      if (!ex) return;
      const suivait = Number(b.duree) === minutesDesEtapes(ex, etapesDuBloc(b, ex));
      const cochees = [...li.querySelectorAll("[data-etape]:checked")].map((x) => Number(x.dataset.etape));
      if (cochees.length) choisirEtapes(b, ex, cochees);
      if (suivait) b.duree = minutesDesEtapes(ex, etapesDuBloc(b, ex));
      peindreBlocs();
      toucher();
      const panneauEtapes = blocsEl.querySelector(`li[data-etapes-de="${b.id}"]`);
      (panneauEtapes.querySelector(`[data-etape="${n}"]:not(:disabled)`) || panneauEtapes.querySelector("input:not(:disabled)")).focus();
    });

    blocsEl.addEventListener("input", (e) => {
      const li = e.target.closest("li[data-id]");
      if (!li) return;
      const b = se.blocs.find((x) => x.id === li.dataset.id);
      if (!b) return;
      const c = e.target;
      if (c.name === "duree") b.duree = Math.max(1, Number(c.value) || 1);
      else if (c.name === "note") b.note = c.value;
      else if (c.name === "titre") b.titre = c.value;
      peindreTemps();
      toucher();
    });

    blocsEl.addEventListener("click", (e) => {
      const marque = e.target.closest("button[data-inserer]");
      if (marque) {
        const i = Number(marque.dataset.inserer);
        insertion = insertion === i ? null : i;
        peindreBlocs();
        return;
      }
      const btn = e.target.closest("button[data-act]");
      const li = e.target.closest("li[data-id], li[data-apercu-de], li[data-regle-de], li[data-etapes-de]");
      if (!btn || !li) return;
      const id = li.dataset.id || li.dataset.apercuDe || li.dataset.regleDe || li.dataset.etapesDe;
      const i = se.blocs.findIndex((x) => x.id === id);
      if (i < 0) return;
      const menu = btn.closest("details.menu");
      if (menu) menu.open = false;
      const b = se.blocs[i];
      if (btn.dataset.act === "moins" || btn.dataset.act === "plus") {
        b.duree = Math.max(1, Math.min(120, (Number(b.duree) || 1) + (btn.dataset.act === "plus" ? 1 : -1)));
        majDuree(b);
        return;
      }
      if (btn.dataset.act === "fixer") {
        b.duree = Number(btn.dataset.min);
        majDuree(b);
        return;
      }
      if (btn.dataset.act === "regler") {
        const ouvrir = reglee !== id;
        reglee = ouvrir ? id : null;
        peindreBlocs();
        blocsEl
          .querySelector(ouvrir ? `li[data-regle-de="${id}"] [data-act='plus']` : `li[data-id="${id}"] .duree-touche`)
          ?.focus();
        return;
      }
      if (btn.dataset.act === "etapes") {
        basculerEtapes(id);
        return;
      }
      if (btn.dataset.act === "caler") {
        b.duree = Number(btn.dataset.min);
        peindreBlocs();
        toucher();
        blocsEl.querySelector(`li[data-etapes-de="${id}"] .fermer`)?.focus();
        return;
      }
      if (btn.dataset.act === "inserer-apres") {
        insertion = insertion === i + 1 ? null : i + 1;
        peindreBlocs();
        return;
      }
      if (btn.dataset.act === "verrou") {
        if (b.verrou) delete b.verrou;
        else b.verrou = true;
        peindreBlocs();
        toucher();
        blocsEl.querySelector(`li[data-id="${id}"] [data-act='verrou']`)?.focus();
        return;
      }
      if (btn.dataset.act === "consigne") {
        notesOuvertes.add(id);
        peindreBlocs();
        blocsEl.querySelector(`li[data-id="${id}"] input[name='note']`)?.focus();
        return;
      }
      if (btn.dataset.act === "dupliquer-bloc") {
        const copie = { ...JSON.parse(JSON.stringify(b)), id: nouvelId("bl") };
        delete copie.verrou;
        se.blocs.splice(i + 1, 0, copie);
        peindreBlocs();
        toucher();
        statut(`« ${b.titre || "Bloc"} » dupliqué juste en dessous.`, {
          annuler: () => {
            se.blocs = se.blocs.filter((x) => x.id !== copie.id);
            peindreBlocs();
            toucher();
          },
        });
        return;
      }
      if (btn.dataset.act === "voir") {
        // déplier ne touche pas la séance : rien à enregistrer
        if (ouverts.has(id)) ouverts.delete(id);
        else ouverts.add(id);
        peindreBlocs();
        return;
      }
      if (btn.dataset.act === "atelier") {
        const ex = exerciceDuBloc(se.blocs[i]).joue;
        if (ex) exporterFicheAtelier(ex, btn, { duree: se.blocs[i].duree, note: se.blocs[i].note });
        return;
      }
      if (btn.dataset.act === "monter" && i > 0) {
        [se.blocs[i - 1], se.blocs[i]] = [se.blocs[i], se.blocs[i - 1]];
      } else if (btn.dataset.act === "descendre" && i < se.blocs.length - 1) {
        [se.blocs[i + 1], se.blocs[i]] = [se.blocs[i], se.blocs[i + 1]];
      } else if (btn.dataset.act === "retirer") {
        const [parti] = se.blocs.splice(i, 1);
        peindreBlocs();
        toucher();
        statut(`« ${parti.titre || "Bloc"} » retiré du déroulé.`, {
          annuler: () => {
            se.blocs.splice(i, 0, parti);
            peindreBlocs();
            toucher();
          },
        });
        return;
      }
      peindreBlocs();
      toucher();
    });

    function proposer() {
      // Le déroulé remplacé se retient, donc plus de confirmation — et
      // surtout plus le conseil de « dupliquer la séance avant », qui
      // demandait à l'utilisateur de faire lui-même une sauvegarde.
      const avant = { blocs: JSON.parse(JSON.stringify(se.blocs)), objectif: se.objectif };
      const r = proposerDeroule(se);
      se.blocs = r.blocs;
      // Le fil rouge est la phrase du coach. La justification de la
      // machine (« Accent sur le patinage… ») s'y écrivait quand il
      // était vide, puis le suivait jusqu'au bord de la glace comme si
      // c'était la sienne : elle reste dans « Pourquoi ce brouillon ».
      peindreBlocs();
      toucher();
      const el = sec.querySelector("[data-explication]");
      el.innerHTML = `
        <div class="explication-tete"><strong>Pourquoi ce brouillon</strong><span class="spacer"></span><button type="button" data-act="proposer">Autre proposition</button><button type="button" data-act="fermer-explication" aria-label="Fermer">×</button></div>
        ${r.objectif ? `<p class="legende">${esc(r.objectif)}.</p>` : ""}
        <ul>${r.explications.map((x) => `<li>${pastille(x.categorie)} <strong>${esc(x.titre)}</strong> <small>— ${esc(x.raisons.join(", "))}</small></li>`).join("")}</ul>
        <p class="legende">${se.groupeId ? "Parts de temps : la cible pour des adultes débutants, corrigée par ce que ce groupe a peu travaillé sur ses quatre dernières séances. " : "Sans groupe rattaché, la proposition ne connaît pas votre historique : rattachez la séance à un groupe pour qu'elle en tienne compte. "}Retouchez librement : c'est un point de départ, pas une consigne.</p>`;
      el.hidden = false;
      statut(
        avant.blocs.some((b) => b.verrou)
          ? "Déroulé complété autour des cadenas — à retoucher."
          : avant.blocs.length
            ? "Déroulé remplacé par une proposition — à retoucher."
            : "Déroulé proposé — à retoucher.",
        avant.blocs.length
          ? {
              annuler: () => {
                se.blocs = avant.blocs;
                se.objectif = avant.objectif;
                sec.querySelector('input[name="objectif"]').value = avant.objectif;
                el.hidden = true;
                peindreBlocs();
                toucher();
                statut("Déroulé précédent rétabli.");
              },
            }
          : {},
      );
    }

    sec.querySelector(".deroule").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]");
      if (!b) return;
      if (b.dataset.act === "proposer") proposer();
      else if (b.dataset.act === "fermer-explication") sec.querySelector("[data-explication]").hidden = true;
    });

    sec.querySelector(".ajouts").addEventListener("click", async (e) => {
      if (e.target.closest("button[data-act='inserer-modele']")) {
        const modeles = Store.seances
          .toutes()
          .filter((s) => s.modele && s.id !== se.id && s.blocs.length)
          .sort((a, b) => (a.titre || "").localeCompare(b.titre || "", "fr"));
        const id = await choisir({
          titre: "Insérer les blocs d'un modèle",
          texte: insertion === null ? "Ils s'ajoutent à la fin du déroulé." : `Ils s'insèrent en ${insertion + 1}ᵉ position.`,
          options: modeles.map((m) => ({
            id: m.id,
            libelle: m.titre || "Modèle",
            detail: `${m.blocs.length} bloc${m.blocs.length > 1 ? "s" : ""}, ${formaterDuree(m.blocs.reduce((t, x) => t + (Number(x.duree) || 0), 0))} — ${m.blocs
              .slice(0, 4)
              .map((x) => x.titre || "bloc")
              .join(" · ")}${m.blocs.length > 4 ? "…" : ""}`,
          })),
          vide: "Aucun modèle pour l'instant. « Enregistrer comme modèle… », dans le menu ⋯ d'une séance, en crée un.",
        });
        const m = id && Store.seances.get(id);
        if (!m) return;
        const ou = insertion === null ? se.blocs.length : insertion;
        const nouveaux = m.blocs.map((x) => {
          const c = { ...JSON.parse(JSON.stringify(x)), id: nouvelId("bl") };
          delete c.verrou;
          return c;
        });
        se.blocs.splice(ou, 0, ...nouveaux);
        if (insertion !== null) insertion = ou + nouveaux.length;
        peindreBlocs();
        toucher();
        statut(`${nouveaux.length} bloc${nouveaux.length > 1 ? "s" : ""} de « ${m.titre} » insérés.`, {
          annuler: () => {
            const ids = new Set(nouveaux.map((x) => x.id));
            se.blocs = se.blocs.filter((x) => !ids.has(x.id));
            peindreBlocs();
            toucher();
          },
        });
        return;
      }
      const b = e.target.closest("button[data-act='libre']");
      if (!b) return;
      const ou = insertion === null ? se.blocs.length : insertion;
      se.blocs.splice(ou, 0, blocLibre(b.dataset.titre || "", Number(b.dataset.duree) || 5));
      if (insertion !== null) insertion = ou + 1;
      peindreBlocs();
      toucher();
      if (!b.dataset.titre) {
        const inp = blocsEl.querySelector("li:last-child input[name='titre']");
        inp && inp.focus();
      }
    });

    /* ── L'historique du groupe, au service de la préparation ── */

    function autresSeances() {
      return se.groupeId ? seancesDuGroupe(se.groupeId).filter((s) => s.id !== se.id) : [];
    }

    /* Une seule bande, en haut, pour tout ce que le groupe apprend
       sur cette séance-là. Il y avait trois affichages redondants : le
       panneau replié « dernière fois », le rappel de cycle, et l'alerte
       de répétition — plus, ailleurs dans l'appli, la section « pour la
       prochaine séance » de la fiche du groupe. Le coach ne savait pas
       laquelle faisait autorité. Une source, à l'endroit où elle sert. */
    function peindreContexte() {
      const el = sec.querySelector("[data-contexte]");
      // la forme du déroulé se juge sans groupe ; le reste vient de lui
      const remarques = se.modele ? [] : coherence(se, se.groupeId ? cycleCourant(Store.groupes.get(se.groupeId), se.date) : null);
      const lignesDeroule = remarques.map(
        (x, i) =>
          `<p class="contexte-ligne contexte-deroule"><span class="contexte-quoi">${i === 0 ? "◇ Déroulé" : ""}</span><span>${esc(x.texte)}</span></p>`,
      );
      if (!se.groupeId) {
        el.innerHTML = lignesDeroule.join("");
        el.hidden = !lignesDeroule.length;
        return;
      }
      const groupe = Store.groupes.get(se.groupeId);
      const cycle = cycleCourant(groupe, se.date);
      const faites = seancesFaites(se.groupeId).filter((x) => x.id !== se.id && (!se.date || (x.date || "") <= se.date));
      const derniere = faites[faites.length - 1];
      const revoir = aRevoir(faites, 2);
      const r = recouvrement(se, autresSeances().filter(estFaite));
      const repete = r.avec && r.ratio >= 0.6 && r.communs >= 3;
      const bilan = derniere && derniere.bilan && derniere.bilan.fait ? derniere.bilan : null;

      const lignes = [];
      if (cycle) {
        lignes.push(
          `<p class="contexte-ligne"><span class="contexte-quoi">Cycle</span><span>« ${esc(cycle.nom || "en cours")} » ${esc(formaterCourt(cycle.debut))} → ${esc(formaterCourt(cycle.fin))}${cycle.categories && cycle.categories.length ? ` · ${cycle.categories.map((c) => pastille(c)).join(" ")}` : ""}${cycle.note ? ` · <em>${esc(cycle.note)}</em>` : ""}</span></p>`,
        );
      }
      if (derniere) {
        lignes.push(
          `<p class="contexte-ligne"><span class="contexte-quoi">Dernière fois</span><span>${esc(formaterCourt(derniere.date))}${derniere.titre ? ` · ${esc(derniere.titre)}` : ""}${bilan && bilan.note ? ` · ${"★".repeat(bilan.note)}` : " · sans bilan"}${bilan && bilan.retenir ? ` — « ${esc(bilan.retenir)} »` : ""}</span></p>`,
        );
      }
      if (revoir.length) {
        lignes.push(
          `<p class="contexte-ligne contexte-revoir"><span class="contexte-quoi">↻ À revoir</span><span>${revoir.map((x) => esc(x.titre) + (x.commentaire ? ` <small>(${esc(x.commentaire)})</small>` : "")).join(" · ")}</span></p>`,
        );
      }
      if (repete) {
        lignes.push(
          `<p class="contexte-ligne contexte-alerte"><span class="contexte-quoi">⚠ Répétition</span><span>Cette séance reprend ${r.communs} exercices de celle du ${esc(formaterCourt(r.avec.date))}. Volontaire ? Sinon, la bibliothèque marque ce qui n'a jamais été fait avec ce groupe.</span></p>`,
        );
      }
      lignes.push(...lignesDeroule);
      if (!lignes.length) {
        el.hidden = true;
        el.innerHTML = "";
        return;
      }
      el.innerHTML = lignes.join("") + `<p class="contexte-pied"><a href="#/groupe/${se.groupeId}">Tout l'historique de ${esc(groupe && groupe.nom ? groupe.nom : "ce groupe")} →</a></p>`;
      el.hidden = false;
    }

    /* La colonne dit où ira ce qu'on y ajoute : le « + » d'un exercice
       et le point d'insertion du déroulé sont le même geste vu des
       deux bouts, et il n'y avait rien pour le relier. */
    function peindreOu() {
      const el = sec.querySelector("[data-ou]");
      if (!el) return;
      el.textContent =
        insertion === null || insertion >= se.blocs.length
          ? se.blocs.length
            ? "↳ ajouter à la fin"
            : ""
          : `↳ insérer en ${insertion + 1}ᵉ position`;
    }

    /* Au bureau la colonne est ouverte et le reste ; sous 980 px, elle
       devient un panneau posé en bas, replié, qu'on appelle d'un doigt.
       Elle ne tombe plus SOUS le déroulé, où elle était hors de portée
       exactement quand l'écran est petit. */
    const panneau = sec.querySelector("[data-panneau]");
    const large = window.matchMedia("(min-width: 981px)");
    const accorderPanneau = () => (panneau.open = large.matches);
    accorderPanneau();
    large.addEventListener("change", accorderPanneau);

    /* Rattacher une séance à un groupe lui donne son créneau — mais
       seulement si la durée n'a pas déjà été choisie à la main. Un
       réglage par défaut qui écrase une décision n'est plus un défaut,
       c'est une surprise. */
    function appliquerCreneau(g) {
      if (!g || !(Number(g.duree_glace) > 0)) return;
      if (Number(se.duree_glace) !== GLACE_PAR_DEFAUT) return;
      se.duree_glace = Number(g.duree_glace);
      const champ = sec.querySelector('input[name="duree_glace"]');
      if (champ) champ.value = se.duree_glace;
      peindreTemps();
      statut(`Temps de glace repris du groupe : ${formaterDuree(se.duree_glace)}.`);
    }

    /* La ligne de résumé des réglages, quand ils sont repliés. */
    function peindreResume() {
      const g = se.groupeId ? Store.groupes.get(se.groupeId) : null;
      sec.querySelector("[data-resume]").textContent =
        [se.date ? formaterDate(se.date, { year: undefined }) : "sans date", se.heure, g && g.nom, se.lieu, `${se.duree_glace} min de glace`]
          .filter(Boolean)
          .join(" · ");
    }

    /* ── La bibliothèque ────────────────────────────────────── */

    /* Comme sur l'écran Exercices : le filtre est posé une fois, seule
       la liste se repeint à la frappe. Le champ de saisie n'est jamais
       remplacé sous les doigts de celui qui tape. */
    function peindreBibli() {
      bibliEl.innerHTML = barreFiltres(filtre) + `<div data-bibli-liste></div>`;
      peindreBibliListe();
    }

    /* Les vignettes coûtent : la bibliothèque entière en SVG fait plus
       de dix mille nœuds, et la liste se repeint à chaque frappe. La
       colonne sert à PIOCHER, pas à tout parcourir — la planche-contact
       de la bibliothèque est là pour ça. On en montre donc une page, et
       on dit combien il en reste. */
    const PAGE_COLONNE = 40;

    function peindreBibliListe() {
      const tout = trier(filtrer(Store.exercices.tous(), filtre));
      const liste = tout.slice(0, PAGE_COLONNE);
      const reste = tout.length - liste.length;
      const usage = se.groupeId ? usageExercices(autresSeances()) : null;
      const suivi = progressionDuGroupe(se.modele ? null : se.groupeId, se.id);
      bibliEl.querySelector("[data-bibli-liste]").innerHTML = liste.length
        ? `<ul class="bibli-liste">${liste
            .map((ex) => {
              const u = usage ? usage.get(ex.id) : undefined;
              const indice = usage ? mention(libelleProgression(suivi.get(ex.id)) || libelleUsage(u), u ? "" : "attire") : "";
              return `
              <li draggable="true" data-glisser="${ex.id}">
                <button type="button" class="bibli-vue" data-apercu="${ex.id}" tabindex="-1" aria-hidden="true">${vignette(ex.schema, { recadrer: true })}</button>
                <button type="button" class="bibli-titre" data-apercu="${ex.id}" title="Voir l'exercice">
                  <span class="nom">${esc(ex.nom) || "Sans nom"}</span>
                  <span class="meta">${pastille(ex.categorie)}<span class="sep">·</span>${mention(formaterDuree(ex.duree))}${indice ? `<span class="sep">·</span>${indice}` : ""}</span>
                </button>
                <button type="button" class="ajouter" data-ajouter="${ex.id}" title="Ajouter au déroulé" aria-label="Ajouter « ${esc(ex.nom)} » au déroulé">+</button>
              </li>`;
            })
            .join("")}</ul>${
              reste
                ? `<p class="bibli-reste">${reste} autre${reste > 1 ? "s" : ""} — affinez la recherche, ou ouvrez la <a href="#/exercices">bibliothèque</a>.</p>`
                : ""
            }`
        : `<p class="vide">Rien ne correspond.</p>`;
    }

    function ajouterAuDeroule(ex, position = null) {
      const ou = position !== null ? position : insertion === null ? se.blocs.length : insertion;
      const bloc = blocPourSeance(ex, se);
      se.blocs.splice(ou, 0, bloc);
      const reprise = libelleEtapes(ex, etapesDuBloc(bloc, ex));
      // le point d'insertion avance : on enchaîne deux ajouts d'affilée
      if (position === null && insertion !== null) insertion = ou + 1;
      peindreBlocs();
      toucher();
      statut(`« ${ex.nom} » ajouté${ou < se.blocs.length - 1 ? ` en ${ou + 1}ᵉ position` : " au déroulé"}${reprise ? `, là où le groupe en est : ${reprise}` : ""}.`);
    }

    bibliEl.addEventListener("click", async (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.apercu) {
        const ex = Store.exercices.get(b.dataset.apercu);
        if (!ex) return;
        const choix = await apercu(ex);
        if (choix === "ajouter") ajouterAuDeroule(ex);
        else if (choix === "fiche") {
          Store.seances.sauver(se);
          location.hash = `#/exercice/${ex.id}`;
        }
      } else if (b.dataset.ajouter) {
        const ex = Store.exercices.get(b.dataset.ajouter);
        if (ex) ajouterAuDeroule(ex);
      } else if (b.dataset.cat !== undefined) {
        filtre.categorie = b.dataset.cat;
        bibliEl.querySelectorAll(".filtres .jeu [data-cat]").forEach((c) => c.classList.toggle("actif", c.dataset.cat === filtre.categorie));
        peindreBibliListe();
      }
    });
    /* Glisser un exercice de la colonne jusque dans le déroulé, à
       l'endroit voulu : c'est le geste de l'établi. Le « + » et le point
       d'insertion restent — au clavier, et au doigt, où le glisser natif
       n'existe pas. */
    const TYPE_GLISSE = "application/x-ardoise-exercice";
    bibliEl.addEventListener("dragstart", (e) => {
      const li = e.target.closest("li[data-glisser]");
      if (!li) return;
      e.dataTransfer.setData(TYPE_GLISSE, li.dataset.glisser);
      e.dataTransfer.effectAllowed = "copy";
      blocsEl.classList.add("accueille");
    });
    bibliEl.addEventListener("dragend", () => {
      blocsEl.classList.remove("accueille");
      effacerDepot();
    });
    function effacerDepot() {
      blocsEl.querySelectorAll(".depot-avant").forEach((x) => x.classList.remove("depot-avant"));
      blocsEl.classList.remove("depot-fin");
    }
    // l'indice où tomberait le dépôt : avant le premier bloc dont le
    // milieu est sous le pointeur, sinon à la fin
    function indiceDeDepot(y) {
      const rangs = [...blocsEl.querySelectorAll("li[data-id]")];
      const i = rangs.findIndex((li) => {
        const r = li.getBoundingClientRect();
        return y < r.top + r.height / 2;
      });
      return { i: i < 0 ? se.blocs.length : se.blocs.findIndex((b) => b.id === rangs[i].dataset.id), li: i < 0 ? null : rangs[i] };
    }
    blocsEl.addEventListener("dragover", (e) => {
      if (!e.dataTransfer.types.includes(TYPE_GLISSE)) return;
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
      const { li } = indiceDeDepot(e.clientY);
      effacerDepot();
      if (li) li.classList.add("depot-avant");
      else blocsEl.classList.add("depot-fin");
    });
    blocsEl.addEventListener("dragleave", (e) => {
      if (!blocsEl.contains(e.relatedTarget)) effacerDepot();
    });
    blocsEl.addEventListener("drop", (e) => {
      const id = e.dataTransfer.getData(TYPE_GLISSE);
      if (!id) return;
      e.preventDefault();
      const { i } = indiceDeDepot(e.clientY);
      effacerDepot();
      blocsEl.classList.remove("accueille");
      const ex = Store.exercices.get(id);
      if (ex) ajouterAuDeroule(ex, i);
    });

    const repeindreBibli = debounce(peindreBibliListe, 160);
    bibliEl.addEventListener("input", (e) => {
      if (e.target.name === "q") {
        filtre.q = e.target.value;
        repeindreBibli();
      }
    });

    /* ── Les champs de tête ─────────────────────────────────── */

    sec.querySelector(".titre-champ").addEventListener("input", (e) => {
      se.titre = e.target.value;
      toucher();
    });
    sec.querySelector(".seance-champs").addEventListener("input", (e) => {
      const c = e.target;
      if (!c.name) return;
      if (c.name === "duree_glace") se.duree_glace = Math.max(1, Number(c.value) || 1);
      else if (c.name === "groupeId") {
        if (c.value === "__nouveau") {
          // la boîte est asynchrone : le sélecteur revient tout de
          // suite au groupe d'avant, puis passe au nouveau s'il y en a un
          c.innerHTML = optionsGroupes(se);
          demander({ titre: "Nouveau groupe", libelle: "Nom du groupe", valider: "Créer et rattacher" }).then((nom) => {
            if (!nom) return;
            const g = Store.groupes.parNom(nom) || Store.groupes.creer({ nom });
            se.groupeId = g.id;
            se.groupe = g.nom;
            appliquerCreneau(g);
            c.innerHTML = optionsGroupes(se);
            peindreContexte();
            peindreBibli();
            peindreTemps();
            peindreResume();
            toucher();
          });
          return;
        } else {
          se.groupeId = c.value || null;
          const g = se.groupeId ? Store.groupes.get(se.groupeId) : null;
          se.groupe = g ? g.nom : "";
          appliquerCreneau(g);
        }
        peindreContexte();
        peindreBibli();
      } else se[c.name] = c.value;
      if (c.name === "duree_glace" || c.name === "heure") peindreTemps();
      if (c.name === "date") peindreContexte();
      peindreResume();
      toucher();
    });
    sec.querySelector(".seance-champs").addEventListener("submit", (e) => e.preventDefault());
    sec.querySelector(".objectif-champ input").addEventListener("input", (e) => {
      se.objectif = e.target.value;
      toucher();
    });
    sec.querySelector("textarea[name='notes']").addEventListener("input", (e) => {
      se.notes = e.target.value;
      toucher();
    });

    sec.querySelector(".entete").addEventListener("click", async (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      const menu = b.closest("details.menu");
      if (menu) menu.open = false;
      if (b.dataset.act === "proposer") {
        proposer();
      } else if (b.dataset.act === "vers-groupe") {
        Store.seances.sauver(se);
        const groupes = Store.groupes.tous();
        const choix = await choisir({
          titre: "Pousser cette séance dans un groupe",
          options: [
            ...groupes.map((g) => ({ id: `copie:${g.id}`, libelle: `Copier dans « ${g.nom || "sans nom"} »`, detail: "une copie datée d'aujourd'hui, sans bilan ; l'originale ne bouge pas" })),
            ...groupes.filter((g) => g.id !== se.groupeId).map((g) => ({ id: `deplace:${g.id}`, libelle: `Déplacer vers « ${g.nom || "sans nom"} »`, detail: "la séance elle-même change de groupe" })),
            { id: "nouveau", libelle: "Nouveau groupe…", detail: "créer le groupe, puis y copier la séance" },
          ],
          vide: "Aucun groupe pour l'instant.",
        });
        if (!choix) return;
        let [mode, gid] = choix.split(":");
        if (mode === "nouveau") {
          const nom = await demander({ titre: "Nouveau groupe", libelle: "Nom du groupe", valider: "Créer et y copier la séance" });
          if (!nom) return;
          gid = (Store.groupes.parNom(nom) || Store.groupes.creer({ nom })).id;
          mode = "copie";
        }
        const g = Store.groupes.get(gid);
        if (!g) return;
        if (mode === "deplace") {
          se.groupeId = g.id;
          se.groupe = g.nom;
          Store.seances.sauver(se);
          sec.querySelector("select[name=groupeId]").innerHTML = optionsGroupes(se);
          peindreContexte();
          peindreBibli();
          peindreResume();
          statut(`Séance déplacée dans « ${g.nom} ».`);
        } else {
          const copie = Store.seances.dupliquer(se.id);
          copie.titre = se.titre;
          copie.groupeId = g.id;
          copie.groupe = g.nom;
          copie.bilan = null;
          Store.seances.sauver(copie);
          statut(`Séance copiée dans « ${g.nom} ».`);
          location.hash = `#/seance/${copie.id}`;
        }
      } else if (b.dataset.act === "pdf" || b.dataset.act === "carte") {
        Store.seances.sauver(se);
        if (b.dataset.act === "carte") await exporterCarte(se, b);
        else await exporterPdf(se, b);
      } else if (b.dataset.act === "depuis-modele") {
        Store.seances.sauver(se);
        const copie = Store.seances.depuisModele(se.id);
        statut("Séance créée depuis le modèle.");
        location.hash = `#/seance/${copie.id}`;
      } else if (b.dataset.act === "dupliquer") {
        Store.seances.sauver(se);
        const copie = Store.seances.dupliquer(se.id);
        statut("Séance dupliquée.");
        location.hash = `#/seance/${copie.id}`;
      } else if (b.dataset.act === "en-modele") {
        Store.seances.sauver(se);
        const cadenasses = se.blocs.filter((x) => x.verrou);
        let blocs = null;
        if (cadenasses.length && cadenasses.length < se.blocs.length) {
          const quoi = await choisir({
            titre: "Enregistrer comme modèle",
            options: [
              { id: "tout", libelle: `Toute la séance`, detail: `${se.blocs.length} blocs, ${formaterDuree(se.blocs.reduce((t, x) => t + (Number(x.duree) || 0), 0))}` },
              {
                id: "cadenas",
                libelle: `Seulement les ${cadenasses.length > 1 ? `${cadenasses.length} blocs cadenassés` : "bloc cadenassé"}`,
                detail: cadenasses.map((x) => x.titre || "Bloc").join(" · "),
              },
            ],
          });
          if (!quoi) return;
          if (quoi === "cadenas") blocs = cadenasses;
        }
        const titre = await demander({
          titre: "Enregistrer comme modèle",
          texte: "Sans date ni groupe : on en part pour une nouvelle séance, ou on insère ses blocs dans un autre déroulé.",
          libelle: "Nom du modèle",
          valeur: blocs ? "" : se.titre || "",
          valider: "Enregistrer",
        });
        if (!titre) return;
        const m = Store.seances.enModele(se.id, { titre, blocs });
        statut(`Modèle « ${m.titre} » enregistré, sous Séances › Modèles.`, {
          annuler: () => Store.seances.supprimer(m.id),
        });
      } else if (b.dataset.act === "supprimer") {
        Store.seances.sauver(se);
        const copie = JSON.parse(JSON.stringify(se));
        Store.seances.supprimer(se.id);
        statut(`« ${se.titre || "Séance"} » supprimée.`, {
          annuler: () => {
            Store.seances.installer([copie]);
            statut("Séance rétablie.");
            location.hash = `#/seance/${copie.id}`;
          },
        });
        location.hash = "#/seances";
      }
    });

    const off = Store.abonner((quoi) => {
      if (quoi === "exercices" || quoi === "tout") {
        peindreBibli();
        peindreBlocs();
      }
    });

    peindreBlocs();
    peindreBibli();
    peindreContexte();
    peindreResume();

    return {
      detruire() {
        off();
        large.removeEventListener("change", accorderPanneau);
        if (etat.textContent !== "Enregistré" && Store.seances.get(se.id)) Store.seances.sauver(se);
      },
    };
  },
};

/* Un seul bouton primaire, et il dépend du moment de la séance.
   « Bord de glace » en bleu sur une séance vide mettait en avant
   l'action finale au moment de commencer. */
function actionPrincipale(se) {
  if (se.modele) return `<button type="button" class="primaire" data-act="depuis-modele" title="Une séance datée d'aujourd'hui, avec ce déroulé — le modèle reste tel quel">Partir de ce modèle</button>`;
  const passee = (se.date || "") < aujourdhuiIso();
  if (!se.blocs.length) return `<button type="button" class="primaire" data-act="proposer">✦ Proposer un déroulé</button>`;
  if (passee && !(se.bilan && se.bilan.fait)) return `<a class="bouton primaire" href="#/seance/${se.id}/bilan" title="Noter comment ça s'est passé">Faire le bilan</a>`;
  return `<a class="bouton primaire" href="#/seance/${se.id}/glace" title="La séance vue du banc : matériel, points clés, bloc en cours">Bord de glace</a>`;
}

function optionsGroupes(se) {
  const groupes = Store.groupes.tous();
  return (
    `<option value=""${se.groupeId ? "" : " selected"}>— aucun —</option>` +
    groupes.map((g) => `<option value="${g.id}"${se.groupeId === g.id ? " selected" : ""}>${esc(g.nom || "Groupe sans nom")}</option>`).join("") +
    `<option value="__nouveau">+ Nouveau groupe…</option>`
  );
}
