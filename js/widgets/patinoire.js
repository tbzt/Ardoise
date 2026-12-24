/* Patinoire — dessine la glace et ce qu'on pose dessus.
   Unité : le décimètre. Une patinoire IIHF fait 60 × 30 m, donc
   600 × 300. Les objets d'un schéma sont stockés dans ce repère,
   quelle que soit la vue (entière ou demi-glace) ; une vue n'est
   qu'un cadrage.

   Le module ne connaît ni le DOM interactif ni le Store : il rend
   une chaîne SVG à partir d'un schéma. L'éditeur, les vignettes et
   l'impression s'en servent tous — un seul dessin, trois usages. */

export const VUES = {
  entiere: { x: 0, y: 0, w: 600, h: 300, libelle: "Patinoire entière" },
  moitie: { x: 0, y: 0, w: 310, h: 300, libelle: "Demi-patinoire" },
  // hors glace : le même repère, sans lignes ni bandes
  sol: { x: 0, y: 0, w: 600, h: 300, libelle: "Hors glace" },
  demi_sol: { x: 0, y: 0, w: 310, h: 300, libelle: "Hors glace, petit espace" },
};

/* Une vue presque carrée, ou deux fois plus large que haute : tout ce
   que les vignettes ont besoin de savoir. */
export function formatDeVue(vue) {
  return vue === "moitie" || vue === "demi_sol" ? "moitie" : "entiere";
}

export const COULEURS = {
  noir: "#1b1f24",
  rouge: "#c62828",
  bleu: "#1565c0",
  vert: "#2e7d32",
  orange: "#ef6c00",
};

/* Les symboles suivent la légende usuelle des schémas de hockey : X et
   O pour les joueurs, F pour les avants, D pour les défenseurs, G le
   gardien, C l'entraîneur. */
export const FORMES = {
  X: "Joueur (X)",
  O: "Joueur (O)",
  F: "Avant (F)",
  D: "Défenseur (D)",
  G: "Gardien",
  C: "Entraîneur",
};

export const STYLES_TRAIT = {
  patin: "Patiner en avant sans palet",
  conduite: "Patiner en avant avec palet",
  arriere: "Patiner en arrière sans palet",
  arriere_palet: "Patiner en arrière avec palet",
  freinage: "Patiner et freiner",
  glisse: "Glisser sur deux patins",
  acceleration: "Accélérer",
  pivot: "Pivoter",
  passe: "Passer",
  echange: "Échange de passes",
  tir: "Tirer",
  depose: "Abandonner le palet sur place",
  libre: "Trait libre",
};

/* Les objets qu'on pose, avec leur nom dans la légende. */
export const OBJETS = {
  palet: "Palet",
  cone: "Plot",
  cerceau: "Cerceau, cercle à la bombe",
  passeur: "Passeur caoutchouc",
  separateur: "Séparateur de glace (boudin)",
  fantome: "Triangle / faux joueur",
  cage: "Cage mobile",
  texte: "Texte",
};

const GLACE = "#f6fafc";
const BANDE = "#3a4a58";
const ROUGE = "#d23c3c";
const BLEU = "#2b62c4";

let compteurSvg = 0;

/* ── La glace ─────────────────────────────────────────────────── */

