// Google Analytics 4, loaded only after the visitor clicks "Accept analytics"
// in the cookie banner. The ID comes from .env (PUBLIC_GA_ID=G-XXXXXXX);
// without it nothing loads, and in dev the events go to the console instead.
// Events arrive through window.phamTrack (see track.ts for the list).
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const id = import.meta.env.PUBLIC_GA_ID as string | undefined;
let loaded = false;

const ready = (send: NonNullable<Window['phamTrack']>) => {
  window.phamTrack = send;
  document.dispatchEvent(new CustomEvent('pham:analytics-ready'));
};
// Google's own off switch: stops all sending on this page after a withdrawal.
const setOff = (off: boolean) => { if (id) (window as unknown as Record<string, boolean>)[`ga-disable-${id}`] = off; };

const load = () => {
  if (loaded) return;
  if (!id) {
    if (!import.meta.env.DEV) return;
    loaded = true;
    ready((event, props) => console.info('[track]', event, JSON.stringify(props ?? {})));
    return;
  }
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.append(s);
  ready((event, props) => window.gtag('event', event, props));
};

let saved: string | null = null;
try { saved = localStorage.getItem('pham-consent'); } catch {}
if (saved === 'analytics') load();
document.addEventListener('pham:consent', (e) => {
  const yes = (e as CustomEvent<string>).detail === 'analytics';
  setOff(!yes);
  if (yes) load();
});

export {};
