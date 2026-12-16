/* Plays the opening card chosen by the head script in Base.astro (html.intro-on,
   html[data-intro]). When it ends, the class goes and 'pham:intro-done' fires so
   the hero animation starts right as the page is revealed. Click or any key skips. */
import { gsap } from 'gsap';

const root = document.documentElement;
const el = document.querySelector<HTMLElement>('[data-intro-el]');

// The hero may start before the card is gone (as the shutter opens), so the
// release and the clean-up are separate.
let released = false;
function release() {
  if (released) return;
  released = true;
  window.dispatchEvent(new Event('pham:intro-done'));
}
function done() {
  root.classList.remove('intro-on');
  delete root.dataset.intro;
  release();
}

if (el && root.classList.contains('intro-on')) {
  const v = root.dataset.intro;
  const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
  const letters = [...el.querySelectorAll<HTMLElement>('[data-intro-mark] span')];
  const mark = q<HTMLElement>('[data-intro-mark]');
  const dot = letters[letters.length - 1];
  const ease = 'expo.out';
  const tl = gsap.timeline({ onComplete: done });

  // Every version: the letters rise one by one, the red dot lands last.
  gsap.set(mark, { clipPath: 'inset(-10% -5% -10% -5%)' });
  // Soft rise: each letter eases up while it fades in and sharpens.
  tl.from(letters.slice(0, -1), { yPercent: 70, autoAlpha: 0, filter: 'blur(6px)', duration: 1.1, ease: 'power3.out', stagger: 0.07 }, 0.15)
    .from(dot, { scale: 0, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)' }, 0.6);

  if (v === 'a') {
    // Card: a photo card opens in the middle and grows to fill the screen.
    const card = q<HTMLElement>('[data-intro-card]');
    const img = document.querySelector<HTMLImageElement>('[data-hero-media] img');
    if (img) card.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    tl.to(card, { clipPath: 'inset(36% 38% 36% 38% round 14px)', duration: 0.7, ease }, 1.15)
      .to(mark, { autoAlpha: 0, duration: 0.3 }, 1.25)
      .to(card, { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 1, ease: 'expo.inOut' }, 1.75)
      .to(el, { autoAlpha: 0, duration: 0.35 }, 2.7);
  } else if (v === 'b') {
    // Shutter: a frame counter runs to 100, then the screen opens top and bottom.
    const count = q<HTMLElement>('[data-intro-count]');
    const n = { v: 0 };
    tl.to(el.querySelectorAll('.intro-count, .intro-place'), { opacity: 0.7, duration: 0.4 }, 0.2)
      .to(n, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => (count.textContent = String(Math.round(n.v)).padStart(3, '0')) }, 0.2)
      .to([mark, ...el.querySelectorAll('.intro-meta')], { autoAlpha: 0, y: -8, duration: 0.4, ease: 'power2.in' }, 1.6)
      .to(q('[data-intro-top]'), { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 1.8)
      .to(q('[data-intro-bottom]'), { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, 1.8)
      .call(release, [], 2.05); // the headline starts rising while the shutter opens
  } else {
    // Viewfinder: focus brackets close in on the name, REC blinks, a soft flash.
    const frame = q<HTMLElement>('[data-intro-frame]');
    tl.fromTo(frame, { opacity: 0, scale: 1.6 }, { opacity: 1, scale: 1, duration: 0.9, ease }, 0.1)
      .to(frame, { scale: 0.92, duration: 0.18, yoyo: true, repeat: 1, ease: 'power2.inOut' }, 1)
      .to(q('[data-intro-rec]'), { opacity: 1, duration: 0.2 }, 0.4)
      .to(q('[data-intro-rec] b'), { opacity: 0.2, duration: 0.3, repeat: 3, yoyo: true }, 0.6)
      .to(q('[data-intro-flash]'), { opacity: 0.9, duration: 0.08 }, 1.55)
      .set(el, { backgroundColor: 'transparent' }, 1.63)
      .set([mark, frame, q('[data-intro-rec]')], { autoAlpha: 0 }, 1.63)
      .to(q('[data-intro-flash]'), { opacity: 0, duration: 0.7, ease: 'power2.out' }, 1.63);
  }

  const skip = () => tl.progress(1);
  el.addEventListener('click', skip, { once: true });
  addEventListener('keydown', skip, { once: true });
} else {
  root.classList.remove('intro-on');
}