function fond(vue) {
  if (vue === "sol" || vue === "demi_sol") return `<rect x="0" y="0" width="600" height="300" fill="${GLACE}"/>`;
  const cercle = (cx, cy, c) =>
    `<circle cx="${cx}" cy="${cy}" r="45" fill="none" stroke="${c}" stroke-width="1.5"/>` +
    `<circle cx="${cx}" cy="${cy}" r="3" fill="${c}"/>`;
  const point = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="3" fill="${ROUGE}"/>`;
  return [
    `<rect x="1.5" y="1.5" width="597" height="297" rx="85" fill="${GLACE}" stroke="${BANDE}" stroke-width="3"/>`,
    // lignes de but (4 m des bandes) — elles s'arrêtent dans l'arrondi
    `<line x1="40" y1="13" x2="40" y2="287" stroke="${ROUGE}" stroke-width="1.5"/>`,
    `<line x1="560" y1="13" x2="560" y2="287" stroke="${ROUGE}" stroke-width="1.5"/>`,
    // lignes bleues et ligne centrale
    `<rect x="227" y="1.5" width="4" height="297" fill="${BLEU}"/>`,
    `<rect x="369" y="1.5" width="4" height="297" fill="${BLEU}"/>`,
    `<rect x="298" y="1.5" width="4" height="297" fill="${ROUGE}"/>`,
    // cercles
    cercle(300, 150, BLEU),
    cercle(100, 80, ROUGE),
    cercle(100, 220, ROUGE),
    cercle(500, 80, ROUGE),
    cercle(500, 220, ROUGE),
    point(244, 80),
    point(244, 220),
    point(356, 80),
    point(356, 220),
    // zones de but
    `<path d="M40,132 A18,18 0 0 1 40,168 Z" fill="#cfe3f7" stroke="${ROUGE}" stroke-width="1.2"/>`,
    `<path d="M560,168 A18,18 0 0 1 560,132 Z" fill="#cfe3f7" stroke="${ROUGE}" stroke-width="1.2"/>`,
    // cages
    `<rect x="28" y="141" width="12" height="18" fill="#e9eef2" stroke="${ROUGE}" stroke-width="1.5"/>`,
    `<rect x="560" y="141" width="12" height="18" fill="#e9eef2" stroke="${ROUGE}" stroke-width="1.5"/>`,
  ].join("");
}

/* ── Géométrie des traits ─────────────────────────────────────── */

function lisser(pts) {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M${pts[0].x},${pts[0].y}`;
  if (pts.length === 2) return `M${pts[0].x},${pts[0].y} L${pts[1].x},${pts[1].y}`;
  let d = `M${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C${r(c1x)},${r(c1y)} ${r(c2x)},${r(c2y)} ${p2.x},${p2.y}`;
  }
  return d;
}
const r = (n) => Math.round(n * 10) / 10;

/* Rééchantillonne une polyligne tous les `pas` décimètres. */
function reechantillonner(pts, pas) {
  if (pts.length < 2) return pts.slice();
  const out = [{ ...pts[0] }];
  let reste = pas;
  for (let i = 0; i < pts.length - 1; i++) {
    let a = pts[i];
    const b = pts[i + 1];
    let seg = Math.hypot(b.x - a.x, b.y - a.y);
    while (seg >= reste) {
      const t = reste / seg;
      a = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
      out.push(a);
      seg -= reste;
      reste = pas;
    }
    reste -= seg;
  }
  const fin = pts[pts.length - 1];
  const dern = out[out.length - 1];
  if (Math.hypot(fin.x - dern.x, fin.y - dern.y) > pas / 3) out.push({ ...fin });
  else out[out.length - 1] = { ...fin };
  return out;
}

function longueurDe(pts) {
  let l = 0;
  for (let i = 1; i < pts.length; i++) l += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  return l;
}

/* Le point à la distance `d` le long de la polyligne, et sa tangente. */
function pointA(pts, d) {
  let reste = d;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const seg = Math.hypot(b.x - a.x, b.y - a.y) || 1e-9;
    if (reste <= seg) {
      const t = reste / seg;
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, tx: (b.x - a.x) / seg, ty: (b.y - a.y) / seg };
    }
    reste -= seg;
  }
  const a = pts[pts.length - 2];
  const b = pts[pts.length - 1];
  const seg = Math.hypot(b.x - a.x, b.y - a.y) || 1e-9;
  return { x: b.x, y: b.y, tx: (b.x - a.x) / seg, ty: (b.y - a.y) / seg };
}

/* Des boucles le long du chemin (une cycloïde allongée) : la marche
   arrière avec palet, dessinée comme une suite de « e » cursifs. */
function boucles(pts, pas = 11, rayon = 3.2) {
  const L = longueurDe(pts);
  if (L < 6) return lisser(pts);
  const n = Math.max(1, Math.round(L / pas));
  const pasReel = L / n;
  const N = Math.max(12, Math.round(L / 1.2));
  const out = [];
  for (let i = 0; i <= N; i++) {
    const d = (L * i) / N;
    const q = pointA(pts, d);
    const a = (2 * Math.PI * d) / pasReel;
    const along = -rayon * 1.6 * Math.sin(a);
    const perp = rayon * (Math.cos(a) - 1);
    out.push(`${r(q.x + q.tx * along - q.ty * perp)},${r(q.y + q.ty * along + q.tx * perp)}`);
  }
  const fin = pts[pts.length - 1];
  out[out.length - 1] = `${fin.x},${fin.y}`;
  return "M" + out.join(" L");
}

