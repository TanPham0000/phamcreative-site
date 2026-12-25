import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { Camera, Venue } from '../data/camera-plan';
import { seats, vfovDeg } from '../lib/geometry';

const V = THREE.Vector3;

export async function init(canvas: HTMLCanvasElement, venue: Venue, cams: Camera[], opts: { screen?: string; onPick: (id: number) => void; onLens?: (id: number, f: number) => void }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070707);
  const L = venue.length, W = venue.width, H = venue.height;

  const orbit = new THREE.PerspectiveCamera(38, 16 / 9, 0.1, 200);
  const HOME = new V(L * 0.95, 15, W * 1.13), HOME_T = new V(-1, 1, 0);
  orbit.position.copy(HOME);
  const controls = new OrbitControls(orbit, canvas);
  controls.target.copy(HOME_T); controls.enableDamping = true; controls.dampingFactor = 0.08;
  controls.minDistance = 6; controls.maxDistance = 45; controls.maxPolarAngle = Math.PI * 0.49;
  const pov = new THREE.PerspectiveCamera(30, 16 / 9, 0.05, 200);

  // lights (physically based in r170: bump intensities)
  scene.add(new THREE.HemisphereLight(0xfff1e0, 0x201810, 1.4));
  scene.add(new THREE.AmbientLight(0xffffff, 0.5));
  const stageX = -L / 2 + venue.stage.depth / 2;
  const spot = new THREE.SpotLight(0xfff4e6, 120, 40, 0.42, 0.55, 1.6);
  spot.position.set(-1, H - 0.2, 0); spot.target.position.set(stageX, venue.stage.height, 0);
  scene.add(spot, spot.target);
  const wash = new THREE.PointLight(0xffd9b0, 40, 30, 1.6); wash.position.set(3, H - 0.5, 0); scene.add(wash);

  const std = (color: number, o: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });
  const wall = std(0x3b2b21, { side: THREE.BackSide });
  const floor = std(0x3a2a1d, { roughness: 0.7, side: THREE.BackSide });
  const hide = new THREE.MeshBasicMaterial({ visible: false });
  const room = new THREE.Mesh(new THREE.BoxGeometry(L, H, W), [wall, wall, hide, floor, wall, wall]);
  room.position.y = H / 2; scene.add(room);
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(L, W), std(0x151210));
  ceiling.rotation.x = Math.PI / 2; ceiling.position.y = H - 0.01; ceiling.visible = false; scene.add(ceiling);

  const box = (w: number, h: number, d: number, c: number, x: number, y: number, z: number, o: THREE.MeshStandardMaterialParameters = {}) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), std(c, o)); m.position.set(x, y, z); scene.add(m); return m;
  };
  const st = venue.stage;
  box(st.depth, st.height, st.width, 0x151414, stageX, st.height / 2, 0);
  const carpet = new THREE.Mesh(new THREE.CircleGeometry(1.5, 64), std(0xe00000, { emissive: 0x300000, roughness: 0.9 }));
  carpet.rotation.x = -Math.PI / 2; carpet.position.set(stageX, st.height + 0.005, 0); scene.add(carpet);

  // Screens: the heat map look of the day on the main screen and both side walls.
  const canvasTex = (w: number, h: number) => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return { g: c.getContext('2d')!, t };
  };
  const main = canvasTex(1024, 576), side = canvasTex(1024, 360), sign = canvasTex(1536, 256);
  let heat: HTMLImageElement | null = null;
  const draw = () => {
    for (const { g } of [main, side]) {
      const { width: w, height: h } = g.canvas;
      g.fillStyle = '#210d0c'; g.fillRect(0, 0, w, h);
      if (heat) g.drawImage(heat, 0, (h - 576) / 2, 1024, 576);
    }
    main.g.fillStyle = '#faf7f5'; main.g.textAlign = 'center';
    main.g.font = '700 104px Switzer, sans-serif'; main.g.fillText(venue.screenText[0] ?? '', 512, 322);
    // The lit letters on stage.
    const s = sign.g; s.clearRect(0, 0, 1536, 256); s.textBaseline = 'alphabetic';
    s.fillStyle = '#ff2b1e'; s.font = '800 230px Switzer, sans-serif'; s.fillText('TED', 10, 215);
    const w1 = s.measureText('TED').width; s.font = '800 130px Switzer, sans-serif'; s.fillText('x', 16 + w1, 128);
    const w2 = s.measureText('x').width; s.fillStyle = '#fff6ee'; s.font = '500 212px Switzer, sans-serif'; s.fillText('Amsterdam', 24 + w1 + w2, 215, 1500 - w1 - w2);
    [main, side, sign].forEach(({ t }) => (t.needsUpdate = true));
  };
  draw();
  document.fonts?.load('800 118px Switzer').then(draw).catch(() => {});
  if (opts.screen) { const im = new Image(); im.onload = () => { heat = im; draw(); }; im.src = opts.screen; }
  const plane = (w: number, h: number, t: THREE.Texture, x: number, y: number, z: number, ry: number, transparent = false) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent }));
    m.rotation.y = ry; m.position.set(x, y, z); scene.add(m);
  };
  plane(6.4, 3.6, main.t, -L / 2 + 0.05, 4.05, 0, Math.PI / 2);
  plane(8, 2.8, side.t, 0.5, 4.2, W / 2 - 0.05, Math.PI);
  plane(8, 2.8, side.t, 0.5, 4.2, -W / 2 + 0.05, 0);
  plane(6.6, 1.1, sign.t, -L / 2 + 0.9, st.height + 0.55, 0, Math.PI / 2, true);
  // Red-lit plants on both sides of the stage.
  const leaf = std(0x6e1712, { emissive: 0x2a0503 });
  for (const z of [-4, 4]) {
    box(0.35, 0.4, 0.35, 0x151414, -L / 2 + 0.9, st.height + 0.2, z);
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.9, 4), leaf), a = i * 2.4;
      m.position.set(-L / 2 + 0.9 + Math.cos(a) * 0.28, st.height + 0.75 + (i % 5) * 0.2, z + Math.sin(a) * 0.28);
      m.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); scene.add(m);
    }
  }

  // speaker
  const skin = std(0xc9a58a, { roughness: 0.7 }), cloth = std(0xcfc9bf), dark = std(0x1b1b1f, { roughness: 0.8 });
  const sp = new THREE.Group();
  const mesh = (g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); sp.add(o); return o; };
  mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.88, 14), dark, 0, 0.44, -0.09);
  mesh(new THREE.CylinderGeometry(0.075, 0.06, 0.88, 14), dark, 0, 0.44, 0.09);
  mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.14, 18), dark, 0, 0.92, 0);
  mesh(new THREE.CylinderGeometry(0.2, 0.155, 0.5, 20), cloth, 0, 1.24, 0).scale.set(0.62, 1, 1);
  mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.58, 12), cloth, 0.02, 1.2, -0.23);
  mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.58, 12), cloth, 0.02, 1.2, 0.23);
  mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.1, 12), skin, 0, 1.56, 0);
  mesh(new THREE.SphereGeometry(0.1, 24, 18), skin, 0, 1.69, 0).scale.set(0.95, 1.18, 0.88);
  mesh(new THREE.SphereGeometry(0.106, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), std(0x2a1d15), -0.022, 1.715, 0).scale.set(0.98, 1.12, 0.92);
  // face points at the audience (+x): eyes, nose, mouth
  const eye = std(0x111111, { roughness: 0.4 });
  mesh(new THREE.SphereGeometry(0.012, 10, 8), eye, 0.088, 1.71, -0.034);
  mesh(new THREE.SphereGeometry(0.012, 10, 8), eye, 0.088, 1.71, 0.034);
  mesh(new THREE.ConeGeometry(0.014, 0.04, 10), skin, 0.1, 1.675, 0).rotation.z = -Math.PI / 2;
  mesh(new THREE.BoxGeometry(0.004, 0.008, 0.04), std(0x7a3a30), 0.093, 1.635, 0);
  // headset mic and a clicker hand raised slightly toward the room
  mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.09, 6), dark, 0.07, 1.65, -0.07).rotation.x = Math.PI / 2.6;
  sp.position.set(stageX, st.height, 0); scene.add(sp);

  // balcony + riser
  if (venue.balcony) {
    const b = venue.balcony, bx = L / 2 - b.depth / 2;
    box(b.depth, 0.3, W, 0x2c2119, bx, b.height - 0.15, 0);
    box(0.06, 1, W, 0x1a1a1a, L / 2 - b.depth + 0.03, b.height + 0.5, 0);
    for (let i = 0; i < b.rows; i++) box(0.9, 0.3 * (i + 1), W, 0x2c2119, L / 2 - b.depth + 0.5 + i * 0.9, b.height + 0.15 * (i + 1), 0);
  }
  if (venue.riser) { const r = venue.riser; box(r.width, r.height, r.depth, 0x1a1a1a, r.x, r.height / 2, 0); }

  // audience
  const pts = seats(venue);
  const chair = std(0x222222);
  const seatIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.46, 0.08, 0.46), chair, pts.length);
  const backIM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.46, 0.46), chair, pts.length);
  const torsoIM = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.19, 0.17, 0.6, 10), std(0xffffff), pts.length);
  const headIM = new THREE.InstancedMesh(new THREE.SphereGeometry(0.105, 12, 10), std(0xffffff, { roughness: 0.7 }), pts.length);
  const d = new THREE.Object3D(), col = new THREE.Color();
  const clothes = [0x1f2a3a, 0x2b2b2b, 0x6b5a4a, 0x3d4a3a, 0x8a8278, 0x5a2a2a, 0x2a3440, 0xb8b0a4, 0x444a55];
  const skins = [0xe0b99a, 0xc99a78, 0x8d5f44, 0xf0cfb4, 0x6e4a34, 0xb98a6a];
  const rnd = (i: number) => { const t = Math.sin(i * 127.1) * 43758.5453; return t - Math.floor(t); };
  pts.forEach(([x, y, z], i) => {
    const jx = (rnd(i) - 0.5) * 0.06, jz = (rnd(i + 9) - 0.5) * 0.06, hs = 0.92 + rnd(i + 3) * 0.18;
    d.scale.set(1, 1, 1); d.position.set(x, y + 0.45, z); d.updateMatrix(); seatIM.setMatrixAt(i, d.matrix);
    d.position.set(x + 0.22, y + 0.7, z); d.updateMatrix(); backIM.setMatrixAt(i, d.matrix);
    d.position.set(x + 0.04 + jx, y + 0.78 * hs, z + jz); d.scale.set(1, hs, 1); d.updateMatrix(); torsoIM.setMatrixAt(i, d.matrix);
    d.scale.set(1, 1, 1); d.position.set(x + jx, y + 1.2 * hs, z + jz); d.updateMatrix(); headIM.setMatrixAt(i, d.matrix);
    torsoIM.setColorAt(i, col.setHex(clothes[Math.floor(rnd(i + 5) * clothes.length)]));
    headIM.setColorAt(i, col.setHex(skins[Math.floor(rnd(i + 7) * skins.length)]));
  });
  [seatIM, backIM, torsoIM, headIM].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; scene.add(m); });

  // cameras
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.5, metalness: 0.4 });
  const selMat = new THREE.MeshStandardMaterial({ color: 0xe0301e, roughness: 0.5, emissive: 0x400a05 });
  const lensMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4, metalness: 0.5 });
  const label = (text: string, sel: boolean) => {
    const c = document.createElement('canvas'); c.width = 256; c.height = 96; const g = c.getContext('2d')!;
    g.fillStyle = sel ? '#e0301e' : 'rgba(12,12,12,.88)'; g.fillRect(8, 14, 240, 68);
    g.fillStyle = sel ? '#faf7f5' : '#f2f0ec'; g.font = '700 40px "Space Mono", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 128, 50);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
  type Rig = { group: THREE.Group; body: THREE.Mesh; stand: THREE.Object3D; sprite: THREE.Sprite; texN: THREE.Texture; texS: THREE.Texture; lines: THREE.LineSegments; face: THREE.Mesh };
  const rigs = new Map<number, Rig>();
  const venueLens = new Map(cams.map((c) => [c.id, c.lens])); // starting view per camera, for zoom limits
  const pickables: THREE.Object3D[] = [];
  for (const c of cams) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.17, 0.26), bodyMat);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.28, 16), lensMat); lens.rotation.x = Math.PI / 2; lens.position.z = 0.26;
    g.add(body, lens); g.position.set(...c.pos); g.lookAt(new V(...c.target)); scene.add(g);
    let stand: THREE.Object3D;
    if (!c.roaming) {
      const tri = new THREE.Group(), h = c.pos[1] - c.base - 0.1;
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI * 2) / 3;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, Math.hypot(h, 0.35), 6), lensMat);
        leg.position.set(c.pos[0] + Math.cos(a) * 0.175, c.base + h / 2, c.pos[2] + Math.sin(a) * 0.175);
        leg.lookAt(new V(c.pos[0], c.pos[1] - 0.1, c.pos[2])); leg.rotateX(Math.PI / 2); tri.add(leg);
      }
      stand = tri;
    } else {
      const op = new THREE.Group(), ox = c.pos[0] - 0.35, oz = c.pos[2] - 0.05;
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.86, 12), dark); a.position.set(ox, 0.43, oz);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.62, 12), std(0x2b2b2b)); b.position.set(ox, 1.17, oz);
      const hd = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), skin); hd.position.set(ox, 1.62, oz);
      op.add(a, b, hd); stand = op;
    }
    scene.add(stand);
    const texN = label(`CAM ${c.id}`, false), texS = label(`CAM ${c.id}`, true);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texN, depthTest: false, transparent: true }));
    sprite.scale.set(1.05, 0.39, 1); sprite.position.set(c.pos[0], c.pos[1] + 0.55, c.pos[2]); sprite.renderOrder = 10; scene.add(sprite);
    const lines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22 }));
    const face = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xe0301e, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false }));
    scene.add(lines, face);
    [body, lens, sprite].forEach((o) => { o.userData.cam = c.id; pickables.push(o); });
    rigs.set(c.id, { group: g, body, stand, sprite, texN, texS, lines, face });
  }

  let selected = cams[0].id, mode: 'orbit' | 'pov' = 'orbit';
  const frustum = (c: Camera) => {
    const pos = new V(...c.pos), tgt = new V(...c.target);
    const dir = tgt.clone().sub(pos), dist = dir.length(); dir.normalize();
    const right = new V().crossVectors(dir, new V(0, 1, 0)).normalize(), up = new V().crossVectors(right, dir).normalize();
    const hh = Math.tan((vfovDeg(c.lens) * Math.PI) / 360) * dist, hw = (hh * 16) / 9, ctr = pos.clone().add(dir.multiplyScalar(dist));
    const cs = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ctr.clone().add(right.clone().multiplyScalar(a * hw)).add(up.clone().multiplyScalar(b * hh)));
    const seg: THREE.Vector3[] = [];
    cs.forEach((p) => seg.push(pos, p));
    for (let i = 0; i < 4; i++) seg.push(cs[i], cs[(i + 1) % 4]);
    return { lines: new THREE.BufferGeometry().setFromPoints(seg), face: new THREE.BufferGeometry().setFromPoints([cs[0], cs[1], cs[2], cs[0], cs[2], cs[3]]) };
  };
  function update() {
    for (const c of cams) {
      const r = rigs.get(c.id)!, sel = c.id === selected, f = frustum(c);
      r.lines.geometry.dispose(); r.face.geometry.dispose(); r.lines.geometry = f.lines; r.face.geometry = f.face;
      (r.lines.material as THREE.LineBasicMaterial).color.setHex(sel ? 0xe0301e : 0xffffff);
      (r.lines.material as THREE.LineBasicMaterial).opacity = sel ? 0.95 : 0.22;
      r.body.material = sel ? selMat : bodyMat;
      (r.sprite.material as THREE.SpriteMaterial).map = sel ? r.texS : r.texN;
      (r.sprite.material as THREE.SpriteMaterial).needsUpdate = true;
      const ov = mode === 'orbit';
      r.lines.visible = ov; r.face.visible = ov && sel; r.sprite.visible = ov;
      r.group.visible = ov || !sel; r.stand.visible = ov || !sel;
    }
    ceiling.visible = mode === 'pov';
    const c = cams.find((x) => x.id === selected)!;
    pov.fov = vfovDeg(c.lens); pov.position.set(...c.pos); pov.lookAt(...c.target); pov.updateProjectionMatrix();
  }

  // picking
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  let down: { x: number; y: number } | null = null;
  canvas.addEventListener('pointerdown', (e) => (down = { x: e.clientX, y: e.clientY }));
  canvas.addEventListener('pointerup', (e) => {
    if (mode !== 'orbit' || !down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
    if (moved > 6) return;
    const r = canvas.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, orbit);
    const hit = ray.intersectObjects(pickables, false)[0];
    if (hit) opts.onPick(hit.object.userData.cam);
  });

  canvas.addEventListener('wheel', (e) => {
    if (mode !== 'pov') return;
    e.preventDefault();
    const c = cams.find((x) => x.id === selected)!;
    const base = venueLens.get(c.id)!, lo = base * 0.7, hi = base * 1.4;
    c.lens = Math.round(Math.min(hi, Math.max(lo, c.lens * Math.exp(-e.deltaY * 0.0015))));
    update();
    opts.onLens?.(c.id, c.lens);
  }, { passive: false });

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); orbit.aspect = pov.aspect = w / h; orbit.updateProjectionMatrix(); pov.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas); resize();

  let visible = true;
  new IntersectionObserver((en) => (visible = en[0].isIntersecting)).observe(canvas);
  renderer.setAnimationLoop(() => {
    if (!visible) return;
    if (mode === 'orbit') { controls.update(); renderer.render(scene, orbit); } else renderer.render(scene, pov);
  });
  update();

  return {
    select(id: number) { selected = id; update(); },
    update,
    setMode(m: 'orbit' | 'pov') { mode = m; controls.enabled = m === 'orbit'; update(); },
    setFull(full: boolean) { torsoIM.visible = full; headIM.visible = full; },
    reset() { orbit.position.copy(HOME); controls.target.copy(HOME_T); },
  };
}
