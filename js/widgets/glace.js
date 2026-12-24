/* Entraîner — la séance depuis le banc, en plein écran.

   Ce n'est pas un écran de l'appli avec une barre de navigation : c'est
   un MODE. On y entre, on en sort. Debout, une main gantée, l'écran à
   bout de bras, trente secondes entre deux blocs, du bruit et du froid
   — et une seule question : « maintenant, je fais quoi, et il me reste
   combien ? »

   UN BLOC, UN ÉCRAN. L'ancien bord de glace empilait tout : la liste de
   matériel, les rappels, puis les neuf blocs à la suite. L'appli savait
   quel bloc était en cours — elle affichait « en cours · reste 10 min »
   — mais laissait le coach le chercher à une vingtaine de crans de
   défilement, derrière quatre blocs déjà passés. Ici le bloc courant
   est l'écran, entier, sans défiler.

   LE RAIL, ET LE RECALAGE. Une séance ne se déroule jamais à l'heure.
   Une interface qui ne sait afficher que « le bloc que le minuteur
   désigne » se trompe au bout de dix minutes, et le coach cesse de lui
   faire confiance. Le rail montre donc DEUX choses : le bloc qu'on
   regarde, et celui où l'horloge en est. Quand les deux divergent, une
   bande le dit et propose de se recaler — le coach reste maître de la
   position, l'horloge devient un conseil visible plutôt qu'une
   autorité. */

import { Store } from "../core/store.js";
import { Storage } from "../core/storage.js";
import { esc, statut, formaterDuree, formaterJour, heureA, aujourdhuiIso } from "../core/dom.js";
import { pastille, blocTechnique } from "./communs.js";
import { cumulMateriel, libelleMateriel } from "../core/materiel.js";
import { svg, phasesDe, schemaDePhase, libellePhase, cadrage, vueContenant, reunion } from "./patinoire.js";
import { CATEGORIES } from "../data/catalogue.js";
import { etapesDe, exerciceDuBloc, libelleEtapes } from "../core/etapes.js";

/* Le cadre d'un schéma au bord de la glace : serré sur ce qui est
   posé, comme les vignettes — une patinoire entière dans la largeur
   d'un téléphone, c'étaient des joueurs de six pixels. Le même cadre
   pour toutes les phases d'une même vue, calculé sur leur réunion :
   passer de l'une à l'autre ne fait pas sauter la glace. */
function cadreCommun(schema, phase) {
  const tout = reunion(schema, phase);
  return cadrage(tout, 8 / 5) || vueContenant(tout);
}
function schemaVu(schema, phase, classe = "") {
  return svg(schemaDePhase(schema, phase), { cadre: cadreCommun(schema, phase), classe });
}

function minutesDe(heure) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(heure || "");
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
}

/* Sous la ligne, qui demande cet objet — et ce qu'il en demande quand
   ce n'est pas ce que la ligne annonce. C'est là que « 1 par joueur »
   se lit, sans que la ligne ait à inventer un total. */
function detailsMateriel(m) {
  const vus = new Set();
  return m.details
    .filter((d) => !vus.has(d.titre + d.texte) && vus.add(d.titre + d.texte))
    .map((d) => (m.n !== null && m.details.length < 2 ? d.titre : `${d.titre} (${d.texte})`))
    .join(" · ");
}

/* Le matériel de tous les exercices : UNE ligne par objet. Le chiffre
   ne s'affiche que s'il est honnête — voir core/materiel.js. */
function materielDe(se) {
  return cumulMateriel(
    se.blocs
      .map((b) => {
        const ex = b.exerciceId ? Store.exercices.get(b.exerciceId) : null;
        return ex && ex.materiel ? { titre: b.titre || ex.nom, materiel: ex.materiel } : null;
      })
      .filter(Boolean),
  );
}

