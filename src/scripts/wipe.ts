// Slanted page wipe. On an internal link click a warm-dark panel with an
// angled edge sweeps up and covers the page, then the browser navigates.
// The next page starts covered (set before paint in Base.astro) and the
// panel sweeps away. Plain page loads, so every page stays a normal MPA.
import { gsap } from 'gsap';

const panel = document.querySelector<HTMLElement>('[data-wipe]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'pham-wipe';

function edge(el: HTMLElement, top: number, bottom: number) {
  // top/bottom are the y positions (in %) of the panel's upper and lower edges.
  // The leading edge is slanted by 12% across the width.
  el.style.clipPath = `polygon(0% ${top}%, 100% ${top + 12}%, 100% ${bottom + 12}%, 0% ${bottom}%)`;
}

if (panel && !reduce) {
  // Arriving: uncover.
  if (document.documentElement.classList.contains('wipe-in')) {
    const s = { b: 100 };
    edge(panel, -12, 100);
    panel.style.visibility = 'visible';
    document.documentElement.classList.remove('wipe-in');
    gsap.to(s, {
      b: -12, duration: 0.9, ease: 'expo.inOut', delay: 0.05,
      onUpdate: () => edge(panel, -12, s.b),
      onComplete: () => { panel.style.visibility = 'hidden'; },
    });
  }

  // Leaving: cover, then go.
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) return;
    if (url.href === location.href) return;
    e.preventDefault();
    try { sessionStorage.setItem(KEY, '1'); } catch {}
    const s = { t: 100 };
    edge(panel, 100, 112);
    panel.style.visibility = 'visible';
    gsap.to(s, {
      t: -12, duration: 0.7, ease: 'expo.inOut',
      onUpdate: () => edge(panel, s.t, 112),
      onComplete: () => { location.href = url.href; },
    });
  });

  // Coming back through the history cache: never stay covered.
  addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) panel.style.visibility = 'hidden';
  });
}
