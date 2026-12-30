let deferredPrompt = null;

function removeInstallBanner() {
  document.getElementById('install-banner')?.remove();
}

async function installPwa() {
  if (!deferredPrompt) {
    return;
  }

  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  removeInstallBanner();
}

function showInstallBanner() {
  if (document.getElementById('install-banner')) {
    return;
  }

  const installBanner = document.createElement('div');
  installBanner.id = 'install-banner';
  installBanner.className = 'install-banner';
  installBanner.innerHTML = `
    <span>Install RintisAI sebagai aplikasi</span>
    <button type="button" data-install-pwa>Install</button>
    <button type="button" data-dismiss-pwa>Nanti</button>
  `;
  document.body.appendChild(installBanner);
  installBanner.querySelector('[data-install-pwa]').addEventListener('click', installPwa);
  installBanner.querySelector('[data-dismiss-pwa]').addEventListener('click', removeInstallBanner);
}

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    return;
  }

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('/service-worker.js');

      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;

        newWorker?.addEventListener('statechange', () => {
          if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
            const shouldReload = confirm('Update tersedia. Reload untuk mendapatkan versi terbaru?');

            if (shouldReload) {
              newWorker.postMessage({ type: 'SKIP_WAITING' });
              window.location.reload();
            }
          }
        });
      });
    } catch (error) {
      console.error('Service Worker registration failed:', error);
    }
  });

  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredPrompt = event;
  showInstallBanner();
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  removeInstallBanner();
});

registerServiceWorker();
