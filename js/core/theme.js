/* Theme — trois positions : système (défaut, aucun attribut posé),
   clair, sombre. Le bouton tourne dans cet ordre. */
import { Storage } from "./storage.js";

const ORDRE = ["systeme", "clair", "sombre"];
const LIBELLES = { systeme: "Auto", clair: "Clair", sombre: "Sombre" };

function appliquer(choix) {
  const racine = document.documentElement;
  if (choix === "clair") racine.setAttribute("data-theme", "light");
  else if (choix === "sombre") racine.setAttribute("data-theme", "dark");
  else racine.removeAttribute("data-theme");
  accorderLaBarreSysteme();
}

/* Installée, Ardoise n'a plus de barre d'adresse : la barre système
   du téléphone prend la couleur annoncée par <meta theme-color>. On
   la LIT dans la feuille de style au lieu de réécrire les couleurs
   ici, où elles dériveraient à la première retouche du thème. Vaut
   pour les trois positions, y compris « système ».

   --teinte-systeme est la couleur de ce qui occupe le HAUT de
   l'écran : la barre de l'appli sur PC, la page sur téléphone, où
   la barre est descendue en bas. C'est la feuille de style qui en
   décide, pas ce module. */
function accorderLaBarreSysteme() {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) return;
  const teinte = getComputedStyle(document.documentElement).getPropertyValue("--teinte-systeme").trim();
  if (teinte) meta.content = teinte;
}

export const Theme = {
  courant() {
    const v = Storage.lire("theme", "systeme");
    return ORDRE.includes(v) ? v : "systeme";
  },
  suivant() {
    const i = ORDRE.indexOf(this.courant());
    const choix = ORDRE[(i + 1) % ORDRE.length];
    Storage.ecrire("theme", choix);
    appliquer(choix);
    return choix;
  },
  brancher(bouton) {
    const peindre = () => {
      const c = this.courant();
      // « Auto » seul, au milieu d'un menu, ne disait pas de quoi
      bouton.textContent = `Thème : ${LIBELLES[c].toLowerCase()}`;
      bouton.title = `Thème : ${LIBELLES[c].toLowerCase()} — cliquer pour changer`;
    };
    appliquer(this.courant());
    peindre();
    /* En position « système », c'est l'appareil qui tranche : il peut
       basculer pendant qu'Ardoise est ouverte (coucher du soleil,
       mode nuit programmé). La barre système suit. */
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
      if (this.courant() === "systeme") accorderLaBarreSysteme();
    });
    bouton.addEventListener("click", () => {
      this.suivant();
      peindre();
    });
  },
};
