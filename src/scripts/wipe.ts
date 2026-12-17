// Slanted page wipe. On an internal link click a warm-dark panel with an
// angled edge sweeps up and covers the page, then the browser navigates.
// The next page starts covered (set before paint in Base.astro) and the
// panel sweeps away. Plain page loads, so every page stays a normal MPA.
import { gsap } from 'gsap';

const panel = document.querySelector<HTMLElement>('[data-wipe]');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'pham-wipe';
const title = panel?.querySelector<HTMLElement>('[data-wipe-title]');
let names: Record<string, string> = {};
try { names = JSON.parse(document.getElementById('wipe-map')?.textContent || '{}'); } catch {}

// Same shape as the paths in Base.astro: no .html, no /index, no trailing slash.
const clean = (p: string) => p.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';

function nameFor(url: URL, a: HTMLAnchorElement): string {
  const known = names[clean(url.pathname)];
  if (known) return known;
  const text = (a.textContent || '').replace(/\s+/g, ' ').trim();
  return text.length > 0 && text.length <= 40 ? text : '';
}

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
    if (title) gsap.to(title, { y: -40, autoAlpha: 0, duration: 0.6, ease: 'expo.in', delay: 0.15 });
    gsap.to(s, {
      b: -12, duration: 0.9, ease: 'expo.inOut', delay: 0.3,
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
    if (title) {
      title.textContent = nameFor(url, a);
      gsap.fromTo(title, { y: 60, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', delay: 0.3 });
    }
    gsap.to(s, {
      t: -12, duration: 0.7, ease: 'expo.inOut',
      onUpdate: () => edge(panel, s.t, 112),
      onComplete: () => { setTimeout(() => { location.href = url.href; }, 150); },
    });
  });

  // Coming back through the history cache: never stay covered.
  addEventListener('pageshow', (e) => {
    if ((e as PageTransitionEvent).persisted) panel.style.visibility = 'hidden';
  });
}
