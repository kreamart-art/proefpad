'use client';
import { useEffect, useState } from 'react';
import { IconShare } from './icons';

// Registreert de service worker en toont op iOS Safari één keer een vriendelijke
// hint over "Zet op beginscherm" (iOS heeft geen automatische installatie-prompt).
export function PwaRegister() {
  const [hint, setHint] = useState(false);

  useEffect(() => {
    // Alleen in productie registreren: in dev zou de cache-first service worker
    // ge-updatete chunks (CSS/JS) blijven serveren en HMR-updates verbergen.
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
    try {
      const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
      const standalone =
        window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
      const dismissed = localStorage.getItem('pp_ios_hint') === '1';
      if (isIos && !standalone && !dismissed) setHint(true);
    } catch {}
  }, []);

  if (!hint) return null;
  const dismiss = () => {
    try { localStorage.setItem('pp_ios_hint', '1'); } catch {}
    setHint(false);
  };

  return (
    <div className="ios-hint" role="dialog" aria-label="App installeren">
      <IconShare className="share-ic" width={20} height={20} />
      <div>
        Zet Proefpad op je beginscherm: tik onderin op <strong>Deel</strong> en kies{' '}
        <strong>“Zet op beginscherm”.</strong>
      </div>
      <button onClick={dismiss} aria-label="Hint sluiten">×</button>
    </div>
  );
}