export const Glace = {
  afficher(main, id) {
    const se = Store.seances.get(id);
    const sec = document.createElement("section");
    sec.className = "ecran ecran-glace";
    main.replaceChildren(sec);
    if (!se) {
      sec.innerHTML = `<p class="vide">Cette séance n'existe pas. <a href="#/seances">Retour aux séances.</a></p>`;
      return { detruire() {} };
    }
    if (!se.blocs.length) {
      sec.innerHTML = `<p class="vide">Le déroulé est vide : il n'y a rien à mener. <a href="#/seance/${se.id}">Le composer.</a></p>`;
      return { detruire() {} };
    }

    const cleCoches = `coches_${se.id}`;
    const materiel = materielDe(se);
    // Une coche se range sous le LIBELLÉ de ce qu'elle coche, plus sous
    // son rang : un exercice ajouté entre-temps décalait la liste, et
    // « 10 cônes » cochés devenaient « 1 filet » coché. Le libellé porte
    // le nombre — passer à 12 cônes décoche, et c'est voulu. Les coches
    // qui ne désignent plus rien (anciens rangs compris) tombent.
    const libelles = materiel.map((m) => libelleMateriel(m));
    let coches = new Set(Storage.lire(cleCoches, []).filter((c) => libelles.includes(c)));
    const total = Store.dureeSeance(se);
    const depart = minutesDe(se.heure);
    const bonJour = se.date === aujourdhuiIso();
    const horloge = depart !== null && bonJour;

    let t = 0;
    const lignes = se.blocs.map((b) => {
      const { ex, etapes, joue } = exerciceDuBloc(b);
      const debut = t;
      t += Number(b.duree) || 0;
      return { b, ex, etapes, joue, debut, fin: t };
    });

    /* Avant la glace, on coche le matériel au vestiaire ; une fois
       commencé, on mène. L'écran d'accueil du mode suit donc l'heure. */
    let vue = horloge && ecoule() >= 0 ? "bloc" : "avant";
    let courant = Math.max(0, indexHorloge());
    // la phase montrée pour chaque bloc ; on y revient où on l'a
    // laissée. Un bloc qui nomme une ancienne fiche s'ouvre sur l'étape
    // qu'elle est devenue
    const phaseDe = lignes.map(({ b, ex, etapes }) => (ex && !etapes ? Math.min(Store.exercices.etapeDe(b.exerciceId), phasesDe(ex.schema).length - 1) : 0));

    /* Le bloc montre les étapes que la séance joue. Les autres restent à
       un toucher : le groupe a réussi plus vite que prévu, ou il faut
       revenir à la précédente — et le plan n'en est pas réécrit. */
    const deplies = new Set();
    const vu = (i) => (deplies.has(i) ? lignes[i].ex : lignes[i].joue);

    /* LE CHRONO DU BLOC. L'horloge ne sait rien sans heure de début, et
       une séance ne démarre jamais à l'heure : ce qui compte au banc,
       c'est « combien il reste sur CE bloc ». Chaque bloc a donc son
       chrono, lancé la première fois qu'on y arrive — aligné sur
       l'horloge si l'horloge le désigne — et que le coach peut rallonger,
       raccourcir ou relancer. Rien de tout cela ne touche au plan : on
       mène la séance, on ne la réécrit pas.

       LA REPRISE. Un appel, un écran verrouillé, un onglet rechargé :
       l'appli revenait au début, chronos perdus. La position et les
       chronos se gardent pour la journée. */
    const cleMenee = `menee_${se.id}`;
    const gardee = Storage.lire(cleMenee, null);
    const reprise = gardee && gardee.jour === aujourdhuiIso() && gardee.courant < lignes.length ? gardee : null;
    let chronos = reprise ? reprise.chronos || {} : {};
    if (reprise) {
      courant = reprise.courant;
      vue = reprise.vue === "avant" ? "avant" : "bloc";
    }
    const vibres = new Set();
    function garder() {
      Storage.ecrire(cleMenee, { jour: aujourdhuiIso(), courant, vue: vue === "avant" ? "avant" : "bloc", chronos });
    }
    function chronoDe(i) {
      if (!chronos[i]) {
        let debut = Date.now();
        if (horloge && i === indexHorloge()) {
          const avance = ecoule() - lignes[i].debut;
          if (avance > 0 && avance < lignes[i].fin - lignes[i].debut) debut -= avance * 60000;
        }
        chronos[i] = { debut, ajout: 0 };
        garder();
      }
      return chronos[i];
    }
    /* secondes restantes sur le bloc i (négatif : dépassé) */
    function resteSecondes(i) {
      const c = chronoDe(i);
      const prevu = ((Number(lignes[i].b.duree) || 0) + c.ajout) * 60;
      return Math.round(prevu - (Date.now() - c.debut) / 1000);
    }
    function mmss(s) {
      const a = Math.abs(s);
      return `${s < 0 ? "+" : ""}${Math.floor(a / 60)}:${String(a % 60).padStart(2, "0")}`;
    }

    function ecoule() {
      const now = new Date();
      return now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60 - depart;
    }
    function indexHorloge() {
      if (!horloge) return 0;
      const e = ecoule();
      const i = lignes.findIndex((l) => e >= l.debut && e < l.fin);
      return i >= 0 ? i : e >= total ? lignes.length - 1 : 0;
    }

    sec.innerHTML = `
      <div class="glace-barre">
        <a class="glace-sortir" href="#/seance/${se.id}" aria-label="Quitter le mode">✕</a>
        <button type="button" class="glace-rang" data-act="ensemble"><span data-rang></span></button>
        <span class="spacer"></span>
        <details class="menu">
          <summary class="bouton" aria-label="Menu" title="Menu">⋯</summary>
          <div class="menu-liste">
            <button type="button" data-act="avant">Matériel <span data-coches></span></button>
            ${se.notes ? `<button type="button" data-act="notes">Notes de la séance</button>` : ""}
            <button type="button" data-act="ensemble">Vue d'ensemble</button>
            <hr />
            <a href="#/seance/${se.id}/bilan">Faire le bilan</a>
            <a href="#/seance/${se.id}">Quitter le mode</a>
          </div>
        </details>
      </div>
      <div class="glace-rail" data-rail></div>
      <div class="glace-recalage" data-recalage hidden></div>
      <div class="glace-vue" data-vue></div>`;

    const railEl = sec.querySelector("[data-rail]");
    const vueEl = sec.querySelector("[data-vue]");
    const recalageEl = sec.querySelector("[data-recalage]");

    /* ── Le rail ─────────────────────────────────────────────── */

    /* LA FRISE. C'étaient dix cases numérotées de 1 à 10, égales, qui ne
       disaient ni la durée, ni la catégorie, et débordaient à quatorze
       blocs. Chaque segment a maintenant la largeur de sa durée et la
       couleur de sa catégorie, comme la frise de Préparer : on voit
       d'un coup d'œil où l'on en est dans la séance, et ce qui reste.
       Avec une heure de début, un trait marque où en est l'horloge. */
    function peindreRail() {
      const h = horloge ? indexHorloge() : -1;
      const e = horloge ? ecoule() : -1;
      railEl.innerHTML =
        lignes
          .map((l, i) => {
            const c = l.ex ? (CATEGORIES[l.ex.categorie] || {}).couleur || "var(--rule-controle)" : "var(--rule-controle)";
            const etat = [i === courant ? "vise" : "", horloge && i === h ? "horloge" : "", horloge && e >= l.fin ? "passe" : ""].join(" ");
            return `<button type="button" data-aller="${i}" class="${etat}" style="--c:${c};flex-grow:${Math.max(1, Number(l.b.duree) || 1)}" aria-label="${i + 1}. ${esc(l.b.titre || "Bloc")} · ${l.b.duree} min"${i === courant ? ' aria-current="step"' : ""} title="${i + 1}. ${esc(l.b.titre || "")} · ${l.b.duree} min"></button>`;
          })
          .join("") +
        (horloge && e >= 0 && e < total ? `<i class="glace-maintenant" style="--p:${(e / total).toFixed(4)}" aria-hidden="true"></i>` : "");
      sec.querySelector("[data-rang]").textContent = `${courant + 1} / ${lignes.length}`;
      const n = materiel.length;
      const el = sec.querySelector("[data-coches]");
      if (el) el.textContent = n ? `${coches.size} / ${n}` : "";
    }

    /* La bande de recalage : elle n'apparaît que lorsque le bloc qu'on
       regarde et celui où l'horloge en est ne sont plus le même. */
    function peindreRecalage() {
      if (!horloge || vue !== "bloc") {
        recalageEl.hidden = true;
        return;
      }
      const h = indexHorloge();
      const e = ecoule();
      if (h === courant || e < 0 || e >= total) {
        recalageEl.hidden = true;
        return;
      }
      recalageEl.innerHTML = `<span>⟳ L'horloge en est au bloc ${h + 1} — ${esc(lignes[h].b.titre || "")}</span><button type="button" data-aller="${h}">Me recaler</button>`;
      recalageEl.hidden = false;
    }

    /* ── Le bloc courant ─────────────────────────────────────── */

    function peindreBloc() {
      const { b, etapes, debut, fin } = lignes[courant];
      const ex = vu(courant);
      const suivant = lignes[courant + 1];
      vueEl.innerHTML = `
        <article class="glace-carte">
          <p class="glace-horaire">
            <span>${esc(heureA(se.heure, debut))} → ${esc(heureA(se.heure, fin))}</span>
            <span class="glace-duree">${b.duree} min${chronoDe(courant).ajout ? ` <b>(${chronoDe(courant).ajout > 0 ? "+" : ""}${chronoDe(courant).ajout})</b>` : ""}</span>
          </p>
          <div class="glace-chrono" data-chrono>
            <button type="button" data-act="moins" aria-label="Une minute de moins sur ce bloc">−1</button>
            <p><span class="glace-compte" data-compte role="timer" aria-live="off"></span><small data-horloge></small></p>
            <button type="button" data-act="plus" aria-label="Une minute de plus sur ce bloc">+1</button>
            <button type="button" data-act="relancer" class="glace-relancer" aria-label="Relancer le chrono de ce bloc" title="Relancer le chrono de ce bloc">↺</button>
          </div>
          <h1>${courant + 1}. ${esc(b.titre || (ex && ex.nom) || "")}</h1>
          ${ex ? `<p class="glace-cat">${pastille(ex.categorie)}${etapes ? ` <small>${esc(libelleEtapes(lignes[courant].ex, etapes))}</small>` : ""}</p>` : ""}
          ${b.note ? `<p class="glace-manote">${esc(b.note)}</p>` : ""}
          <!-- Le schéma venait après l'objectif et les points clés : au
               téléphone, on n'en voyait que la moitié au-dessus de
               « Suivant ». C'est lui qu'on montre aux joueurs et qu'on
               relit d'un coup d'œil ; il passe sous le titre, cadré
               sur ce qui est posé, et se touche pour l'agrandir. -->
          ${ex ? ongletsPhases(ex.schema, phaseDe[courant] || 0) : ""}
          ${ex ? `<button type="button" class="glace-schema" data-act="schema" aria-label="Agrandir le schéma pour les joueurs">${schemaVu(ex.schema, phaseDe[courant] || 0)}<span class="glace-agrandir" aria-hidden="true">⤢</span></button>` : ""}
          ${ex ? etapeEnCours() : ""}
          ${ex && ex.objectif ? `<p class="glace-objectif">${esc(ex.objectif)}</p>` : ""}
          ${ex && ex.points_cles && ex.points_cles.length ? `<ul class="glace-points">${ex.points_cles.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${ex && ex.description ? `<details class="glace-corr"><summary>Déroulé${phasesDe(ex.schema).length > 1 ? ` <small>${phasesDe(ex.schema).length} étapes</small>` : ""}</summary><p>${esc(ex.description).replace(/\n/g, "<br>")}</p></details>` : ""}
          ${ex && ex.corrections && ex.corrections.length ? `<details class="glace-corr"><summary>Corrections <small>${ex.corrections.length}</small></summary><ul>${ex.corrections.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></details>` : ""}
          ${ex ? blocTechnique({ ...ex, corrections: [] }) : ""}
        </article>
        <nav class="glace-suite">
          ${courant > 0 ? `<button type="button" data-aller="${courant - 1}" class="glace-prec">◀ ${courant}. ${esc(lignes[courant - 1].b.titre || "")}</button>` : `<span></span>`}
          ${
            suivant
              ? `<button type="button" data-aller="${courant + 1}" class="glace-suiv"><small>suivant</small> ${courant + 2}. ${esc(suivant.b.titre || "")} · ${suivant.b.duree} min ▶</button>`
              : `<a class="bouton primaire glace-suiv" href="#/seance/${se.id}/bilan">Séance terminée — faire le bilan →</a>`
          }
        </nav>`;
      peindreReste();
    }

    /* L'étape qu'on regarde : sa consigne, et le signe qui dit qu'elle est
       acquise. C'est ce qu'on observe pendant que ça tourne ; le reste du
       déroulé est replié plus bas. */
    function etapeEnCours() {
      const { ex: entier, etapes } = lignes[courant];
      const toutes = etapesDe(entier);
      if (!toutes.length) return "";
      const listees = etapes && !deplies.has(courant) ? toutes.filter((e) => etapes.includes(e.n)) : toutes;
      // des dessins qui ne correspondent plus aux étapes : on ne devine pas
      const alignes = phasesDe(entier.schema).length === toutes.length;
      const e = alignes ? listees[phaseDe[courant] || 0] : null;
      const autres = etapes ? toutes.length - etapes.length : 0;
      return `
        <div class="glace-etape">
          ${e ? `<p><strong>${e.n}. ${esc(e.nom)}</strong> <small>${e.minutes} min</small><br>${esc(e.consigne).replace(/\n/g, "<br>")}</p>` : ""}
          ${e && e.passage ? `<p class="glace-passage"><small>Acquise quand</small> ${esc(e.passage)}</p>` : ""}
          ${autres ? `<button type="button" class="lien" data-act="autres-etapes" aria-expanded="${deplies.has(courant)}">${deplies.has(courant) ? "Revenir aux étapes prévues" : `Voir ${autres > 1 ? `les ${autres} autres étapes` : "l'autre étape"}`}</button>` : ""}
        </div>`;
    }

    /* Le chrono est épinglé dans la carte, pas en tête de page : en
       haut, il disparaissait au premier défilement. En dessous, en
       petit, ce que l'horloge en dit — un conseil, pas l'autorité. */
    function peindreReste() {
      const el = vueEl.querySelector("[data-chrono]");
      if (!el || vue !== "bloc") return;
      const s = resteSecondes(courant);
      el.querySelector("[data-compte]").textContent = mmss(s);
      el.classList.toggle("urgent", s > 0 && s <= 60);
      el.classList.toggle("depasse", s <= 0);
      // le téléphone dans la poche : une vibration, une seule, à zéro
      if (s <= 0 && s > -5 && !vibres.has(courant)) {
        vibres.add(courant);
        if (navigator.vibrate) navigator.vibrate([200, 120, 200]);
      }
      const h = el.querySelector("[data-horloge]");
      if (!horloge) {
        h.textContent = s <= 0 ? "dépassé" : "reste sur ce bloc";
        return;
      }
      const e = ecoule();
      const { debut, fin } = lignes[courant];
      h.textContent =
        e < debut ? `à l'heure, il commencerait dans ${Math.ceil(debut - e)} min` : e >= fin ? `à l'heure, il serait fini depuis ${Math.floor(e - fin)} min` : `à l'heure, il resterait ${Math.max(1, Math.ceil(fin - e))} min`;
    }

    /* ── Avant la glace, et la vue d'ensemble ────────────────── */

    function peindreAvant() {
      vueEl.innerHTML = `
        <article class="glace-carte glace-avant">
          <h1>${esc(se.titre) || "Séance"}</h1>
          <p class="glace-objectif">${[formaterJour(se.date), se.heure, se.groupe, se.lieu, `${formaterDuree(total)} de glace`].filter(Boolean).map(esc).join(" · ")}</p>
          <h2>À sortir</h2>
          ${
            materiel.length
              ? `<ul class="glace-materiel" data-materiel>${materiel
                  .map(
                    (m, i) => `
              <li><label><input type="checkbox" data-coche="${i}" ${coches.has(libelles[i]) ? "checked" : ""}> <span><strong>${esc(libelleMateriel(m))}</strong><small>${esc(detailsMateriel(m))}</small></span></label></li>`,
                  )
                  .join("")}</ul>`
              : `<p class="glace-rien">Rien à sortir : les exercices choisis n'ont pas de matériel.</p>`
          }
          ${se.notes ? `<h2>À avoir en tête</h2><p class="glace-notes">${esc(se.notes).replace(/\n/g, "<br>")}</p>` : ""}
          <p class="glace-rappels">Feedback : 1 collectif, 3 individuels · le temps d'attente ne dépasse pas 30 % · une consigne d'une phrase pour lancer, puis on corrige en jouant.</p>
        </article>
        <nav class="glace-suite">
          <span></span>
          <button type="button" class="bouton primaire glace-suiv" data-act="commencer">Entrer dans la séance ▶</button>
        </nav>`;
    }

    function peindreEnsemble() {
      const h = horloge ? indexHorloge() : -1;
      vueEl.innerHTML = `
        <article class="glace-carte glace-ensemble">
          <h1>${esc(se.titre) || "Séance"} <small>${formaterDuree(total)}</small></h1>
          <ol class="glace-liste">
            ${lignes
              .map(
                (l, i) => `
              <li class="${i === h ? "en-cours" : ""} ${horloge && ecoule() >= l.fin ? "passe" : ""}">
                <button type="button" data-aller="${i}">
                  <span class="glace-heure">${esc(heureA(se.heure, l.debut))}</span>
                  <span class="glace-nom">${i + 1}. ${esc(l.b.titre || "")}</span>
                  <span class="glace-duree">${l.b.duree}′</span>
                </button>
              </li>`,
              )
              .join("")}
          </ol>
        </article>
        <nav class="glace-suite">
          <span></span>
          <a class="bouton primaire glace-suiv" href="#/seance/${se.id}/bilan">Terminer la séance →</a>
        </nav>`;
    }

    function peindre() {
      if (vue === "avant") peindreAvant();
      else if (vue === "ensemble") peindreEnsemble();
      else peindreBloc();
      peindreRail();
      peindreRecalage();
    }

    /* ── Les gestes ──────────────────────────────────────────── */

    function aller(i) {
      courant = Math.max(0, Math.min(lignes.length - 1, i));
      vue = "bloc";
      garder();
      peindre();
    }
    function ajuster(n) {
      const c = chronoDe(courant);
      const duree = Number(lignes[courant].b.duree) || 0;
      c.ajout = Math.max(-duree, c.ajout + n);
      vibres.delete(courant);
      garder();
      peindreBloc();
    }

    sec.addEventListener("click", (e) => {
      const b = e.target.closest("button, a");
      if (!b) return;
      const menu = b.closest("details.menu");
      if (menu) menu.open = false;
      if (b.dataset.aller !== undefined) aller(Number(b.dataset.aller));
      else if (b.dataset.phase !== undefined) {
        phaseDe[courant] = Number(b.dataset.phase);
        peindreBloc();
      }
      else if (b.dataset.act === "autres-etapes") {
        // on reste sur la même étape, qu'on déplie ou qu'on replie
        const { ex, etapes } = lignes[courant];
        const alignes = phasesDe(ex.schema).length === etapesDe(ex).length;
        const i = phaseDe[courant] || 0;
        if (deplies.has(courant)) {
          deplies.delete(courant);
          if (alignes) phaseDe[courant] = Math.max(0, etapes.indexOf(i + 1));
        } else {
          deplies.add(courant);
          if (alignes) phaseDe[courant] = etapes[i] - 1;
        }
        peindreBloc();
        vueEl.querySelector("[data-act='autres-etapes']")?.focus({ preventScroll: true });
      }
      else if (b.dataset.act === "avant") {
        vue = "avant";
        garder();
        peindre();
      } else if (b.dataset.act === "ensemble") {
        vue = vue === "ensemble" ? "bloc" : "ensemble";
        peindre();
      } else if (b.dataset.act === "commencer") aller(horloge ? indexHorloge() : 0);
      else if (b.dataset.act === "notes") {
        vue = "avant";
        peindre();
      } else if (b.dataset.act === "plus") ajuster(1);
      else if (b.dataset.act === "moins") ajuster(-1);
      else if (b.dataset.act === "relancer") {
        const avant = chronos[courant];
        chronos[courant] = { debut: Date.now(), ajout: avant ? avant.ajout : 0 };
        vibres.delete(courant);
        garder();
        peindreBloc();
        statut("Chrono relancé.", {
          annuler: () => {
            chronos[courant] = avant;
            garder();
            peindreBloc();
          },
        });
      } else if (b.dataset.act === "schema") {
        const ex = vu(courant);
        if (ex)
          pleinEcran(ex, phaseDe[courant] || 0, (i) => {
            phaseDe[courant] = i;
            peindreBloc();
          });
      }
    });

    sec.addEventListener("change", (e) => {
      const c = e.target;
      if (c.dataset.coche === undefined) return;
      const libelle = libelles[Number(c.dataset.coche)];
      if (c.checked) coches.add(libelle);
      else coches.delete(libelle);
      Storage.ecrire(cleCoches, [...coches]);
      peindreRail();
    });

    /* Balayage : le geste le plus naturel avec un gant. Seuil large et
       pente franche, pour ne pas déclencher sur un défilement. */
    let depart2 = null;
    vueEl.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, a, input, details")) return;
      depart2 = { x: e.clientX, y: e.clientY };
    });
    vueEl.addEventListener("pointerup", (e) => {
      if (!depart2 || vue !== "bloc") return (depart2 = null);
      const dx = e.clientX - depart2.x;
      const dy = e.clientY - depart2.y;
      depart2 = null;
      if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      aller(courant + (dx < 0 ? 1 : -1));
    });

    const clavier = (e) => {
      if (e.target.matches("input, textarea")) return;
      // Échap ferme le schéma agrandi ; il ne doit pas aussi faire
      // quitter le mode
      if (document.querySelector("dialog[open]")) return;
      if (e.key === "ArrowRight") aller(courant + 1);
      else if (e.key === "ArrowLeft") aller(courant - 1);
      else if (e.key === "Escape") (location.hash = `#/seance/${se.id}`);
    };
    document.addEventListener("keydown", clavier);

    /* ── L'horloge, et l'écran qui reste allumé ──────────────── */

    // le chrono à la seconde ; le rail et la bande de recalage, qui
    // suivent l'horloge, au quart de minute
    let tic = 0;
    const minuteur = setInterval(() => {
      peindreReste();
      if (horloge && ++tic % 15 === 0) {
        peindreRail();
        peindreRecalage();
      }
    }, 1000);

    // Le navigateur rend le verrou dès que la page passe en arrière-
    // plan — un appel, un coup d'œil aux messages — et ne le reprend
    // pas : l'écran s'éteignait ensuite au milieu de la séance. On le
    // redemande à chaque retour.
    let verrou = null;
    const garderAllume = () => {
      if (!navigator.wakeLock || !navigator.wakeLock.request || document.visibilityState !== "visible") return;
      if (verrou && !verrou.released) return;
      navigator.wakeLock
        .request("screen")
        .then((v) => (verrou = v))
        .catch(() => {});
    };
    garderAllume();
    document.addEventListener("visibilitychange", garderAllume);

    peindre();

    return {
      detruire() {
        clearInterval(minuteur);
        document.removeEventListener("keydown", clavier);
        document.removeEventListener("visibilitychange", garderAllume);
        if (verrou) verrou.release().catch(() => {});
      },
    };
  },
};

