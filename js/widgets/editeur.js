/* Éditeur — dessiner un exercice sur la glace, au doigt, au stylet ou
   à la souris. Il ne connaît que son schéma ; l'écran qui l'héberge
   reçoit un signal à chaque modification et décide quoi en faire.

   Deux familles d'outils : on POSE (un joueur, un palet, un cône, un
   texte : un clic) ou on TRACE (un trait : on glisse). L'outil
   « sélection » sert à déplacer et à modifier ce qui est déjà là.
   Toute l'histoire tient dans deux piles de copies du schéma —
   annuler et rétablir sont donc infaillibles, à défaut d'être
   économes, et à cette échelle ça n'a aucune importance. */

import { VUES, COULEURS, FORMES, STYLES_TRAIT, OBJETS, contenu, viewBox, legende, phasesDe, avecPhases, libellePhase } from "./patinoire.js";
import { nouvelId } from "../core/ids.js";
import { esc } from "../core/dom.js";
import { Storage } from "../core/storage.js";

const UID = "ed";
const LARGEUR = 600;
const HAUTEUR = 300;

const clone = (o) => JSON.parse(JSON.stringify(o));
const arrondi = (n) => Math.round(n * 2) / 2;

/* Les icônes des traits sont le vrai rendu, en miniature : ce qu'on
   voit sur le bouton est ce qu'on obtient sur la glace. */
const LEGENDE = legende();
function icone(style) {
  const t = LEGENDE.traits.find((x) => x.nom === STYLES_TRAIT[style]);
  return t ? t.svg.replace('class="legende-svg"', 'class="icone-trait"') : '<svg class="icone-trait" viewBox="0 0 64 20"><path d="M4,12 c6,-10 10,-10 16,-2 s10,8 16,-2 s8,-6 12,0" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
}

/* Ramer-Douglas-Peucker : garde les points qui comptent. */
function simplifier(pts, tol) {
  if (pts.length < 3) return pts;
  const a = pts[0];
  const b = pts[pts.length - 1];
  let imax = 0;
  let dmax = 0;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const n = Math.hypot(dx, dy) || 1e-9;
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i];
    const d = Math.abs(dy * p.x - dx * p.y + b.x * a.y - b.y * a.x) / n;
    if (d > dmax) {
      dmax = d;
      imax = i;
    }
  }
  if (dmax <= tol) return [a, b];
  const g = simplifier(pts.slice(0, imax + 1), tol);
  const d = simplifier(pts.slice(imax), tol);
  return g.slice(0, -1).concat(d);
}

function longueur(pts) {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return l;
}

/* ── La géométrie des sélections ─────────────────────────────────
   Pures, exportées pour les épreuves : elles prennent des objets et
   rendent des objets, sans rien savoir de l'écran. */

const borne = (n, min, max) => Math.max(min, Math.min(max, n));
const pointsDe = (o) => (o.t === "trait" ? o.pts || [] : [{ x: o.x, y: o.y }]);

/* Le point par lequel on aligne un objet : sa position, ou le centre
   de la boîte d'un trait. */
export function centreObjet(o) {
  const pts = pointsDe(o);
  if (!pts.length) return { x: 0, y: 0 };
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  return { x: (Math.min(...xs) + Math.max(...xs)) / 2, y: (Math.min(...ys) + Math.max(...ys)) / 2 };
}

export function deplacerObjet(o, dx, dy) {
  if (o.t === "trait") return { ...o, pts: o.pts.map((p) => ({ x: arrondi(p.x + dx), y: arrondi(p.y + dy) })) };
  return { ...o, x: arrondi(o.x + dx), y: arrondi(o.y + dy) };
}

/* Un groupe se déplace d'un bloc : le déplacement est borné pour
   qu'AUCUN de ses points ne quitte la glace, plutôt que de tasser
   contre la bande ceux qui débordent — la formation reste intacte. */
export function bornerDeplacement(objets, dx, dy) {
  const pts = objets.flatMap(pointsDe);
  if (!pts.length) return { dx, dy };
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  return {
    dx: borne(dx, -Math.min(...xs), LARGEUR - Math.max(...xs)),
    dy: borne(dy, -Math.min(...ys), HAUTEUR - Math.max(...ys)),
  };
}

/* Aligner : « ligne » donne à tous le même y (la moyenne), « colonne »
   le même x. Un plot de travers sur une ligne de cinq, c'est ce qu'on
   corrige le plus souvent à la main. */
export function aligner(objets, ids, axe) {
  const pris = objets.filter((o) => ids.includes(o.id));
  if (pris.length < 2) return objets;
  const cs = pris.map(centreObjet);
  const k = axe === "colonne" ? "x" : "y";
  const cible = cs.reduce((s, c) => s + c[k], 0) / cs.length;
  return objets.map((o) => {
    if (!ids.includes(o.id)) return o;
    const c = centreObjet(o);
    return k === "x" ? deplacerObjet(o, cible - c.x, 0) : deplacerObjet(o, 0, cible - c.y);
  });
}

/* Répartir à intervalles égaux, le long de l'axe où ils s'étalent le
   plus, entre le premier et le dernier qui ne bougent pas. */
export function repartir(objets, ids) {
  const pris = objets.filter((o) => ids.includes(o.id));
  if (pris.length < 3) return objets;
  const cs = new Map(pris.map((o) => [o.id, centreObjet(o)]));
  const xs = [...cs.values()].map((c) => c.x);
  const ys = [...cs.values()].map((c) => c.y);
  const k = Math.max(...xs) - Math.min(...xs) >= Math.max(...ys) - Math.min(...ys) ? "x" : "y";
  const ordre = pris.slice().sort((a, b) => cs.get(a.id)[k] - cs.get(b.id)[k]);
  const debut = cs.get(ordre[0].id)[k];
  const pas = (cs.get(ordre[ordre.length - 1].id)[k] - debut) / (ordre.length - 1);
  const voulu = new Map(ordre.map((o, i) => [o.id, debut + pas * i]));
  return objets.map((o) => {
    if (!voulu.has(o.id)) return o;
    const d = voulu.get(o.id) - cs.get(o.id)[k];
    return k === "x" ? deplacerObjet(o, d, 0) : deplacerObjet(o, 0, d);
  });
}

