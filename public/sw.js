/* Service worker de js0pro — mise en cache d'exécution pour l'usage hors ligne.
 *
 * On NE précache PAS de liste de fichiers : Vite génère des noms hachés
 * (index-[hash].js, vendor-[hash].js…) qu'un fichier statique ne peut pas
 * connaître. On met donc en cache « à la volée » chaque ressource au fur et à
 * mesure qu'elle est demandée, puis on la ressert depuis le cache si le réseau
 * est absent. Après une première visite en ligne, l'app fonctionne en local.
 */
const CACHE = 'js0pro-v1';

// Prend le contrôle des pages dès l'activation, sans attendre un rechargement.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => {
  e.waitUntil(
    (async () => {
      // Purge les anciens caches d'une version précédente.
      const cles = await caches.keys();
      await Promise.all(cles.filter(c => c !== CACHE).map(c => caches.delete(c)));
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  // On ne gère que les GET http(s) (on ignore les POST, chrome-extension:…).
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;

  e.respondWith(
    (async () => {
      const cache = await caches.open(CACHE);

      // Navigations (chargement de la page) : réseau d'abord, cache en secours,
      // pour toujours servir la dernière version quand on est en ligne.
      if (req.mode === 'navigate') {
        try {
          const reseau = await fetch(req);
          cache.put(req, reseau.clone());
          return reseau;
        } catch {
          return (await cache.match(req)) || (await cache.match('./')) || Response.error();
        }
      }

      // Ressources (JS, CSS, polices, images) : cache d'abord (rapide et
      // disponible hors ligne), sinon réseau puis on garde une copie.
      const enCache = await cache.match(req);
      if (enCache) return enCache;
      try {
        const reseau = await fetch(req);
        if (reseau.ok) cache.put(req, reseau.clone());
        return reseau;
      } catch {
        return Response.error();
      }
    })(),
  );
});
