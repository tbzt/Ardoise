/* Installation — Ardoise comme application : posée sur l'écran
   d'accueil, ouverte sans barre d'adresse, démarrant sans réseau.

   Ce module enregistre le service worker et porte ce que le
   navigateur veut bien dire de l'installation. Il ne dessine rien et
   n'ouvre aucune boîte : c'est app.js qui décide quoi en montrer.

   SUR LA CONVENTION « pas d'accès réseau hors de distant.js » : elle
   vise les données — ce qui sort de l'appareil et part chez un tiers.
   Ici on ne parle qu'à l'origine de l'appli pour lui demander son
   propre code, ce que le navigateur fait déjà à chaque ouverture.
   Rien ne part, rien n'est transmis. La loi tient toujours : le SEUL
   module qui envoie quoi que ce soit du coach au dehors reste
   distant.js. */

let differe = null; // l'événement que Chrome retient pour nous
let prevenir = () => {};

/* Une app installée tourne en display-mode: standalone. Sur iPhone,
   Safari ne répond pas à cette requête média et pose à la place son
   propre drapeau — on regarde les deux. */
export function autonome() {
  return window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
}

export const Installation = {
  autonome,

  /* Chrome et Edge préviennent qu'ils savent installer, et laissent
     déclencher la demande plus tard. Safari et Firefox ne préviennent
     de rien : il n'y a alors qu'un geste à décrire. */
  proposable() {
    return differe !== null;
  },

  async proposer() {
    if (!differe) return null;
    const evenement = differe;
    differe = null; // un événement différé ne sert qu'une fois
    prevenir();
    evenement.prompt();
    const { outcome } = await evenement.userChoice;
    return outcome; // "accepted" | "dismissed"
  },

  /* Quand le navigateur ne propose rien, il reste la main. On
     reconnaît iOS à `navigator.standalone`, qui n'existe que là —
     plutôt qu'en lisant la chaîne d'agent, qui ment par conception. */
  gesteManuel() {
    if ("standalone" in navigator)
      return "Touchez le bouton Partager (le carré avec la flèche), puis « Sur l'écran d'accueil ».";
    return "Ouvrez le menu du navigateur, puis « Installer l'application » ou « Ajouter à l'écran d'accueil ».";
  },

  brancher({ auChangement } = {}) {
    prevenir = auChangement || (() => {});

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault(); // sinon Chrome pose sa propre bannière où il veut
      differe = e;
      prevenir();
    });
    window.addEventListener("appinstalled", () => {
      differe = null;
      prevenir();
    });

    /* Un service worker exige une origine sûre. En clair sur une
       adresse de réseau local — le téléphone qui ouvre le serveur du
       portable pour essayer — il n'y en a pas : l'appli marche, sans
       le hors-ligne. */
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js", { scope: "./" }).catch(() => {
        /* Un hors-ligne qui ne s'installe pas ne doit rien casser :
           l'appli reste exactement celle d'avant. */
      });
    });
  },
};
