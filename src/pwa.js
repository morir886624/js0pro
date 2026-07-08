/* Installation locale (PWA) de js0pro.
 *
 * Deux choses distinctes :
 *  1. Enregistrer le service worker (`sw.js`) pour l'usage hors ligne, et
 *     afficher UNE SEULE FOIS la notif « Maintenant vous pouvez utiliser cette
 *     app en local » lors de sa toute première activation (app mise en cache).
 *  2. Capter `beforeinstallprompt` pour proposer un bouton « Installer » qui
 *     ajoute l'app à l'écran d'accueil / au menu Démarrer.
 *
 * Volontairement sans DOM React : ce module s'exécute au démarrage, hors de
 * l'arbre React, et fabrique un petit toast en JS pur (classes CSS dans
 * styles.css). Il ne fait rien en dev (`import.meta.env.DEV`) : les service
 * workers ne se comportent normalement qu'en build/preview ou en production.
 */

// —— Toast minimal ————————————————————————————————————————————————
function afficherToast({ message, action } = {}) {
  const toast = document.createElement('div');
  toast.className = 'pwa-toast';
  toast.setAttribute('role', 'status');

  const texte = document.createElement('span');
  texte.className = 'pwa-toast-txt';
  texte.textContent = message;
  toast.appendChild(texte);

  const fermer = () => {
    toast.classList.add('pwa-toast--sortie');
    setTimeout(() => toast.remove(), 300);
  };

  if (action) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pwa-toast-btn';
    btn.textContent = action.label;
    btn.addEventListener('click', async () => {
      await action.onClick();
      fermer();
    });
    toast.appendChild(btn);
  }

  const croix = document.createElement('button');
  croix.type = 'button';
  croix.className = 'pwa-toast-fermer';
  croix.setAttribute('aria-label', 'Fermer');
  croix.textContent = '✕';
  croix.addEventListener('click', fermer);
  toast.appendChild(croix);

  document.body.appendChild(toast);
  // Laisse le toast visible un moment quand il n'y a pas de bouton d'action.
  if (!action) setTimeout(fermer, 6000);
  return fermer;
}

// —— Enregistrement du service worker ————————————————————————————
function enregistrerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;

  // Aucun contrôleur au chargement = tout premier passage : on montrera la
  // notif « hors ligne prêt » une fois le worker activé.
  const premiereFois = !navigator.serviceWorker.controller;

  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`, {
        scope: import.meta.env.BASE_URL,
      });

      if (!premiereFois) return;

      const signalerPret = () =>
        afficherToast({
          message: '✅ Maintenant vous pouvez utiliser cette app en local (hors ligne).',
        });

      // Le worker peut déjà être actif, ou le devenir juste après.
      if (reg.active && navigator.serviceWorker.controller) {
        signalerPret();
      } else {
        const sw = reg.installing || reg.waiting;
        sw?.addEventListener('statechange', e => {
          if (e.target.state === 'activated') signalerPret();
        });
      }
    } catch (err) {
      // Un échec d'enregistrement ne doit jamais casser l'app.
      console.warn('Service worker non enregistré :', err);
    }
  });
}

// —— Bouton « Installer » (invite native) ————————————————————————
function preparerInstallation() {
  let invite = null;
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); // On déclenche l'invite nous-mêmes via le bouton.
    invite = e;
    afficherToast({
      message: '📲 Installer js0pro sur cet appareil ?',
      action: {
        label: 'Installer',
        onClick: async () => {
          invite.prompt();
          await invite.userChoice;
          invite = null;
        },
      },
    });
  });

  window.addEventListener('appinstalled', () => {
    invite = null;
    afficherToast({
      message: '🎉 js0pro est installée. Vous pouvez la lancer depuis votre appareil.',
    });
  });
}

export function initPWA() {
  if (import.meta.env.DEV) return; // Service workers seulement en build/preview/prod.
  enregistrerServiceWorker();
  preparerInstallation();
}
