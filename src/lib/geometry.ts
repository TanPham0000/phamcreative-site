import type { Camera, Venue } from '../data/camera-plan';

export const SENSOR_W = 35.6; // full-frame, mm
export const SENSOR_H = 20.0; // 16:9 active height, mm
export const hfov = (f: number) => 2 * Math.atan(SENSOR_W / 2 / f);
export const vfovDeg = (f: number) => (2 * Math.atan(SENSOR_H / 2 / f) * 180) / Math.PI;

export function seats(v: Venue): [number, number, number][] {
  const out: [number, number, number][] = [];
  const s = v.seating;
  for (let r = 0; r < s.rows; r++) {
    const x = s.firstRowX + r * s.rowPitch;
    for (let i = 0; i < s.seatsPerSide; i++) {
      const z = s.aisle + i * s.seatPitch;
      out.push([x, 0, z], [x, 0, -z]);
    }
  }
  if (v.balcony) {
    const x0 = v.length / 2 - v.balcony.depth + 0.5;
    for (let r = 0; r < v.balcony.rows; r++) {
      for (let i = 0; i < s.seatsPerSide; i++) {
        const z = s.aisle + i * s.seatPitch;
        const y = v.balcony.height + 0.3 * (r + 1);
        out.push([x0 + r * 0.9, y, z], [x0 + r * 0.9, y, -z]);
      }
    }
  }
  return out;
}

/** 2D top view as an SVG string. */
export function floorplanSVG(v: Venue, cams: Camera[], opts: { scale?: number; pad?: number } = {}) {
  const S = opts.scale ?? 34, P = opts.pad ?? 56;
  const L = v.length, W = v.width;
  const X = (x: number) => P + (x + L / 2) * S;
  const Y = (z: number) => P + (z + W / 2) * S;
  const w = L * S + P * 2 + 40, h = W * S + P * 2;
  const o: string[] = [];
  const txt = (x: number, y: number, s: string, a = 'middle', cls = 'fp-t') => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" class="${cls}">${s}</text>`;
  o.push(`<rect x="${X(-L / 2)}" y="${Y(-W / 2)}" width="${L * S}" height="${W * S}" class="fp-room"/>`);
  if (v.balcony) {
    o.push(`<rect x="${X(L / 2 - v.balcony.depth)}" y="${Y(-W / 2)}" width="${v.balcony.depth * S}" height="${W * S}" class="fp-balc"/>`);
    o.push(txt(X(L / 2 - v.balcony.depth / 2), Y(W / 2) - 10, `BALCONY +${v.balcony.height} M`));
  }
  const st = v.stage;
  o.push(`<rect x="${X(-L / 2)}" y="${Y(-st.width / 2)}" width="${st.depth * S}" height="${st.width * S}" class="fp-stage"/>`);
  const cx = -L / 2 + st.depth / 2;
  o.push(`<circle cx="${X(cx)}" cy="${Y(0)}" r="${1.5 * S}" class="fp-red"/>`);
  o.push(`<circle cx="${X(cx)}" cy="${Y(0)}" r="${0.15 * S}" class="fp-speaker"/>`);
  o.push(`<rect x="${X(-L / 2) + 2}" y="${Y(-3.6)}" width="${0.14 * S}" height="${7.2 * S}" class="fp-screen"/>`);
  o.push(txt(X(cx), Y(st.width / 2) - 10, `STAGE ${st.depth} × ${st.width} M`));
  for (const [x, y, z] of seats(v)) {
    o.push(`<rect x="${(X(x) - 0.23 * S).toFixed(1)}" y="${(Y(z) - 0.23 * S).toFixed(1)}" width="${(0.46 * S).toFixed(1)}" height="${(0.46 * S).toFixed(1)}" rx="2" class="${y > 0 ? 'fp-seat2' : 'fp-seat'}"/>`);
  }
  if (v.riser) o.push(`<rect x="${X(v.riser.x - v.riser.width / 2)}" y="${Y(-v.riser.depth / 2)}" width="${v.riser.width * S}" height="${v.riser.depth * S}" class="fp-riser"/>`);
  for (const c of cams) {
    const p = [c.pos[0], c.pos[2]], t = [c.target[0], c.target[2]];
    const a = Math.atan2(t[1] - p[1], t[0] - p[0]), d = c.roaming ? 5 : Math.hypot(t[0] - p[0], t[1] - p[1]), hh = hfov(c.lens) / 2;
    const p1 = [p[0] + d * Math.cos(a - hh), p[1] + d * Math.sin(a - hh)], p2 = [p[0] + d * Math.cos(a + hh), p[1] + d * Math.sin(a + hh)];
    o.push(`<path data-cam="${c.id}" class="fp-cone" d="M${X(p[0])} ${Y(p[1])} L${X(p1[0])} ${Y(p1[1])} L${X(p2[0])} ${Y(p2[1])} Z"/>`);
  }
  for (const c of cams) {
    const x = X(c.pos[0]), y = Y(c.pos[2]);
    o.push(`<g data-cam="${c.id}" class="fp-cam"><circle cx="${x}" cy="${y}" r="${0.36 * S}"/>${txt(x, y + 0.13 * S, String(c.id), 'middle', 'fp-n')}</g>`);
  }
  o.push(`<line x1="${X(-L / 2)}" y1="${P - 22}" x2="${X(L / 2)}" y2="${P - 22}" class="fp-dim"/>`);
  o.push(txt(X(0), P - 30, `${L} M`));
  o.push(`<line x1="${X(L / 2) + 22}" y1="${Y(-W / 2)}" x2="${X(L / 2) + 22}" y2="${Y(W / 2)}" class="fp-dim"/>`);
  o.push(txt(X(L / 2) + 34, Y(0), `${W} M`, 'start'));
  return `<svg viewBox="0 0 ${w} ${h}" class="floorplan" role="img" aria-label="Top view of the ${v.hall} with camera positions">${o.join('')}</svg>`;
}

