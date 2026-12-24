/* Bibliothèque — tous les exercices, et de quoi s'y retrouver.

   Deux choses manquaient, et c'est tout ce que cet écran ajoute :

   — DES REPÈRES. Les cartes étaient triées par catégorie, mais sans
     aucun en-tête : on faisait défiler des dizaines de patinoires
     qui se ressemblent toutes, sans jamais savoir où l'on était. Les
     titres de catégorie collent maintenant sous la barre.

   — LE CONTEXTE DU GROUPE. « Jamais fait », « à revoir » : l'appli
     connaissait déjà ces informations, mais ne les montrait que dans
     la colonne latérale d'une séance. Choisir un groupe ici les
     rapporte, et permet de chercher par elles — ce qui est la vraie
     question d'un coach qui prépare : non pas « quels exercices de
     tir existent », mais « lesquels n'ai-je jamais essayés avec eux ». */

import { Store } from "../core/store.js";
import { esc, formaterDuree } from "../core/dom.js";
import { pastille, mention, libelleNiveau, vignette, barreFiltres, filtrer, trier, MATERIEL, DUREES_MAX } from "./communs.js";
import { CATEGORIES, NIVEAUX } from "../data/catalogue.js";
import { FORMES_TRAVAIL, FAMILLES, FICHES, fiche } from "../data/referentiel.js";
import { progression, libelleProgression } from "../core/progression.js";
import { seancesFaites, usageExercices, aRevoir, libelleUsage } from "../core/analyse.js";

/* LES FILTRES. On ne pouvait chercher que par texte, catégorie et
   groupe. Un coach qui prépare se demande aussi : pour des débutants ?
   en moins de six minutes ? sans plots, je n'en ai pas ce soir ? qui
   travaille le croisé ? Chaque question est un sélecteur ; ceux qui
   sont posés reviennent en étiquettes au-dessus des résultats, avec
   le compte, et s'enlèvent d'un geste. */
const VIDE = { q: "", categorie: "", groupeId: "", usage: "", niveau: "", dureeMax: "", materiel: "", technique: "", forme: "", collection: "", ordre: "categorie" };
const filtre = { ...VIDE };
let plusOuvert = null; // les filtres repliés se souviennent de leur état

const ORDRES = {
  categorie: "Par catégorie",
  duree: "Les plus courts d'abord",
  "moins-fait": "Le moins fait avec eux",
  recents: "Modifiés récemment",
};