/* Le lasso prend un objet quand son centre est dans le rectangle. */
export function dansRectangle(o, r) {
  const c = centreObjet(o);
  return c.x >= Math.min(r.x1, r.x2) && c.x <= Math.max(r.x1, r.x2) && c.y >= Math.min(r.y1, r.y2) && c.y <= Math.max(r.y1, r.y2);
}

/* Des copies, avec de nouveaux identifiants, décalées pour qu'on voie
   qu'elles sont là — et gardées sur la glace. */
export function copies(objets, decalage) {
  const { dx, dy } = bornerDeplacement(objets, decalage, decalage);
  return objets.map((o) => ({ ...deplacerObjet(clone(o), dx, dy), id: nouvelId("o") }));
}

/* Le cadre visible pour un zoom donné : la vue, réduite d'un facteur
   z, son coin haut-gauche gardé dans la vue. */
export const ZOOM_MAX = 4;
export function cadreZoom(vue, z, x, y) {
  const V = VUES[vue] || VUES.entiere;
  const zz = borne(z || 1, 1, ZOOM_MAX);
  const w = V.w / zz;
  const h = V.h / zz;
  return { x: borne(x ?? V.x, V.x, V.x + V.w - w), y: borne(y ?? V.y, V.y, V.y + V.h - h), w, h, z: zz };
}

/* Le presse-papiers vit dans le module, pas dans l'éditeur : on copie
   trois plots dans un exercice et on les colle dans un autre. */
let pressePapier = null;