/* De petites barres en travers du chemin : l'accélération. */
function hachures(pts, pas = 5, demi = 3.2) {
  const L = longueurDe(pts);
  let d = "";
  for (let x = pas; x < L - 6; x += pas) {
    const q = pointA(pts, x);
    d += `M${r(q.x - q.ty * demi)},${r(q.y + q.tx * demi)} L${r(q.x + q.ty * demi)},${r(q.y - q.tx * demi)} `;
  }
  return d;
}

/* Une ondulation le long du chemin : la conduite de palet. */
function vague(pts, pas = 8, amp = 3.5) {
  const ech = reechantillonner(pts, pas);
  if (ech.length < 3) return lisser(pts);
  const out = [ech[0]];
  for (let i = 1; i < ech.length - 1; i++) {
    const p = ech[i - 1];
    const q = ech[i + 1];
    const dx = q.x - p.x;
    const dy = q.y - p.y;
    const n = Math.hypot(dx, dy) || 1;
    const s = i % 2 ? amp : -amp;
    out.push({ x: r(ech[i].x - (dy / n) * s), y: r(ech[i].y + (dx / n) * s) });
  }
  out.push(ech[ech.length - 1]);
  return lisser(out);
}

/* Une suite de petits arcs : la marche arrière (poussées en C). */
function arcs(pts, pas = 9) {
  const ech = reechantillonner(pts, pas);
  if (ech.length < 2) return lisser(pts);
  let d = `M${ech[0].x},${ech[0].y}`;
  for (let i = 1; i < ech.length; i++) {
    const rayon = Math.hypot(ech[i].x - ech[i - 1].x, ech[i].y - ech[i - 1].y) / 2;
    d += ` A${r(rayon)},${r(rayon)} 0 0 1 ${r(ech[i].x)},${r(ech[i].y)}`;
  }
  return d;
}

/* ── Les objets ───────────────────────────────────────────────── */

function couleurDe(o) {
  return COULEURS[o.couleur] || COULEURS.noir;
}

function joueur(o, uid, inter) {
  const c = couleurDe(o);
  const halo = !inter ? "" : `<circle class="halo" r="15" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  let corps;
  switch (o.forme) {
    case "G":
      corps =
        `<circle r="8.5" fill="#fff" stroke="${c}" stroke-width="2.2"/>` +
        `<text y="0.5" font-size="11" font-weight="700" fill="${c}" text-anchor="middle" dominant-baseline="central">G</text>`;
      break;
    case "C":
      corps =
        `<circle r="8.5" fill="#fff" stroke="${c}" stroke-width="2.2"/>` +
        `<text y="0.5" font-size="11" font-weight="800" fill="${c}" text-anchor="middle" dominant-baseline="central">C</text>`;
      break;
    case "F":
      corps = `<circle r="7" fill="${c}" stroke="#fff" stroke-width="1.5"/>`;
      break;
    case "D":
      corps = `<path d="M0,-8.5 L8.5,6.5 L-8.5,6.5 Z" fill="${c}" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>`;
      break;
    case "O":
      corps = `<circle r="7.5" fill="#fff" fill-opacity="0.85" stroke="${c}" stroke-width="3"/>`;
      break;
    default:
      corps =
        `<path d="M-6.5,-6.5 L6.5,6.5 M-6.5,6.5 L6.5,-6.5" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` +
        `<path d="M-6.5,-6.5 L6.5,6.5 M-6.5,6.5 L6.5,-6.5" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  }
  const etiquette = o.label
    ? `<text x="9" y="-7" font-size="8.5" font-weight="700" fill="${c}" paint-order="stroke" stroke="#fff" stroke-width="2.5" stroke-linejoin="round">${esc(o.label)}</text>`
    : "";
  return `<g class="obj obj-joueur" data-id="${o.id}" transform="translate(${o.x},${o.y})"><circle r="12" fill="transparent"/>${halo}${corps}${etiquette}</g>`;
}

function palet(o, inter) {
  const halo = inter ? `<circle r="8" fill="transparent"/><circle class="halo" r="9" fill="none" stroke="#1b1f24" stroke-width="1.5" stroke-dasharray="3 3"/>` : "";
  return `<g class="obj obj-palet" data-id="${o.id}" transform="translate(${o.x},${o.y})">${halo}<circle r="3.5" fill="#1b1f24"/></g>`;
}

