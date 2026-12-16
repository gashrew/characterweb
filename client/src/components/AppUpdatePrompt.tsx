// ============================================================
// Offline mode: registers the service worker that caches the app,
// tells the user once it's ready to use offline, and offers a reload
// when a new version has been published (rather than reloading
// under them mid-edit). Also notes when the device goes offline.
// ============================================================
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useRegisterSW } from 'virtual:pwa-register/react';

export function AppUpdatePrompt() {
  const {
    needRefresh: [needRefresh],
    offlineReady: [offlineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, registration) {
      // Check for a new version every hour while the app is open.
      if (registration) setInterval(() => registration.update().catch(() => {}), 60 * 60 * 1000);
    },
  });

  useEffect(() => {
    if (offlineReady) toast.success('CharacterWeb is ready to use offline');
  }, [offlineReady]);

  useEffect(() => {
    if (!needRefresh) return;
    toast('A new version of CharacterWeb is available', {
      duration: Infinity,
      action: { label: 'Reload', onClick: () => updateServiceWorker(true) },
    });
  }, [needRefresh, updateServiceWorker]);

  useEffect(() => {
    const offline = () => toast("You're offline. Your books are still saved on this device.");
    const online = () => toast.success('Back online');
    window.addEventListener('offline', offline);
    window.addEventListener('online', online);
    return () => {
      window.removeEventListener('offline', offline);
      window.removeEventListener('online', online);
    };
  }, []);

  return null;
}