export function creerEditeur(conteneur, schemaInitial, { onChange } = {}) {
  /* L'éditeur travaille sur la liste des phases ; il rend au monde un
     schéma de la forme habituelle (voir avecPhases). L'historique
     garde des copies de l'ensemble : ajouter ou retirer une phase
     s'annule comme le reste. */
  const base = clone(schemaInitial || {});
  const connue = (vue) => (VUES[vue] ? vue : "entiere");
  // chaque phase porte sa vue : l'une peut se jouer sur une demi-glace
  // et la suivante sur la glace entière
  let schema = { phases: clone(phasesDe(base)).map((p) => ({ ...p, vue: connue(p.vue || base.vue) })) };
  let courant = 0; // la phase qu'on dessine
  const P = () => schema.phases[Math.min(courant, schema.phases.length - 1)];
  const sortie = () => avecPhases(base, clone(schema.phases));

  let outil = "sel";
  let couleur = "noir";
  let sel = []; // identifiants sélectionnés
  const passe = [];
  const futur = [];
  let vueZoom = cadreZoom(P().vue, 1); // ce que l'écran montre de la vue

  /* état transitoire d'un geste en cours */
  let trace = null; // { style, pts, el }
  let glisse = null; // { ids, depart:{x,y}, avant, bouge }
  let lasso = null; // { depart, el, ajout, fin }
  let appui = null; // pose différée : { pt, cx, cy }
  let pano = null; // { cx, cy, x, y }
  let pince = null; // { d0, z0, p0 }
  let apresPince = false; // tant qu'un doigt du pincement reste posé
  const pointeurs = new Map();
  let espace = false;
  let collages = 0;
  let dernierePousse = 0;
  let ici = false; // le dernier geste a eu lieu dans l'éditeur

  const MOT = (txt) => `<span class="mot">${txt}</span>`;
  conteneur.classList.add("editeur");
  conteneur.innerHTML = `
    <!-- DEUX BARRES. Les outils de dessin s'empilaient en quatre bandes
         au-dessus de la glace : 190 px, et sur un portable on dessinait
         sur la moitié de la patinoire. Ce qui regarde le schéma entier
         — cadrage, historique, légende — reste en tête, sur une ligne ;
         les outils de dessin passent à côté de la glace dès que la
         place le permet, et juste au-dessus d'elle sinon. -->
    <div class="outils" role="toolbar" aria-label="Schéma">
      <select class="vue" title="Cadrage de la glace" aria-label="Cadrage de la glace">
        ${Object.entries(VUES)
          .map(([k, v]) => `<option value="${k}">${v.libelle}</option>`)
          .join("")}
      </select>
      <div class="groupe g-histoire" role="group" aria-label="Historique">
        <button type="button" data-act="annuler" title="Annuler (Ctrl+Z)" aria-label="Annuler"><span class="signe" aria-hidden="true">↶</span>${MOT("Annuler")}</button>
        <button type="button" data-act="retablir" title="Rétablir (Ctrl+Y)" aria-label="Rétablir"><span class="signe" aria-hidden="true">↷</span>${MOT("Rétablir")}</button>
      </div>
      <button type="button" data-act="effacer" class="effacer" title="Repartir d'une glace vierge" aria-label="Tout effacer"><span class="long">Tout effacer</span><span class="court" aria-hidden="true">Effacer</span></button>
      <button type="button" data-act="legende" class="legende-bouton ${Storage.lire("legende_editeur", false) ? "actif" : ""}" aria-pressed="${Storage.lire("legende_editeur", false)}" aria-label="Légende des symboles" title="Afficher ou masquer les symboles et leur nom"><span class="signe" aria-hidden="true">?</span><span class="mot">${Storage.lire("legende_editeur", false) ? "Masquer la légende" : "Légende"}</span></button>
    </div>
    <div class="legende" data-legende ${Storage.lire("legende_editeur", false) ? "" : "hidden"}>
      <button type="button" class="legende-fermer" data-act="legende" aria-label="Masquer la légende" title="Masquer la légende">×</button>
      <div class="legende-col"><h4>Symboles</h4><ul>${LEGENDE.symboles.map((x) => `<li>${x.svg}<span>${x.nom}</span></li>`).join("")}</ul></div>
      <div class="legende-col"><h4>Déplacements et passes</h4><ul>${LEGENDE.traits.map((x) => `<li>${x.svg}<span>${x.nom}</span></li>`).join("")}</ul></div>
    </div>
    <div class="phases" data-phases></div>
    <div class="editeur-plan">
    <div class="props" hidden></div>
    <div class="rail" role="toolbar" aria-label="Outils de dessin">
      <div class="groupe g-sel" role="group" aria-label="Sélection">
        <button type="button" class="outil" data-outil="sel" title="Sélectionner, déplacer (Échap)">Sélection</button>
      </div>
      <div class="groupe g-poser" role="group" aria-label="Poser">
        <button type="button" class="outil glyphe" data-outil="jX" title="Joueur (X)">X</button>
        <button type="button" class="outil glyphe" data-outil="jO" title="Joueur (O)">O</button>
        <button type="button" class="outil glyphe" data-outil="jF" title="Avant (F)">F</button>
        <button type="button" class="outil glyphe" data-outil="jD" title="Défenseur (D)">D</button>
        <button type="button" class="outil glyphe" data-outil="jG" title="Gardien">G</button>
        <button type="button" class="outil glyphe" data-outil="jC" title="Entraîneur">C</button>
        <button type="button" class="outil glyphe" data-outil="palet" title="Palet">●</button>
        <button type="button" class="outil glyphe" data-outil="cone" title="Plot">▲</button>
        <button type="button" class="outil glyphe" data-outil="cerceau" title="Cerceau, cercle à la bombe">◯</button>
        <button type="button" class="outil glyphe" data-outil="passeur" title="Passeur caoutchouc">▬</button>
        <button type="button" class="outil glyphe" data-outil="separateur" title="Séparateur de glace (boudin)">▭</button>
        <button type="button" class="outil glyphe" data-outil="fantome" title="Triangle / faux joueur">△</button>
        <button type="button" class="outil" data-outil="cage" title="Cage mobile">Cage</button>
        <button type="button" class="outil glyphe" data-outil="texte" title="Texte">Aa</button>
      </div>
      <div class="groupe g-tracer" role="group" aria-label="Tracer">
        ${Object.entries(STYLES_TRAIT)
          .map(([k, v]) => `<button type="button" class="outil trait" data-outil="l:${k}" title="${v}">${icone(k)}</button>`)
          .join("")}
      </div>
      <div class="groupe couleurs" role="group" aria-label="Couleur">
        ${Object.entries(COULEURS)
          .map(([k, c]) => `<button type="button" class="couleur" data-couleur="${k}" style="--c:${c}" title="${k}"></button>`)
          .join("")}
      </div>
    </div>
    <div class="cadre">
      <svg class="patinoire interactive" data-uid="${UID}" xmlns="http://www.w3.org/2000/svg"></svg>
      <div class="zoom" role="group" aria-label="Zoom">
        <button type="button" data-zoom="moins" title="Dézoomer" aria-label="Dézoomer">−</button>
        <button type="button" data-zoom="ajuster" class="taux" title="Revenir à la glace entière">100 %</button>
        <button type="button" data-zoom="plus" title="Zoomer" aria-label="Zoomer">+</button>
      </div>
    </div>
    </div>
    <p class="aide aide-souris">Un clic pose l'objet choisi ; un glissé trace le trait choisi. En sélection : glisser autour de plusieurs objets pour les prendre ensemble, Maj+clic pour en ajouter un, flèches pour ajuster, Ctrl+D pour dupliquer, Ctrl+C puis Ctrl+V pour copier — d'un schéma à l'autre aussi —, Suppr pour retirer. Ctrl+molette zoome, Espace+glisser déplace la vue, Page suivante et précédente changent de phase.</p>
    <p class="aide aide-doigt">Un appui pose l'objet choisi ; un glissé trace le trait choisi. En sélection : entourer plusieurs objets du doigt pour les prendre ensemble. Deux doigts pour zoomer et déplacer la vue.</p>
  `;

  const svg = conteneur.querySelector("svg.interactive");
  const outilsEl = conteneur.querySelector(".outils");
  const railEl = conteneur.querySelector(".rail");
  const propsEl = conteneur.querySelector(".props");
  const vueEl = conteneur.querySelector(".vue");
  const zoomEl = conteneur.querySelector(".zoom");
  const phasesEl = conteneur.querySelector("[data-phases]");

  /* ── Rendu ─────────────────────────────────────────────────── */

  const objetsSel = () => P().objets.filter((o) => sel.includes(o.id));
  function objetSel() {
    return sel.length === 1 ? P().objets.find((o) => o.id === sel[0]) || null : null;
  }

  function appliquerCadre() {
    vueZoom = cadreZoom(P().vue, vueZoom.z, vueZoom.x, vueZoom.y);
    svg.setAttribute("viewBox", `${vueZoom.x} ${vueZoom.y} ${vueZoom.w} ${vueZoom.h}`);
    zoomEl.querySelector(".taux").textContent = `${Math.round(vueZoom.z * 100)} %`;
    zoomEl.querySelector('[data-zoom="moins"]').disabled = vueZoom.z <= 1;
    zoomEl.querySelector('[data-zoom="plus"]').disabled = vueZoom.z >= ZOOM_MAX;
    zoomEl.querySelector('[data-zoom="ajuster"]').disabled = vueZoom.z <= 1;
    conteneur.classList.toggle("zoome", vueZoom.z > 1);
  }

  function rendre() {
    svg.innerHTML = contenu({ vue: P().vue, objets: P().objets }, UID, courant > 0 ? schema.phases[courant - 1].objets : []);
    peindrePhases();
    appliquerCadre();
    sel = sel.filter((id) => P().objets.some((o) => o.id === id));
    for (const id of sel) svg.querySelector(`[data-id="${id}"]`)?.classList.add("sel");
    peindreOutils();
    peindreProps();
  }

  // remplacer l'élément d'un objet seul, sans redessiner la glace
  function repeindreObjet(o) {
    const g = svg.querySelector(`[data-id="${o.id}"]`);
    if (!g) return;
    const wrap = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    wrap.innerHTML = contenu({ vue: P().vue, objets: [o] }, UID);
    const neuf = wrap.querySelector(".obj");
    if (neuf) {
      if (sel.includes(o.id)) neuf.classList.add("sel");
      g.replaceWith(neuf);
    }
  }

  function peindreOutils() {
    railEl.querySelectorAll(".outil").forEach((b) => {
      b.classList.toggle("actif", b.dataset.outil === outil);
      b.setAttribute("aria-pressed", String(b.dataset.outil === outil));
    });
    railEl.querySelectorAll(".couleur").forEach((b) => {
      b.classList.toggle("actif", b.dataset.couleur === couleur);
      b.setAttribute("aria-pressed", String(b.dataset.couleur === couleur));
    });
    outilsEl.querySelector('[data-act="annuler"]').disabled = passe.length === 0;
    outilsEl.querySelector('[data-act="retablir"]').disabled = futur.length === 0;
    vueEl.value = P().vue;
    svg.dataset.outil = outil;
  }

  const coloriable = (o) => o.t !== "palet" && o.t !== "cage";
  const pastilles = (actuelle) =>
    `<div class="groupe couleurs" role="group" aria-label="Couleur">${Object.entries(COULEURS)
      .map(([k, c]) => `<button type="button" class="couleur ${actuelle === k ? "actif" : ""}" data-prop="couleur" data-val="${k}" style="--c:${c}" title="${k}"></button>`)
      .join("")}</div>`;

  function peindreProps() {
    if (sel.length > 1) {
      // plusieurs objets : ce qui a du sens pour un groupe
      const pris = objetsSel();
      const couleurs = new Set(pris.filter(coloriable).map((o) => o.couleur || (o.t === "cone" ? "orange" : "noir")));
      propsEl.innerHTML =
        `<span class="prop-nom">${pris.length} objets</span>` +
        (pris.some(coloriable) ? pastilles(couleurs.size === 1 ? [...couleurs][0] : "") : "") +
        `<div class="groupe" role="group" aria-label="Disposer">` +
        `<button type="button" data-act="aligner-ligne" title="Même hauteur pour tous">Aligner en ligne</button>` +
        `<button type="button" data-act="aligner-colonne" title="Même abscisse pour tous">En colonne</button>` +
        (pris.length >= 3 ? `<button type="button" data-act="repartir" title="Écarts égaux entre le premier et le dernier">Répartir</button>` : "") +
        `</div>` +
        `<span class="spacer"></span><button type="button" data-act="dupliquer" title="Dupliquer (Ctrl+D)">Dupliquer</button><button type="button" class="danger" data-act="supprimer" title="Supprimer (Suppr)">Supprimer</button>`;
      propsEl.hidden = false;
      placerProps();
      return;
    }
    const o = objetSel();
    if (!o) {
      propsEl.hidden = true;
      propsEl.innerHTML = "";
      return;
    }
    let champs = "";
    if (o.t === "joueur") {
      champs +=
        `<span class="prop-nom">Joueur</span>` +
        `<div class="groupe" role="group" aria-label="Forme">${Object.entries(FORMES)
          .map(([k, v]) => `<button type="button" class="glyphe ${o.forme === k ? "actif" : ""}" data-prop="forme" data-val="${k}" title="${v}">${k}</button>`)
          .join("")}</div>` +
        `<label>Étiquette <input name="label" value="${esc(o.label || "")}" maxlength="6" placeholder="1, D, A…"></label>`;
    } else if (o.t === "texte") {
      champs +=
        `<span class="prop-nom">Texte</span>` +
        `<label>Texte <input name="texte" value="${esc(o.texte || "")}" placeholder="Consigne, numéro d'étape…"></label>` +
        `<label>Taille <select name="taille"><option value="petit"${o.taille === "petit" ? " selected" : ""}>Petit</option><option value="moyen"${!o.taille || o.taille === "moyen" ? " selected" : ""}>Moyen</option><option value="grand"${o.taille === "grand" ? " selected" : ""}>Grand</option></select></label>`;
    } else if (o.t === "trait") {
      champs +=
        `<span class="prop-nom">Trait</span>` +
        `<label>Style <select name="style">${Object.entries(STYLES_TRAIT)
          .map(([k, v]) => `<option value="${k}"${o.style === k ? " selected" : ""}>${v}</option>`)
          .join("")}</select></label>`;
    } else if (o.t === "cage") {
      champs +=
        `<span class="prop-nom">Cage</span>` +
        `<label>Ouverte vers <select name="sens">${[["gauche", "la gauche"], ["droite", "la droite"], ["haut", "le haut"], ["bas", "le bas"]]
          .map(([k, v]) => `<option value="${k}"${(o.sens || "gauche") === k ? " selected" : ""}>${v}</option>`)
          .join("")}</select></label>`;
    } else if (o.t === "passeur" || o.t === "separateur") {
      champs +=
        `<span class="prop-nom">${o.t === "separateur" ? "Séparateur (boudin)" : "Passeur caoutchouc"}</span>` +
        `<label>Orientation <select name="angle">${[0, 45, 90, 135].map((a) => `<option value="${a}"${Number(o.angle || 0) === a ? " selected" : ""}>${a}°</option>`).join("")}</select></label>`;
    } else if (o.t === "cerceau") {
      champs += `<span class="prop-nom">Cerceau</span>`;
    } else if (o.t === "fantome") {
      champs += `<span class="prop-nom">Faux joueur</span>`;
    } else if (o.t === "cone") {
      champs += `<span class="prop-nom">Plot</span>`;
    } else {
      champs += `<span class="prop-nom">Palet</span>`;
    }
    if (coloriable(o)) champs += pastilles(o.couleur || (o.t === "cone" ? "orange" : "noir"));
    champs += `<span class="spacer"></span><button type="button" data-act="dupliquer" title="Dupliquer (Ctrl+D)">Dupliquer</button><button type="button" class="danger" data-act="supprimer" title="Supprimer (Suppr)">Supprimer</button>`;
    propsEl.innerHTML = champs;
    propsEl.hidden = false;
    placerProps();
  }

  /* Le panneau d'un objet s'ouvrait AU-DESSUS de la glace et la
     repoussait d'une centaine de pixels : poser un joueur le
     sélectionne, la glace sautait sous la souris, et le clic suivant
     tombait ailleurs. Quand l'éditeur a la place, le panneau se pose
     SUR la glace, du côté opposé à ce qu'on a pris — rien ne bouge. */
  function placerProps() {
    const pris = objetsSel();
    if (!pris.length) return;
    const cy = pris.reduce((s, o) => s + centreObjet(o).y, 0) / pris.length;
    propsEl.classList.toggle("en-bas", (cy - vueZoom.y) / vueZoom.h < 0.5);
  }

  /* ── Les phases ────────────────────────────────────────────── */

  /* Une seule phase : une invitation discrète, rien de plus. Plusieurs :
     des onglets numérotés, et pour celle qu'on dessine, son nom, sa
     place et de quoi la retirer. La précédente reste en filigrane
     sur la glace. */
  function peindrePhases() {
    const n = schema.phases.length;
    if (n === 1) {
      phasesEl.innerHTML = `<button type="button" class="lien" data-phase-act="ajouter" title="Dessiner l'exercice en plusieurs temps : mise en place, rotation, sortie…">+ Ajouter une phase</button>`;
      return;
    }
    const p = P();
    const actif = document.activeElement && document.activeElement.name === "nom-phase" && phasesEl.contains(document.activeElement);
    if (actif) {
      // pendant la frappe, ne pas recréer le champ : on perdrait le curseur
      phasesEl.querySelectorAll("[data-phase]").forEach((b, i) => (b.textContent = libellePhase(schema.phases[i], i)));
      return;
    }
    phasesEl.innerHTML =
      `<div class="onglets-phases" role="tablist" aria-label="Phases de l'exercice">${schema.phases
        .map((q, i) => `<button type="button" role="tab" data-phase="${i}" aria-selected="${i === courant}" class="${i === courant ? "actif" : ""}">${esc(libellePhase(q, i))}</button>`)
        .join("")}<button type="button" data-phase-act="ajouter" title="Une phase de plus, après celle-ci, avec la même mise en place">+</button></div>` +
      `<div class="phase-courante">` +
      `<label>Phase ${courant + 1} <input name="nom-phase" value="${esc(p.nom || "")}" maxlength="40" placeholder="Mise en place, rotation…"></label>` +
      `<button type="button" data-phase-act="avant" ${courant === 0 ? "disabled" : ""} title="Placer cette phase plus tôt" aria-label="Placer cette phase plus tôt">◀</button>` +
      `<button type="button" data-phase-act="apres" ${courant === n - 1 ? "disabled" : ""} title="Placer cette phase plus tard" aria-label="Placer cette phase plus tard">▶</button>` +
      `<button type="button" class="lien danger" data-phase-act="retirer">Retirer cette phase</button>` +
      `</div>`;
  }

  function allerPhase(i) {
    if (i < 0 || i >= schema.phases.length || i === courant) return;
    courant = i;
    sel = [];
    rendre();
  }

  phasesEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.phase) return allerPhase(Number(b.dataset.phase));
    const act = b.dataset.phaseAct;
    if (!act) return;
    const avant = clone(schema);
    if (act === "ajouter") {
      // la suite reprend la mise en place (joueurs, plots, cages) aux
      // mêmes endroits ; les traits, eux, sont ceux de la phase d'avant
      // et restent visibles en filigrane
      const reprise = clone(P().objets.filter((o) => o.t !== "trait"));
      schema.phases.splice(courant + 1, 0, { nom: "", vue: P().vue, objets: reprise });
      courant += 1;
    } else if (act === "retirer") {
      if (schema.phases.length < 2) return;
      schema.phases.splice(courant, 1);
      courant = Math.max(0, courant - 1);
    } else if (act === "avant" || act === "apres") {
      const j = act === "avant" ? courant - 1 : courant + 1;
      if (j < 0 || j >= schema.phases.length) return;
      [schema.phases[courant], schema.phases[j]] = [schema.phases[j], schema.phases[courant]];
      courant = j;
    } else return;
    sel = [];
    commettre(avant);
  });

  let avantNom = null;
  phasesEl.addEventListener("input", (e) => {
    if (e.target.name !== "nom-phase") return;
    if (!avantNom) avantNom = clone(schema);
    P().nom = e.target.value;
    peindrePhases();
    onChange && onChange(sortie());
  });
  phasesEl.addEventListener("change", (e) => {
    if (e.target.name !== "nom-phase" || !avantNom) return;
    const a = avantNom;
    avantNom = null;
    P().nom = P().nom.trim();
    commettre(a);
  });

  /* ── Histoire ──────────────────────────────────────────────── */

  function commettre(avant) {
    passe.push(avant);
    if (passe.length > 100) passe.shift();
    futur.length = 0;
    rendre();
    onChange && onChange(sortie());
  }

  function annuler() {
    if (!passe.length) return;
    futur.push(clone(schema));
    schema = passe.pop();
    courant = Math.min(courant, schema.phases.length - 1);
    sel = [];
    rendre();
    onChange && onChange(sortie());
  }

  function retablir() {
    if (!futur.length) return;
    passe.push(clone(schema));
    schema = futur.pop();
    courant = Math.min(courant, schema.phases.length - 1);
    sel = [];
    rendre();
    onChange && onChange(sortie());
  }

  /* ── Géométrie écran → glace ───────────────────────────────── */

  function point(e) {
    const m = svg.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return {
      x: arrondi(borne(p.x, 0, LARGEUR)),
      y: arrondi(borne(p.y, 0, HAUTEUR)),
    };
  }

  // un point de l'écran dans les coordonnées de la glace, sans borne
  function versGlace(cx, cy) {
    const r = svg.getBoundingClientRect();
    return { x: vueZoom.x + ((cx - r.left) / (r.width || 1)) * vueZoom.w, y: vueZoom.y + ((cy - r.top) / (r.height || 1)) * vueZoom.h };
  }

  function idSous(e) {
    const g = e.target.closest && e.target.closest(".obj[data-id]");
    return g ? g.dataset.id : null;
  }

  /* ── Zoom ──────────────────────────────────────────────────── */

  /* Zoomer en gardant sous le doigt (ou la souris) le point de glace
     qui y était : c'est ce qui rend le zoom prévisible. */
  function zoomerAutour(z, p, cx, cy) {
    const r = svg.getBoundingClientRect();
    const V = cadreZoom(P().vue, z);
    const fx = (cx - r.left) / (r.width || 1);
    const fy = (cy - r.top) / (r.height || 1);
    vueZoom = cadreZoom(P().vue, z, p.x - fx * V.w, p.y - fy * V.h);
    appliquerCadre();
  }

  function zoomerDe(facteur, cx, cy) {
    const r = svg.getBoundingClientRect();
    if (cx === undefined) {
      cx = r.left + r.width / 2;
      cy = r.top + r.height / 2;
    }
    zoomerAutour(vueZoom.z * facteur, versGlace(cx, cy), cx, cy);
  }

  zoomEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.zoom === "plus") zoomerDe(1.5);
    else if (b.dataset.zoom === "moins") zoomerDe(1 / 1.5);
    else {
      vueZoom = cadreZoom(P().vue, 1);
      appliquerCadre();
    }
  });

  // Ctrl+molette — c'est aussi ce qu'envoie le pincement d'un pavé
  // tactile. La molette seule fait défiler la page, comme partout.
  svg.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      zoomerDe(Math.exp(-e.deltaY * 0.01), e.clientX, e.clientY);
    },
    { passive: false },
  );

  /* ── Gestes ────────────────────────────────────────────────── */

  function poser(pt) {
    const base = { id: nouvelId("o"), x: pt.x, y: pt.y };
    let o;
    switch (outil) {
      case "jX":
      case "jO":
      case "jF":
      case "jD":
      case "jG":
      case "jC":
        o = { ...base, t: "joueur", forme: outil[1], label: "", couleur };
        break;
      case "cerceau":
        o = { ...base, t: "cerceau", couleur: couleur === "noir" ? "bleu" : couleur };
        break;
      case "passeur":
        o = { ...base, t: "passeur", angle: 0, couleur };
        break;
      // le boudin de la fédération est bleu : c'est ainsi qu'on le
      // reconnaît sur un schéma, comme le plot est orange
      case "separateur":
        o = { ...base, t: "separateur", angle: 0, couleur: couleur === "noir" ? "bleu" : couleur };
        break;
      case "fantome":
        o = { ...base, t: "fantome", couleur };
        break;
      case "palet":
        o = { ...base, t: "palet" };
        break;
      case "cone":
        o = { ...base, t: "cone", couleur: couleur === "noir" ? "orange" : couleur };
        break;
      case "cage":
        o = { ...base, t: "cage", sens: "gauche" };
        break;
      case "texte":
        o = { ...base, t: "texte", texte: "Texte", taille: "moyen", couleur };
        break;
      default:
        return;
    }
    const avant = clone(schema);
    P().objets.push(o);
    sel = [o.id];
    commettre(avant);
    if (o.t === "texte") {
      const inp = propsEl.querySelector('input[name="texte"]');
      if (inp) {
        inp.focus();
        inp.select();
      }
    }
  }

  /* Un second doigt arrive : ce que le premier avait commencé n'était
     pas un geste de dessin. On le défait sans laisser de trace. */
  function abandonnerGeste() {
    if (trace) {
      trace.el.remove();
      trace = null;
    }
    if (glisse) {
      if (glisse.bouge) schema = glisse.avant;
      glisse = null;
      rendre();
    }
    if (lasso) {
      lasso.el.remove();
      lasso = null;
    }
    appui = null;
    pano = null;
  }

  function commencerPince() {
    const [a, b] = [...pointeurs.values()];
    const cx = (a.x + b.x) / 2;
    const cy = (a.y + b.y) / 2;
    pince = { d0: Math.hypot(a.x - b.x, a.y - b.y) || 1, z0: vueZoom.z, p0: versGlace(cx, cy) };
    apresPince = true;
  }

  const SVGNS = "http://www.w3.org/2000/svg";

  svg.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0 && e.button !== 1) return;
    e.preventDefault();
    pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      svg.setPointerCapture(e.pointerId);
    } catch {}
    if (pointeurs.size === 2) {
      abandonnerGeste();
      commencerPince();
      return;
    }
    if (pointeurs.size > 2 || apresPince) return;
    // déplacer la vue : Espace + glisser, ou le bouton du milieu
    if (espace || e.button === 1) {
      pano = { cx: e.clientX, cy: e.clientY, x: vueZoom.x, y: vueZoom.y };
      return;
    }
    const pt = point(e);
    if (outil.startsWith("l:")) {
      trace = { style: outil.slice(2), pts: [pt], el: null };
      trace.el = document.createElementNS(SVGNS, "path");
      trace.el.setAttribute("class", "en-cours");
      trace.el.setAttribute("fill", "none");
      trace.el.setAttribute("stroke", COULEURS[couleur]);
      trace.el.setAttribute("stroke-width", "2");
      trace.el.setAttribute("stroke-linecap", "round");
      trace.el.setAttribute("stroke-linejoin", "round");
      trace.el.setAttribute("stroke-dasharray", "4 3");
      svg.appendChild(trace.el);
      return;
    }
    if (outil === "sel") {
      const id = idSous(e);
      const ajout = e.shiftKey || e.ctrlKey || e.metaKey;
      if (id) {
        if (ajout) {
          // Maj+clic : prendre ou rendre cet objet, sans toucher aux autres
          sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
          if (!sel.includes(id)) {
            rendre();
            return;
          }
        } else if (!sel.includes(id)) sel = [id];
        glisse = { ids: [...sel], depart: pt, avant: clone(schema), bouge: false };
        rendre();
      } else {
        // dans le vide : un lasso
        lasso = { depart: pt, fin: pt, ajout, base: ajout ? [...sel] : [], el: document.createElementNS(SVGNS, "rect") };
        lasso.el.setAttribute("class", "lasso");
        lasso.el.setAttribute("x", pt.x);
        lasso.el.setAttribute("y", pt.y);
        svg.appendChild(lasso.el);
      }
      return;
    }
    // poser attend le relâcher : un pincement ne doit rien poser
    appui = { pt, cx: e.clientX, cy: e.clientY };
  });

  svg.addEventListener("pointermove", (e) => {
    if (!pointeurs.has(e.pointerId)) return;
    pointeurs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pince && pointeurs.size >= 2) {
      const [a, b] = [...pointeurs.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomerAutour(pince.z0 * (d / pince.d0), pince.p0, (a.x + b.x) / 2, (a.y + b.y) / 2);
      return;
    }
    if (pano) {
      const r = svg.getBoundingClientRect();
      vueZoom = cadreZoom(P().vue, vueZoom.z, pano.x - ((e.clientX - pano.cx) / r.width) * vueZoom.w, pano.y - ((e.clientY - pano.cy) / r.height) * vueZoom.h);
      appliquerCadre();
      return;
    }
    if (appui && Math.hypot(e.clientX - appui.cx, e.clientY - appui.cy) > 12) appui = null;
    if (trace) {
      const pt = point(e);
      const d = trace.pts[trace.pts.length - 1];
      if (Math.hypot(pt.x - d.x, pt.y - d.y) < 1.5) return;
      trace.pts.push(pt);
      trace.el.setAttribute("d", "M" + trace.pts.map((p) => `${p.x},${p.y}`).join(" L"));
      return;
    }
    if (lasso) {
      const pt = point(e);
      lasso.fin = pt;
      lasso.el.setAttribute("x", Math.min(pt.x, lasso.depart.x));
      lasso.el.setAttribute("y", Math.min(pt.y, lasso.depart.y));
      lasso.el.setAttribute("width", Math.abs(pt.x - lasso.depart.x));
      lasso.el.setAttribute("height", Math.abs(pt.y - lasso.depart.y));
      return;
    }
    if (glisse) {
      const pt = point(e);
      let dx = pt.x - glisse.depart.x;
      let dy = pt.y - glisse.depart.y;
      if (!glisse.bouge && Math.hypot(dx, dy) < 1) return;
      glisse.bouge = true;
      const origines = glisse.avant.phases[courant].objets.filter((o) => glisse.ids.includes(o.id));
      ({ dx, dy } = bornerDeplacement(origines, dx, dy));
      for (const orig of origines) {
        const i = P().objets.findIndex((o) => o.id === orig.id);
        if (i < 0) continue;
        P().objets[i] = deplacerObjet(orig, dx, dy);
        repeindreObjet(P().objets[i]);
      }
    }
  });

  function finir(e) {
    pointeurs.delete(e.pointerId);
    if (pince || apresPince) {
      if (pointeurs.size < 2) pince = null;
      if (pointeurs.size === 0) apresPince = false;
      return;
    }
    if (pano) {
      pano = null;
      return;
    }
    if (appui) {
      const a = appui;
      appui = null;
      if (e.type === "pointerup") poser(a.pt);
      return;
    }
    if (trace) {
      trace.el.remove();
      const pts = simplifier(trace.pts, 3);
      const t = trace;
      trace = null;
      if (pts.length >= 2 && longueur(pts) >= 8) {
        const avant = clone(schema);
        const o = { id: nouvelId("o"), t: "trait", style: t.style, pts, couleur };
        P().objets.push(o);
        sel = [o.id];
        commettre(avant);
      }
      return;
    }
    if (lasso) {
      const l = lasso;
      lasso = null;
      l.el.remove();
      const r = { x1: l.depart.x, y1: l.depart.y, x2: l.fin.x, y2: l.fin.y };
      const petit = Math.abs(r.x2 - r.x1) < 3 && Math.abs(r.y2 - r.y1) < 3;
      // un clic dans le vide désélectionne ; un lasso prend ce qu'il entoure
      const pris = petit ? [] : P().objets.filter((o) => dansRectangle(o, r)).map((o) => o.id);
      sel = l.ajout ? [...new Set([...l.base, ...pris])] : pris;
      rendre();
      return;
    }
    if (glisse) {
      const g = glisse;
      glisse = null;
      if (g.bouge) commettre(g.avant);
      else rendre();
    }
  }
  svg.addEventListener("pointerup", finir);
  svg.addEventListener("pointercancel", finir);

  /* ── Groupe : dupliquer, copier, coller, disposer ──────────── */

  function dupliquer() {
    const pris = objetsSel();
    if (!pris.length) return;
    const avant = clone(schema);
    const neufs = copies(pris, 12);
    P().objets.push(...neufs);
    sel = neufs.map((o) => o.id);
    commettre(avant);
  }

  function copier() {
    const pris = objetsSel();
    if (!pris.length) return false;
    pressePapier = clone(pris);
    collages = 0;
    return true;
  }

  function coller() {
    if (!pressePapier || !pressePapier.length) return;
    collages += 1;
    const avant = clone(schema);
    const neufs = copies(pressePapier, 12 * collages);
    P().objets.push(...neufs);
    sel = neufs.map((o) => o.id);
    outil = "sel";
    commettre(avant);
  }

  function disposer(fn) {
    const avant = clone(schema);
    P().objets = fn(P().objets);
    commettre(avant);
  }

  /* Les flèches poussent la sélection d'une demi-unité (Maj : de dix).
     Une rafale de flèches ne fait qu'un pas dans l'historique. */
  function pousser(dx, dy) {
    const pris = objetsSel();
    if (!pris.length) return;
    ({ dx, dy } = bornerDeplacement(pris, dx, dy));
    const maintenant = Date.now();
    const avant = clone(schema);
    P().objets = P().objets.map((o) => (sel.includes(o.id) ? deplacerObjet(o, dx, dy) : o));
    if (maintenant - dernierePousse > 800) commettre(avant);
    else {
      rendre();
      onChange && onChange(sortie());
    }
    dernierePousse = maintenant;
  }

  /* ── Barre d'outils ────────────────────────────────────────── */

  function surOutil(e) {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.outil) {
      outil = b.dataset.outil;
      if (outil !== "sel") sel = [];
      rendre();
      return;
    }
    if (b.dataset.couleur) {
      couleur = b.dataset.couleur;
      const pris = objetsSel().filter(coloriable);
      if (pris.length) {
        const avant = clone(schema);
        for (const o of pris) o.couleur = couleur;
        commettre(avant);
      } else peindreOutils();
      return;
    }
    if (b.dataset.act === "legende") {
      const l = conteneur.querySelector("[data-legende]");
      l.hidden = !l.hidden;
      const bouton = outilsEl.querySelector('[data-act="legende"]');
      bouton.classList.toggle("actif", !l.hidden);
      bouton.setAttribute("aria-pressed", String(!l.hidden));
      bouton.querySelector(".mot").textContent = l.hidden ? "Légende" : "Masquer la légende";
      Storage.ecrire("legende_editeur", !l.hidden);
      return;
    }
    if (b.dataset.act === "annuler") annuler();
    else if (b.dataset.act === "retablir") retablir();
    else if (b.dataset.act === "effacer") {
      if (!P().objets.length) return;
      // pas de confirmation : l'éditeur a sa propre pile d'annulation,
      // et « Annuler » (Ctrl+Z) ramène le schéma intact.
      const avant = clone(schema);
      P().objets = [];
      sel = [];
      commettre(avant);
    }
  }
  outilsEl.addEventListener("click", surOutil);
  railEl.addEventListener("click", surOutil);

  conteneur.querySelector(".legende-fermer").addEventListener("click", () => outilsEl.querySelector('[data-act="legende"]').click());

  vueEl.addEventListener("change", () => {
    const avant = clone(schema);
    P().vue = vueEl.value;
    vueZoom = cadreZoom(P().vue, 1);
    commettre(avant);
  });

  /* ── Propriétés de la sélection ────────────────────────────── */

  propsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || !sel.length) return;
    const act = b.dataset.act;
    if (act === "supprimer") return supprimerSelection();
    if (act === "dupliquer") return dupliquer();
    if (act === "aligner-ligne") return disposer((obj) => aligner(obj, sel, "ligne"));
    if (act === "aligner-colonne") return disposer((obj) => aligner(obj, sel, "colonne"));
    if (act === "repartir") return disposer((obj) => repartir(obj, sel));
    if (b.dataset.prop) {
      const avant = clone(schema);
      const cibles = b.dataset.prop === "couleur" ? objetsSel().filter(coloriable) : [objetSel()].filter(Boolean);
      for (const o of cibles) o[b.dataset.prop] = b.dataset.val;
      if (b.dataset.prop === "couleur") couleur = b.dataset.val;
      commettre(avant);
    }
  });

  let avantSaisie = null;
  propsEl.addEventListener("input", (e) => {
    const o = objetSel();
    const c = e.target;
    if (!o || !c.name) return;
    if (!avantSaisie) avantSaisie = clone(schema);
    o[c.name] = c.value;
    repeindreObjet(o);
    if (c.tagName === "SELECT") {
      commettre(avantSaisie);
      avantSaisie = null;
    }
  });
  propsEl.addEventListener("change", () => {
    if (avantSaisie) {
      const a = avantSaisie;
      avantSaisie = null;
      commettre(a);
    }
  });

  function supprimerSelection() {
    if (!sel.length) return;
    const avant = clone(schema);
    P().objets = P().objets.filter((x) => !sel.includes(x.id));
    sel = [];
    commettre(avant);
  }

  /* ── Clavier ───────────────────────────────────────────────── */

  // les raccourcis qui ont un sens ailleurs dans la page (Ctrl+A,
  // Ctrl+C, les flèches qui font défiler) ne sont pris que si le
  // dernier geste a eu lieu dans l'éditeur
  function surAppui(e) {
    ici = conteneur.contains(e.target);
  }
  document.addEventListener("pointerdown", surAppui, true);

  function surTouche(e) {
    const t = e.target;
    // Espace ne sert au déplacement de la vue que si rien n'a le focus
    // — sur un bouton de la barre, Espace doit rester « appuyer »
    const libre = !t || t === document.body || t === svg;
    if (e.key === " " && !e.repeat) espace = libre && ici;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
    if (!document.body.contains(conteneur)) return;
    const mod = e.ctrlKey || e.metaKey;
    const k = e.key.toLowerCase();
    if (mod && k === "z") {
      e.preventDefault();
      e.shiftKey ? retablir() : annuler();
    } else if (mod && k === "y") {
      e.preventDefault();
      retablir();
    } else if (e.key === "Delete" || e.key === "Backspace") {
      if (sel.length) {
        e.preventDefault();
        supprimerSelection();
      }
    } else if (e.key === "Escape") {
      outil = "sel";
      sel = [];
      rendre();
    } else if (!ici) {
      return;
    } else if (e.key === " " && libre) {
      e.preventDefault(); // pas de défilement pendant Espace+glisser
    } else if (mod && k === "a") {
      e.preventDefault();
      outil = "sel";
      sel = P().objets.map((o) => o.id);
      rendre();
    } else if (mod && k === "d") {
      e.preventDefault();
      dupliquer();
    } else if (mod && k === "c") {
      if (copier()) e.preventDefault();
    } else if (mod && k === "x") {
      if (copier()) {
        e.preventDefault();
        supprimerSelection();
      }
    } else if (mod && k === "v") {
      if (pressePapier) {
        e.preventDefault();
        coller();
      }
    } else if (e.key === "PageDown" || e.key === "PageUp") {
      if (schema.phases.length > 1) {
        e.preventDefault();
        allerPhase(courant + (e.key === "PageDown" ? 1 : -1));
      }
    } else if (sel.length && e.key.startsWith("Arrow")) {
      e.preventDefault();
      const pas = e.shiftKey ? 10 : 0.5;
      const d = { ArrowLeft: [-pas, 0], ArrowRight: [pas, 0], ArrowUp: [0, -pas], ArrowDown: [0, pas] }[e.key];
      if (d) pousser(d[0], d[1]);
    }
  }
  function surRelache(e) {
    if (e.key === " ") espace = false;
  }
  document.addEventListener("keydown", surTouche);
  document.addEventListener("keyup", surRelache);

  rendre();

  return {
    schema: () => sortie(),
    detruire() {
      document.removeEventListener("keydown", surTouche);
      document.removeEventListener("keyup", surRelache);
      document.removeEventListener("pointerdown", surAppui, true);
    },
  };
}
