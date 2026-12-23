/* Dialogue — une boîte modale native, pour choisir dans une liste.
   Renvoie une promesse : l'identifiant choisi, ou null si on referme.

   `texte` est facultatif : une phrase posée sous le titre, pour les
   choix qui ont besoin d'être expliqués avant d'être faits. Sans lui,
   l'explication se réfugiait dans le `detail` d'une option — c'est-à-
   dire à l'endroit où on ne la lit qu'après avoir déjà choisi.

   `annuler` renomme la sortie, et la retire si on la passe vide : une
   boîte qui ne fait qu'informer n'a rien à annuler, et le mot y pose
   une question qui n'existe pas. Échap referme de toute façon. */
import { esc, formaterDuree } from "../core/dom.js";
import { svg } from "./patinoire.js";
import { CATEGORIES, NIVEAUX } from "../data/catalogue.js";
import { blocTechnique } from "./communs.js";

export function choisir({ titre, texte = "", options, vide = "Rien à proposer.", annuler = "Annuler" }) {
  return new Promise((resoudre) => {
    const d = document.createElement("dialog");
    d.className = "dialogue";
    d.innerHTML = `
      <form method="dialog">
        <h2>${esc(titre)}</h2>
        ${texte ? `<p class="dialogue-texte">${esc(texte)}</p>` : ""}
        ${
          options.length
            ? `<ul class="choix">${options
                .map(
                  (o) =>
                    `<li><button type="submit" value="${esc(o.id)}"><strong>${esc(o.libelle)}</strong>${o.detail ? `<small>${esc(o.detail)}</small>` : ""}</button></li>`,
                )
                .join("")}</ul>`
            : `<p class="vide">${esc(vide)}</p>`
        }
        ${annuler ? `<div class="dialogue-pied"><button type="submit" value="">${esc(annuler)}</button></div>` : ""}
      </form>`;
    document.body.appendChild(d);
    d.addEventListener("close", () => {
      const v = d.returnValue;
      d.remove();
      resoudre(v || null);
    });
    d.showModal();
  });
}

/* Demander un mot — le nom d'un groupe, par exemple. Remplace le
   prompt() du navigateur : une boîte grise du système, titrée de
   l'adresse du site, qu'aucun thème ne touche et qui, sur téléphone,
   ressemblait à une alerte de sécurité. Renvoie le texte saisi, sans
   espaces autour, ou null si on renonce. */
export function demander({ titre, texte = "", libelle, valeur = "", valider = "Valider", annuler = "Annuler" }) {
  return new Promise((resoudre) => {
    const d = document.createElement("dialog");
    d.className = "dialogue";
    d.innerHTML = `
      <form method="dialog">
        <h2>${esc(titre)}</h2>
        ${texte ? `<p class="dialogue-texte">${esc(texte)}</p>` : ""}
        <label class="dialogue-champ">${esc(libelle)}<input name="valeur" value="${esc(valeur)}" autocomplete="off" required></label>
        <div class="dialogue-pied">
          <button type="button" data-annuler>${esc(annuler)}</button>
          <button type="submit" class="primaire" value="ok">${esc(valider)}</button>
        </div>
      </form>`;
    document.body.appendChild(d);
    const champ = d.querySelector("input");
    d.querySelector("[data-annuler]").addEventListener("click", () => d.close(""));
    d.addEventListener("close", () => {
      const ok = d.returnValue === "ok" && champ.value.trim();
      d.remove();
      resoudre(ok ? champ.value.trim() : null);
    });
    d.showModal();
    champ.focus();
    champ.select();
  });
}

/* L'aperçu d'un exercice : le schéma et l'essentiel du texte, sans
   quitter l'écran. Renvoie "ajouter", "fiche" ou null. */
export function apercu(ex) {
  return new Promise((resoudre) => {
    const cat = CATEGORIES[ex.categorie] || { libelle: ex.categorie, couleur: "#888" };
    const d = document.createElement("dialog");
    d.className = "dialogue dialogue-apercu";
    d.innerHTML = `
      <form method="dialog">
        <div class="apercu-entete">
          <h2>${esc(ex.nom) || "<em>Sans nom</em>"}</h2>
          <p class="meta"><span class="pastille" style="--c:${cat.couleur}">${esc(cat.libelle)}</span> <span>${formaterDuree(ex.duree)}</span> <span>${esc(NIVEAUX[ex.niveau] || "")}</span></p>
        </div>
        <div class="apercu-corps">
          <div class="vignette">${svg(ex.schema)}</div>
          <div class="apercu-texte">
            ${ex.objectif ? `<p class="objectif">${esc(ex.objectif)}</p>` : ""}
            ${ex.description ? `<p>${esc(ex.description).replace(/\n/g, "<br>")}</p>` : ""}
            ${ex.points_cles && ex.points_cles.length ? `<ul>${ex.points_cles.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
            ${ex.materiel ? `<p class="materiel"><strong>Matériel :</strong> ${esc(ex.materiel)}</p>` : ""}
            ${ex.variantes ? `<p class="materiel"><strong>Variantes :</strong> ${esc(ex.variantes)}</p>` : ""}
            ${blocTechnique(ex)}
          </div>
        </div>
        <div class="dialogue-pied">
          <button type="submit" value="fiche">Ouvrir la fiche</button>
          <span class="spacer"></span>
          <button type="submit" value="">Fermer</button>
          <button type="submit" value="ajouter" class="primaire">+ Ajouter au déroulé</button>
        </div>
      </form>`;
    document.body.appendChild(d);
    d.addEventListener("close", () => {
      const v = d.returnValue;
      d.remove();
      resoudre(v || null);
    });
    d.showModal();
  });
}
