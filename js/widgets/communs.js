/* Ce que plusieurs écrans partagent : la pastille de catégorie, le
   filtre de bibliothèque (recherche + catégories), les vignettes. */
import { esc, statut, telechargerBlob, slug, sansAccents, formaterDuree } from "../core/dom.js";
import { seanceEnPdf, carteDePoche, ficheAtelier } from "./feuillepdf.js";
import { CATEGORIES, NIVEAUX } from "../data/catalogue.js";
import { FORMES_TRAVAIL, fiche } from "../data/referentiel.js";
import { svg, cadrage, phasesDe, schemaDePhase, libellePhase, vueDeLecture, formatDeVue } from "./patinoire.js";
import { Store, estPause } from "../core/store.js";
import { blocPourSeance } from "../core/progression.js";
import { exerciceDuBloc, libelleEtapes } from "../core/etapes.js";
import { formaterCourt } from "../core/analyse.js";

/* LA PASTILLE — le seul élément coloré de l'interface. Elle porte le
   système de couleurs qui sert aussi de trait de marge au déroulé, de
   frise et de tête de rayon : une couleur, un sens, partout le même. */
export function pastille(categorie) {
  const c = CATEGORIES[categorie] || { libelle: categorie, couleur: "#888" };
  return `<span class="pastille" style="--c:${c.couleur}">${esc(c.libelle)}</span>`;
}

/* LA MENTION — un état se lit, il ne se décore pas.

   Il y avait six espèces de petites étiquettes (.chip coloré,
   .etiquette encadrée, .indice, .marqueur, .compte en pastille,
   .note-*), toutes de tailles et de traitements différents pour des
   métiers différents, et une carte de séance en affichait jusqu'à
   huit. Il en reste deux : la pastille ci-dessus, et ceci — du texte.

   Le TON ne sert qu'à ce qui appelle un geste. Une mention qui ne
   demande rien reste grise : c'est ce silence-là qui rend lisibles
   les deux ou trois qui parlent. Mettre un ton partout revient à
   n'en mettre nulle part. */
export function mention(texte, ton = "") {
  if (texte === "" || texte === null || texte === undefined) return "";
  return `<span class="mention${ton ? ` ${ton}` : ""}">${esc(texte)}</span>`;
}

export function libelleNiveau(n) {
  return NIVEAUX[n] || n || "";
}

/* La vignette annonce son format par une classe. C'est ce qui permet au
   navigateur de lui réserver sa place sans rendre le schéma : sans
   cela, les cartes hors champ se déplient en arrivant et la page
   s'allonge sous le pouce pendant qu'on descend. */
/* Un schéma tel qu'on le LIT (fiche, feuille imprimée) : une image
   s'il n'a qu'une phase, sinon la suite des phases, numérotées et
   nommées, dans l'ordre où elles se jouent. */
export function schemaLu(schema) {
  const phases = phasesDe(schema);
  // une demi-patinoire dont la consigne dépasse s'élargit pour la
  // contenir : 50 exercices du catalogue se lisaient coupés
  const image = (i) => {
    const cadre = vueDeLecture(schema, i);
    const une = schemaDePhase(schema, i);
    const boite = cadre
      ? `<div class="vignette" style="aspect-ratio:${cadre.w} / ${cadre.h}">`
      : `<div class="vignette vignette-${formatDeVue(une.vue)}">`;
    return `${boite}${svg(une, { cadre })}</div>`;
  };
  if (phases.length < 2) return image(0);
  return `<ol class="phases-lues">${phases
    .map((p, i) => `<li><figure>${image(i)}<figcaption>${esc(libellePhase(p, i))}</figcaption></figure></li>`)
    .join("")}</ol>`;
}

export function nombrePhases(schema) {
  return phasesDe(schema).length;
}

/* Une vignette montre la mise en place (la phase 1). Si l'exercice
   se joue en plusieurs temps, elle le dit dans son coin : sans cela,
   rien ne distinguait un exercice en trois phases d'un exercice
   statique avant de l'ouvrir. */
function marquePhases(schema) {
  const n = nombrePhases(schema);
  return n > 1 ? `<span class="vignette-phases" title="Cet exercice se dessine en ${n} phases">${n} phases</span>` : "";
}

export function vignette(schema, { recadrer = false } = {}) {
  if (recadrer) {
    // la planche et la colonne de Préparer : un cadre fixe en 8:5, et le
    // schéma cadré sur ce qui est posé (voir cadrage() dans patinoire.js)
    const cadre = cadrage(schema, 8 / 5);
    return `<div class="vignette vignette-cadree${cadre ? " recadree" : ""}">${svg(schema, { classe: "mini", cadre })}${marquePhases(schema)}</div>`;
  }
  return `<div class="vignette vignette-${formatDeVue(schema && schema.vue)}">${svg(schema, { classe: "mini" })}${marquePhases(schema)}</div>`;
}

