// Google Analytics 4, loaded only after the visitor clicks "Accept analytics"
// in the cookie banner. The ID comes from .env (PUBLIC_GA_ID=G-XXXXXXX);
// without it nothing loads. Booking, email and form events arrive through
// window.phamTrack (see track.ts).
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const id = import.meta.env.PUBLIC_GA_ID as string | undefined;
let loaded = false;

const load = () => {
  if (!id || loaded) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(s);
  window.phamTrack = (event, props) => window.gtag('event', event, props);
};

let saved: string | null = null;
try { saved = localStorage.getItem('pham-consent'); } catch {}
if (saved === 'analytics') load();
document.addEventListener('pham:consent', (e) => {
  if ((e as CustomEvent<string>).detail === 'analytics') load();
});

export {};
