/**
 * Register the offline cache.
 *
 * The service worker is what keeps the site's files current. It asks the
 * network first and falls back to the cache, so a reader who comes back
 * after a deploy gets the new code rather than the copy their browser
 * kept from last week.
 *
 * Every page that loads a module registers it. A reader who lands
 * straight on a course page has to get the same treatment as one who
 * arrives through the homepage, or the course runs against an old copy
 * of a file the site has already replaced.
 */

/**
 * Register the service worker and reload when a new one takes over.
 *
 * @param {object} [options]
 * @param {string} [options.scope] the page that shows the offline state
 * @returns {Promise<ServiceWorkerRegistration|null>} the registration
 */
export function registerServiceWorker(options = {}) {
  if (!('serviceWorker' in navigator)) return Promise.resolve(null);

  let refreshing = false;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // Only a worker that replaced another one earns a reload. The first
    // registration claims the page without a change event, and reloading
    // there would loop.
    if (!hadController || refreshing) return;
    refreshing = true;
    location.reload();
  });

  return navigator.serviceWorker
    .register('./sw.js' + new URL(import.meta.url).search, { updateViaCache: 'none' })
    .then(async (registration) => {
      registration.update().catch(() => {});
      await navigator.serviceWorker.ready;
      const status = options.status
        ? document.querySelector(options.status)
        : null;
      if (status) status.textContent = options.ready || 'Ready for offline';
      return registration;
    })
    .catch(() => {
      const status = options.status
        ? document.querySelector(options.status)
        : null;
      if (status) status.textContent = options.offline || 'Online only';
      return null;
    });
}