/* Les filtres étaient neuf pastilles colorées. La couleur d'une
   catégorie dit « cet exercice est un exercice de tir » ; elle n'a rien
   à dire sur le MEUBLE qui sert à filtrer. Ce sont donc des mots, et la
   couleur reste à l'exercice. */
export function barreFiltres(filtre) {
  return `
    <div class="filtres">
      <input type="search" name="q" placeholder="Chercher un exercice…" value="${esc(filtre.q)}" aria-label="Recherche">
      <div class="jeu" role="group" aria-label="Catégories">
        <button type="button" class="${filtre.categorie ? "" : "actif"}" data-cat="">Toutes</button>
        ${Object.entries(CATEGORIES)
          .map(([k, c]) => `<button type="button" class="${filtre.categorie === k ? "actif" : ""}" data-cat="${k}">${esc(c.libelle)}</button>`)
          .join("")}
      </div>
    </div>`;
}

/* La recherche pardonne deux choses, parce qu'un coach fait les deux :
   il tape sans accent (« echauffement »), et il tape des mots dans
   l'ordre qui lui vient (« tir revers » pour « Réception en revers et
   tir »). Tous les mots doivent être présents, chacun où il veut. */
/* Le matériel est un texte libre (« 20 palets », « Aucun. », « 4
   plots »). On le filtre par ce qu'on N'A PAS ce soir — c'est la vraie
   question au bord de la glace : « je n'ai pas de plots, qu'est-ce que
   je peux faire ? ». */
export const MATERIEL = {
  aucun: { libelle: "Sans matériel", ok: (m) => !m || /^aucun/.test(m) },
  "sans-palet": { libelle: "Sans palet", ok: (m) => !/palet/.test(m) },
  "sans-plot": { libelle: "Sans plots", ok: (m) => !/plot|cone|cône/.test(m) },
  "sans-chasuble": { libelle: "Sans chasubles", ok: (m) => !/chasuble/.test(m) },
  "sans-cage": { libelle: "Sans cages", ok: (m) => !/cage/.test(m) },
};
export const DUREES_MAX = [5, 6, 8, 10];

export function filtrer(exercices, filtre) {
  const mots = sansAccents(filtre.q || "")
    .split(/\s+/)
    .filter(Boolean);
  const materiel = MATERIEL[filtre.materiel];
  return exercices
    .filter((e) => !filtre.categorie || e.categorie === filtre.categorie)
    // « débutant » garde les exercices « tous niveaux » : ils le sont aussi
    .filter((e) => !filtre.niveau || e.niveau === filtre.niveau || e.niveau === "tous")
    .filter((e) => !filtre.dureeMax || (Number(e.duree) || 0) <= Number(filtre.dureeMax))
    .filter((e) => !materiel || materiel.ok(sansAccents(e.materiel || "").trim()))
    .filter((e) => !filtre.technique || (e.techniques || []).includes(filtre.technique))
    .filter((e) => !filtre.forme || e.forme === filtre.forme)
    .filter((e) => !filtre.collection || (e.collections || []).includes(filtre.collection))
    .filter((e) => {
      if (!mots.length) return true;
      const meule = sansAccents(
        [e.nom, e.objectif, e.description, e.materiel, e.variantes, (e.points_cles || []).join(" "), (e.corrections || []).join(" ")].join(" "),
      );
      return mots.every((m) => meule.includes(m));
    });
}

/* Ordre d'affichage : par catégorie (dans l'ordre du catalogue), puis
   par nom. Un coach cherche « un exercice de tir », pas un exercice
   modifié mardi. */
export function trier(exercices) {
  const rang = Object.keys(CATEGORIES);
  return exercices.slice().sort((a, b) => {
    const ra = rang.indexOf(a.categorie);
    const rb = rang.indexOf(b.categorie);
    if (ra !== rb) return (ra < 0 ? 99 : ra) - (rb < 0 ? 99 : rb);
    return (a.nom || "").localeCompare(b.nom || "", "fr");
  });
}

/* Fabrique et télécharge la feuille de séance en PDF. Le bouton est
   désactivé pendant la fabrication : sur un téléphone, rendre dix
   schémas prend une ou deux secondes. */
export async function exporterPdf(se, bouton) {
  const libelle = bouton ? bouton.textContent : "";
  if (bouton) {
    bouton.disabled = true;
    bouton.textContent = "Fabrication…";
  }
  try {
    const blob = await seanceEnPdf(se);
    telechargerBlob(`seance-${slug(se.titre) || se.id}${se.date ? `-${se.date}` : ""}.pdf`, blob);
    statut("PDF téléchargé.");
  } catch (e) {
    console.error(e);
    statut(`Le PDF n'a pas pu être fabriqué : ${e.message}`, { duree: 6000 });
  } finally {
    if (bouton) {
      bouton.disabled = false;
      bouton.textContent = libelle;
    }
  }
}

