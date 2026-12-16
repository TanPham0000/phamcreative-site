// All page motion, on GSAP + ScrollTrigger + SplitText, with Lenis for
// smooth scrolling. One easing curve everywhere (expo.out, which matches
// --ease-out-expo in CSS). Everything is opt-in through data attributes:
//   data-split             headline: lines fade up and sharpen into focus
//   data-reveal            fade and rise when it enters the viewport
//   data-hero-media        hero photo: settle on load, parallax on scroll
//   data-hero-intro        hero text and buttons: staggered rise on load
//   data-stack             work cards: the card below eases back as the next covers it
//   data-pin-stack         service cards: pinned photo stack
//   data-grow              image that opens from inset to full width
//   data-parallax="8"      image drifts by that many percent while in view
//   data-count="350"       number that counts up once
//   data-cursor="view"     custom cursor shows a label over this element
// Page changes use a slanted wipe (src/scripts/wipe.ts).
// Reduced motion: everything shows at once and nothing moves.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { M } from './motion-config';

gsap.registerPlugin(ScrollTrigger, SplitText);
const ease = M.ease;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Smooth scroll. Lenis drives native scroll, so sticky and ScrollTrigger work. */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: M.lerp, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  (window as any).lenis = lenis;
  // In-page anchors scroll smoothly too.
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const target = document.querySelector(a.getAttribute('href')!);
    if (!target) return;
    e.preventDefault();
    lenis!.scrollTo(target as HTMLElement, { offset: -16, duration: 1.4 });
  });
}

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Hero: the photo settles, the text rises.
  const heroMedia = document.querySelector('[data-hero-media]');
  // While the opening card plays, the hero waits and starts as the card leaves.
  const introOn = document.documentElement.classList.contains('intro-on');
  const introPlaying = () => document.documentElement.classList.contains('intro-on');
  const afterIntro = (fn: () => void) => (introPlaying() ? addEventListener('pham:intro-done', fn, { once: true }) : fn());
  if (heroMedia) {
    const settle = gsap.fromTo(heroMedia, { scale: M.heroScale }, { scale: 1, duration: M.heroDur, ease, paused: introOn });
    afterIntro(() => settle.play());
    // Parallax on the frame, not the photo, so a carousel can animate its photos.
    gsap.to(heroMedia, {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: heroMedia.parentElement, start: 'top top', end: 'bottom top', scrub: true },
    });
  }
  const rise = gsap.from('[data-hero-intro]', { y: introOn ? 20 : 32, autoAlpha: 0, duration: introOn ? 1.6 : 1.3, ease: introOn ? 'power3.out' : ease, stagger: 0.1, delay: introOn ? 0.45 : 0.55, paused: introOn });
  afterIntro(() => rise.play());

  // Headlines pull focus: lines fade up while sharpening.
  document.fonts.ready.then(() => {
    gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
      // No mask: a mask has hard edges that cut the letters (and the blur)
      // until the line lands. Lines fade up and sharpen instead.
      const split = SplitText.create(el, { type: 'lines', linesClass: 'split-line', aria: 'hidden' });
      const inHero = el.closest('[data-hero]');
      gsap.set(el, { visibility: 'visible' });
      const tw = gsap.from(split.lines, {
        yPercent: M.headRise,
        autoAlpha: 0,
        filter: `blur(${M.headBlur}px)`,
        duration: inHero && introOn ? 1.6 : M.headDur,
        ease: inHero && introOn ? 'power3.out' : ease,
        stagger: inHero && introOn ? 0.12 : M.headStagger,
        delay: inHero ? (introOn ? 0.1 : 0.25) : 0,
        scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 88%', once: true },
        onComplete: () => split.revert(), // back to the plain heading: clean text, reflows on resize
        paused: !!inHero && introPlaying(),
      });
      if (inHero && tw.paused()) afterIntro(() => tw.play());
    });
  });

  // Reveals, batched so items in one row stagger together.
  gsap.set('[data-reveal]', { autoAlpha: 0, y: M.revealY });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 92%',
    once: true,
    onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: M.revealDur, ease, stagger: M.revealStagger, overwrite: true }),
  });

  // Work stack: the next card slides over, the one below eases back and dims,
  // and each photo drifts as its card arrives.
  const cards = gsap.utils.toArray<HTMLElement>('[data-stack]');
  cards.forEach((card, i) => {
    const next = cards[i + 1];
    const img = card.querySelector('[data-stack-img]');
    if (img) gsap.fromTo(img, { yPercent: -8, scale: 1.16 }, {
      yPercent: 0, scale: 1.06, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'top top', scrub: true },
    });
    if (!next) return;
    // Transform and opacity only: a filter on a full-screen layer flickers
    // to black in Chrome while scrolling.
    const st = { trigger: next, start: 'top bottom', end: 'top top', scrub: true };
    const scale = Number(card.dataset.stackScale ?? 0.92);
    if (scale !== 1) gsap.to(card.querySelector('[data-stack-inner]'), { scale, ease: 'none', force3D: true, scrollTrigger: st });
    gsap.to(card.querySelector('[data-stack-dim]'), { opacity: 0.55, ease: 'none', scrollTrigger: { ...st } });
  });

  // Service stack on the overview: same idea, pinned cards.
  const svc = gsap.utils.toArray<HTMLElement>('[data-pin-stack]');
  svc.forEach((card, i) => {
    const next = svc[i + 1];
    if (!next) return;
    const st = { trigger: next, start: 'top bottom', end: 'top top', scrub: true };
    gsap.to(card.querySelector('[data-pin-inner]'), { scale: 0.94, ease: 'none', force3D: true, scrollTrigger: st });
    gsap.to(card.querySelector('[data-stack-dim]'), { opacity: 0.5, ease: 'none', scrollTrigger: { ...st } });
  });

  // Image that opens from inset to full width.
  gsap.utils.toArray<HTMLElement>('[data-grow]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 10% 0% 10% round 24px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 95%', end: 'top 20%', scrub: true },
    });
  });

  // Photos open from the bottom as they arrive, and the photo inside settles.
  // Runs on the photo frames of galleries, steps, crew and cards.
  const frames = gsap.utils.toArray<HTMLElement>('.g, .frame, .step-media, .crew .pic, .dcard-ph, [data-photo]')
    .filter((el) => !el.closest('[data-hero], [data-stack], [data-pin-stack]'));
  ScrollTrigger.batch(frames, {
    start: 'top 90%',
    once: true,
    onEnter: (els) => {
      gsap.fromTo(els, { clipPath: 'inset(18% 0% 0% 0%)', y: 40 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: 1.4, ease, stagger: 0.08, clearProps: 'clipPath,transform' });
      els.forEach((el) => {
        const img = el.querySelector('img');
        if (img && !img.hasAttribute('data-parallax')) gsap.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease, clearProps: 'transform' });
      });
    },
  });

  // Photo bands and accordion strips zoom out slowly while they cross the screen.
  gsap.utils.toArray<HTMLElement>('.band img, .acc-link img, .films .film img').forEach((img) => {
    gsap.fromTo(img, { scale: 1.16 }, {
      scale: 1, ease: 'none',
      scrollTrigger: { trigger: img.closest('li, a, .film') ?? img, start: 'top bottom', end: 'bottom 40%', scrub: true },
    });
  });

  // The red marker draws itself behind key words.
  gsap.utils.toArray<HTMLElement>('.hl').forEach((el) => {
    gsap.fromTo(el, { backgroundSize: '0% 0.42em' }, {
      backgroundSize: '100% 0.42em', duration: 1.1, ease: 'power3.inOut', delay: el.closest('[data-hero]') ? 1 : 0.25,
      scrollTrigger: el.closest('[data-hero]') ? undefined : { trigger: el, start: 'top 85%', once: true },
    });
  });

  // Quiet parallax inside image frames.
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax || 8);
    gsap.fromTo(el, { yPercent: -amount, scale: 1 + amount / 50 }, {
      yPercent: amount, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  // Count-up numbers. Keeps any suffix such as "+".
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.textContent?.trim().replace(/^[\d.,]+/, '') ?? ''; // "+", " day"
    // Thousands separator per language: 100,000 in English, 100.000 in Dutch.
    const fmt = new Intl.NumberFormat(document.documentElement.lang.startsWith('nl') ? 'nl-NL' : 'en-GB');
    const obj = { v: 0 };
    gsap.to(obj, {
      v: target, duration: 1.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => (el.textContent = fmt.format(Math.round(obj.v)) + suffix),
    });
  });
});

