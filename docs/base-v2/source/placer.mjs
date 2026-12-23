/* Place les légendes d'un schéma : si l'une déborde, recouvre un symbole, une autre légende
   ou un tracé, elle est repliée et déplacée au plus près. Les symboles ne bougent jamais. */
const H = { petit: 9, moyen: 11.5, grand: 15 };
const LARG = 0.56;
export function boiteTexte(o, x = o.x, y = o.y, texte = o.texte) {
  const li = texte.split("\n"), h = H[o.taille] || 11.5;
  return [x - 1, y - h * 0.6, x + Math.max(...li.map((l) => l.length)) * h * LARG, y + (li.length - 1) * h * 1.25 + h * 0.6];
}
export function boiteSymbole(o) {
  if (o.t === "joueur") return [o.x - 9, o.y - (o.label ? 14 : 9), o.x + (o.label ? 14 + o.label.length * 3 : 9), o.y + 9];
  if (o.t === "cone") return [o.x - 5, o.y - 6, o.x + 5, o.y + 5];
  if (o.t === "palet") return [o.x - 3, o.y - 3, o.x + 3, o.y + 3];
  if (o.t === "cage") return [o.x - 9, o.y - 13, o.x + 9, o.y + 13];
  return null;
}
const touche = (A, B) => A[0] < B[2] && B[0] < A[2] && A[1] < B[3] && B[1] < A[3];
const replierLigne = (t, n) => { const l = [""]; for (const m of t.replaceAll("\n", " ").replace(/ ([:;!?»])/g, "\u00a0$1").replace(/« /g, "«\u00a0").split(" ")) { if (l.at(-1) && (l.at(-1) + " " + m).length > n) l.push(m); else l[l.length - 1] += (l.at(-1) ? " " : "") + m; } return l.join("\n"); };
/* Un retour à la ligne suivi d'une nouvelle phrase (majuscule, chiffre, « mot : ») est conservé. */
const replier = (t, n) => t.split(/\n(?=[A-ZÀ-Ý0-9«]|[^\n:]{1,14} : )/).map((l) => replierLigne(l, n)).join("\n");
function points(s) {
  const p = [];
  for (const o of s.objets) if (o.t === "trait") for (let i = 1; i < o.pts.length; i++) {
    const a = o.pts[i - 1], b = o.pts[i], n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 4));
    for (let k = 0; k <= n; k++) p.push([a.x + ((b.x - a.x) * k) / n, a.y + ((b.y - a.y) * k) / n]);
  }
  return p;
}
const cadre = (s) => (s.vue === "moitie" ? [6, 8, 308, 294] : [6, 8, 594, 294]);
export function cout(s, i, B, pts = points(s)) {
  const c = cadre(s); let v = 0;
  if (B[0] < c[0] - 3 || B[1] < c[1] - 5 || B[2] > c[2] + 3 || B[3] > c[3] + 3) v += 1000;
  s.objets.forEach((o, j) => { if (j === i) return; const b = o.t === "texte" ? boiteTexte(o) : boiteSymbole(o); if (b && touche(B, b)) v += 300; });
  if (touche(B, [36, 134, 72, 166]) || (s.vue === "entiere" && touche(B, [534, 134, 566, 166]))) v += 300;
  for (const [x, y] of pts) if (x > B[0] && x < B[2] && y > B[1] && y < B[3]) v += 12;
  return v;
}
export function placer(s) {
  const pts = points(s);
  s.objets.forEach((o, i) => {
    if (o.t !== "texte") return;
    let best = { x: o.x, y: o.y, texte: o.texte, c: cout(s, i, boiteTexte(o), pts) };
    if (best.c < 40) return;
    const n = o.texte.length, formes = [...new Set([o.texte, ...[16, 20, 24, 28, 34, 42].filter((k) => k < n + 6).map((k) => replier(o.texte, k))])];
    const X = s.vue === "moitie" ? 308 : 594;
    for (const t of formes) for (let x = 8; x < X; x += 6) for (let y = 12; y < 292; y += 5) {
      const B = boiteTexte(o, x, y, t);
      if (B[2] > X + 3 || B[3] > 297) continue;
      const c = cout(s, i, B, pts) + Math.hypot(x - o.x, y - o.y) * 0.35 + (t === o.texte ? 0 : 3) + t.split("\n").length;
      if (c < best.c) best = { x, y, texte: t, c };
    }
    o.x = best.x; o.y = best.y; o.texte = best.texte;
  });
  return s;
}