function cone(o, inter) {
  const c = o.couleur ? couleurDe(o) : COULEURS.orange;
  const halo = inter ? `<circle r="10" fill="transparent"/><circle class="halo" r="11" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>` : "";
  return `<g class="obj obj-cone" data-id="${o.id}" transform="translate(${o.x},${o.y})">${halo}<path d="M0,-7 L6,5 L-6,5 Z" fill="${c}" stroke="#fff" stroke-width="1"/></g>`;
}

/* Une cage mobile, pour les matchs en travers ou les cages décalées.
   `sens` dit vers où elle s'ouvre : gauche, droite, haut, bas. */
const ROTATIONS = { gauche: 0, droite: 180, haut: 90, bas: 270 };
function cage(o, inter) {
  const rot = ROTATIONS[o.sens] ?? 0;
  const halo = inter ? `<rect x="-10" y="-13" width="20" height="26" fill="transparent"/><rect class="halo" x="-10" y="-13" width="20" height="26" fill="none" stroke="${ROUGE}" stroke-width="1.5" stroke-dasharray="3 3"/>` : "";
  return `<g class="obj obj-cage" data-id="${o.id}" transform="translate(${o.x},${o.y}) rotate(${rot})">${halo}<path d="M0,-9 L-12,-9 L-12,9 L0,9" fill="#e9eef2" stroke="${ROUGE}" stroke-width="1.8" stroke-linejoin="round"/><line x1="0" y1="-9" x2="0" y2="9" stroke="${ROUGE}" stroke-width="2.4"/></g>`;
}

function cerceau(o, inter) {
  const c = o.couleur ? couleurDe(o) : COULEURS.bleu;
  const halo = inter ? `<circle r="10" fill="transparent"/><circle class="halo" r="11" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>` : "";
  return `<g class="obj obj-cerceau" data-id="${o.id}" transform="translate(${o.x},${o.y})">${halo}<circle r="6" fill="none" stroke="${c}" stroke-width="2.2"/></g>`;
}

/* Le passeur caoutchouc : une barre contre laquelle on se fait une passe. */
function passeur(o, inter) {
  const c = o.couleur ? couleurDe(o) : COULEURS.noir;
  const angle = Number(o.angle) || 0;
  const halo = inter ? `<rect x="-17" y="-8" width="34" height="16" fill="transparent"/><rect class="halo" x="-17" y="-8" width="34" height="16" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>` : "";
  return `<g class="obj obj-passeur" data-id="${o.id}" transform="translate(${o.x},${o.y}) rotate(${angle})">${halo}<rect x="-15" y="-2.5" width="30" height="5" rx="1" fill="${c}"/></g>`;
}

/* Le séparateur de glace — le gros boudin de mousse qu'on pose pour
   couper la patinoire en travers, ou pour border un atelier. Personne
   ne sait comment ça s'appelle : les coachs disent « boudin », les
   catalogues « séparateur » ou « bande souple ». La légende donne les
   deux, comme elle le fait déjà pour « Cerceau, cercle à la bombe ».

   Deux fois plus long que le passeur caoutchouc, et creux plutôt que
   plein : de loin, sur un schéma, il faut voir tout de suite que l'un
   renvoie le palet et que l'autre ferme un couloir. Les traits de
   refend rappellent que c'est fait de sections qu'on aboute. */
function separateur(o, inter) {
  const c = o.couleur ? couleurDe(o) : COULEURS.bleu;
  const angle = Number(o.angle) || 0;
  const halo = inter
    ? `<rect x="-32" y="-9" width="64" height="18" fill="transparent"/><rect class="halo" x="-32" y="-9" width="64" height="18" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>`
    : "";
  const refend = [-10, 10].map((x) => `<line x1="${x}" y1="-3" x2="${x}" y2="3" stroke="${c}" stroke-width="1.4"/>`).join("");
  return (
    `<g class="obj obj-separateur" data-id="${o.id}" transform="translate(${o.x},${o.y}) rotate(${angle})">${halo}` +
    `<rect x="-30" y="-4" width="60" height="8" rx="4" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="2"/>${refend}</g>`
  );
}

/* Le faux joueur : un triangle et une crosse, l'obstacle qui a une forme. */
function fantome(o, inter) {
  const c = o.couleur ? couleurDe(o) : COULEURS.noir;
  const halo = inter ? `<circle r="13" fill="transparent"/><circle class="halo" r="14" fill="none" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 3"/>` : "";
  return `<g class="obj obj-fantome" data-id="${o.id}" transform="translate(${o.x},${o.y})">${halo}<path d="M0,-9 L8,7 L-8,7 Z" fill="none" stroke="${c}" stroke-width="2"/><line x1="5" y1="-1" x2="16" y2="8" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/></g>`;
}

