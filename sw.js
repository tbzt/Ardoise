/* Le service worker — pour qu'Ardoise s'ouvre dans une patinoire.

   Tout était déjà local : les exercices, les séances, les bilans
   sont dans le localStorage du téléphone qu'on tient. Mais le CODE,
   lui, venait du réseau à chaque ouverture — GitHub Pages sert avec
   `cache-control: max-age=600`. Dix minutes. Au-delà, sans réseau, la
   page était blanche alors que toutes les données étaient là. « 100 %
   local » voulait dire « vos données ne partent pas », pas « ça
   marche sans réseau ». C'est ce fichier qui comble l'écart.

   RÉSEAU D'ABORD, cache en secours. Le contraire — servir le cache et
   rafraîchir derrière — serait plus rapide, mais ferait tourner le
   coach sur du code périmé d'une version à chaque fois, et on s'est
   déjà battu avec des modules ES figés en cache. Ici : en ligne on a
   toujours la dernière version ; hors ligne on a la dernière version
   connue ; sur un réseau qui ment (trois barres et rien qui passe,
   c'est la patinoire type), DELAI tranche au bout de deux secondes et
   demie et sert le cache.

   Conséquence heureuse : VERSION ne pilote QUE le ménage des vieux
   caches. L'oublier en publiant ne sert jamais de code périmé, parce
   que le réseau passe d'abord. C'est voulu — une étape manuelle qu'on
   oublie ne doit pas pouvoir casser l'appli.

   Ce fichier ne connaît rien de l'appli : pas d'import, pas de Store.
   Il vit dans son propre contexte, il n'est pas une couche. */

const VERSION = "ardoise-2026-12-24e";
const DELAI = 2500;

/* La coque : ce qu'il faut avoir sous la main pour démarrer une
   première fois hors ligne. Tout le reste (les pages ouvertes
   ensuite) entre au cache en passant. Une épreuve de verifier.html
   remonte le graphe des imports depuis app.js et vérifie qu'aucun
   module n'y manque — l'oubli d'une ligne ici est exactement le genre
   de panne qui ne se voit qu'au bord de la glace. */
const COQUE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./css/ardoise.css",
  "./polices/source-serif-4-romain.woff2",
  "./polices/source-serif-4-italique.woff2",
  "./polices/barlow-condensed-500.ttf",
  "./polices/barlow-condensed-600.ttf",
  "./icones/ardoise.svg",
  "./icones/ardoise-180.png",
  "./icones/ardoise-192.png",
  "./icones/ardoise-512.png",
  "./icones/ardoise-maskable-512.png",
  "./js/app.js",
  "./js/core/analyse.js",
  "./js/core/archive.js",
  "./js/core/brouillon.js",
  "./js/core/distant.js",
  "./js/core/dom.js",
  "./js/core/etapes.js",
  "./js/core/feuille.js",
  "./js/core/ids.js",
  "./js/core/installation.js",
  "./js/core/empreinte.js",
  "./js/core/livraison.js",
  "./js/core/materiel.js",
  "./js/core/navigation.js",
  "./js/core/pdf.js",
  "./js/core/progression.js",
  "./js/core/storage.js",
  "./js/core/store.js",
  "./js/core/synchro.js",
  "./js/core/theme.js",
  "./js/data/base2.js",
  "./js/data/catalogue.js",
  "./js/data/correspondance.js",
  "./js/data/empreintes-anciennes.js",
  "./js/data/referentiel.js",
  "./js/widgets/bilan.js",
  "./js/widgets/communs.js",
  "./js/widgets/compte.js",
  "./js/widgets/dialogue.js",
  "./js/widgets/editeur.js",
  "./js/widgets/exercice.js",
  "./js/widgets/exercices.js",
  "./js/widgets/feuillepdf.js",
  "./js/widgets/glace.js",
  "./js/widgets/groupe.js",
  "./js/widgets/groupes.js",
  "./js/widgets/impression.js",
  "./js/widgets/partage.js",
  "./js/widgets/patinoire.js",
  "./js/widgets/recherche.js",
  "./js/widgets/seance.js",
  "./js/widgets/seances.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      /* `addAll` est tout ou rien : un seul 404 et l'installation
         échoue en bloc, donc on pose fichier par fichier. Un manquant
         doit coûter ce fichier-là, pas le hors-ligne tout entier. */
      .then((cache) => Promise.all(COQUE.map((u) => cache.add(u).catch(() => {}))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((noms) => Promise.all(noms.filter((n) => n !== VERSION).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  /* Firebase et tout le reste du dehors ne passent JAMAIS par ici :
     ni cache, ni délai, ni réponse fabriquée. La synchro a sa propre
     file d'attente et sait déjà être hors ligne ; un service worker
     qui s'en mêlerait lui mentirait sur l'état du réseau. */
  if (url.origin !== self.location.origin) return;
  e.respondWith(reseauDabord(req));
});

async function reseauDabord(req) {
  const cache = await caches.open(VERSION);
  try {
    const reponse = await Promise.race([
      fetch(req),
      new Promise((_, non) => setTimeout(() => non(new Error("réseau trop lent")), DELAI)),
    ]);
    if (reponse && reponse.ok && reponse.type === "basic") cache.put(req, reponse.clone());
    return reponse;
  } catch (erreur) {
    const garde = await cache.match(req, { ignoreSearch: true });
    if (garde) return garde;
    /* Une adresse jamais visitée, demandée hors ligne : l'appli est
       une seule page, et son routage tient dans le fragment — rendre
       l'accueil mène au bon écran. */
    if (req.mode === "navigate") {
      const accueil = (await cache.match("./index.html")) || (await cache.match("./"));
      if (accueil) return accueil;
    }
    throw erreur;
  }
}
