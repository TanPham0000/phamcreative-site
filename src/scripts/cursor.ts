/* Custom cursor, mouse only. A dot that grows into a "View" label over work
   and photos, and reacts to links and buttons in one of several styles:

   halo       red halo with a red core, leans toward buttons; red buttons and
              client logos get camera focus brackets instead (the default)
   focus      camera focus brackets snap around the link or button
   highlight  a soft pill slides behind the hovered link, tab by tab
   ring       a quick red dot with a slow ring that trails behind
   blend      a light dot that inverts whatever is under it
   off        the normal cursor only

   Halo is the site's cursor. ?cursor=<name> previews another style for one visit. */
import { gsap } from 'gsap';

const STYLES = ['halo', 'focus', 'highlight', 'ring', 'blend', 'off'] as const;
type Fx = (typeof STYLES)[number];
const isFx = (v: unknown): v is Fx => STYLES.includes(v as Fx);

const cursor = document.querySelector<HTMLElement>('[data-cursor-el]');
const frame = document.querySelector<HTMLElement>('[data-cursor-frame]');
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (cursor && frame && fine && !reduce) {
  const root = document.documentElement;
  const label = cursor.querySelector<HTMLElement>('[data-cursor-label]')!;
  const q = new URLSearchParams(location.search).get('cursor');
  localStorage.removeItem('pham-cursor'); // left over from the style picker
  const fx: Fx = isFx(q) ? q : 'halo';

  const linkSel = 'a, button, summary, label, [role="button"], input[type="submit"], .cg-cell';
  // In the halo style these get camera focus brackets instead of the halo.
  const focusSel = '.btn[data-cta], .btn-red, .book, .cg-cell';
  const magnetSel = '.btn, .item, .book, .burger';
  const follows = () => fx === 'ring';
  const snaps = () => fx === 'focus' || fx === 'highlight';
  const brackets = (el: HTMLElement | null) => !!el && (fx === 'focus' || (fx === 'halo' && el.matches(focusSel)));

  let px = innerWidth / 2;
  let py = innerHeight / 2;
  let shown = false;
  let link: HTMLElement | null = null;
  let frameOn = false;
  let dotX: (v: number) => void, dotY: (v: number) => void;
  let frX: (v: number) => void, frY: (v: number) => void;

  const followSize = () => (link ? 56 : 34);

  const build = () => {
    root.dataset.cursorFx = fx;
    gsap.killTweensOf([cursor, frame]);
    cursor.classList.remove('is-link', 'on-red', 'is-down', 'is-focus');
    frame.classList.remove('is-link', 'on-red', 'is-focus');
    link = null;
    frameOn = false;
    const d = fx === 'ring' ? 0.12 : 0.5;
    dotX = gsap.quickTo(cursor, 'x', { duration: d, ease: 'power3' });
    dotY = gsap.quickTo(cursor, 'y', { duration: d, ease: 'power3' });
    gsap.set(frame, { autoAlpha: 0, scale: 1 });
    if (follows()) {
      const s = followSize();
      gsap.set(frame, { xPercent: -50, yPercent: -50, x: px, y: py, width: s, height: s, borderRadius: '50%' });
      const fd = 0.6;
      frX = gsap.quickTo(frame, 'x', { duration: fd, ease: 'power3' });
      frY = gsap.quickTo(frame, 'y', { duration: fd, ease: 'power3' });
      if (shown) gsap.to(frame, { autoAlpha: 1, duration: 0.4 });
    } else {
      gsap.set(frame, { xPercent: 0, yPercent: 0 });
    }
  };

  // Focus and highlight: the frame takes the shape of the hovered element.
  const snap = (el: HTMLElement, instant = false) => {
    const r = el.getBoundingClientRect();
    const br = brackets(el);
    const p = br ? 6 : 0;
    const own = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    const radius = br ? 0 : r.height < 64 ? r.height / 2 : Math.max(own, 12);
    const to = { x: r.left - p, y: r.top - p, width: r.width + p * 2, height: r.height + p * 2, borderRadius: radius };
    if (instant) { gsap.set(frame, to); return; }
    if (!frameOn) {
      // Grow out of the pointer the first time, slide between links after.
      gsap.set(frame, { x: px, y: py, width: 0, height: 0, borderRadius: radius, scale: 1 });
      frameOn = true;
    }
    gsap.to(frame, { ...to, autoAlpha: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' });
  };
  const release = () => {
    if (!frameOn) return;
    frameOn = false;
    gsap.to(frame, { autoAlpha: 0, scale: frame.classList.contains('is-focus') ? 1.12 : 0.96, duration: 0.3, ease: 'power2.out', overwrite: 'auto',
      onComplete: () => { gsap.set(frame, { scale: 1 }); } });
  };

  addEventListener('pointermove', (e) => {
    px = e.clientX;
    py = e.clientY;
    if (!shown) {
      gsap.set(cursor, { x: px, y: py });
      gsap.to(cursor, { autoAlpha: 1, duration: 0.3 });
      if (follows()) { gsap.set(frame, { x: px, y: py }); gsap.to(frame, { autoAlpha: 1, duration: 0.4 }); }
      shown = true;
    }
    let tx = px, ty = py;
    if (link && (fx === 'halo' || fx === 'ring') && link.matches(magnetSel) && !brackets(link)) {
      const r = link.getBoundingClientRect();
      tx += (r.left + r.width / 2 - tx) * 0.3;
      ty += (r.top + r.height / 2 - ty) * 0.3;
    }
    dotX(tx); dotY(ty);
    if (follows()) { frX(tx); frY(ty); }
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    gsap.to([cursor, frame], { autoAlpha: 0, duration: 0.3 });
    shown = false;
    frameOn = false;
  });

  document.addEventListener('pointerover', (e) => {
    const el = e.target as Element;
    const big = el.closest<HTMLElement>('[data-cursor]');
    const next = big ? null : el.closest<HTMLElement>(linkSel);
    cursor.classList.toggle('is-big', !!big);
    if (big) label.textContent = big.dataset.cursorLabel || (root.lang.startsWith('nl') ? 'Bekijk' : 'View');
    if (next === link) return;
    link = next;
    const red = !!link?.matches('.btn-red, [class*="bg-red"]');
    const br = brackets(link);
    for (const n of [cursor, frame]) { n.classList.toggle('is-link', !!link); n.classList.toggle('on-red', red); n.classList.toggle('is-focus', br); }
    if (snaps() || fx === 'halo') { link && (snaps() || br) ? snap(link) : release(); }
    if (follows()) { const s = followSize(); gsap.to(frame, { width: s, height: s, duration: 0.5, ease: 'expo.out' }); }
  });

  // Keep the frame on its link while the page scrolls underneath.
  addEventListener('scroll', () => { if (link && frameOn) snap(link, true); }, { passive: true });

  document.addEventListener('pointerdown', () => { cursor.classList.add('is-down'); gsap.to(cursor, { scale: 0.85, duration: 0.2 }); });
  document.addEventListener('pointerup', () => { cursor.classList.remove('is-down'); gsap.to(cursor, { scale: 1, duration: 0.4, ease: 'expo.out' }); });

  build();
}