function texte(o, inter) {
  const c = couleurDe(o);
  const taille = o.taille === "grand" ? 15 : o.taille === "petit" ? 9 : 11.5;
  const lignes = String(o.texte || "").split("\n");
  const spans = lignes
    .map((l, i) => `<tspan x="0" dy="${i === 0 ? 0 : taille * 1.2}">${esc(l) || " "}</tspan>`)
    .join("");
  const larg = Math.max(...lignes.map((l) => l.length), 2) * taille * 0.55;
  const haut = lignes.length * taille * 1.2;
  return `<g class="obj obj-texte" data-id="${o.id}" transform="translate(${o.x},${o.y})">${inter ? `<rect x="-4" y="${-taille}" width="${r(larg + 8)}" height="${r(haut + 6)}" fill="transparent"/><rect class="halo" x="-4" y="${-taille}" width="${r(larg + 8)}" height="${r(haut + 6)}" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 3"/>` : ""}<text font-size="${taille}" font-weight="600" fill="${c}" paint-order="stroke" stroke="#fff" stroke-width="3" stroke-linejoin="round" dominant-baseline="middle">${spans}</text></g>`;
}

function trait(o, uid, inter) {
  const c = couleurDe(o);
  const pts = o.pts || [];
  if (pts.length < 2) return "";
  const fleche = `marker-end="url(#fl-${uid}-${o.couleur || "noir"})"`;
  let d, corps;
  const fin = pointA(pts, longueurDe(pts));
  const bout = (k) => ({ x: r(fin.x + fin.tx * k), y: r(fin.y + fin.ty * k) });
  const barre = (k, demi) => {
    const p = bout(k);
    return `<line x1="${r(p.x - fin.ty * demi)}" y1="${r(p.y + fin.tx * demi)}" x2="${r(p.x + fin.ty * demi)}" y2="${r(p.y - fin.tx * demi)}" stroke="${c}" stroke-width="2.2" stroke-linecap="round"/>`;
  };
  switch (o.style) {
    case "conduite":
      d = vague(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>`;
      break;
    case "arriere_palet":
      d = boucles(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>`;
      break;
    case "freinage":
      d = lisser(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>` + barre(5, 5) + barre(8.5, 5);
      break;
    case "glisse":
      d = lisser(pts);
      corps =
        `<path d="${d}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="butt" stroke-linejoin="round"/>` +
        `<path d="${d}" fill="none" stroke="${GLACE}" stroke-width="2" stroke-linecap="butt" stroke-linejoin="round"/>`;
      break;
    case "acceleration":
      d = lisser(pts);
      corps =
        `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>` +
        `<path d="${hachures(pts)}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`;
      break;
    case "pivot": {
      d = lisser(pts);
      const p = bout(-5);
      corps =
        `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>` +
        `<circle cx="${p.x}" cy="${p.y}" r="4.5" fill="${GLACE}" stroke="${c}" stroke-width="2"/>`;
      break;
    }
    case "depose": {
      d = lisser(pts);
      const p = bout(-10);
      corps =
        `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>` +
        `<circle cx="${p.x}" cy="${p.y}" r="2.8" fill="#1b1f24"/>` +
        barre(-5.5, 5);
      break;
    }
    case "echange":
      d = lisser(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="8 6" stroke-linecap="round" marker-start="url(#fl-${uid}-${o.couleur || "noir"})" ${fleche}/>`;
      break;
    case "passe":
      d = lisser(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-dasharray="8 6" stroke-linecap="round" ${fleche}/>`;
      break;
    case "tir":
      d = lisser(pts);
      corps =
        `<path d="${d}" fill="none" stroke="${c}" stroke-width="5.5" stroke-linecap="butt" stroke-linejoin="round" ${fleche}/>` +
        `<path d="${d}" fill="none" stroke="${GLACE}" stroke-width="2" stroke-linecap="butt" stroke-linejoin="round"/>`;
      break;
    case "arriere":
      d = vague(pts, 14, 5.5);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>`;
      break;
    case "libre":
      d = lisser(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
      break;
    default: // patin
      d = lisser(pts);
      corps = `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${fleche}/>`;
  }
  const guide = inter ? lisser(pts) : "";
  const halo = inter ? `<path class="hit" d="${guide}" fill="none" stroke="transparent" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path class="halo" d="${guide}" fill="none" stroke="${c}" stroke-opacity="0.35" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>` : "";
  return `<g class="obj obj-trait" data-id="${o.id}">${halo}${corps}</g>`;
}

/* `inter` : en mode interactif (l'éditeur), chaque objet porte une
   zone de saisie transparente et un halo de sélection. Partout ailleurs
   (vignettes, impression, image PDF), on ne rend que le dessin — le
   SVG est plus léger, et il reste juste même sans la feuille de style. */
export function objet(o, uid, inter = false) {
  switch (o.t) {
    case "joueur":
      return joueur(o, uid, inter);
    case "palet":
      return palet(o, inter);
    case "cone":
      return cone(o, inter);
    case "cage":
      return cage(o, inter);
    case "cerceau":
      return cerceau(o, inter);
    case "passeur":
      return passeur(o, inter);
    case "separateur":
      return separateur(o, inter);
    case "fantome":
      return fantome(o, inter);
    case "texte":
      return texte(o, inter);
    case "trait":
      return trait(o, uid, inter);
    default:
      return "";
  }
}

function defs(uid) {
  return (
    "<defs>" +
    Object.entries(COULEURS)
      .map(
        ([nom, c]) =>
          `<marker id="fl-${uid}-${nom}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 Z" fill="${c}"/></marker>`,
      )
      .join("") +
    "</defs>"
  );
}

/* ── Le cadrage d'une vignette ─────────────────────────────────

   Un exercice joué dans un coin, montré en patinoire entière dans une
   vignette de 230 px, devient trois points et un trait : la glace
   occupe tout le cadre, l'exercice un dixième. La vignette se cadre
   donc sur ce qui est posé — avec de la marge, pour garder les lignes
   de la glace qui disent où l'on est — au format du cadre qui la
   reçoit. Seule la vignette : la fiche, l'éditeur, l'impression et les
   PDF gardent la patinoire entière, qui est la référence.

   Renvoie { x, y, w, h } dans le repère de la patinoire, ou null quand
   recadrer ne gagnerait presque rien (schéma vide, ou étalé partout). */
const ENCOMBREMENT = { separateur: 32, passeur: 16, cage: 13, joueur: 10, fantome: 10 };

/* L'emprise de ce qui est posé, dans le repère de la patinoire, ou null. */
function emprise(objets) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  const prendre = (x, y, rx, ry = rx) => {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    x0 = Math.min(x0, x - rx);
    y0 = Math.min(y0, y - ry);
    x1 = Math.max(x1, x + rx);
    y1 = Math.max(y1, y + ry);
  };
  for (const o of objets) {
    if (o.t === "trait") for (const p of o.pts || []) prendre(p.x, p.y, 6);
    else if (o.t === "texte") {
      const lignes = String(o.texte || o.label || "").split("\n");
      const taille = o.taille === "grand" ? 15 : o.taille === "petit" ? 9 : 11.5;
      const larg = Math.max(...lignes.map((l) => l.length), 2) * taille * 0.55;
      prendre(o.x, o.y, 0);
      prendre(o.x + larg, o.y + lignes.length * taille * 1.2 - taille, 0);
      prendre(o.x, o.y - taille, 0);
    } else prendre(o.x, o.y, ENCOMBREMENT[o.t] || 8);
  }
  return Number.isFinite(x0) ? { x0, y0, x1, y1 } : null;
}

/* Une demi-patinoire montre 310 unités de large ; une consigne écrite
   près de la ligne rouge en dépasse souvent, et se lisait coupée au
   milieu d'un mot. Cette vue s'élargit juste assez pour la contenir.
   Rien ne change pour une patinoire entière, ni pour une demi dont
   tout tient dans le cadre. */
export function vueContenant(schema) {
  const base = VUES[schema?.vue] || VUES.entiere;
  const e = emprise((schema && schema.objets) || []);
  if (!e || e.x1 + 8 <= base.x + base.w) return null;
  const w = Math.min(600 - base.x, Math.ceil(e.x1 + 12 - base.x));
  // la glace s'arrête à 600 : au-delà, il n'y a rien à élargir
  return w > base.w ? { x: base.x, y: base.y, w, h: base.h } : null;
}

/* La vue où LIRE un schéma en entier — fiche, impression, PDF : celle
   de sa patinoire, élargie si une consigne dépasse, et la même pour
   toutes les phases dessinées sur la même (calculée sur leur réunion),
   pour qu'elles se comparent. null : la vue ordinaire suffit. */
export function vueDeLecture(schema, i = 0) {
  return vueContenant(reunion(schema, i));
}

/* Ce qui est posé dans toutes les phases qui partagent la vue de la
   phase i. Une phase sur demi-glace ne se compare pas à une phase sur
   la glace entière : chacune garde son cadre. */
export function reunion(schema, i = 0) {
  const { vue } = schemaDePhase(schema, i);
  const objets = phasesDe(schema).flatMap((p, k) => (schemaDePhase(schema, k).vue === vue ? p.objets : []));
  return { vue, objets };
}

export function cadrage(schema, format = 8 / 5) {
  const objets = (schema && schema.objets) || [];
  if (!objets.length) return null;
  const e = emprise(objets);
  if (!e) return null;
  const { x0, y0, x1, y1 } = e;
  const marge = 24;
  const bw = x1 - x0 + 2 * marge;
  const bh = y1 - y0 + 2 * marge;
  // jamais plus serré que 180 × 112 : en dessous, les joueurs
  // deviennent énormes et la glace n'est plus reconnaissable
  let w = Math.max(bw, bh * format, 180);
  let h = w / format;
  if (h > 300) {
    h = 300;
    w = h * format;
  }
  if (w > 600) return null;
  // le gain doit valoir la peine : moins d'un tiers de surface en moins,
  // on garde la glace entière
  if (w * h > 600 * 300 * 0.66) return null;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const x = Math.min(Math.max(0, cx - w / 2), 600 - w);
  const y = Math.min(Math.max(0, cy - h / 2), 300 - h);
  const arr = (n) => Math.round(n * 10) / 10;
  return { x: arr(x), y: arr(y), w: arr(w), h: arr(h) };
}

/* ── L'assemblage ─────────────────────────────────────────────── */

/* Rend un schéma complet. `opts.classe` habille le <svg>, `opts.uid`
   force l'identifiant des marqueurs (l'éditeur en garde un stable). */
export function svg(schema, opts = {}) {
  // `opts.cadre` : un cadrage calculé par cadrage(), pour les vignettes
  const vue = opts.cadre || VUES[schema?.vue] || VUES.entiere;
  const uid = opts.uid || `p${++compteurSvg}`;
  const objets = (schema?.objets || []).map((o) => objet(o, uid)).join("");
  return (
    `<svg class="patinoire ${opts.classe || ""}" viewBox="${vue.x} ${vue.y} ${vue.w} ${vue.h}" xmlns="http://www.w3.org/2000/svg" data-uid="${uid}" role="img" aria-label="Schéma d'exercice" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif"${opts.taille ? ` width="${opts.taille.w}" height="${opts.taille.h}"` : ""}>` +
    defs(uid) +
    `<g class="glace">${fond(schema?.vue)}</g>` +
    `<g class="objets">${objets}</g>` +
    `</svg>`
  );
}

/* Le contenu seul (sans la balise <svg>), pour que l'éditeur
   rafraîchisse sans recréer l'élément. */
export function contenu(schema, uid, fantomes = []) {
  return (
    defs(uid) +
    `<g class="glace">${fond(schema?.vue)}</g>` +
    // la phase précédente, en filigrane, pour poser la suivante juste
    (fantomes.length ? `<g class="fantomes" opacity="0.28" pointer-events="none">${fantomes.map((o) => objet(o, uid)).join("")}</g>` : "") +
    `<g class="objets">${(schema.objets || []).map((o) => objet(o, uid, true)).join("")}</g>`
  );
}

/* ── Les phases ──────────────────────────────────────────────────
   Un exercice se dessine souvent en plusieurs temps : la mise en
   place, la première rotation, la sortie de zone. La PREMIÈRE phase
   reste `schema.objets` — tout ce qui lisait un schéma (vignettes,
   cadrage, aperçus, anciennes sauvegardes) continue de lire la mise
   en place sans rien savoir des suivantes. Les suivantes vivent dans
   `schema.suite`, qui n'existe que s'il y en a : un schéma d'une
   seule phase est écrit exactement comme avant, et la synchro ne
   réécrit pas le catalogue. Une phase peut avoir sa propre `vue` :
   elle ne la porte que si ce n'est pas celle du schéma. */
export function phasesDe(schema) {
  const s = schema || {};
  const premiere = { nom: typeof s.nomPhase === "string" ? s.nomPhase : "", objets: Array.isArray(s.objets) ? s.objets : [] };
  const suite = (Array.isArray(s.suite) ? s.suite : [])
    .filter((p) => p && typeof p === "object")
    .map((p) => ({ nom: typeof p.nom === "string" ? p.nom : "", objets: Array.isArray(p.objets) ? p.objets : [], ...(p.vue ? { vue: p.vue } : {}) }));
  const phases = [premiere, ...suite];
  // un schéma réduit aux étapes jouées (core/etapes.js) garde leurs numéros
  if (s.numeros) phases.forEach((p, i) => (p.n = s.numeros[i]));
  return phases;
}

export function avecPhases(schema, phases) {
  const s = { ...(schema || {}) };
  delete s.suite;
  delete s.nomPhase;
  const liste = phases && phases.length ? phases : [{ nom: "", objets: [] }];
  s.objets = liste[0].objets || [];
  if (liste[0].vue) s.vue = liste[0].vue;
  if (liste.length > 1) {
    if (liste[0].nom) s.nomPhase = liste[0].nom;
    s.suite = liste.slice(1).map((p) => ({ ...(p.nom ? { nom: p.nom } : {}), ...(p.vue && p.vue !== s.vue ? { vue: p.vue } : {}), objets: p.objets || [] }));
  }
  return s;
}

/* Le schéma d'UNE phase, dans la forme que lisent svg() et les
   moteurs d'impression. */
export function schemaDePhase(schema, i) {
  const p = phasesDe(schema)[i] || phasesDe(schema)[0];
  return { vue: p.vue || schema?.vue, objets: p.objets };
}

export function libellePhase(p, i) {
  const n = p.n || i + 1;
  return p.nom ? `${n} · ${p.nom}` : `Phase ${n}`;
}

export function viewBox(vue) {
  const v = VUES[vue] || VUES.entiere;
  return `${v.x} ${v.y} ${v.w} ${v.h}`;
}

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* La légende : chaque symbole en vignette, avec son nom. Servie à
   l'éditeur, à la feuille imprimée et à l'aperçu, pour que quelqu'un
   qui n'a jamais vu l'appli sache lire un schéma. */
export function legende() {
  const uid = "lg";
  const mini = (contenu, w = 64, h = 20) =>
    `<svg class="legende-svg" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" aria-hidden="true">${defs(uid)}${contenu}</svg>`;
  const trait = (style) => mini(objet({ id: "l", t: "trait", style, couleur: "noir", pts: [{ x: 4, y: 10 }, { x: 56, y: 10 }] }, uid));
  const centre = (o) => mini(`<g transform="translate(14,10)">${objet({ id: "l", ...o }, uid).replace(/transform="translate\([^)]*\)/, 'transform="translate(0,0)')}</g>`, 28, 20);
  const symboles = [];
  for (const [forme, nom] of Object.entries(FORMES)) symboles.push({ nom, svg: centre({ t: "joueur", forme, x: 0, y: 0, couleur: "noir" }) });
  symboles.push({ nom: OBJETS.palet, svg: centre({ t: "palet", x: 0, y: 0 }) });
  symboles.push({ nom: OBJETS.cone, svg: centre({ t: "cone", x: 0, y: 0 }) });
  symboles.push({ nom: OBJETS.cerceau, svg: centre({ t: "cerceau", x: 0, y: 0 }) });
  symboles.push({ nom: OBJETS.passeur, svg: centre({ t: "passeur", x: 0, y: 0, angle: 0 }) });
  // soixante décimètres de long : il lui faut la vignette large
  symboles.push({
    nom: OBJETS.separateur,
    svg: mini(
      `<g transform="translate(32,10)">${objet({ id: "l", t: "separateur", x: 0, y: 0, angle: 0, couleur: "bleu" }, uid).replace(/transform="translate\([^)]*\)/, 'transform="translate(0,0)')}</g>`,
      64,
      20,
    ),
  });
  symboles.push({ nom: OBJETS.fantome, svg: centre({ t: "fantome", x: 0, y: 0 }) });
  symboles.push({ nom: OBJETS.cage, svg: centre({ t: "cage", x: 0, y: 0, sens: "droite" }) });
  const traits = Object.entries(STYLES_TRAIT)
    .filter(([k]) => k !== "libre")
    .map(([k, nom]) => ({ nom, svg: trait(k) }));
  return { symboles, traits };
}
