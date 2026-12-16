// Conversion tracking hook. Every booking, email and phone link carries
// data-cta="<where>". When analytics is chosen (Vercel, Plausible), send the
// event here; one place to change.
declare global {
  interface Window {
    phamTrack?: (event: string, props: Record<string, string>) => void;
  }
}

document.addEventListener('click', (ev) => {
  const a = (ev.target as Element).closest<HTMLAnchorElement>('a[data-cta]');
  if (!a) return;
  const href = a.getAttribute('href') ?? '';
  const kind = href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'phone' : 'booking';
  window.phamTrack?.(kind, { where: a.dataset.cta ?? 'unknown', page: location.pathname });
});

export {};
