// What we measure, in one place. Nothing is sent until the visitor accepts
// analytics: analytics.ts then sets window.phamTrack and fires
// 'pham:analytics-ready'. Never send names, email addresses or form answers.
//
//   booking        click to a cal.com page            { where, label }
//   quote          click on "request a quote"         { where, label }
//   email          any other email link               { where, label }
//   link_click     every other link                   { where, label, to }
//   video_play     a film starts                      { label }
//   section_view   a section reaches mid-screen       { section, position }
//   calendar_view  the Cal.com calendar has loaded    { show }     (ShowPage)
//   slot_booked    a slot is booked in that calendar  { show }     (ShowPage)
//   brief_step     a step of the brief is completed   { step }     (ContactPage)
//   brief_mail     the finished brief opens in mail                (ContactPage)
type Props = Record<string, string | number>;
declare global {
  interface Window {
    phamTrack?: (event: string, props?: Props) => void;
  }
}

const track = (event: string, props: Props = {}) => window.phamTrack?.(event, { page: location.pathname, ...props });
const text = (el: Element) => (el.getAttribute('aria-label') || el.textContent || '').replace(/[→↓↗]/g, '').replace(/\s+/g, ' ').trim().slice(0, 80);

const sectionName = (s: HTMLElement) => {
  const label = s.getAttribute('aria-labelledby');
  const name = s.dataset.section || s.id || (s.hasAttribute('data-hero') && 'hero') || label?.replace(/-(h|title)$/, '')
    || s.getAttribute('aria-label') || text(s.querySelector('h1, h2, h3') ?? s).slice(0, 40);
  return /^faq-|-faq$/.test(name) ? 'faq' : name;
};
const place = (el: Element) => {
  if (el.closest('[data-nav]')) return 'menu';
  if (el.closest('[data-footer]')) return 'footer';
  const s = el.closest<HTMLElement>('main section, main [data-section]');
  return s ? sectionName(s) : 'other';
};

document.addEventListener('click', (ev) => {
  const target = ev.target as Element;
  const yt = target.closest<HTMLElement>('yt-lite');
  if (yt && !yt.dataset.tracked) {
    yt.dataset.tracked = '1';
    track('video_play', { label: yt.dataset.title ?? '' });
  }
  const a = target.closest<HTMLAnchorElement>('a[href]');
  if (!a) return;
  const cta = a.dataset.cta;
  const props = { where: cta ?? place(a), label: text(a) };
  if (a.protocol === 'mailto:') track(cta?.includes('quote') ? 'quote' : 'email', props);
  else if (a.hostname === 'cal.com') track('booking', props);
  else track('link_click', { ...props, to: a.host === location.host ? a.pathname + a.hash : a.hostname });
});

// Plain <video controls> does not bubble 'play', so listen on the way down.
document.addEventListener('play', (ev) => {
  const v = ev.target as HTMLVideoElement;
  if (!v.controls || v.dataset.tracked) return;
  v.dataset.tracked = '1';
  track('video_play', { label: v.getAttribute('aria-label') ?? '' });
}, true);

// Each section counts once, when it crosses the middle of the screen.
const watchSections = () => {
  const all = [...document.querySelectorAll<HTMLElement>('main section:not([aria-hidden="true"]), main aside[data-section]')];
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    track('section_view', { section: sectionName(e.target as HTMLElement), position: all.indexOf(e.target as HTMLElement) + 1 });
  }), { rootMargin: '-50% 0px -50% 0px' });
  all.forEach((s) => io.observe(s));
};
document.addEventListener('pham:analytics-ready', watchSections, { once: true });

export {};