export const Exercices = {
  afficher(main, params = new URLSearchParams()) {
    if ([...params.keys()].length) {
      Object.assign(filtre, VIDE);
      filtre.categorie = CATEGORIES[params.get("categorie")] ? params.get("categorie") : "";
      filtre.groupeId = Store.groupes.get(params.get("groupe")) ? params.get("groupe") : "";
      filtre.usage = filtre.groupeId && ["jamais", "revoir"].includes(params.get("usage")) ? params.get("usage") : "";
      // « #/exercices?collection=Mes classiques » : le lien d'une fiche
      filtre.collection = Store.exercices.collections().includes(params.get("collection")) ? params.get("collection") : "";
      // « #/exercices?technique=TS.P 2&groupe=… » : depuis la page d'un groupe
      filtre.technique = Store.exercices.tous().some((e) => (e.techniques || []).includes(params.get("technique"))) ? params.get("technique") : "";
      // un tri qui a du sens quand on vient d'un groupe
      if (filtre.groupeId && filtre.technique) filtre.ordre = "moins-fait";
    }
    const sec = document.createElement("section");
    sec.className = "ecran ecran-liste ecran-bibli";
    main.replaceChildren(sec);

    /* L'écran se peint en deux temps : le cadre une fois, la liste à
       chaque frappe. Le champ de saisie n'est jamais remplacé sous les
       doigts de celui qui tape. */
    const rendre = () => {
      const tous = Store.exercices.tous();
      const groupes = Store.groupes.tous();
      sec.innerHTML = `
        <div class="entete">
          <h1>Bibliothèque ${mention(tous.length)}</h1>
          <span class="spacer"></span>
          <button type="button" class="primaire" data-act="nouveau">Nouvel exercice</button>
        </div>
        ${barreFiltres(filtre)}
        <div class="filtres filtres-groupe">
          ${
            groupes.length
              ? `<label>Avec
                   <select name="groupeId">
                     <option value="">— aucun groupe —</option>
                     ${groupes.map((g) => `<option value="${g.id}"${filtre.groupeId === g.id ? " selected" : ""}>${esc(g.nom || "Groupe sans nom")}</option>`).join("")}
                   </select>
                 </label>
                 ${
                   filtre.groupeId
                     ? `<div class="jeu" role="group" aria-label="Usage">
                          <button type="button" class="${filtre.usage === "" ? "actif" : ""}" data-usage="">Tous</button>
                          <button type="button" class="${filtre.usage === "jamais" ? "actif" : ""}" data-usage="jamais">Jamais fait</button>
                          <button type="button" class="${filtre.usage === "revoir" ? "actif" : ""}" data-usage="revoir">À revoir</button>
                        </div>`
                     : ""
                 }`
              : ""
          }
          <label>Trier
            <select name="ordre">
              ${Object.entries(ORDRES)
                .filter(([k]) => k !== "moins-fait" || filtre.groupeId)
                .map(([k, v]) => `<option value="${k}"${filtre.ordre === k ? " selected" : ""}>${esc(v)}</option>`)
                .join("")}
            </select>
          </label>
        </div>
        <details class="filtres-plus" data-plus ${ouvrirPlus() ? "open" : ""}>
          <summary>Filtres${nbPlus() ? ` <span class="mention">${nbPlus()}</span>` : ""}</summary>
          <div class="filtres filtres-groupe">
            ${selecteur("niveau", "Niveau", Object.fromEntries(Object.entries(NIVEAUX).filter(([k]) => k !== "tous")), "Tous")}
            ${selecteur("dureeMax", "Durée", Object.fromEntries(DUREES_MAX.map((d) => [d, `${d} min au plus`])), "Toutes")}
            ${selecteur("materiel", "Matériel", Object.fromEntries(Object.entries(MATERIEL).map(([k, v]) => [k, v.libelle])), "Tout")}
            ${selecteurTechnique()}
            ${selecteur("forme", "Forme", FORMES_TRAVAIL, "Toutes")}
            ${Store.exercices.collections().length || filtre.collection ? selecteur("collection", "Collection", Object.fromEntries(Store.exercices.collections().map((c) => [c, c])), "Toutes") : ""}
          </div>
        </details>
        <div class="filtres-actifs" data-actifs aria-live="polite"></div>
        <div data-liste></div>`;
      rendreListe();
    };

    function nbPlus() {
      return ["niveau", "dureeMax", "materiel", "technique", "forme", "collection"].filter((k) => filtre[k]).length;
    }
    // ouverts d'office sur un grand écran, repliés au téléphone — puis
    // comme on les a laissés ; un filtre posé les garde ouverts
    function ouvrirPlus() {
      if (plusOuvert === null) plusOuvert = window.matchMedia("(min-width: 900px)").matches;
      return plusOuvert || nbPlus() > 0;
    }
    function selecteur(nom, libelle, options, tous) {
      return `<label>${esc(libelle)}
        <select name="${nom}">
          <option value="">${esc(tous)}</option>
          ${Object.entries(options)
            .map(([k, v]) => `<option value="${esc(k)}"${String(filtre[nom]) === String(k) ? " selected" : ""}>${esc(v)}</option>`)
            .join("")}
        </select>
      </label>`;
    }
    // seulement les fiches qu'au moins un exercice travaille, par famille
    function selecteurTechnique() {
      const servies = new Set(Store.exercices.tous().flatMap((e) => e.techniques || []));
      const groupesHtml = Object.entries(FAMILLES)
        .map(([fam, nom]) => {
          const opts = FICHES.filter((f) => f.famille === fam && servies.has(f.code));
          return opts.length
            ? `<optgroup label="${esc(nom)}">${opts.map((f) => `<option value="${esc(f.code)}"${filtre.technique === f.code ? " selected" : ""}>${esc(f.nom)}</option>`).join("")}</optgroup>`
            : "";
        })
        .join("");
      return `<label>Technique<select name="technique"><option value="">Toutes</option>${groupesHtml}</select></label>`;
    }

    /* Les étiquettes de ce qui filtre, et le compte. */
    function peindreActifs(n, total) {
      const el = sec.querySelector("[data-actifs]");
      if (!el) return;
      const g = filtre.groupeId ? Store.groupes.get(filtre.groupeId) : null;
      const etiquettes = [
        filtre.q && ["q", `« ${filtre.q} »`],
        filtre.categorie && ["categorie", (CATEGORIES[filtre.categorie] || {}).libelle],
        g && ["groupeId", `avec ${g.nom || "le groupe"}`],
        filtre.usage && ["usage", filtre.usage === "jamais" ? "jamais fait" : "à revoir"],
        filtre.niveau && ["niveau", (NIVEAUX[filtre.niveau] || "").toLowerCase()],
        filtre.dureeMax && ["dureeMax", `${filtre.dureeMax} min au plus`],
        filtre.materiel && ["materiel", MATERIEL[filtre.materiel].libelle.toLowerCase()],
        filtre.technique && ["technique", (fiche(filtre.technique) || { nom: filtre.technique }).nom],
        filtre.forme && ["forme", (FORMES_TRAVAIL[filtre.forme] || "").split(" (")[0].toLowerCase()],
        filtre.collection && ["collection", `collection « ${filtre.collection} »`],
      ].filter(Boolean);
      el.innerHTML = etiquettes.length
        ? `<span class="compte-resultats">${n} sur ${total}</span>
           ${etiquettes.map(([k, l]) => `<button type="button" class="etiquette-filtre" data-retirer="${k}" aria-label="Retirer le filtre ${esc(l)}">${esc(l)} <span aria-hidden="true">×</span></button>`).join("")}
           ${etiquettes.length > 1 ? `<button type="button" class="lien" data-retirer="*">tout effacer</button>` : ""}`
        : "";
    }

    const rendreListe = () => {
      const tous = Store.exercices.tous();
      const contexte = contexteGroupe();
      let liste = trier(filtrer(tous, filtre));
      if (contexte && filtre.usage === "jamais") liste = liste.filter((e) => !contexte.usage.has(e.id));
      if (contexte && filtre.usage === "revoir") liste = liste.filter((e) => contexte.revoir.has(e.id));
      liste = ordonner(liste, contexte);
      peindreActifs(liste.length, tous.length);

      const cible = sec.querySelector("[data-liste]");
      if (!tous.length) {
        cible.innerHTML = `<p class="vide">Aucun exercice. Créez-en un, ou réinstallez le <strong>catalogue</strong> (menu ⋯, en haut à droite) pour partir d'une bibliothèque complète pour adultes débutants.</p>`;
        return;
      }
      if (!liste.length) {
        cible.innerHTML = `<p class="vide">Rien ne correspond${filtre.usage ? " à ce filtre pour ce groupe" : " à ce filtre"}.</p>`;
        return;
      }

      // « modifiés récemment » est une seule planche : on y cherche ce
      // qu'on vient d'écrire, quelle qu'en soit la catégorie
      if (filtre.ordre === "recents") {
        cible.innerHTML = `<section class="rayon"><div class="planche">${liste.map((e) => carte(e, contexte)).join("")}</div></section>`;
        return;
      }
      // groupées par catégorie, dans l'ordre du catalogue : c'est ce
      // tri-là qui donne son sens aux en-têtes collants
      const parCategorie = new Map();
      for (const e of liste) {
        if (!parCategorie.has(e.categorie)) parCategorie.set(e.categorie, []);
        parCategorie.get(e.categorie).push(e);
      }
      cible.innerHTML = [...parCategorie]
        .map(
          ([cat, exos]) => `
        <section class="rayon">
          <h2 class="tete-rayon" style="--c:${(CATEGORIES[cat] || {}).couleur || "#888"}">
            ${esc((CATEGORIES[cat] || {}).libelle || cat)} ${mention(exos.length)}
          </h2>
          <div class="planche">${exos.map((e) => carte(e, contexte)).join("")}</div>
        </section>`,
        )
        .join("");
    };

    /* L'ordre DANS chaque catégorie (les rayons gardent l'ordre du
       catalogue). Le tri est stable : à égalité, l'ordre alphabétique
       que trier() a posé reste. */
    function ordonner(liste, contexte) {
      if (filtre.ordre === "duree") return liste.slice().sort((a, b) => (Number(a.duree) || 0) - (Number(b.duree) || 0));
      if (filtre.ordre === "recents") return liste.slice().sort((a, b) => (b.modifie || 0) - (a.modifie || 0));
      if (filtre.ordre === "moins-fait" && contexte) {
        // jamais fait d'abord, puis le moins souvent, puis le plus ancien
        const cle = (e) => {
          const u = contexte.usage.get(e.id);
          return u ? [1, u.fois, -u.rang] : [0, 0, 0];
        };
        return liste.slice().sort((a, b) => {
          const [x, y] = [cle(a), cle(b)];
          return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
        });
      }
      return liste;
    }

    /* Ce que le groupe choisi apprend sur chaque exercice : combien de
       fois il a servi, quand, et si le dernier bilan l'a marqué à
       revoir. Recalculé à chaque rendu — c'est une poignée de séances. */
    function contexteGroupe() {
      if (!filtre.groupeId || !Store.groupes.get(filtre.groupeId)) return null;
      const faites = seancesFaites(filtre.groupeId);
      return {
        usage: usageExercices(faites),
        suivi: progression(faites),
        revoir: new Set(aRevoir(faites, 3).map((r) => r.exerciceId).filter(Boolean)),
      };
    }

    sec.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.act === "nouveau") {
        // un exercice neuf n'a rien à lire : on ouvre l'éditeur
        const ex = Store.exercices.creer();
        location.hash = `#/exercice/${ex.id}/modifier`;
      } else if (b.dataset.cat !== undefined) {
        filtre.categorie = b.dataset.cat;
        sec.querySelectorAll(".filtres .jeu [data-cat]").forEach((c) => c.classList.toggle("actif", c.dataset.cat === filtre.categorie));
        rendreListe();
      } else if (b.dataset.usage !== undefined) {
        filtre.usage = b.dataset.usage;
        sec.querySelectorAll("[data-usage]").forEach((c) => c.classList.toggle("actif", c.dataset.usage === filtre.usage));
        rendreListe();
      } else if (b.dataset.retirer) {
        const k = b.dataset.retirer;
        if (k === "*") Object.assign(filtre, VIDE, { ordre: filtre.ordre });
        else filtre[k] = "";
        if (!filtre.groupeId) {
          filtre.usage = "";
          if (filtre.ordre === "moins-fait") filtre.ordre = "categorie";
        }
        rendre();
        sec.querySelector("[data-actifs] button, input[name='q']")?.focus();
      }
    });
    sec.addEventListener("toggle", (e) => {
      if (e.target.matches && e.target.matches("[data-plus]")) plusOuvert = e.target.open;
    }, true);

    sec.addEventListener("input", (e) => {
      if (e.target.name === "q") {
        filtre.q = e.target.value;
        rendreListe();
      }
    });
    sec.addEventListener("change", (e) => {
      const nom = e.target.name;
      if (nom === "groupeId") {
        filtre.groupeId = e.target.value;
        if (!filtre.groupeId) {
          filtre.usage = "";
          if (filtre.ordre === "moins-fait") filtre.ordre = "categorie";
        }
        rendre();
      } else if (nom && nom in VIDE && nom !== "q") {
        filtre[nom] = e.target.value;
        // on repeint tout (le compteur des filtres repliés, les options
        // de tri), puis on rend le focus au sélecteur qu'on vient de régler
        rendre();
        sec.querySelector(`select[name="${nom}"]`)?.focus();
      }
    });

    const off = Store.abonner(rendre);
    rendre();
    return { detruire: off };
  },
};