/* Le schéma en grand : c'est la même image, en plus gros. En portrait
   sur un téléphone, une patinoire entière tient sur un tiers de la
   hauteur — on invite à tourner l'appareil plutôt que de plisser. */
/* Les phases d'un schéma, en onglets de doigt : 1, 2, 3, avec leur
   nom. Rien s'il n'y en a qu'une. */
function ongletsPhases(schema, i) {
  const phases = phasesDe(schema);
  if (phases.length < 2) return "";
  return `<div class="glace-phases" role="tablist" aria-label="Phases de l'exercice">${phases
    .map((p, k) => `<button type="button" role="tab" data-phase="${k}" aria-selected="${k === i}" class="${k === i ? "actif" : ""}">${esc(libellePhase(p, k))}</button>`)
    .join("")}</div>`;
}

/* LA VUE DES JOUEURS. On tourne l'écran vers le groupe : le schéma
   prend tout l'écran, cadré comme dans la carte, avec le nom de
   l'exercice et ses trois premiers points clés — ce qui se dit aux
   joueurs, et rien de ce qui ne regarde que le coach (sa consigne, les
   corrections, le chrono). Les flèches passent d'une phase à l'autre. */
function pleinEcran(ex, depart = 0, siChange = () => {}) {
  const d = document.createElement("dialog");
  d.className = "dialogue dialogue-schema";
  d.setAttribute("aria-label", `Schéma : ${ex.nom || "exercice"}`);
  let i = depart;
  const n = phasesDe(ex.schema).length;
  const peindre = () => {
    d.innerHTML = `
    <form method="dialog">
      <div class="schema-tete"><strong>${esc(ex.nom)}</strong><button type="submit" value="" aria-label="Fermer">✕</button></div>
      ${ongletsPhases(ex.schema, i)}
      <div class="schema-grand">${schemaVu(ex.schema, i)}</div>
      <p class="schema-tourner">↻ Tournez le téléphone pour l'agrandir</p>
      ${n > 1 && i < n - 1 ? `<button type="button" class="glace-phase-suivante" data-phase="${i + 1}">${etapesDe(ex).length ? "Étape" : "Phase"} suivante : ${esc(libellePhase(phasesDe(ex.schema)[i + 1], i + 1))} ▶</button>` : ""}
      ${ex.points_cles && ex.points_cles.length ? `<ul class="glace-points">${ex.points_cles.slice(0, 3).map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
    </form>`;
  };
  peindre();
  const vers = (k) => {
    if (k < 0 || k >= n || k === i) return;
    i = k;
    siChange(i);
    peindre();
    d.querySelector(`[data-phase="${i}"][role="tab"]`)?.focus();
  };
  d.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") vers(i + 1);
    else if (e.key === "ArrowLeft") vers(i - 1);
    else return;
    // les flèches ne passent pas au bloc suivant derrière le dialogue
    e.stopPropagation();
    e.preventDefault();
  });
  d.addEventListener("click", (e) => {
    const b = e.target.closest("[data-phase]");
    if (!b) return;
    e.preventDefault();
    i = Number(b.dataset.phase);
    siChange(i);
    peindre();
  });
  d.addEventListener("close", () => d.remove());
  document.body.appendChild(d);
  d.showModal();
}

export { materielDe };