/* Buttons: the hover fill starts where the pointer comes in and leaves where it goes out. */
const btnAt = (e: MouseEvent) => {
  const b = (e.target as Element).closest<HTMLElement>('.btn');
  if (!b || (e.relatedTarget instanceof Node && b.contains(e.relatedTarget))) return;
  const r = b.getBoundingClientRect();
  b.style.setProperty('--x', `${e.clientX - r.left}px`);
  b.style.setProperty('--y', `${e.clientY - r.top}px`);
};
document.addEventListener('mouseover', btnAt);
document.addEventListener('mouseout', btnAt);

/* Custom cursor lives in src/scripts/cursor.ts. */

// Images that finish loading change the page height; keep triggers accurate.
addEventListener('load', () => ScrollTrigger.refresh());

// Horizontal pinned scroll ("How it works"): the section pins and the track
// slides left as you scroll down. Desktop only; phones get a vertical list.
gsap.matchMedia().add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray<HTMLElement>('[data-hscroll]').forEach((section) => {
    const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
    if (!track) return;
    const distance = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });
  });
});

// Footer wordmark rises into place as the page bottom arrives.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const mark = document.querySelector<HTMLElement>('[data-footer-mark] svg');
  if (mark) gsap.fromTo(mark, { yPercent: 60 }, {
    yPercent: 0, ease: 'none',
    scrollTrigger: { trigger: mark.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true },
  });
});