/* La carte de poche : une page, gros caractères, sans schéma. */
export async function exporterCarte(se, bouton) {
  const libelle = bouton ? bouton.textContent : "";
  if (bouton) {
    bouton.disabled = true;
    bouton.textContent = "Fabrication…";
  }
  try {
    const blob = await carteDePoche(se);
    telechargerBlob(`carte-${slug(se.titre) || se.id}${se.date ? `-${se.date}` : ""}.pdf`, blob);
    statut("Carte de poche téléchargée.");
  } catch (e) {
    console.error(e);
    statut(`La carte n'a pas pu être fabriquée : ${e.message}`, { duree: 6000 });
  } finally {
    if (bouton) {
      bouton.disabled = false;
      bouton.textContent = libelle;
    }
  }
}

/* Ce qu'un exercice doit à ses fiches techniques : les codes, et, repliés,
   les points clés et corrections de chaque fiche. */
export function blocTechnique(ex, { ouvert = false } = {}) {
  const codes = (ex.techniques || []).map(fiche).filter(Boolean);
  const forme = ex.forme && FORMES_TRAVAIL[ex.forme];
  if (!codes.length && !forme && !(ex.corrections && ex.corrections.length)) return "";
  return `
    <div class="technique-bloc">
      ${forme ? `<p class="mini-titre">Forme de travail</p><p class="forme-travail">${esc(forme)}</p>` : ""}
      ${ex.corrections && ex.corrections.length ? `<p class="mini-titre">Corrections</p>${listeCorrections(ex.corrections)}` : ""}
      ${codes
        .map(
          (fi) => `<details class="fiche-technique" ${ouvert ? "open" : ""}><summary>${esc(fi.nom)} <small>fiche technique</small></summary>
            ${fi.points.length ? `<p class="mini-titre">Points clés</p><ul>${fi.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
            ${fi.corrections.length ? `<p class="mini-titre">Corrections</p><ul class="corrections">${fi.corrections.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
          </details>`,
        )
        .join("")}
    </div>`;
}

/* Une correction s'écrit « erreur → correction ». Toute la ligne en
   rouge se lisait comme une alerte et fatiguait l'œil : la croix dit
   l'erreur, le texte reste à l'encre. */
export function listeCorrections(liste) {
  return `<ul class="corrections">${liste.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>`;
}

export function codesTechniques(ex) {
  return (ex.techniques || []).map(fiche).filter(Boolean);
}

/* La fiche atelier d'un exercice, pour celui qui tient l'atelier. */
export async function exporterFicheAtelier(ex, bouton, opts = {}) {
  const libelle = bouton ? bouton.textContent : "";
  if (bouton) {
    bouton.disabled = true;
    bouton.textContent = "Fabrication…";
  }
  try {
    const blob = await ficheAtelier(ex, opts);
    telechargerBlob(`atelier-${slug(ex.nom) || ex.id}.pdf`, blob);
    statut("Fiche atelier téléchargée.");
  } catch (e) {
    console.error(e);
    statut(`La fiche n'a pas pu être fabriquée : ${e.message}`, { duree: 6000 });
  } finally {
    if (bouton) {
      bouton.disabled = false;
      bouton.textContent = libelle;
    }
  }
}

/* « À revoir, et dans aucune séance à venir » : le geste qui comble
   ce manque est de le remettre au programme, pas d'aller consulter
   une fiche de groupe. Partagé par l'accueil et la page d'un groupe. */
/* Un « à revoir » se LISAIT ; il se traite au même endroit : le
   remettre à la prochaine séance du groupe (devant le retour au calme),
   ou dire qu'il y est déjà. La page du groupe et la fin du bilan
   portent le même geste. */
export function gesteRevoir(r, prochaine) {
  if (!r.exerciceId || !Store.exercices.get(r.exerciceId) || !prochaine) return "";
  if ((prochaine.blocs || []).some((b) => b.exerciceId && Store.exercices.idActuel(b.exerciceId) === r.exerciceId))
    return `<span class="geste">${mention(`au programme du ${formaterCourt(prochaine.date)}`, "bien")}</span>`;
  return `<span class="geste"><button type="button" class="lien" data-act="reprendre" data-seance="${prochaine.id}" data-exercice="${r.exerciceId}">Le mettre au ${esc(formaterCourt(prochaine.date) || "prochain")}</button></span>`;
}

export function mettreAuProgramme(seanceId, exerciceId) {
  const se = Store.seances.get(seanceId);
  const ex = Store.exercices.get(exerciceId);
  if (!se || !ex) return;
  // il reprend à l'étape où le groupe a buté, pas au début
  const bloc = blocPourSeance(ex, se);
  const etapes = libelleEtapes(ex, exerciceDuBloc(bloc).etapes);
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
  statut(`« ${ex.nom} » ajouté à la séance du ${formaterCourt(se.date)}${etapes ? ` (${etapes})` : ""}, ${ou}.${depasse}`, {
    annuler: () => {
      se.blocs = se.blocs.filter((b) => b.id !== bloc.id);
      Store.seances.sauver(se);
    },
  });
}