/* LA PLANCHE-CONTACT. Cent soixante-sept schémas de patinoire
   dessinés à la main sont l'actif le plus singulier d'Ardoise, et ils
   étaient des vignettes secondaires posées au-dessus d'un bloc de
   texte, dans une carte à bordure et ombre. Ici le schéma EST
   l'objet : plus de cadre, plus d'ombre, la légende dessous. */
function carte(e, contexte) {
  let indice = "";
  if (contexte) {
    const u = contexte.usage.get(e.id);
    const revoir = contexte.revoir.has(e.id);
    const etape = libelleProgression(contexte.suivi.get(e.id));
    indice = mention(libelleUsage(u), u ? "" : "attire") + (etape ? `<span class="sep">·</span>${mention(etape)}` : "") + (revoir ? `<span class="sep">·</span>${mention("↻ à revoir", "alerte")}` : "");
  }
  return `
    <a class="planche-vue" href="#/exercice/${e.id}">
      <div class="vue">${vignette(e.schema, { recadrer: true })}</div>
      <h3>${esc(e.nom) || "Sans nom"}</h3>
      <p class="sous">${pastille(e.categorie)}<span class="sep">·</span>${mention(formaterDuree(e.duree))}<span class="sep">·</span>${mention(libelleNiveau(e.niveau))}${indice ? `<span class="sep">·</span>${indice}` : ""}</p>
    </a>`;
}
