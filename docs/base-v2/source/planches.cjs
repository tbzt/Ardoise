/* Rend chaque étape de ../base.json avec le vrai dessin de l'appli, en planches PNG.
   node planches.cjs <dossier de sortie> [id…] */
const { chromium } = require("playwright"); const http = require("http"), fs = require("fs"), path = require("path");
const R = path.resolve(__dirname, "../../.."), [, , out, ...ids] = process.argv;
const T = { js: "text/javascript", css: "text/css", json: "application/json" };
(async () => {
  const s = http.createServer((q, r) => { if (q.url === "/v") { r.writeHead(200, { "content-type": "text/html" }); return r.end("<body></body>"); }
    fs.readFile(path.join(R, decodeURIComponent(q.url)), (e, d) => { r.writeHead(e ? 404 : 200, { "content-type": T[q.url.split(".").pop()] || "application/octet-stream" }); r.end(d); }); }).listen(0);
  const base = JSON.parse(fs.readFileSync(path.join(R, "docs/base-v2/base.json"))).exercices.filter((f) => !ids.length || ids.includes(f.id));
  const et = base.flatMap((f) => f.etapes.map((e) => ({ t: `${f.id} ${e.n}. ${e.nom}`, s: e.schema })));
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 1590, height: 800 } });
  fs.mkdirSync(out, { recursive: true });
  for (const vue of ["moitie", "entiere"]) {
    const l = et.filter((e) => e.s.vue === vue), n = vue === "moitie" ? 20 : 12, col = vue === "moitie" ? 5 : 3;
    for (let i = 0; i * n < l.length; i++) {
      await pg.goto(`http://localhost:${s.address().port}/v`);
      await pg.evaluate(async ({ l, col }) => {
        const p = await import("/js/widgets/patinoire.js");
        document.body.innerHTML = `<div id=g style="display:grid;gap:8px;font:12px sans-serif;grid-template-columns:repeat(${col},1fr)"></div>`;
        for (const e of l) { const d = document.createElement("div"); d.innerHTML = `<b>${e.t}</b>` + p.svg(e.s); d.querySelector("svg").style.cssText = "width:100%;height:auto;display:block"; g.append(d); }
      }, { l: l.slice(i * n, i * n + n), col });
      await pg.screenshot({ path: path.join(out, `${vue}-${String(i + 1).padStart(2, "0")}.png`), fullPage: true });
    }
  }
  await b.close(); s.close();
})();
