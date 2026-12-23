/* Écrit ../schema.json à partir du lexique : une seule source pour les listes fermées. */
import fs from "node:fs";
import { THEMES, ESPACES, ARTICLES, PAR, SOURCES } from "./lib.mjs";
const T = { type: "string", minLength: 1 }, N = (min = 0) => ({ type: "integer", minimum: min }), nul = (t) => ({ anyOf: [t, { type: "null" }] });
const O = (properties, facultatifs = []) => ({ type: "object", additionalProperties: false, required: Object.keys(properties).filter((k) => !facultatifs.includes(k)), properties });
const L = (items, minItems = 0) => ({ type: "array", items, minItems });
const fiche = O({
  id: { type: "string", pattern: "^(evo|ex|cat)_[a-z0-9_]+$" }, nom: T, type: { enum: ["evolutif", "exercice"] },
  categorie: { enum: Object.keys(THEMES) }, theme: { enum: [...new Set(Object.values(THEMES).flat())] },
  niveau: O({ de: { enum: [1, 2, 3] }, a: { enum: [1, 2, 3] } }),
  effectif: O({ min: N(), ideal: N(), max: N(), gardiens: N(), gardien_facultatif: { type: "boolean" } }),
  espace: { enum: ESPACES }, duree: N(1), rythme: nul(O({ effort_s: N(1), repos_s: N(1), series: N(1) })),
  materiel: L(O({ article: { enum: ARTICLES }, quantite: N(1), par: { enum: PAR } })),
  objectif: T, organisation: T,
  etapes: L(O({ n: N(1), nom: T, minutes: N(1), consigne: T, passage: nul(T), schema: O({ vue: { enum: ["moitie", "entiere"] }, objets: L({ type: "object", required: ["id", "t"] }, 1), repris_de: T }, ["repris_de"]) }), 1),
  points_cles: { ...L(T, 3), maxItems: 4 }, erreurs: L(O({ constat: T, correction: T }), 1),
  plus_simple: T, plus_dur: T, securite: nul(T), techniques: L(T), critere_reussite: nul(T),
  provenance: O({ origine: { enum: ["inspire", "ardoise"] }, sources: L(O({ code: { enum: SOURCES }, reperes: T })) }),
  remplace: L({ type: "string", pattern: "^cat_" }),
});
const seance = O({ id: T, titre: T, objectif: T, notes: { type: "string" }, duree: N(1), blocs: L(O({ exerciceId: nul(T), etapes: L(N(1)), duree: N(1), note: { type: "string" } }), 1) });
fs.writeFileSync(new URL("../schema.json", import.meta.url), JSON.stringify({ $schema: "https://json-schema.org/draft/2020-12/schema", title: "Base d'exercices Ardoise v2", ...O({ format: { const: "ardoise-exercices" }, version: { const: 2 }, lexique: { type: "object" }, exercices: L(fiche, 1), seances: L(seance) }) }, null, 1) + "\n");
