/* Catalogue — ce qui est fourni avec l'appli : les catégories, les
   niveaux, les exercices et les séances types. Chaque exercice a un
   identifiant fixe ; core/livraison.js s'en sert pour livrer les
   nouveautés sans jamais écraser ce que le coach a modifié.

   Les exercices eux-mêmes sont dans base2.js, un fichier PRODUIT : il
   s'écrit depuis docs/base-v2/source, jamais à la main. */

import { EXERCICES, SEANCES } from "./base2.js";

export const CATEGORIES = {
  echauffement: { libelle: "Échauffement", couleur: "#e0a020" },
  patinage: { libelle: "Patinage", couleur: "#2b62c4" },
  maniement: { libelle: "Maniement", couleur: "#7b4fb3" },
  passe: { libelle: "Passes", couleur: "#2e8b57" },
  tir: { libelle: "Tirs", couleur: "#c62828" },
  jeu: { libelle: "Jeu", couleur: "#ef6c00" },
  gardien: { libelle: "Gardien", couleur: "#0e8a8a" },
  retour: { libelle: "Retour au calme", couleur: "#5a6b7a" },
};

export const NIVEAUX = {
  debutant: "Débutant",
  intermediaire: "Intermédiaire",
  tous: "Tous niveaux",
};

// des copies : ce qui entre dans le Store sera modifié en place
const copie = (v) => JSON.parse(JSON.stringify(v));

export function exercicesDeBase() {
  return copie(EXERCICES);
}

export function seancesDeBase() {
  return copie(SEANCES);
}