/** Isometric line drawing of the room for the pinned "day" section. */
export function wireSVG(v: Venue, cams: Camera[]) {
  const L = v.length, W = v.width;
  const k = 24;
  const iso = (x: number, z: number, y = 0): [number, number] => [560 + (x - z) * k, 250 + (x + z) * k * 0.5 - y * k];
  const o: string[] = [];
  const path = (pts: [number, number][], cls: string, close = true) =>
    o.push(`<path class="${cls}" d="M${pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L')}${close ? ' Z' : ''}"/>`);
  const box = (x0: number, x1: number, z0: number, z1: number, h: number, cls: string) => {
    const b: [number, number][] = [iso(x0, z0), iso(x1, z0), iso(x1, z1), iso(x0, z1)];
    const t: [number, number][] = [iso(x0, z0, h), iso(x1, z0, h), iso(x1, z1, h), iso(x0, z1, h)];
    path(t, cls);
    b.forEach((p, i) => o.push(`<line class="${cls}" x1="${p[0]}" y1="${p[1]}" x2="${t[i][0]}" y2="${t[i][1]}"/>`));
  };
  path([iso(-L / 2, -W / 2), iso(L / 2, -W / 2), iso(L / 2, W / 2), iso(-L / 2, W / 2)], 'w-floor');
  box(-L / 2, -L / 2 + v.stage.depth, -v.stage.width / 2, v.stage.width / 2, v.stage.height, 'w-line');
  path([iso(-L / 2, -3.6, 1.4), iso(-L / 2, 3.6, 1.4), iso(-L / 2, 3.6, 5.2), iso(-L / 2, -3.6, 5.2)], 'w-line');
  const cx = -L / 2 + v.stage.depth / 2;
  path(Array.from({ length: 48 }, (_, i) => iso(cx + 1.5 * Math.cos((i / 48) * Math.PI * 2), 1.5 * Math.sin((i / 48) * Math.PI * 2), v.stage.height + 0.01)), 'w-red');
  const s = v.seating;
  for (let r = 0; r < s.rows; r++) {
    const x = s.firstRowX + r * s.rowPitch;
    for (const sg of [1, -1]) {
      const a = iso(x, sg * s.aisle, 0.45), b = iso(x, sg * (s.aisle + (s.seatsPerSide - 1) * s.seatPitch), 0.45);
      o.push(`<line class="w-seat" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`);
    }
  }
  if (v.balcony) box(L / 2 - v.balcony.depth, L / 2, -W / 2, W / 2, v.balcony.height, 'w-dim');
  const sp = iso(cx, 0, 1.8);
  for (const c of cams.filter((c) => !c.roaming)) {
    const p = iso(c.pos[0], c.pos[2], c.pos[1]);
    o.push(`<line class="w-sight" x1="${p[0]}" y1="${p[1]}" x2="${sp[0]}" y2="${sp[1]}"/>`);
    o.push(`<rect class="w-cam" x="${p[0] - 6}" y="${p[1] - 5}" width="12" height="10"/>`);
  }
  // people for the "full" state
  const ppl: string[] = [];
  for (let r = 0; r < s.rows; r++) for (let i = 0; i < s.seatsPerSide; i += 1) for (const sg of [1, -1]) {
    const p = iso(s.firstRowX + r * s.rowPitch, sg * (s.aisle + i * s.seatPitch), 1.2);
    ppl.push(`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2"/>`);
  }
  o.push(`<g class="w-people">${ppl.join('')}</g>`);
  return `<svg viewBox="0 0 1120 640" class="wire" aria-hidden="true">${o.join('')}</svg>`;
}