// Logo marquee: an endless GSAP loop that speeds up with scroll velocity.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  gsap.utils.toArray<HTMLElement>('[data-marquee-track]').forEach((track) => {
    const loop = gsap.to(track, { xPercent: -50, ease: 'none', duration: 45, repeat: -1 });
    let boost = 1;
    // Pause on hover, and with the button for keyboard and screen reader users.
    const section = track.closest('section');
    const toggle = section?.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    let held = false;
    section?.addEventListener('mouseenter', () => loop.pause());
    section?.addEventListener('mouseleave', () => { if (!held) loop.resume(); });
    toggle?.addEventListener('click', () => {
      held = !held;
      held ? loop.pause() : loop.resume();
      toggle.setAttribute('aria-pressed', String(held));
      toggle.querySelector('[data-marquee-label]')!.textContent = held ? toggle.dataset.play! : toggle.dataset.pause!;
    });
    ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        if (loop.paused()) return;
        boost = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 5);
        gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true });
        gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.2, ease: 'power2.out' });
      },
    });
  });
});

// About manifesto: letters fill from pale to ink in reading order while the
// stage is pinned; photos marked data-drift float past at their own speed.
gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
  const man = document.querySelector<HTMLElement>('[data-manifesto]');
  const text = man?.querySelector<HTMLElement>('[data-manifesto-text]');
  if (man && text) {
    document.fonts.ready.then(() => {
      const split = SplitText.create(text, { type: 'words,chars', aria: 'hidden' });
      gsap.fromTo(split.chars, { color: 'rgb(34 28 24 / 0.14)' }, {
        color: 'rgb(34 28 24 / 1)', ease: 'none', stagger: 0.04,
        scrollTrigger: { trigger: man, start: 'top top', end: 'bottom bottom', scrub: true },
      });
    });
  }
  gsap.utils.toArray<HTMLElement>('[data-drift]').forEach((el) => {
    const speed = Number(el.dataset.drift || 1);
    const section = el.closest('[data-manifesto], [data-where]') ?? el.parentElement!;
    gsap.fromTo(el, { y: () => innerHeight * 0.35 * speed }, {
      y: () => -innerHeight * 0.35 * speed, ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
    });
  });
});
