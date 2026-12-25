// Bozor sinovi: biznes xonasi 3D (three.js) — izometrik diorama uslubi
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

/* Sahna ikki nusxada ishlaydi: City (o'yinchi xonasi) va City2 (raqib xonasi, o'z rangida) */
const makeCity = NAME => {
const RV = NAME === 'City2';

const scoreOf = s => s[0] * 0.6 + s[1] * 0.08 + s[2] * 0.4;
const lvlOf = s => { const v = scoreOf(s); return v < 44 ? 0 : v < 56 ? 1 : v < 68 ? 2 : v < 82 ? 3 : 4; };
const brokenOf = s => scoreOf(s) < 26 || s[0] < 2;
/* bino darajasi bor joyda xona kichrayib ketmaydi */
let BN = 0;
const eL = s => BN ? Math.min(3, Math.max(lvlOf(s), Math.min(2, BN))) : lvlOf(s), eB = s => BN ? false : brokenOf(s);
const LVLN = ['Kichkina boshlanish', 'Kichik biznes', 'Tanilgan joy', 'Katta biznes', 'Shahar brendi'];

/* xona o'lchami: orqa-chap burchak qotib turadi, xona o'ngga va oldinga kengayadi */
const X0 = -3.9, Z0 = -2.05, WH = 2.5, T = 0.24;
const SIZE = [[2.9, 2.3], [4.3, 2.9], [6.0, 3.6], [8.4, 4.7], [13.6, 6.6]];
const BROKE = [2.6, 2.1];
const WMAX = 13.6, DMAX = 6.4, ZW = 7.8, ZD = 4.3; // ZW/ZD: asosiy mebel zonasi
const DXC = 7.8, DZC = 2.5; // katta bosqichlarda qo'shiladigan yangi zallar siljishi
const AREA = (w, d) => Math.round(w * d * 3);

/* ---------- yordamchilar ---------- */
const matCache = {};
const M = (c, o = {}) => {
  const mk = () => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.75, metalness: o.m ?? 0, emissive: o.e ?? 0, emissiveIntensity: o.ei ?? 1, transparent: o.t != null, opacity: o.t ?? 1, map: o.map || null, side: o.ds ? THREE.DoubleSide : THREE.FrontSide });
  if (o.map || o.own) return mk(); const k = c + JSON.stringify(o); return matCache[k] || (matCache[k] = mk());
};
const geoCache = {};
function rgeo(w, h, d, r) {
  const k = [w, h, d, r].map(v => v.toFixed(3)).join(); if (geoCache[k]) return geoCache[k];
  const s = Math.max(0.001, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
  const g = new THREE.BoxGeometry(w, h, d, 4, 4, 4), p = g.attributes.position, v = new THREE.Vector3(), c = new THREE.Vector3();
  const hx = w / 2 - s, hy = h / 2 - s, hz = d / 2 - s, cl = (a, m) => Math.max(-m, Math.min(m, a));
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); c.set(cl(v.x, hx), cl(v.y, hy), cl(v.z, hz)); v.sub(c); if (v.lengthSq() > 1e-9) v.setLength(s); v.add(c); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals(); return geoCache[k] = g;
}
const sh = m => { m.castShadow = true; m.receiveShadow = true; return m; };
const rb = (w, h, d, mat, x = 0, y = 0, z = 0, r = 0.03) => { const m = sh(new THREE.Mesh(r > 0 ? rgeo(w, h, d, r) : new THREE.BoxGeometry(w, h, d), mat)); m.position.set(x, y, z); return m; };
const cy = (rt, rbm, h, mat, x = 0, y = 0, z = 0, seg = 24) => { const m = sh(new THREE.Mesh(new THREE.CylinderGeometry(rt, rbm, h, seg), mat)); m.position.set(x, y, z); return m; };
const sp = (r, mat, x = 0, y = 0, z = 0) => { const m = sh(new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), mat)); m.position.set(x, y, z); return m; };
const G = (...a) => { const g = new THREE.Group(); a.forEach(o => o && g.add(o)); return g; };
const at = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.y = ry; return o; };
let texList = [];
function tex(w, h, draw, rep) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } texList.push(t); return t;
}
const hex = n => '#' + n.toString(16).padStart(6, '0');
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(12345);

/* ---------- teksturalar ---------- */
const FLOORS = {
  wood: (c, w, h) => { c.fillStyle = '#a07a57'; c.fillRect(0, 0, w, h); const n = 8; for (let i = 0; i < n; i++) { const y = i * h / n; let x = -((i * 173) % 400); while (x < w) { const L = 300 + ((i * 97 + Math.abs(x)) % 260); const t = ((i * 31 + Math.abs(x) * 7) % 24) - 12; c.fillStyle = `rgb(${160 + t},${121 + t * 0.8},${86 + t * 0.6})`; c.fillRect(x + 2, y + 2, L - 4, h / n - 4); x += L; } } },
  tile: (c, w, h) => { c.fillStyle = '#d9d4cb'; c.fillRect(0, 0, w, h); const n = 8; for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) { const t = ((i * 7 + j * 13) % 10) - 5; c.fillStyle = `rgb(${236 + t},${233 + t},${226 + t})`; c.fillRect(i * w / n + 3, j * h / n + 3, w / n - 6, h / n - 6); } },
  check: (c, w, h) => { const n = 8; for (let i = 0; i < n; i++)for (let j = 0; j < n; j++) { c.fillStyle = (i + j) % 2 ? '#2f2d2b' : '#ece6da'; c.fillRect(i * w / n, j * h / n, w / n, h / n); } },
  concrete: (c, w, h) => { c.fillStyle = '#9b9893'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { c.fillStyle = `rgba(${rnd() < .5 ? 60 : 200},${rnd() < .5 ? 60 : 200},${rnd() < .5 ? 60 : 200},.05)`; c.fillRect(rnd() * w, rnd() * h, 3, 3); } c.strokeStyle = 'rgba(60,60,60,.25)'; c.lineWidth = 3; c.strokeRect(0, 0, w, h); },
  carpet: (c, w, h) => { c.fillStyle = '#8b6f86'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6000; i++) { c.fillStyle = `rgba(255,255,255,${rnd() * .05})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); } },
};
const WALLS = {
  brick: (c, w, h) => { c.fillStyle = '#d9c7b0'; c.fillRect(0, 0, w, h); const bh = 48, bw = 150; for (let r = 0; r * bh < h; r++)for (let x = -(r % 2) * bw / 2; x < w; x += bw) { const t = rnd() * 26 - 13; c.fillStyle = `rgb(${176 + t},${98 + t * .6},${68 + t * .4})`; c.fillRect(x + 4, r * bh + 4, bw - 8, bh - 8); } },
  plaster: base => (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let i = 0; i < 4000; i++) { c.fillStyle = `rgba(110,85,60,${rnd() * .04})`; c.fillRect(rnd() * w, rnd() * h, 2, 2); } },
  panel: base => (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(x, 0, 3, h); c.fillStyle = 'rgba(255,255,255,.06)'; c.fillRect(x + 3, 0, 3, h); } },
  tiles: base => (c, w, h) => { c.fillStyle = '#c9cfcc'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64)for (let x = 0; x < w; x += 64) { c.fillStyle = base; c.fillRect(x + 2, y + 2, 60, 60); } },
};
function crackTex() {
  return tex(512, 512, (c, w, h) => {
    c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(40,30,25,.85)'; c.lineCap = 'round';
    const br = (x, y, a, len, wd) => { if (len < 8 || wd < .6) return; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); let px = x, py = y; for (let i = 0; i < 4; i++) { a += (rnd() - .5) * .9; px += Math.cos(a) * len / 4; py += Math.sin(a) * len / 4; c.lineTo(px, py); } c.stroke(); br(px, py, a + .5, len * .65, wd * .7); if (rnd() < .7) br(px, py, a - .6, len * .55, wd * .6); };
    br(260, 40, 1.4, 180, 5); br(120, 300, -.3, 150, 4); br(400, 260, 2.4, 140, 4);
    c.fillStyle = 'rgba(60,45,35,.35)'; for (let i = 0; i < 30; i++) { c.beginPath(); c.arc(rnd() * w, rnd() * h, rnd() * 10, 0, 7); c.fill(); }
  });
}
function signTex(text, bg, fg) {
  return tex(1024, 220, (c, w, h) => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.25)'; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28);
    let fs = 120; c.font = `700 ${fs}px Georgia, serif`; while (c.measureText(text).width > w - 90 && fs > 40) { fs -= 4; c.font = `700 ${fs}px Georgia, serif`; }
    c.fillStyle = fg; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, w / 2, h / 2 + 6);
  });
}
function boardTex(kind) {
  return tex(512, 384, (c, w, h) => {
    if (kind === 'menu') { c.fillStyle = '#2b2a27'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2e6cf'; c.font = 'bold 54px Georgia'; c.textAlign = 'center'; c.fillText('MENYU', w / 2, 72); c.font = '28px Georgia'; [['Espresso', '15'], ['Kapuchino', '22'], ['Latte', '24'], ['Somsa', '8'], ['Choy', '6']].forEach((a, i) => { c.textAlign = 'left'; c.fillText(a[0], 40, 135 + i * 48); c.textAlign = 'right'; c.fillText(a[1], w - 40, 135 + i * 48); }); c.strokeStyle = '#f2e6cf55'; c.lineWidth = 2; c.strokeRect(14, 14, w - 28, h - 28); }
    else if (kind === 'white') { c.fillStyle = '#f7f7f4'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2f5d9a'; c.lineWidth = 6; c.font = 'bold 60px Georgia'; c.fillStyle = '#2f5d9a'; c.fillText('A  B  C', 40, 90); c.fillStyle = '#c0392b'; c.fillText('2 + 3 = 5', 40, 180); c.strokeStyle = '#333'; c.lineWidth = 4; c.beginPath(); c.moveTo(300, 330); c.lineTo(360, 250); c.lineTo(420, 290); c.lineTo(480, 210); c.stroke(); }
    else if (kind === 'map') { c.fillStyle = '#cfe3ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#9cbf7f'; [[90, 120, 80, 60], [150, 250, 50, 70], [270, 110, 70, 50], [300, 200, 60, 80], [400, 130, 80, 60], [430, 290, 40, 30]].forEach(([x, y, a, b]) => { c.beginPath(); c.ellipse(x, y, a, b, .3, 0, 7); c.fill(); }); c.strokeStyle = '#c8693a'; c.setLineDash([10, 8]); c.lineWidth = 4; c.beginPath(); c.moveTo(110, 130); c.quadraticCurveTo(250, 30, 420, 140); c.stroke(); c.setLineDash([]); c.fillStyle = '#c0392b'; [[110, 130], [420, 140]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 10, 0, 7); c.fill(); }); }
    else if (kind === 'chart') { c.fillStyle = '#1e2430'; c.fillRect(0, 0, w, h); c.strokeStyle = '#5bc489'; c.lineWidth = 8; c.beginPath(); c.moveTo(30, 320); [[110, 270], [190, 290], [270, 200], [350, 220], [430, 120], [490, 80]].forEach(([x, y]) => c.lineTo(x, y)); c.stroke(); c.fillStyle = '#f2c14e'; for (let i = 0; i < 5; i++) c.fillRect(40 + i * 90, 340 - i * 14, 40, 20 + i * 14); }
    else if (kind === 'xray') { c.fillStyle = '#d8eef2'; c.fillRect(0, 0, w, h); c.fillStyle = '#26424a'; c.fillRect(30, 30, w - 60, h - 60); c.fillStyle = '#e8f4f6'; for (let i = 0; i < 8; i++) { c.beginPath(); c.ellipse(90 + i * 48, 150, 18, 45, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(90 + i * 48, 250, 18, 45, 0, 0, 7); c.fill(); } }
    else if (kind === 'tilesamp') { const cs = ['#c9b79c', '#8c9aa6', '#e5ddd0', '#7b5a43', '#b4c3b0', '#d6a77a']; for (let i = 0; i < 6; i++)for (let j = 0; j < 4; j++) { c.fillStyle = cs[(i + j * 2) % 6]; c.fillRect(i * w / 6 + 6, j * h / 4 + 6, w / 6 - 12, h / 4 - 12); } }
    else if (kind === 'poster') { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6b26b'); g.addColorStop(1, '#4fa3c7'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff3d6'; c.beginPath(); c.arc(w * .7, h * .35, 50, 0, 7); c.fill(); c.fillStyle = '#2d6a4f'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * .3, h * .45); c.lineTo(w * .6, h); c.fill(); }
    else if (kind === 'photo') { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#d9a06b'); g.addColorStop(1, '#6b4a3a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#f3dcc0'; c.beginPath(); c.arc(w / 2, h * .4, 60, 0, 7); c.fill(); c.fillRect(w / 2 - 90, h * .6, 180, h * .4); }
    else if (kind === 'sky') { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#bfd8ea'); g.addColorStop(1, '#f6e7cf'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(120,150,120,.55)'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(30 + i * 80, h - 30, 50 + (i % 3) * 15, 0, 7); c.fill(); } }
    else if (kind === 'closed') { c.fillStyle = '#f3efe6'; c.fillRect(0, 0, w, h); c.fillStyle = '#b8352a'; c.font = 'bold 120px Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('YOPIQ', w / 2, h / 2); }
  });
}

/* ---------- mebellar ---------- */
const DARK = () => M(0x2b2b2b, { m: 0.5, r: 0.4 });
const CREAM = () => M(0xf1e9dc, { r: 0.9 });
function table(top = 0xead8bd, r = 0.4) { return G(cy(r, r, 0.05, M(top, { r: 0.45 }), 0, 0.76, 0, 40), cy(0.035, 0.035, 0.72, DARK(), 0, 0.38, 0, 12), cy(0.22, 0.24, 0.03, DARK(), 0, 0.015, 0, 28), cy(0.05, 0.042, 0.09, M(0xf5f1ea, { r: 0.4 }), 0.1, 0.83, -0.08, 16)); }
function chair(col = 0x8a5a3a) {
  const s = M(col, { r: 0.6 }), g = G(rb(0.44, 0.06, 0.44, s, 0, 0.46, 0, 0.025), rb(0.44, 0.36, 0.05, s, 0, 0.7, -0.2, 0.02));
  g.children[1].rotation.x = -0.1; for (const [a, c] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(cy(0.018, 0.015, 0.46, DARK(), a * 0.18, 0.23, c * 0.18, 8)); return g;
}
function stool(col = 0x8a5a3a) { return G(cy(0.17, 0.17, 0.06, M(col, { r: 0.6 }), 0, 0.66, 0), cy(0.025, 0.025, 0.64, DARK(), 0, 0.32, 0, 8), cy(0.16, 0.16, 0.02, DARK(), 0, 0.01, 0)); }
function plant(sz = 1, pot = 0xd9cbb5) {
  const g = G(cy(0.24 * sz, 0.18 * sz, 0.44 * sz, M(pot, { r: 0.8 }), 0, 0.22 * sz, 0), cy(0.21 * sz, 0.21 * sz, 0.02, M(0x3b2a1f), 0, 0.43 * sz, 0));
  const lf = [M(0x3f7a3a, { r: 0.6, ds: 1 }), M(0x5a9a4a, { r: 0.6, ds: 1 })];
  const leafG = new THREE.SphereGeometry(0.1, 8, 5), dummy = new THREE.Object3D(), mats = [[], []];
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4, len = (0.6 + (i % 3) * 0.16) * sz, h0 = 0.44 * sz, pts = [];
    for (let k = 0; k <= 6; k++) { const t = k / 6; pts.push(new THREE.Vector3(Math.cos(a) * t * len * 0.8, h0 + Math.sin(t * 1.9) * len * 1.1, Math.sin(a) * t * len * 0.8)); }
    const cv = new THREE.CatmullRomCurve3(pts); g.add(new THREE.Mesh(new THREE.TubeGeometry(cv, 10, 0.008 * sz, 4), M(0x4a6b33)));
    for (let k = 2; k < 12; k++) {
      const t = k / 12, p = cv.getPoint(t), tg = cv.getTangent(t);
      for (const sd of [-1, 1]) { const l = dummy; const z = (1 - Math.abs(t - 0.5)) * 0.9 * sz; l.scale.set(0.12, 0.03, 0.9 * z); const side = new THREE.Vector3().crossVectors(tg, new THREE.Vector3(0, 1, 0)).normalize().multiplyScalar(sd); l.position.copy(p).addScaledVector(side, 0.07 * z); l.lookAt(p.clone().addScaledVector(side, 1).add(new THREE.Vector3(0, -0.4, 0))); l.updateMatrix(); mats[i % 2].push(l.matrix.clone()); }
    }
  }
  mats.forEach((list, j) => { const im = new THREE.InstancedMesh(leafG, lf[j], list.length); list.forEach((m, n) => im.setMatrixAt(n, m)); im.castShadow = true; g.add(im); });
  return g;
}
function bush(sz = 1) { const g = G(cy(0.2 * sz, 0.16 * sz, 0.34 * sz, M(0xe8e0d2, { r: 0.8 }), 0, 0.17 * sz, 0)); const lm = M(0x4f8a45, { r: 0.7 }); for (let i = 0; i < 7; i++) g.add(sp(0.16 * sz, lm, Math.cos(i) * 0.12 * sz, (0.45 + (i % 3) * 0.08) * sz, Math.sin(i) * 0.12 * sz)); return g; }
function counter(w, d, h, front, top) { const g = G(rb(w, h, d, M(front, { r: 0.7 }), 0, h / 2, 0, 0.04), rb(w + 0.08, 0.07, d + 0.1, M(top, { r: 0.35, m: 0.1 }), 0, h + 0.03, 0, 0.03)); for (let i = 0; i < Math.floor(w / 0.45); i++) g.add(rb(0.02, h * 0.8, 0.02, M(0x000000, { t: 0.15 }), -w / 2 + 0.3 + i * 0.45, h / 2, d / 2 + 0.005, 0)); return g; }
function desk(w = 1.3, d = 0.65, col = 0xd8c3a5) { const g = G(rb(w, 0.05, d, M(col, { r: 0.5 }), 0, 0.74, 0, 0.02)); for (const a of [-1, 1]) g.add(rb(0.05, 0.72, d - 0.08, DARK(), a * (w / 2 - 0.06), 0.36, 0, 0.01)); return g; }
function monitor(screen = 0x2b3f5c) { return G(rb(0.56, 0.34, 0.03, M(0x1d1d1d, { r: 0.4 }), 0, 1.06, 0, 0.015), rb(0.5, 0.28, 0.01, M(screen, { e: screen, ei: 0.6 }), 0, 1.06, 0.017, 0), cy(0.02, 0.02, 0.15, DARK(), 0, 0.84, -0.03, 8), rb(0.2, 0.015, 0.14, DARK(), 0, 0.77, -0.03, 0.005)); }
function laptop() { const g = G(rb(0.36, 0.02, 0.25, M(0xb9bcc0, { m: 0.6, r: 0.3 }), 0, 0.775, 0, 0.008)); const s = rb(0.36, 0.24, 0.015, M(0xb9bcc0, { m: 0.6, r: 0.3 }), 0, 0.88, -0.12, 0.006); s.rotation.x = -0.25; g.add(s); const sc = rb(0.32, 0.2, 0.004, M(0x3a6ea5, { e: 0x3a6ea5, ei: 0.6 }), 0, 0.885, -0.11, 0); sc.rotation.x = -0.25; g.add(sc); return g; }
function sofa(w = 1.6, col = 0x6d7f8c) { const m = M(col, { r: 0.85 }); const g = G(rb(w, 0.28, 0.75, m, 0, 0.26, 0, 0.08), rb(w, 0.5, 0.2, m, 0, 0.55, -0.28, 0.08), rb(0.18, 0.42, 0.75, m, -w / 2 + 0.09, 0.4, 0, 0.07), rb(0.18, 0.42, 0.75, m, w / 2 - 0.09, 0.4, 0, 0.07)); const cm = M(0xf0ebe2, { r: 0.9 }); g.add(rb(0.34, 0.3, 0.1, cm, -w / 2 + 0.38, 0.6, -0.12, 0.06)); g.children[4].rotation.z = 0.15; return g; }
function cbox(w = 0.4, h = 0.3, d = 0.35) { return G(rb(w, h, d, M(0xb88a58, { r: 0.85 }), 0, h / 2, 0, 0.015), rb(0.06, 0.005, d + 0.004, M(0xd8c9a8), 0, h + 0.001, 0, 0)); }
function shelfW(w, rows, fill) { const g = new THREE.Group(); for (let i = 0; i < rows; i++) { const y = i * 0.5; g.add(rb(w, 0.05, 0.3, M(0x6e4429, { r: 0.6 }), 0, y, 0.15, 0.015)); if (fill) fill(g, y + 0.025, i); } return g; }
function rack(w, h, rows, fill, col = 0x4a4d52) {
  const g = new THREE.Group(), m = M(col, { m: 0.6, r: 0.4 });
  for (const a of [-1, 1]) for (const b of [0, 1]) g.add(rb(0.04, h, 0.04, m, a * (w / 2 - 0.02), h / 2, b * 0.4 + 0.02, 0.005));
  for (let i = 0; i < rows; i++) { const y = 0.12 + i * (h - 0.15) / (rows - 1 || 1); g.add(rb(w, 0.03, 0.44, m, 0, y, 0.22, 0.005)); if (fill) fill(g, y + 0.015, i); }
  return g;
}
function frame(w, h, kind, fcol = 0x2b2522) { const g = G(rb(w, h, 0.04, M(fcol), 0, 0, 0.02, 0.01)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.08, h - 0.08), typeof kind === 'number' ? M(kind, { r: 0.9 }) : M(0xffffff, { map: boardTex(kind), r: 0.85 })); p.position.z = 0.045; g.add(p); return g; }
function pendant(col = 0x2a2a2a, kind = 'cone') {
  const g = G(cy(0.006, 0.006, 0.9, DARK(), 0, WH - 0.45, 0, 6));
  if (kind === 'cone') { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.22, 0.2, 28, 1, true), M(col, { r: 0.5, m: 0.3, ds: 1 })); s.position.y = WH - 0.98; s.castShadow = true; g.add(s); }
  else if (kind === 'globe') g.add(sp(0.16, M(0xfff4e0, { e: 0xffd9a0, ei: 0.9, r: 0.3 }), 0, WH - 1.02, 0));
  else { g.children[0].scale.y = 0.45; g.children[0].position.y = WH - 0.2; g.add(rb(0.8, 0.05, 0.26, M(0xf4f4f2, { e: 0xffffff, ei: 0.7 }), 0, WH - 0.42, 0, 0.02)); }
  const bulb = sp(0.06, M(0xffffff, { e: 0xffc070, ei: 3.5, own: 1 }), 0, kind === 'panel' ? WH - 0.46 : WH - 1.07, 0); if (kind === 'panel') bulb.scale.set(0.01, 0.01, 0.01); bulb.castShadow = false; g.add(bulb);
  g.userData.lamp = bulb; return g;
}
function cup(col = 0xf5f1ea) { return cy(0.05, 0.04, 0.09, M(col, { r: 0.4 }), 0, 0.045, 0, 16); }
function jar(col, h = 0.24) { return G(cy(0.08, 0.08, h, M(col, { r: 0.5 }), 0, h / 2, 0, 18), cy(0.085, 0.085, 0.04, M(0x2b2b2b), 0, h + 0.02, 0, 18)); }
function bottle(col, h = 0.22) { return G(cy(0.045, 0.05, h, M(col, { r: 0.3 }), 0, h / 2, 0, 14), cy(0.02, 0.02, 0.06, M(0xeeeeee), 0, h + 0.03, 0, 8)); }
function prod(col, w = 0.16, h = 0.22) { return G(rb(w, h, 0.14, M(col, { r: 0.6 }), 0, h / 2, 0, 0.01)); }
function rug(r, col) { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 48), M(col, { r: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.receiveShadow = true; return G(m); }
function rugR(w, d, col) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), M(col, { r: 1 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.006; m.receiveShadow = true; return G(m); }
function clock() { return G((() => { const c = cy(0.2, 0.2, 0.04, M(0xf7f3ea), 0, 0, 0.02, 32); c.rotation.x = Math.PI / 2; return c; })(), (() => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.02, 8, 32), DARK()); r.position.z = 0.03; return r; })(), rb(0.015, 0.13, 0.01, DARK(), 0, 0.05, 0.05, 0), rb(0.1, 0.015, 0.01, DARK(), 0.04, 0, 0.05, 0)); }
function car(col) {
  const m = M(col, { r: 0.35, m: 0.3 }), g = G(rb(1.8, 0.42, 0.86, m, 0, 0.42, 0, 0.16), rb(0.98, 0.26, 0.8, M(0x2a3540, { r: 0.15, m: 0.4 }), -0.1, 0.74, 0, 0.08), rb(0.86, 0.09, 0.74, m, -0.1, 0.9, 0, 0.04));
  for (const [x, z] of [[-0.58, 0.42], [0.58, 0.42], [-0.58, -0.42], [0.58, -0.42]]) { const w = cy(0.19, 0.19, 0.14, M(0x1c1c1c, { r: 0.8 }), x, 0.19, z, 20); w.rotation.x = Math.PI / 2; g.add(w); const h = cy(0.1, 0.1, 0.15, M(0xc9ccd0, { m: 0.8, r: 0.3 }), x, 0.19, z, 14); h.rotation.x = Math.PI / 2; g.add(h); }
  g.add(rb(0.04, 0.08, 0.18, M(0xfff1c8, { e: 0xffe0a0, ei: 0.8 }), 0.9, 0.48, 0.26, 0.01), rb(0.04, 0.08, 0.18, M(0xfff1c8, { e: 0xffe0a0, ei: 0.8 }), 0.9, 0.48, -0.26, 0.01));
  return g;
}
function tire() { const t = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.09, 10, 24), M(0x1e1e1e, { r: 0.85 })); t.rotation.x = Math.PI / 2; t.castShadow = true; return t; }
function tires(n) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const t = tire(); t.position.y = 0.09 + i * 0.18; g.add(t); } return g; }
function suitcase(col, h = 0.55) { return G(rb(0.4, h, 0.2, M(col, { r: 0.5 }), 0, h / 2 + 0.04, 0, 0.04), rb(0.16, 0.04, 0.03, DARK(), 0, h + 0.06, 0, 0.01), cy(0.03, 0.03, 0.04, DARK(), -0.14, 0.02, 0, 8), cy(0.03, 0.03, 0.04, DARK(), 0.14, 0.02, 0, 8)); }
function globe() { return G(cy(0.1, 0.13, 0.04, M(0x6e4429), 0, 0.02, 0), cy(0.012, 0.012, 0.18, M(0xb08a4a, { m: 0.6 }), 0, 0.12, 0, 8), sp(0.17, M(0x4f8fbf, { r: 0.4 }), 0, 0.36, 0)); }
function ring() { const r = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.025, 10, 40), M(0xffffff, { e: 0xfff2dc, ei: 1.2 })); r.position.y = 1.5; return G(r, cy(0.012, 0.012, 1.4, DARK(), 0, 0.7, 0, 8), cy(0.16, 0.16, 0.02, DARK(), 0, 0.01, 0, 16), rb(0.08, 0.14, 0.01, M(0x111111), 0, 1.5, 0.02, 0.01)); }
function softbox() { const g = G(cy(0.012, 0.012, 1.5, DARK(), 0, 0.75, 0, 8)); for (let i = 0; i < 3; i++) { const l = cy(0.008, 0.008, 0.5, DARK(), Math.cos(i * 2.1) * 0.12, 0.2, Math.sin(i * 2.1) * 0.12, 6); l.rotation.z = Math.cos(i * 2.1) * 0.5; l.rotation.x = -Math.sin(i * 2.1) * 0.5; g.add(l); } const b = rb(0.5, 0.5, 0.18, M(0x222222), 0, 1.55, 0, 0.02); g.add(b, rb(0.46, 0.46, 0.01, M(0xffffff, { e: 0xfff6e8, ei: 1 }), 0, 1.55, 0.095, 0)); return g; }
function tripodCam() { const g = new THREE.Group(); for (let i = 0; i < 3; i++) { const l = cy(0.01, 0.01, 1.2, DARK(), Math.cos(i * 2.1) * 0.15, 0.58, Math.sin(i * 2.1) * 0.15, 6); l.rotation.z = Math.cos(i * 2.1) * 0.25; l.rotation.x = -Math.sin(i * 2.1) * 0.25; g.add(l); } g.add(rb(0.22, 0.15, 0.12, M(0x1b1b1b, { r: 0.4 }), 0, 1.22, 0, 0.02)); const ln = cy(0.05, 0.05, 0.12, M(0x111111), 0, 1.22, 0.11, 16); ln.rotation.x = Math.PI / 2; g.add(ln); return g; }
function mannequin(col) { return G(cy(0.12, 0.14, 0.03, DARK(), 0, 0.015, 0), cy(0.015, 0.015, 0.8, DARK(), 0, 0.42, 0, 8), rb(0.36, 0.55, 0.22, M(col, { r: 0.8 }), 0, 1.05, 0, 0.1), sp(0.08, M(0xe8dccb), 0, 1.4, 0)); }
function clothesRack() { const g = G(cy(0.015, 0.015, 1.4, DARK(), -0.6, 0.75, 0, 8), cy(0.015, 0.015, 1.4, DARK(), 0.6, 0.75, 0, 8)); const bar = cy(0.015, 0.015, 1.25, DARK(), 0, 1.42, 0, 8); bar.rotation.z = Math.PI / 2; g.add(bar); [0xc8693a, 0x3f6e9a, 0xe7dccb, 0x2f6b4f, 0x8b3a52, 0xd9b44a].forEach((c, i) => g.add(rb(0.07, 0.62, 0.36, M(c, { r: 0.9 }), -0.48 + i * 0.19, 1.07, 0, 0.03))); return g; }
function dentalChair() {
  const w = M(0x2f9c8f, { r: 0.5 }), wh = M(0xf2f4f3, { r: 0.4 });
  const g = G(cy(0.18, 0.24, 0.32, wh, 0, 0.16, 0), rb(0.5, 0.12, 0.95, w, 0, 0.42, 0.05, 0.05), rb(0.5, 0.65, 0.12, w, 0, 0.72, -0.4, 0.05), rb(0.36, 0.1, 0.5, w, 0, 0.32, 0.65, 0.04));
  g.children[2].rotation.x = -0.35; g.children[3].rotation.x = 0.5;
  const arm = cy(0.018, 0.018, 1.3, wh, 0.45, 0.65, -0.45, 8); g.add(arm, rb(0.6, 0.03, 0.03, wh, 0.2, 1.3, -0.45, 0.01), rb(0.22, 0.08, 0.12, wh, -0.08, 1.28, -0.4, 0.03), rb(0.18, 0.02, 0.08, M(0xfff8e0, { e: 0xfff1c8, ei: 1 }), -0.08, 1.235, -0.4, 0));
  return g;
}
function bed() { const g = G(rb(0.7, 0.1, 1.6, M(0xf2f4f3, { r: 0.6 }), 0, 0.6, 0, 0.04), rb(0.66, 0.08, 1.5, M(0xbfe3dd, { r: 0.9 }), 0, 0.68, 0, 0.04), rb(0.4, 0.1, 0.25, M(0xffffff, { r: 0.9 }), 0, 0.76, -0.6, 0.05)); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(cy(0.02, 0.02, 0.56, M(0xb0b5b8, { m: 0.6 }), a * 0.3, 0.28, b * 0.72, 8)); return g; }
function cooler() { return G(rb(0.3, 0.9, 0.3, M(0xf2f2f2, { r: 0.5 }), 0, 0.45, 0, 0.04), cy(0.13, 0.13, 0.4, M(0x9fd3ea, { r: 0.1, t: 0.7 }), 0, 1.1, 0, 20)); }
function bricks() { const g = new THREE.Group(), m = M(0xb4613f, { r: 0.9 }); g.add(rb(0.9, 0.1, 0.7, M(0xa88a5c), 0, 0.05, 0, 0.01)); for (let y = 0; y < 4; y++)for (let i = 0; i < 3; i++)for (let j = 0; j < 2; j++) g.add(rb(0.27, 0.1, 0.32, m, -0.29 + i * 0.29, 0.15 + y * 0.105, -0.17 + j * 0.34, 0.01)); return g; }
function paint(col) { return G(cy(0.12, 0.12, 0.26, M(0xd7d9dc, { m: 0.5, r: 0.4 }), 0, 0.13, 0, 18), cy(0.121, 0.121, 0.12, M(col, { r: 0.6 }), 0, 0.14, 0, 18)); }
function ladder() { const g = new THREE.Group(), m = M(0xc9a46a, { r: 0.7 }); for (const a of [-1, 1]) { const r = rb(0.05, 1.9, 0.05, m, a * 0.22, 0.95, 0, 0.01); g.add(r); } for (let i = 0; i < 6; i++) g.add(rb(0.44, 0.04, 0.05, m, 0, 0.2 + i * 0.3, 0, 0.01)); g.rotation.x = -0.18; return g; }
function windowPVC() { const g = G(rb(0.8, 1.1, 0.08, M(0xf6f6f4, { r: 0.4 }), 0, 0, 0, 0.02), rb(0.66, 0.96, 0.02, M(0xbcd8e6, { r: 0.1, m: 0.2 }), 0, 0, 0.04, 0), rb(0.04, 0.96, 0.05, M(0xf6f6f4), 0, 0, 0.05, 0.005)); return g; }
function houseModel() { const g = G(rb(0.9, 0.05, 0.7, M(0x8fae6e), 0, 0.79, 0, 0.01), rb(0.5, 0.32, 0.4, M(0xf1e6d6), 0, 0.98, 0, 0.01)); const r = new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.25, 4), M(0xb4613f)); r.position.y = 1.26; r.rotation.y = Math.PI / 4; r.scale.z = 0.8; r.castShadow = true; g.add(r); return g; }
function fridge() { return G(rb(0.8, 1.8, 0.6, M(0xe9ecee, { r: 0.4, m: 0.3 }), 0, 0.9, 0, 0.04), rb(0.7, 1.55, 0.02, M(0xcfe8f2, { e: 0xbfe0ff, ei: 0.35, r: 0.1 }), 0, 0.95, 0.31, 0), ...[0, 1, 2, 3].map(i => rb(0.66, 0.02, 0.4, M(0xcfd3d6), 0, 0.35 + i * 0.4, 0.05, 0)), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => bottleAt(i))); }
function bottleAt(i) { const b = bottle([0xd94a3a, 0x3fa45b, 0xf2c14e, 0x4f73c4][i % 4], 0.22); b.position.set(-0.24 + (i % 4) * 0.16, 0.37 + Math.floor(i / 4) * 0.8, 0.08); return b; }
function lightbox(kind, w, h) { const g = G(rb(w, h, 0.05, M(0xdedede), 0, 0, 0.025, 0.01)); const p = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.08, h - 0.08), new THREE.MeshStandardMaterial({ map: boardTex(kind), emissive: 0xffffff, emissiveMap: null, emissiveIntensity: 0.25 })); p.position.z = 0.055; g.add(p); return g; }
function bell() { return G(cy(0.06, 0.06, 0.015, M(0xc9a44a, { m: 0.8, r: 0.3 }), 0, 0.01, 0, 16), sp(0.05, M(0xd4b050, { m: 0.8, r: 0.25 }), 0, 0.04, 0)); }
function register() { return G(rb(0.34, 0.12, 0.3, M(0x2b2b2b, { r: 0.4 }), 0, 0.06, 0, 0.02), rb(0.26, 0.16, 0.03, M(0x2b2b2b), 0, 0.2, -0.08, 0.01), rb(0.22, 0.11, 0.005, M(0x6fd0a0, { e: 0x6fd0a0, ei: 0.5 }), 0, 0.2, -0.063, 0)); }
function stringLights(w) { const g = new THREE.Group(); const n = Math.round(w / 0.22); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n; const b = sp(0.035, M(0xfff1d0, { e: 0xffc070, ei: 2 }), x, -Math.sin(((i % 6) / 6) * Math.PI) * 0.12, 0); b.castShadow = false; g.add(b); } return g; }
function bucket() { return G(cy(0.13, 0.11, 0.26, M(0x3f6e9a, { r: 0.6 }), 0, 0.13, 0, 18)); }
function trash() { return G(sp(0.18, M(0x1f1f1f, { r: 0.3 }), 0, 0.15, 0), sp(0.15, M(0x1f1f1f, { r: 0.3 }), 0.22, 0.12, 0.08)); }
function rubble(n = 6) { const g = new THREE.Group(); for (let i = 0; i < n; i++) { const r = rb(0.1 + rnd() * 0.14, 0.06 + rnd() * 0.08, 0.1 + rnd() * 0.12, M([0xb8a894, 0x9b8e7f, 0xc9bba7][i % 3], { r: 1 }), (rnd() - 0.5) * 0.6, 0.04, (rnd() - 0.5) * 0.5, 0.01); r.rotation.set(rnd(), rnd() * 3, rnd()); g.add(r); } return g; }
function planks() { const m = M(0x8a6a48, { r: 0.9 }); const a = rb(1.5, 0.12, 0.04, m, 0, 0, 0, 0.01), b = rb(1.5, 0.12, 0.04, m, 0, 0, 0.02, 0.01); a.rotation.z = 0.55; b.rotation.z = -0.55; return G(a, b); }
function poster(kind, w = 0.7, h = 0.5) { return frame(w, h, kind); }

/* ---------- odamlar (yumshoq, dumaloq shakllar) ---------- */
const SKIN = [0xe9b98f, 0xd7a27a, 0xc68863, 0xf0c8a0], HAIR = [0x2a1d15, 0x4a3020, 0x1b1b1b, 0x6b4a2b], PANTS = [0x2f3a4f, 0x3b3b3b, 0x5a4632, 0x283848];
const SHIRT = [0xc8693a, 0x4f73c4, 0x2f8a5c, 0xc2648c, 0xe0b04a, 0x7a5fb3, 0xe9e3d8, 0x3a8a9a];
function capsule(r, len, mat) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 14), mat); m.castShadow = true; return m; }
function person(seed, pose = 'stand', shirtC) {
  const g = new THREE.Group(), sk = M(SKIN[seed % 4], { r: 0.7 }), pm = M(PANTS[seed % 4], { r: 0.8 }), shm = M(shirtC ?? SHIRT[seed % SHIRT.length], { r: 0.8 });
  const legs = [];
  for (const a of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(a * 0.075, 0.5, 0);
    const th = capsule(0.06, 0.16, pm); th.position.y = -0.12; hip.add(th);
    const knee = new THREE.Group(); knee.position.y = -0.24; const shn = capsule(0.055, 0.16, pm); shn.position.y = -0.12; knee.add(shn);
    const shoe = rb(0.1, 0.06, 0.17, M(0x2a2420), 0, -0.24, 0.03, 0.03); knee.add(shoe); hip.add(knee); g.add(hip); legs.push([hip, knee]);
  }
  const torso = capsule(0.15, 0.24, shm); torso.position.y = 0.8; torso.scale.z = 0.78; g.add(torso);
  const arms = [];
  for (const a of [-1, 1]) { const sh2 = new THREE.Group(); sh2.position.set(a * 0.19, 0.98, 0); const ar = capsule(0.045, 0.26, shm); ar.position.y = -0.17; sh2.add(ar); const hd = sp(0.045, sk, 0, -0.34, 0); sh2.add(hd); sh2.rotation.z = a * 0.12; g.add(sh2); arms.push(sh2); }
  const head = new THREE.Group(); head.position.y = 1.2; head.add(sp(0.125, sk, 0, 0, 0)); const hr = new THREE.Mesh(new THREE.SphereGeometry(0.132, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), M(HAIR[seed % 4], { r: 0.8 })); hr.position.set(0, 0.012, -0.01); hr.rotation.x = -0.25; head.add(hr); g.add(head);
  g.userData = { legs, arms, head, pose, ph: seed * 1.7 };
  if (pose === 'sit') { for (const [h, k] of legs) { h.rotation.x = -Math.PI / 2; k.rotation.x = Math.PI / 2; } arms.forEach(a => a.rotation.x = -0.6); }
  g.scale.setScalar(1.12);
  return g;
}

/* ---------- soha xonalari ---------- */
// Har bir element: [daraja, obyekt]; f.br = faqat inqirozda, f.nb = inqirozda yo'qoladi, f.tip = inqirozda ag'dariladi
const SECT = {
  ovqat:    { a: 0xc8693a, floor: 'wood', left: 'brick', back: '#e7d9c4', wain: 0x9c5536, sign: [0x5b3b26, '#f4e3c3'] },
  onlayn:   { a: 0x4f73c4, floor: 'concrete', left: ['panel', '#d9dee6'], back: '#e9ecf1', wain: 0x4f73c4, sign: [0x23324f, '#ffffff'] },
  chakana:  { a: 0x2f8a5c, floor: 'tile', left: ['plaster', '#e5efe6'], back: '#eef1ea', wain: 0x2f8a5c, sign: [0x1f5c3e, '#ffffff'] },
  gozallik: { a: 0xc2648c, floor: 'check', left: ['panel', '#f3dce6'], back: '#f6e8ee', wain: 0xc2648c, sign: [0x5a2a40, '#ffe6f0'] },
  talim:    { a: 0x3f7fb5, floor: 'wood', left: ['plaster', '#e9e2d2'], back: '#f1ead9', wain: 0x3f7fb5, sign: [0x23415f, '#ffffff'] },
  tibbiyot: { a: 0x22897a, floor: 'tile', left: ['tiles', '#e4f1ee'], back: '#f5f8f7', wain: 0x22897a, sign: [0x1a5f55, '#ffffff'] },
  avto:     { a: 0xc14a33, floor: 'concrete', left: 'brick', back: '#d9d6d0', wain: 0x55585f, sign: [0x222222, '#ffd233'] },
  qurilish: { a: 0xd6952a, floor: 'wood', left: ['panel', '#e8dcc6'], back: '#efe6d6', wain: 0xb4613f, sign: [0x4a3320, '#ffd78a'] },
  xizmat:   { a: 0x7a5fb3, floor: 'wood', left: ['plaster', '#e8e2ef'], back: '#f0ecf4', wain: 0x7a5fb3, sign: [0x3a2d5c, '#ffffff'] },
  turizm:   { a: 0x248aa3, floor: 'carpet', left: ['panel', '#e2ece9'], back: '#f3eee4', wain: 0x248aa3, sign: [0x184f5e, '#fff3d6'] },
};
const setRival = c => { const red = c === '#b8372b', a = red ? 0xb8372b : 0x2f62ad; for (const k in SECT) Object.assign(SECT[k], { a, wain: a, floor: SECT[k].floor === 'check' ? 'tile' : 'check', left: ['panel', red ? '#efd9d5' : '#d5dfee'], back: red ? '#f5e9e6' : '#e6ecf5', sign: [red ? 0x6e1d15 : 0x1f3f73, '#ffffff'] }); };
const BZ = Z0 + 0.02; // orqa devor yuzasi
const LX = X0 + 0.02; // chap devor yuzasi
const onB = (o, x, y, off = 0) => at(o, x, y, BZ + off, 0);
const onL = (o, z, y, off = 0) => at(o, LX + off, y, z, Math.PI / 2);
function seats(list, lv, x, z, n = 2, rot = 0, col) {
  const pos = n === 2 ? [[-0.62, 0, Math.PI / 2], [0.62, 0, -Math.PI / 2]] : [[-0.62, 0, Math.PI / 2], [0.62, 0, -Math.PI / 2], [0, 0.62, Math.PI], [0, -0.62, 0]];
  list.push([lv, at(table(), x, 0, z)]);
  pos.slice(0, n).forEach(([dx, dz, r], i) => list.push([lv, at(chair(col), x + dx, 0, z + dz, r), { tip: i === 0 }]));
}
function shelfFill(cols, kind = 'jar') { return (g, y, row) => { for (let i = 0; i < 5; i++) { const o = kind === 'jar' ? jar(cols[(i + row) % cols.length]) : kind === 'bottle' ? bottle(cols[(i + row) % cols.length]) : prod(cols[(i + row * 2) % cols.length]); o.position.set(-0.55 + i * 0.27, y, 0.15); g.add(o); } }; }

const BUILD = {
  ovqat(L, it, ps) {
    it(0, at(counter(2.3, 0.7, 0.95, 0xb9774c, 0x2f2723), -2.55, 0, -1.2));
    const em = G(rb(0.5, 0.48, 0.55, M(0xc9ccd0, { r: 0.25, m: 0.85 }), 0, 0.24, 0, 0.05), rb(0.48, 0.05, 0.53, M(0x2a2a2a), 0, 0.5, 0, 0.02)); it(0, at(em, -3.25, 1.02, -1.3));
    it(0, at(G(cup(), at(cup(), 0.14, 0.045, 0.05), at(cup(), 0.28, 0.045, -0.02)), -2.6, 1.02, -1.0));
    it(0, onB(frame(1.3, 0.85, 'menu', 0x5b3b26), -2.6, 1.75, 0.03));
    it(0, at(pendant(), -2.9, 0, -1.2)); seats(it.list, 0, -0.7, -0.15);
    it(1, at(G(rb(0.7, 0.32, 0.55, M(0xffffff, { r: 0.05, t: 0.35 }), 0, 0.16, 0, 0.03), ...[0, 1, 2, 3].map(i => { const s = sp(0.08, M([0xd49a5a, 0xb9643f, 0xe8c07a, 0xc98b4f][i])); s.scale.y = 0.6; s.position.set(-0.18 + (i % 2) * 0.32, 0.07, -0.12 + Math.floor(i / 2) * 0.24); return s; })), -1.85, 1.02, -1.15));
    it(1, at(pendant(), -2.1, 0, -1.2)); seats(it.list, 1, 0.5, 0.65); it(1, onL(frame(0.4, 0.55, 0xc8693a), -0.4, 1.7)); it(1, onL(frame(0.4, 0.55, 0xe3c27f), 0.25, 1.7));
    it(2, at(G(shelfW(1.3, 2, shelfFill([0x7a4b2a, 0xe8dccb, 0x5a3a22, 0xc9a46a, 0x9c5536]))), 1.3, 1.35, BZ)); it(2, at(plant(1), 1.75, 0, -1.6)); it(2, at(rug(0.9, 0xc9b28f), 0.5, 0, 0.65), { nb: 1 });
    it(3, at(pendant(), -1.3, 0, -1.2)); seats(it.list, 3, 2.3, 0.4); for (let i = 0; i < 3; i++) it(3, at(stool(), -3.2 + i * 0.6, 0, -0.6), { tip: i === 1 });
    it(4, at(stringLights(3.4), 2.1, WH - 0.1, BZ + 0.08)); seats(it.list, 4, 3.0, 1.5); it(4, at(plant(1.3), 3.45, 0, -1.6)); it(4, onB(clock(), 2.6, 1.95));
    ps.push([0, -2.6, -0.45, 0, 'stand'], [1, -2.0, -0.5, 0.3, 'stand'], [0, -1.32, -0.15, Math.PI / 2, 'sit'], [1, 1.12, 0.65, -Math.PI / 2, 'sit'], [3, 1.68, 0.4, Math.PI / 2, 'sit'], [4, 2.38, 1.5, Math.PI / 2, 'sit'], [2, 0.0, 1.1, 2.5, 'walk']);
    it.staff(1, -2.6, -1.72);
  },
  onlayn(L, it, ps) {
    const boxes = (g, y, r) => { for (let i = 0; i < 3; i++) { const b = cbox(0.34, 0.24 + ((i + r) % 2) * 0.08, 0.34); b.position.set(-0.4 + i * 0.4, y, 0.22); g.add(b); } };
    it(0, at(rack(1.3, 1.8, 3, boxes), -3.05, 0, BZ + 0.02)); it(0, at(desk(1.5, 0.75, 0xd8c3a5), -0.9, 0, -0.9)); it(0, at(laptop(), -1.2, 0, -0.95)); it(0, at(cbox(0.4, 0.3, 0.35), -0.55, 0.765, -0.9)); it(0, at(chair(0x30343a), -1.0, 0, -0.25, Math.PI), { tip: 1 });
    it(0, at(G(cbox(), at(cbox(0.36, 0.26, 0.3), 0.02, 0.3, 0)), -2.2, 0, 0.3)); it(0, at(pendant(0x30343a), -1.0, 0, -0.9));
    it(1, at(rack(1.3, 1.8, 3, boxes), -3.05 + 0, 0, -0.35, Math.PI / 2)); it(1, at(G(cbox(0.5, 0.36, 0.4), at(cbox(0.42, 0.3, 0.36), 0, 0.36, 0), at(cbox(0.38, 0.26, 0.34), 0.45, 0, 0.1)), 0.6, 0, 0.6)); it(1, onB(frame(0.9, 0.6, 'chart'), 0.6, 1.7));
    it(2, at(ring(), 1.6, 0, -1.2)); it(2, at(plant(0.9), 1.95, 0, 1.1)); it(2, at(pendant(0x30343a), 0.4, 0, -0.9)); it(2, at(G(rb(0.9, 0.04, 0.6, M(0x3f6e9a), 0, 0.3, 0, 0.01), ...[[-0.3, -0.22], [0.3, -0.22], [-0.3, 0.22], [0.3, 0.22]].map(([x, z]) => cy(0.06, 0.06, 0.08, DARK(), x, 0.06, z, 10)), at(cbox(0.5, 0.35, 0.4), 0, 0.32, 0)), 1.0, 0, 0.3));
    it(3, at(rack(1.2, 1.8, 3, boxes), 2.25, 0, BZ + 0.02)); it(3, at(desk(1.3, 0.7), 2.3, 0, 0.9, 0)); it(3, at(monitor(), 2.3, 0, 0.8)); it(3, at(chair(0x30343a), 2.3, 0, 1.45, Math.PI), { tip: 1 });
    it(4, at(G(cbox(0.6, 0.4, 0.5), at(cbox(0.5, 0.36, 0.45), 0.05, 0.4, 0), at(cbox(0.42, 0.3, 0.4), 0, 0.76, 0)), 3.3, 0, 1.6)); it(4, onB(frame(0.9, 0.6, 'photo'), 1.6, 1.8)); it(4, at(pendant(0x30343a), 2.3, 0, 0.9));
    ps.push([1, 1.6, -0.6, 3.6, 'stand'], [2, 0.9, 1.1, 0.5, 'stand'], [3, 2.3, 1.45, Math.PI, 'sit'], [0, -0.2, 0.5, 2.5, 'walk']);
    it.staff(0, -1.0, -0.3, Math.PI);
  },
  chakana(L, it, ps) {
    const fillP = shelfFill([0xd94a3a, 0x3fa45b, 0xf2c14e, 0x4f73c4, 0xe7dccb, 0xc2648c], 'prod');
    const um = M(0xe9e6df, { r: 0.6 }); const unit = () => G(rb(1.4, 1.9, 0.04, um, 0, 0.95, 0.02, 0.01), rb(0.05, 1.9, 0.36, um, -0.68, 0.95, 0.18, 0.01), rb(0.05, 1.9, 0.36, um, 0.68, 0.95, 0.18, 0.01), shelfW(1.3, 4, fillP).translateY(0.12));
    it(0, at(unit(), -3.0, 0, BZ)); it(0, at(counter(1.3, 0.6, 0.95, 0x2f8a5c, 0xf0ebe2), -1.0, 0, 0.3)); it(0, at(register(), -1.3, 1.02, 0.3)); it(0, at(pendant(0xf0f0ee, 'panel'), -2.2, 0, -0.6));
    it(1, at(G(...[0, 1, 2].map(i => rb(0.4, 0.14, 0.3, M(0xd94a3a, { r: 0.5 }), 0, 0.07 + i * 0.15, 0, 0.03))), -0.2, 0, 0.85));
    it(1, at(G(rb(1.4, 1.1, 0.5, M(0xe9e6df, { r: 0.6 }), 0, 0.55, 0, 0.02), at(shelfW(1.3, 2, fillP), 0, 0.35, 0.1), at(shelfW(1.3, 2, fillP), 0, 0.35, -0.1, Math.PI)), -2.6, 0, 0.0, 0));
    it(2, at(unit(), 0.75, 0, BZ)); it(2, at(plant(0.9), 1.75, 0, -1.55)); it(2, at(pendant(0xf0f0ee, 'panel'), 0.2, 0, -0.6)); it(2, onL(frame(0.5, 0.7, 'poster'), 0.5, 1.6));
    it(3, at(fridge(), 2.25, 0, BZ + 0.32)); it(3, at(pendant(0xf0f0ee, 'panel'), 2.0, 0, -0.3));
    it(4, at(fridge(), 3.1, 0, BZ + 0.32)); it(4, at(G(rb(0.7, 1.0, 0.5, M(0xf2c14e, { r: 0.6 }), 0, 0.5, 0, 0.04), ...[0, 1, 2].map(i => at(prod(0xd94a3a, 0.18, 0.24), -0.2 + i * 0.2, 1.0, 0))), 2.6, 0, 1.2)); it(4, at(plant(1.2), 3.5, 0, 1.6));
    ps.push([0, -1.0, 0.95, Math.PI, 'stand'], [1, -1.9, 0.5, -1.2, 'stand'], [2, 0.6, -1.0, Math.PI, 'stand'], [3, 2.25, -0.9, Math.PI, 'stand'], [4, 3.1, -0.9, Math.PI, 'stand'], [1, 0.4, 1.3, 2, 'walk']);
    it.staff(1, -1.0, -0.25);
  },
  gozallik(L, it, ps) {
    const mirror = () => G(rb(0.7, 1.1, 0.05, M(0xd4b483, { m: 0.6, r: 0.3 }), 0, 0, 0.025, 0.05), rb(0.6, 1.0, 0.01, M(0xdfe9ee, { m: 0.9, r: 0.05 }), 0, 0, 0.055, 0.04));
    const sc = () => G(cy(0.2, 0.24, 0.05, M(0xc9ccd0, { m: 0.8, r: 0.3 }), 0, 0.03, 0), cy(0.04, 0.04, 0.38, M(0xc9ccd0, { m: 0.8, r: 0.3 }), 0, 0.22, 0, 10), rb(0.5, 0.12, 0.5, M(0x2b2b2b, { r: 0.5 }), 0, 0.46, 0, 0.05), rb(0.5, 0.5, 0.1, M(0x2b2b2b, { r: 0.5 }), 0, 0.75, -0.22, 0.05), rb(0.08, 0.2, 0.45, M(0x2b2b2b), -0.25, 0.6, 0, 0.03), rb(0.08, 0.2, 0.45, M(0x2b2b2b), 0.25, 0.6, 0, 0.03));
    const st = (lv, x) => { it(lv, onB(mirror(), x, 1.45, 0.02)); it(lv, at(sc(), x, 0, -1.35), { tip: 1 }); it(lv, at(rb(0.7, 0.05, 0.25, M(0xf2f0ec), 0, 0, 0, 0.02), x, 0.85, BZ + 0.13)); it(lv, at(bottle(0xc2648c, 0.16), x - 0.2, 0.875, BZ + 0.13)); };
    st(0, -3.0); st(0, -1.8); it(0, at(pendant(0xd4b483, 'globe'), -2.4, 0, -1.0));
    it(1, at(G(shelfW(1.2, 2, shelfFill([0xc2648c, 0xf3dce6, 0x8b3a52, 0xe7dccb, 0xd4b483], 'bottle'))), 0.6, 1.0, BZ)); it(1, onL(frame(0.5, 0.7, 'photo', 0xd4b483), 0.2, 1.6));
    it(2, at(sofa(1.5, 0xd8a7b8), 0.4, 0, 0.75, Math.PI)); it(2, at(plant(1), -0.5, 0, 0.9)); it(2, at(rug(0.8, 0xe7d3da), 0.4, 0, 0.55), { nb: 1 }); it(2, at(pendant(0xd4b483, 'globe'), 0.6, 0, 0.0));
    st(3, 1.7); it(3, at(G(rb(1.1, 0.95, 0.55, M(0xf3dce6, { r: 0.6 }), 0, 0.475, 0, 0.04), rb(1.15, 0.05, 0.6, M(0xd4b483, { m: 0.5, r: 0.3 }), 0, 0.97, 0, 0.02)), 2.2, 0, 1.1));
    st(4, 3.0); it(4, at(plant(1.3, 0xf3dce6), 3.5, 0, 1.7)); it(4, at(G(cy(0.1, 0.08, 0.3, M(0xf2f0ec, { r: 0.3 }), 0, 0.15, 0, 16), ...[0, 1, 2, 3, 4].map(i => sp(0.07, M([0xe8a0b8, 0xf6d6e0, 0xc2648c][i % 3]), Math.cos(i) * 0.07, 0.36 + (i % 2) * 0.05, Math.sin(i) * 0.07))), 2.0, 0.99, 1.1));
    ps.push([0, -3.0, -1.32, 0, 'sit'], [1, -1.8, -1.32, 0, 'sit'], [2, 0.1, 0.72, Math.PI, 'sit'], [3, 1.7, -1.32, 0, 'sit'], [2, 1.3, 0.1, 2.6, 'walk'], [4, 3.0, -1.32, 0, 'sit']);
    it.staff(0, -2.4, -0.85, Math.PI * 0.85);
  },
  talim(L, it, ps) {
    it(0, onB(frame(1.7, 1.0, 'white', 0x9aa3ab), -2.45, 1.55, 0.02)); it(0, at(desk(1.1, 0.6, 0x9c6b45), -3.0, 0, -0.85)); it(0, at(laptop(), -3.0, 0, -0.85));
    const sd = (lv, x, z) => { it(lv, at(desk(0.9, 0.5, 0xd8c3a5), x, 0, z)); it(lv, at(chair(0x3f7fb5), x, 0, z + 0.45, Math.PI), { tip: 1 }); };
    const r1 = -0.3, r2 = 0.5;
    sd(0, -1.6, r1); sd(0, -0.4, r1); it(0, at(pendant(0xf0f0ee, 'panel'), -1.0, 0, -0.5));
    sd(1, -1.6, r2); it(1, onL(frame(0.6, 0.45, 'map'), -0.5, 1.7)); sd(1, 0.8, r1);
    it(2, at(G(shelfW(1.2, 3, shelfFill([0x3f7fb5, 0xc8693a, 0xe0b04a, 0x2f8a5c, 0x8b3a52], 'prod'))), 0.8, 0.5, BZ)); it(2, at(globe(), -3.0, 0.765, -1.05)); it(2, at(plant(0.9), 1.8, 0, -1.55)); sd(2, -0.4, r2);
    sd(3, 2.0, r1); sd(3, 0.8, r2); it(3, at(pendant(0xf0f0ee, 'panel'), 1.0, 0, -0.5)); it(3, onB(clock(), 2.3, 1.9));
    sd(4, 3.2, r1); sd(4, 2.0, r2); sd(4, 3.2, r2); it(4, onB(frame(1.1, 0.65, 'chart'), 3.1, 1.6, 0.02)); it(4, at(plant(1.2), 3.55, 0, 1.75));
    const q = 0.45; ps.push([0, -1.6, r1 + q, Math.PI, 'sit'], [0, -0.4, r1 + q, Math.PI, 'sit'], [1, -1.6, r2 + q, Math.PI, 'sit'], [1, 0.8, r1 + q, Math.PI, 'sit'], [2, -0.4, r2 + q, Math.PI, 'sit'], [3, 2.0, r1 + q, Math.PI, 'sit'], [3, 0.8, r2 + q, Math.PI, 'sit'], [4, 3.2, r1 + q, Math.PI, 'sit']);
    it.staff(0, -2.4, -0.95, 0.3);
  },
  tibbiyot(L, it, ps) {
    it(0, at(dentalChair(), -2.5, 0, -0.9, 0.5), { tip: 0 }); it(0, at(G(rb(1.3, 0.85, 0.5, M(0xf2f4f3, { r: 0.5 }), 0, 0.425, 0, 0.03), rb(1.35, 0.05, 0.55, M(0x22897a), 0, 0.87, 0, 0.02), cy(0.12, 0.1, 0.05, M(0xd9e3e3, { m: 0.6 }), 0.3, 0.9, 0, 18)), -0.9, 0, BZ + 0.27));
    it(0, at(pendant(0xffffff, 'panel'), -2.2, 0, -0.6)); it(0, onB(frame(0.5, 0.36, 0x22897a), -1.75, 1.75));
    it(1, at(G(...[0, 1, 2].map(i => at(chair(0x22897a), i * 0.55, 0, 0, Math.PI))), -1.6, 0, 0.75), { tip: 1 }); it(1, onL(lightbox('xray', 0.8, 0.55), -0.5, 1.6));
    it(2, at(G(rb(1.2, 0.95, 0.5, M(0xf2f4f3, { r: 0.5 }), 0, 0.475, 0, 0.04), rb(1.25, 0.05, 0.55, M(0x22897a), 0, 0.97, 0, 0.02)), 0.9, 0, 0.5)); it(2, at(monitor(0x22897a), 0.9, 0.2, 0.4)); it(2, at(plant(1), 1.75, 0, -1.55)); it(2, at(pendant(0xffffff, 'panel'), 0.6, 0, -0.2));
    it(3, at(bed(), 0.9, 0, -1.1, Math.PI / 2)); it(3, onB(frame(0.45, 0.6, 0xe9e2c8, 0xc9a44a), 2.2, 1.7)); it(3, onB(frame(0.45, 0.6, 0xe9e2c8, 0xc9a44a), 2.8, 1.7));
    it(4, at(dentalChair(), 2.8, 0, -0.6, 0.5)); it(4, at(cooler(), 3.55, 0, 1.6)); it(4, at(plant(1.2), 3.5, 0, -1.6));
    ps.push([0, -2.5, -0.85, 0.5, 'sit'], [1, -1.6, 0.72, Math.PI, 'sit'], [1, -1.05, 0.72, Math.PI, 'sit'], [2, 0.9, 1.05, Math.PI, 'stand'], [3, -0.5, 0.72, Math.PI, 'sit'], [4, 2.8, -0.55, 0.5, 'sit'], [2, 0.0, 1.2, 2.5, 'walk']);
    it.staff(0, -1.9, -1.3, -0.6, 0xf2f4f3);
  },
  avto(L, it, ps) {
    it(0, at(car(0xd9534f), -1.9, 0, -0.4, 0.15)); it(0, at(tires(4), -3.45, 0, 0.5)); it(0, at(pendant(0x2a2a2a), -1.9, 0, -0.4));
    it(1, onB(G(rb(1.3, 0.9, 0.03, M(0xc9a46a, { r: 0.8 }), 0, 0, 0.015, 0.01), ...[0, 1, 2, 3, 4, 5].map(i => rb(0.05, 0.3, 0.03, M([0xc14a33, 0x2b2b2b, 0x4f73c4][i % 3], { m: 0.5 }), -0.5 + i * 0.2, 0.15 * (i % 2 ? 1 : -1), 0.05, 0.01))), -3.1, 1.35)); it(1, at(G(rb(0.7, 0.9, 0.45, M(0xc14a33, { r: 0.4, m: 0.3 }), 0, 0.45, 0, 0.03), ...[0, 1, 2].map(i => rb(0.66, 0.02, 0.01, DARK(), 0, 0.25 + i * 0.25, 0.23, 0))), -3.35, 0, 0.0, Math.PI / 2));
    it(2, at(G(cy(0.25, 0.25, 0.85, M(0x2f5d9a, { r: 0.5, m: 0.4 }), 0, 0.425, 0), cy(0.25, 0.25, 0.85, M(0x3fa45b, { r: 0.5, m: 0.4 }), 0.52, 0.425, 0.05)), 1.0, 0, -1.55)); it(2, at(tires(3), 0.0, 0, 1.15)); it(2, at(pendant(0x2a2a2a), 0.3, 0, 0.3));
    it(3, at(G(rb(0.1, 1.9, 0.1, M(0xf2c14e, { m: 0.3 }), -0.95, 0.95, 0, 0.02), rb(0.1, 1.9, 0.1, M(0xf2c14e, { m: 0.3 }), 0.95, 0.95, 0, 0.02), rb(2.0, 0.08, 0.12, M(0xf2c14e, { m: 0.3 }), 0, 1.92, 0, 0.02)), 2.2, 0, -0.9)); it(3, at(car(0x4a7bd0), 2.2, 0, -0.75));
    it(4, at(car(0xf2f0ec), 2.6, 0, 1.4, -0.3)); it(4, onB(frame(0.8, 0.5, 'poster'), 3.2, 1.7)); it(4, at(bush(1.2), 3.55, 0, -1.65));
    ps.push([0, -0.6, 0.6, -2.2, 'stand'], [1, -1.2, 1.0, 2.8, 'stand'], [3, 1.3, 0.3, -0.5, 'stand'], [2, 0.5, 1.4, 2, 'walk'], [4, 3.3, 0.6, -2.3, 'stand']);
    it.staff(0, -1.8, 0.4, 2.4, 0x3f6e9a);
  },
  qurilish(L, it, ps) {
    it(0, onB(frame(1.6, 1.0, 'tilesamp', 0x4a3320), -2.6, 1.5, 0.02)); it(0, at(bricks(), -0.9, 0, 0.3)); it(0, at(desk(1.2, 0.65, 0xb48a5a), -2.6, 0, -0.6)); it(0, at(G(rb(0.8, 0.01, 0.55, M(0x6fa8dc), 0, 0.77, 0, 0)), -2.6, 0, -0.6)); it(0, at(pendant(0x4a3320), -2.6, 0, -0.6));
    it(1, at(G(shelfW(1.2, 3, (g, y, r) => { for (let i = 0; i < 4; i++) { const p = paint([0xc8693a, 0x3f7fb5, 0xe9e2d2, 0x2f8a5c, 0xd6952a][(i + r) % 5]); p.position.set(-0.45 + i * 0.3, y, 0.15); g.add(p); } })), 0.6, 0.35, BZ)); it(1, onL(windowPVC(), -0.4, 1.3, 0.05));
    it(2, at(ladder(), 1.65, 0, -1.55)); it(2, at(G(paint(0xc8693a), at(paint(0x3f7fb5), 0.26, 0, 0.1), at(bucket(), -0.2, 0, 0.25)), 0.3, 0, 1.0)); it(2, at(pendant(0x4a3320), 0.4, 0, 0.0));
    it(3, at(desk(1.4, 0.8, 0xe8dcc6), 2.1, 0, 0.5)); it(3, at(houseModel(), 2.1, 0, 0.5)); it(3, at(chair(0x4a3320), 2.1, 0, 1.15, Math.PI), { tip: 1 }); it(3, at(plant(1), 2.9, 0, -1.6));
    it(4, at(bricks(), 3.3, 0, 1.5)); it(4, onB(frame(0.9, 0.6, 'photo'), 2.4, 1.7)); it(4, at(windowPVC(), 3.5, 0.6, -1.7)); it(4, at(pendant(0x4a3320), 2.1, 0, 0.5));
    ps.push([0, -2.6, -0.05, Math.PI, 'stand'], [1, -0.9, 1.0, 2.6, 'stand'], [2, 0.3, -0.5, 3.4, 'stand'], [3, 2.1, 1.15, Math.PI, 'sit'], [2, 1.1, 1.2, 2.4, 'walk']);
    it.staff(0, -2.6, -1.25, 0, 0xd6952a);
  },
  xizmat(L, it, ps) {
    it(0, at(desk(1.4, 0.7, 0xd8c3a5), -2.6, 0, -1.2)); it(0, at(monitor(), -2.6, 0, -1.35)); it(0, at(chair(0x3a2d5c), -1.4, 0, -0.9, -Math.PI / 2), { tip: 1 }); it(0, at(tripodCam(), -0.7, 0, 0.1, -0.6)); it(0, at(pendant(0x3a2d5c), -2.6, 0, -1.0));
    it(1, at(G(rb(1.4, 0.06, 0.06, DARK(), 0, 2.2, 0, 0.01), rb(1.3, 2.1, 0.02, M(0xe9e2f2, { r: 0.95 }), 0, 1.15, 0.05, 0)), 0.65, 0, BZ + 0.04)); it(1, at(softbox(), 1.2, 0, -0.9, -0.8)); it(1, onL(frame(0.5, 0.65, 'photo'), 0.0, 1.6));
    it(2, at(clothesRack(), -0.4, 0, 0.9, 0)); it(2, at(plant(1), 1.75, 0, -1.55)); it(2, at(softbox(), -0.4, 0, -0.9, 0.8)); it(2, at(pendant(0x3a2d5c), 0.4, 0, -0.3));
    it(3, at(mannequin(0x7a5fb3), 1.6, 0, 0.9)); it(3, at(sofa(1.4, 0x8a7fa8), 2.6, 0, 0.9, Math.PI)); it(3, onB(frame(0.6, 0.45, 'photo'), 2.4, 1.6));
    it(4, onB(frame(0.6, 0.45, 'poster'), 3.2, 1.6)); it(4, at(mannequin(0xc8693a), 3.4, 0, -0.9)); it(4, at(plant(1.3), 3.5, 0, 1.7)); it(4, at(stringLights(3.4), 2.1, WH - 0.1, BZ + 0.08));
    ps.push([1, 0.65, -1.2, 0, 'stand'], [0, -1.4, -0.9, -Math.PI / 2, 'sit'], [3, 2.6, 0.92, Math.PI, 'sit'], [2, 0.6, 1.3, 2.6, 'walk'], [4, 2.0, 0.0, 2.2, 'stand']);
    it.staff(0, -0.7, 0.6, 2.6);
  },
  turizm(L, it, ps) {
    it(0, at(counter(1.8, 0.6, 1.0, 0x248aa3, 0xf0ebe2), -2.6, 0, -0.9)); it(0, at(bell(), -2.2, 1.07, -0.85)); it(0, at(monitor(0x248aa3), -3.0, 0.27, -0.95)); it(0, onB(frame(1.6, 0.95, 'map', 0x6e4429), -2.6, 1.65, 0.02)); it(0, at(pendant(0xd4b483, 'globe'), -2.6, 0, -0.9));
    it(0, at(suitcase(0xc8693a), -0.6, 0, 0.3, 0.4));
    it(1, at(sofa(1.6, 0x248aa3), 0.0, 0, -1.45)); it(1, at(G(rb(0.9, 0.05, 0.5, M(0xd8c3a5, { r: 0.5 }), 0, 0.4, 0, 0.02), ...[[-0.38, -0.2], [0.38, -0.2], [-0.38, 0.2], [0.38, 0.2]].map(([x, z]) => cy(0.02, 0.02, 0.38, DARK(), x, 0.19, z, 8))), 0.0, 0, -0.6)); it(1, at(suitcase(0x3f6e9a, 0.45), -0.2, 0, 0.75, -0.3), { tip: 1 });
    it(2, onB(poster('poster', 0.55, 0.75), 1.3, 1.6)); it(2, onL(poster('poster', 0.55, 0.75), 0.3, 1.6)); it(2, at(plant(1.1), 1.75, 0, -1.55)); it(2, at(rugR(2.0, 1.4, 0xe6d6b8), 0.0, 0, -0.9), { nb: 1 }); it(2, at(pendant(0xd4b483, 'globe'), 0.0, 0, -0.9));
    it(3, at(globe(), -2.6, 1.0, -0.95 + 0.0)); it(3, at(G(rb(0.6, 0.04, 0.9, M(0xc9a44a, { m: 0.7, r: 0.3 }), 0, 0.2, 0, 0.01), rb(0.04, 1.2, 0.04, M(0xc9a44a, { m: 0.7 }), -0.28, 0.8, 0, 0.01), rb(0.04, 1.2, 0.04, M(0xc9a44a, { m: 0.7 }), 0.28, 0.8, 0, 0.01), rb(0.6, 0.04, 0.04, M(0xc9a44a, { m: 0.7 }), 0, 1.4, 0, 0.01), at(suitcase(0x8b3a52, 0.5), 0, 0.2, 0.15), at(suitcase(0x2f8a5c, 0.4), 0, 0.2, -0.22)), 2.2, 0, 0.7)); it(3, at(sofa(1.4, 0xe0b04a), 2.4, 0, -1.45));
    it(4, at(plant(1.4), 3.45, 0, -1.6)); it(4, at(plant(1.2), 3.45, 0, 1.6)); it(4, onB(poster('photo', 0.55, 0.75), 3.0, 1.6)); it(4, at(stringLights(3.4), 2.1, WH - 0.1, BZ + 0.08));
    ps.push([0, -2.6, -0.3, Math.PI, 'stand'], [1, -0.4, -1.42, 0, 'sit'], [1, 0.4, -1.42, 0, 'sit'], [3, 2.4, -1.42, 0, 'sit'], [2, 1.0, 0.9, 2.6, 'walk'], [4, 2.0, 1.4, 2.0, 'stand']);
    it.staff(0, -2.6, -1.5, 0, 0x184f5e);
  },
};

/* ---------- xona qurish ---------- */
let R, scene, cam, sun, hemi, clock2, host, label, toast;
let room = null, cur = null, running = false, ptLights = [];
let hz = WH, hzT = WH, ydT = 0;
let fin = [0, 0], finT = [0, 0], finDelay = 0, fz = { w: SIZE[0][0], d: SIZE[0][1] }, fzDelay = 0, szDelay = 0, sz = { w: SIZE[0][0], d: SIZE[0][1] }, szT = { ...sz }, bk = 0, bkT = 0, shake = 0, fx = [];

/* ---------- BINO: qavatlar va ta'mir uslublari. n = bino darajasi: 0 oddiy xona, har daraja +1 qavat (5 tagacha) va yangi ta'mir, 5 dan keyin tom bog'i ---------- */
const FH = WH + 0.3;
const PAL = [null,
  { n: 'Zamonaviy', fl: ['herr'], wl: ['modern', '#ebe4d8', '#55776a'], ac: 0x55776a, gold: 0xc9a46a, up: 0x5f7f72 },
  { n: 'Klassik', fl: ['marble', '#f1e9dc', '#c4b091', '#d8c6a6'], wl: ['bois', '#f0e4cd', '#c39a4c'], ac: 0xb98a4a, gold: 0xd0a850, up: 0x9a5f45 },
  { n: 'Hashamatli', fl: ['marble', '#f4f2ed', '#b0b0a8', '#2f5a4a'], wl: ['bois', '#2f5a4a', '#e0b860'], ac: 0x1f4236, gold: 0xe0b34e, up: 0x2f6b55 },
  { n: 'Saroy', fl: ['marble', '#f8f3ea', '#c8a879', '#7a2430'], wl: ['bois', '#7a2430', '#f0c870'], ac: 0x5a1822, gold: 0xecc060, up: 0x9a2f3c },
  { n: 'Qora oltin', fl: ['marble', '#2b2b30', '#c9a24a', '#c9a24a'], wl: ['bois', '#34343c', '#e6c068'], ac: 0x1c1c20, gold: 0xecc060, up: 0xb8893a },
  { n: 'Moviy saroy', fl: ['marble', '#f3f4f7', '#94a8c4', '#24406e'], wl: ['bois', '#24406e', '#ecc878'], ac: 0x182c4e, gold: 0xecc060, up: 0x3a5f9a },
  { n: 'Zumrad', fl: ['marble', '#f2f6f2', '#8fb8a4', '#0f6b58'], wl: ['bois', '#0f6b58', '#f0d080'], ac: 0x0a4a3d, gold: 0xf0c868, up: 0x1f8a70 },
  { n: 'Oq marvarid', fl: ['marble', '#fbfaf7', '#d8d2c6', '#d8b45c'], wl: ['bois', '#faf6ee', '#dcb454'], ac: 0xcaa24a, gold: 0xe8bc50, up: 0xb9a07a },
  { n: 'Binafsha', fl: ['marble', '#f5f1f7', '#b7a3c4', '#523068'], wl: ['bois', '#523068', '#f0cc78'], ac: 0x38204a, gold: 0xf0c868, up: 0x7d5599 },
  { n: 'Bronza', fl: ['marble', '#3a2a22', '#b9824e', '#c98d52'], wl: ['bois', '#4a3227', '#d99a5a'], ac: 0x2b1d16, gold: 0xd8985a, up: 0xa05a34 }];
const palOf = n => n < 1 ? null : n <= 10 ? PAL[n] : PAL[3 + (n - 3) % 8];
const flo = n => Math.min(2, 1 + n);
/* bino o'lchami darajaga qarab kengayadi, hovli 2-darajadan */
const BSZ = [null, [6.0, 3.6], [7.4, 4.0], [8.4, 4.5], [9.4, 4.8], [10.4, 5.2]], bsz = n => BSZ[Math.min(5, n)], YD = n => n < 2 ? 0 : 2.3;
const ZON = [null, ['zal'], ['zal', 'ofis'], ['zal', 'vip'], ['ofis', 'vip'], ['vip', 'boss'], ['zal', 'boss'], ['ofis', 'boss']], zon = n => ZON[n <= 7 ? n : 3 + (n - 3) % 5];
const LUXF = {
  herr: () => (c, w, h) => { c.fillStyle = '#8f6b48'; c.fillRect(0, 0, w, h); const a = 64, b = 256; c.save(); for (let y = -b; y < h + b; y += a * 2) for (let i = -1; i < w / b + 1; i++) for (const s of [0, 1]) { const x = i * b * 2 + (s ? b : 0); c.save(); c.translate(x, y); c.transform(1, s ? -0.5 : 0.5, 0, 1, 0, s ? b / 2 : 0); const t = ((i * 37 + y * 3 + s * 19) % 26) - 13; c.fillStyle = `rgb(${178 + t},${136 + t},${94 + t * .8})`; c.fillRect(2, 2, b - 4, a * 2 - 5); c.restore(); } c.restore(); },
  marble: (base, vein, edge) => (c, w, h) => { const n = 2, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c.save(); c.beginPath(); c.rect(i * s, j * s, s, s); c.clip(); c.fillStyle = base; c.fillRect(i * s, j * s, s, s); c.strokeStyle = vein; for (let k = 0; k < 9; k++) { c.globalAlpha = .12 + rnd() * .3; c.lineWidth = 1 + rnd() * 5; let x = i * s + rnd() * s, y = j * s; c.beginPath(); c.moveTo(x, y); for (let q = 0; q < 6; q++) { x += (rnd() - .45) * 130; y += s / 6; c.lineTo(x, y); } c.stroke(); } c.globalAlpha = 1; c.strokeStyle = edge; c.lineWidth = 16; c.strokeRect(i * s + 34, j * s + 34, s - 68, s - 68); c.fillStyle = edge; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { c.beginPath(); c.moveTo((i + a) * s, (j + b) * s - 46); c.lineTo((i + a) * s + 46, (j + b) * s); c.lineTo((i + a) * s, (j + b) * s + 46); c.lineTo((i + a) * s - 46, (j + b) * s); c.fill(); } c.restore(); } },
};
const LUXW = {
  modern: (base, ac) => (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.fillStyle = ac; c.fillRect(0, h * .66, w, h * .34); for (let x = 0; x < w; x += 32) { c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x, h * .66, 7, h * .34); } c.fillStyle = '#ffe2a8'; c.fillRect(0, h * .645, w, 14); },
  bois: (base, gold) => (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); const bx = (x, y, a, b) => { c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(x, y, a, b); c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 18; c.strokeRect(x + 5, y + 7, a, b); c.strokeStyle = gold; c.lineWidth = 13; c.strokeRect(x, y, a, b); c.lineWidth = 4; c.strokeRect(x + 26, y + 26, a - 52, b - 52); }; for (let i = 0; i < 2; i++) { const x = i * w / 2 + 46, a = w / 2 - 92; bx(x, 120, a, h * .5); bx(x, h * .72, a, h * .2); c.fillStyle = gold; c.beginPath(); c.arc(x + a / 2, 120, 24, 0, 7); c.fill(); } c.fillStyle = gold; c.fillRect(0, h * .665, w, 16); },
};
const GOLD = p => M(p.gold, { m: 0.75, r: 0.28 });
function chandelier(p, s = 1) {
  const g = new THREE.Group(), gm = GOLD(p); g.add(cy(0.012, 0.012, 0.5, gm, 0, WH - 0.25, 0, 6), sp(0.09 * s, gm, 0, WH - 0.55, 0));
  for (const [r, y, n] of [[0.42 * s, WH - 0.72, 8], [0.24 * s, WH - 0.55, 5]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 0.022, 8, 32), gm); t.rotation.x = Math.PI / 2; t.position.y = y; g.add(t); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, b = sp(0.05 * s, M(0xfff3d8, { e: 0xffd890, ei: 1.6 }), Math.cos(a) * r, y + 0.07, Math.sin(a) * r); b.castShadow = false; g.add(b); } }
  return g;
}
function column(p) { const g = G(rb(0.36, 0.14, 0.36, GOLD(p), 0, 0.07, 0, 0.02), cy(0.12, 0.13, WH - 0.36, M(0xf6f1e8, { r: 0.35 }), 0, WH / 2, 0, 20), rb(0.36, 0.14, 0.36, GOLD(p), 0, WH - 0.1, 0, 0.02)); return g; }
function luxSofa(p, w) { const g = sofa(w, p.up); g.add(rb(w + 0.02, 0.04, 0.77, GOLD(p), 0, 0.11, 0, 0.01)); return g; }
function luxWin(p) { const sky = boardTex('sky'), g = G(rb(1.0, 1.62, 0.07, GOLD(p), 0, 0, 0, 0.03)); const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.48), new THREE.MeshStandardMaterial({ map: sky, emissive: 0xffffff, emissiveMap: sky, emissiveIntensity: 0.75, roughness: 0.2 })); gl.position.z = 0.04; g.add(gl, rb(0.04, 1.48, 0.05, GOLD(p), 0, 0, 0.05, 0), rb(0.86, 0.04, 0.05, GOLD(p), 0, 0.25, 0.05, 0)); for (const a of [-1, 1]) g.add(rb(0.2, 1.8, 0.09, M(p.up, { r: 0.9 }), a * 0.6, 0, 0.07, 0.04)); return g; }
function umbrella(col) { const g = G(cy(0.02, 0.02, 1.7, DARK(), 0, 0.85, 0, 8)); const t = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.4, 8), M(col, { r: 0.8 })); t.position.y = 1.75; t.castShadow = true; g.add(t); return g; }
function trophy(p) { return G(rb(0.14, 0.05, 0.14, M(0x3a2a20), 0, 0.025, 0, 0.01), cy(0.02, 0.03, 0.08, GOLD(p), 0, 0.09, 0, 10), cy(0.075, 0.03, 0.13, GOLD(p), 0, 0.19, 0, 16)); }
function fountain(p) { const wm = M(0x9fd3ea, { r: 0.1, t: 0.8, e: 0x3a6a80, ei: 0.3 }); return G(cy(0.62, 0.66, 0.2, M(0xf3ede2, { r: 0.5 }), 0, 0.1, 0, 32), cy(0.55, 0.55, 0.02, wm, 0, 0.2, 0, 32), cy(0.07, 0.1, 0.5, M(0xf3ede2), 0, 0.4, 0, 16), cy(0.28, 0.1, 0.1, GOLD(p), 0, 0.66, 0, 24), sp(0.09, wm, 0, 0.76, 0)); }
/* yuqori qavatlar jihozi: add(narsa, eni ulushi, bo'yi ulushi, burilish, minimal eni) */
const QAVAT = {
  ofis(add, p, w) { [[0.2, 0.7], [0.52, 0.7], [0.84, 0.7]].forEach(([x, z], i) => { const g = G(desk(1.15, 0.6, 0xcfae80), at(laptop(), 0.1, 0, 0.05, Math.PI), at(chair(p.up), 0, 0, -0.5)); add(g, x, z, 0, i > 1 ? 5.5 : 0); const m = person(i + 21, 'sit', [p.up, 0xe9e3d8, p.ac][i]); add(m, x, z, 0, i > 1 ? 5.5 : 0, [0, -0.06, -0.46]); });
    add(cooler(), 0.95, 0.1); add(plant(0.9), 0.05, 0.4); add(frame(1.1, 0.7, 'chart', 0x3a2a20), 0.5, -1, 0, 0, [0, 1.55, 0]); add(luxWin(p), 0.16, -1, 0, 0, [0, 1.35, 0]); add(luxWin(p), 0.84, -1, 0, 0, [0, 1.35, 0]); },
  vip(add, p) { add(rugR(2.8, 1.9, p.ac), 0.45, 0.66); add(luxSofa(p, 1.9), 0.42, 0.45); add(luxSofa(p, 1.2), 0.12, 0.72, Math.PI / 2); add(G(cy(0.5, 0.5, 0.05, M(0xf6f1e8, { r: 0.25 }), 0, 0.42, 0, 32), cy(0.06, 0.2, 0.4, GOLD(p), 0, 0.2, 0, 16), at(bottle(0x2f6b45, 0.24), 0.1, 0.44, 0), at(cup(), -0.15, 0.44, 0.1)), 0.45, 0.78);
    add(person(32, 'sit', 0x2b2b30), 0.36, 0.48, 0, 0, [0, -0.16, 0]); add(person(35, 'sit', p.up), 0.5, 0.48, 0, 0, [0, -0.16, 0]); add(person(38, 'stand', 0xf4f1ea), 0.78, 0.72, -1.2); add(plant(1.1, p.gold), 0.93, 0.14); add(frame(1.3, 0.9, 'photo', p.gold), 0.45, -1, 0, 0, [0, 1.65, 0]); add(luxWin(p), 0.8, -1, 0, 0, [0, 1.35, 0]); add(luxWin(p), 0.1, -1, 0, 0, [0, 1.35, 0]); },
  boss(add, p) { add(rugR(3, 2, p.ac), 0.5, 0.62); add(G(rb(1.9, 0.78, 0.8, M(0x5a3420, { r: 0.4 }), 0, 0.39, 0, 0.04), rb(2.0, 0.06, 0.9, M(0x3a2015, { r: 0.25 }), 0, 0.81, 0, 0.02), rb(1.5, 0.05, 0.02, GOLD(p), 0, 0.6, 0.41, 0), at(globe(), -0.7, 0.84, 0), at(trophy(p), 0.7, 0.84, 0)), 0.5, 0.68); add(G(rb(0.62, 0.95, 0.16, M(p.up, { r: 0.5 }), 0, 0.85, -0.24, 0.07), rb(0.6, 0.14, 0.55, M(p.up, { r: 0.5 }), 0, 0.45, 0, 0.05)), 0.5, 0.46); add(person(41, 'stand', 0x26304a), 0.5, 0.48, 0, 0, [0, 0, 0.05]);
    for (const x of [0.14, 0.86]) add(G(rack(1.0, 1.9, 4, (g, y) => { for (let i = 0; i < 4; i++) { const t = i % 2 ? trophy(p) : prod([0x8a3b34, 0x2f5d8a, 0xd9a03a][i % 3], 0.12, 0.26); t.position.set(-0.34 + i * 0.22, y, 0.2); g.add(t); } }, 0x5a3420)), x, -1, 0, x > 0.5 ? 5 : 0, [0, 0, 0]); add(luxWin(p), 0.5, -1, 0, 0, [0, 1.4, 0]); add(chair(p.up), 0.32, 0.9, Math.PI + 0.3); add(chair(p.up), 0.68, 0.9, Math.PI - 0.3); add(plant(1.1, p.gold), 0.95, 0.8); },
};
function lampPost(p) { const b = sp(0.13, M(0xfff3d8, { e: 0xffd890, ei: 1.5 }), 0, 1.72, 0); b.castShadow = false; return G(cy(0.1, 0.13, 0.1, M(0x2b2b2b, { m: 0.4, r: 0.4 }), 0, 0.05, 0, 16), cy(0.03, 0.04, 1.6, M(0x2b2b2b, { m: 0.4, r: 0.4 }), 0, 0.85, 0, 10), b, cy(0.02, 0.1, 0.08, GOLD(p), 0, 1.88, 0, 12)); }
function tree(sz = 1) { const g = G(cy(0.05 * sz, 0.08 * sz, 0.8 * sz, M(0x6b4a2f, { r: 0.9 }), 0, 0.4 * sz, 0, 10)); [[0, 1.15, 0, 0.42], [0.22, 0.95, 0.1, 0.3], [-0.22, 1.0, -0.05, 0.32], [0.04, 1.42, -0.04, 0.28]].forEach(([x, y, z, r], i) => g.add(sp(r * sz, M(i % 2 ? 0x5f9a4c : 0x4f8a45, { r: 0.8 }), x * sz, y * sz, z * sz))); return g; }
function statue(p) { return G(cy(0.34, 0.4, 0.4, M(0xf3ede2, { r: 0.5 }), 0, 0.2, 0, 24), at(Object.assign(trophy(p), {}), 0, 0.4, 0)); }
/* hovli: daraja oshgani sari yangi narsalar qo'shiladi */
function buildYard(g, n, p) {
  if (n < 2) return null; const q = new THREE.Group(), box = m => sh(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m)), pt = tex(512, 512, LUXF.marble('#d9d0c0', '#a99a84', '#bfae92'), [4, 1]);
  const pave = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), M(0xffffff, { map: pt, r: 0.8 })); pave.rotation.x = -Math.PI / 2; pave.receiveShadow = true;
  const y = { slab: box(M(0xcfc4b0, { r: 0.9 })), pave, edge: box(GOLD(p)), list: [] }; q.add(y.slab, y.pave, y.edge);
  const add = (o, fx, z, ry = 0) => { const b = new THREE.Group(); b.add(o); b.rotation.y = ry; b.userData = { fx, z }; y.list.push(b); q.add(b); };
  add(rugR(1.2, 2.2, p.ac), 0.5, 1.12); for (const x of [0.03, 0.97]) add(lampPost(p), x, 2.0); for (const x of [0.4, 0.6]) add(bush(1.15), x, 0.35); add(person(71, 'stand'), 0.52, 1.5, 0.3);
  if (n >= 3) { const f = fountain(p); f.scale.setScalar(1.15); add(f, 0.24, 1.15); }
  if (n >= 4) { add(umbrella(p.up), 0.74, 0.95); add(table(0xf6f1e8), 0.74, 0.95); add(at(chair(p.up), 0, 0, 0), 0.67, 0.95, Math.PI / 2); add(at(person(73, 'sit'), 0, -0.06, 0), 0.67, 0.95, Math.PI / 2); add(chair(p.up), 0.81, 0.95, -Math.PI / 2); add(at(person(75, 'sit'), 0, -0.06, 0), 0.81, 0.95, -Math.PI / 2); }
  if (n >= 5) { add(car(p.up), 0.91, 1.35, 0.15); add(tree(1), 0.08, 0.6); }
  if (n >= 6) { const s = statue(p); s.children[1].scale.setScalar(3.4); add(s, 0.38, 1.6); add(tree(1.1), 0.62, 1.9); }
  q.userData = y; g.add(q); return q;
}
function buildUps(g, n, p, name, C, ftex, wtex, base, pts) {
  const F = flo(n), ups = [], K = ['zal', 'ofis', 'vip', 'boss'], cream = M(n > 1 ? 0xf7f0e2 : 0xf1e9dc, { r: 0.7 }), fm = M(0xffffff, { map: ftex, r: 0.35 }), bm = M(0xffffff, { map: wtex, r: 0.8 }), lm = M(0xffffff, { map: g.userData.lt2, r: 0.8 }), gm = GOLD(p);
  const box = (m) => sh(new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), m));
  const total = F - 1;
  for (let i = 1; i <= total; i++) {
    const roof = false, q = new THREE.Group(), parts = { slab: box(cream), trim: box(gm), trimR: box(gm), floor: new THREE.Mesh(new THREE.PlaneGeometry(1, 1), fm) }, H = roof ? 0.42 : WH; parts.floor.rotation.x = -Math.PI / 2; parts.floor.position.y = 0.004; parts.floor.receiveShadow = true;
    parts.back = box([cream, cream, cream, cream, roof ? cream : bm, cream]); parts.left = box([roof ? cream : lm, cream, cream, cream, cream, cream]); parts.corn = box(gm); parts.cornL = box(gm); q.add(...Object.values(parts));
    let zi = 0, zn = 1; const list = [], add = (o, fx, fz, ry = 0, min = 0, off = [0, 0, 0]) => { if (zn > 1) fx = zi ? 0.53 + 0.46 * fx : 0.47 * fx; const b = new THREE.Group(); b.add(o); o.position.x += off[0]; o.position.y += off[1]; o.position.z += off[2]; if (o.userData && o.userData.head) { o.rotation.y = 0; } b.rotation.y = ry; b.userData = { fx, fz, min: min * zn }; list.push(b); q.add(b); };
    const Z = zon(n); zn = Z.length; Z.forEach((kind, z0) => { zi = z0; if (kind === 'zal') { const half = zn > 1; for (const o of base) { const z = o.o.clone(); z.userData = { mx: o.mx, mz: o.mz, abs: half ? 0.5 : 1 }; list.push(z); q.add(z); } if (!RV) for (const [lv, x, z, ry, pose] of pts) { if (lv > 2 || z < -1) continue; const m = at(person(60 + list.length, pose === 'walk' ? 'stand' : pose), x, pose === 'sit' ? -0.06 : 0, z, ry); m.userData = { mx: x + 0.25, mz: z + 0.2, abs: half ? 0.5 : 1 }; list.push(m); q.add(m); } } else QAVAT[kind](add, p); });
    if (n > 1) { zn = 1; const gl = M(0xbfe0ee, { t: 0.28, r: 0.1 }), A = box(gl), B = box(gl), a = box(gm), b = box(gm); A.castShadow = B.castShadow = false; q.add(A, B, a, b); q.userData.rail = [A, B, a, b]; }
    zn = 1; if (n > 1) { add(chandelier(p, 0.95), 0.27, 0.5); add(chandelier(p, 0.95), 0.75, 0.5); }
    if (n > 2 && !roof) add(column(p), 0.985, 0.03);
    q.userData = { ...q.userData, parts, list, H, roof, i, drop: 0 }; ups.push(q); g.add(q);
  }
  // tomdagi katta nom
  const s = C.sign, sg = G(new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.62, 0.1), [gm, gm, gm, gm, M(0xffffff, { map: signTex(name, hex(s[0]), s[1]), e: 0x000000 }), gm]), rb(0.05, 0.5, 0.05, DARK(), -1.1, -0.45, 0, 0), rb(0.05, 0.5, 0.05, DARK(), 1.1, -0.45, 0, 0)); sg.children[0].castShadow = true; g.add(sg); g.userData.topSign = sg;
  return ups;
}
function layoutUps(w, d) {
  const u = room.userData; if (!u.ups) return; const cx = X0 + w / 2, cz = Z0 + d / 2, S = (m, a, b, c, x, y, z) => { m.scale.set(a, b, c); m.position.set(x, y, z); };
  for (const q of u.ups) {
    const { parts: t, list, H, i, drop } = q.userData; q.position.y = i * FH + drop * 3.2; q.visible = drop < 0.999;
    S(t.slab, w + T, 0.28, d + T, X0 - T + (w + T) / 2, -0.15, Z0 - T + (d + T) / 2); S(t.trim, w + T + 0.04, 0.07, 0.05, X0 - T + (w + T) / 2, -0.06, Z0 + d + 0.01); S(t.trimR, 0.05, 0.07, d + T + 0.04, X0 + w + 0.01, -0.06, Z0 - T + (d + T) / 2);
    t.floor.scale.set(w, d, 1); t.floor.position.set(cx, 0.004, cz);
    S(t.back, w + T, H, T, X0 - T + (w + T) / 2, H / 2, Z0 - T / 2); S(t.left, T, H, d, X0 - T / 2, H / 2, cz); S(t.corn, w + T, 0.08, 0.1, X0 - T + (w + T) / 2, H - 0.05, Z0 + 0.02); S(t.cornL, 0.1, 0.08, d, X0 + 0.02, H - 0.05, cz);
    for (const o of list) { const a = o.userData; if (a.abs) { o.visible = a.mx <= X0 + w * a.abs + 0.08 && a.mz <= Z0 + d + 0.2; continue; } o.visible = w >= a.min; o.position.set(X0 + a.fx * w, 0, a.fz < 0 ? Z0 + 0.03 : Z0 + a.fz * d); }
  }
  for (const q of u.ups) if (q.userData.rail) { const [A, B, a, b] = q.userData.rail; S(A, w, 0.42, 0.03, cx, 0.24, Z0 + d - 0.03); S(B, 0.03, 0.42, d, X0 + w - 0.03, 0.24, cz); S(a, w + 0.04, 0.05, 0.06, cx, 0.47, Z0 + d - 0.03); S(b, 0.06, 0.05, d + 0.04, X0 + w - 0.03, 0.47, cz); }
  if (u.yard) { const y = u.yard.userData, yd = YD(u.n); S(y.slab, w + T, 0.14, yd, X0 - T + (w + T) / 2, -0.23, Z0 + d + yd / 2); y.pave.scale.set(w + T, yd, 1); y.pave.position.set(X0 - T + (w + T) / 2, -0.155, Z0 + d + yd / 2); S(y.edge, w + T, 0.05, 0.07, X0 - T + (w + T) / 2, -0.17, Z0 + d + yd - 0.03); for (const o of y.list) { const a = o.userData; o.position.set(X0 + a.fx * w, -0.16, Z0 + d + a.z); } }
  const top = u.ups[u.ups.length - 1]; u.topSign.position.set(cx, top.position.y + top.userData.H + 0.62, Z0 - 0.06); const ss = Math.min(1.5, w / 4.6); u.topSign.scale.set(ss, ss, 1); u.topSign.visible = top.visible;
}

function buildRoom(k, name, n = 0) {
  const C = SECT[k] || SECT.chakana; texList = [];
  const g = new THREE.Group(), items = [], spots = [];
  let ftex = tex(1024, 1024, FLOORS[C.floor], [1, 1]);
  let ltex = tex(1024, 1024, typeof C.left === 'string' ? WALLS[C.left] : WALLS[C.left[0]](C.left[1]), [1, 1]);
  let btex = tex(512, 512, WALLS.plaster(C.back), [1, 1]);
  let P = palOf(n); if (P && RV && n > 1) P = { ...P, wl: ['bois', hex(new THREE.Color(C.a).multiplyScalar(0.75).getHex()), P.wl[2]], ac: C.a, up: C.a };
  if (P) { ftex = tex(1024, 1024, LUXF[P.fl[0]](...P.fl.slice(1)), [1, 1]); btex = tex(1024, 1024, LUXW[P.wl[0]](...P.wl.slice(1)), [1, 1]); ltex = tex(1024, 1024, LUXW[P.wl[0]](...P.wl.slice(1)), [1, 1]); }
  const cream = CREAM();
  const slab = rb(1, 0.3, 1, cream, 0, -0.15, 0, 0); slab.geometry = new THREE.BoxGeometry(1, 0.3, 1);
  const ctex = tex(512, 512, FLOORS.concrete, [1, 1]), ptex = tex(512, 512, WALLS.plaster('#d3ccc1'), [1, 1]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), M(0xffffff, { map: ctex, r: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.003; floor.receiveShadow = true;
  const floorOv = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: ftex, roughness: 0.6, transparent: true, opacity: 0 })); floorOv.rotation.x = -Math.PI / 2; floorOv.position.y = 0.005; floorOv.receiveShadow = true;
  const mk = (map, face) => { const a = [cream, cream, cream, cream, cream, cream]; a[face] = M(0xffffff, { map, r: 0.95 }); return a; };
  const back = sh(new THREE.Mesh(new THREE.BoxGeometry(1, WH, T), mk(ptex, 4)));
  const left = sh(new THREE.Mesh(new THREE.BoxGeometry(T, WH, 1), mk(ptex, 0)));
  const backOv = new THREE.Mesh(new THREE.PlaneGeometry(1, WH), new THREE.MeshStandardMaterial({ map: btex, roughness: 0.95, transparent: true, opacity: 0 })); backOv.receiveShadow = true;
  const leftOv = new THREE.Mesh(new THREE.PlaneGeometry(1, WH), new THREE.MeshStandardMaterial({ map: ltex, roughness: 0.95, transparent: true, opacity: 0 })); leftOv.rotation.y = Math.PI / 2; leftOv.receiveShadow = true;
  const wain = rb(1, 0.85, 0.05, M(C.wain, { r: 0.7 }), 0, 0.425, Z0 + 0.025, 0);
  const wainTop = rb(1, 0.05, 0.09, M(new THREE.Color(C.wain).multiplyScalar(0.7).getHex()), 0, 0.86, Z0 + 0.045, 0);
  const crack = new THREE.MeshBasicMaterial({ map: crackTex(), transparent: true, opacity: 0, depthWrite: false });
  const crB = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), crack); crB.position.set(-2.4, 1.3, Z0 + 0.03);
  const crL = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), crack); crL.rotation.y = Math.PI / 2; crL.position.set(X0 + 0.03, 1.2, -1.0);
  g.add(slab, floor, floorOv, back, left, backOv, leftOv, crB, crL); if (k !== 'avto') g.add(wain, wainTop);
  // deraza (avtoservisda garaj eshigi) va nom taxtachasi
  if (k === 'avto') { const gd = G(rb(1.7, 1.9, 0.06, M(0xb9bcc0, { m: 0.5, r: 0.4 }), 0, 0.95, 0, 0.02), ...[...Array(9).keys()].map(i => rb(1.66, 0.02, 0.07, M(0x8e9196), 0, 0.15 + i * 0.2, 0.01, 0))); items.push(Object.assign(at(gd, -0.45, 0, Z0 + 0.04), { userData: { lv: 1 } })); }
  else {
    const wx = -0.75, wy = 1.5, sky = boardTex('sky');
    const win = G(rb(1.25, 1.15, 0.08, M(0x3a2a20, { r: 0.5 }), 0, 0, 0, 0.03), rb(0.05, 1.0, 0.05, M(0x3a2a20), 0, 0, 0.06, 0.01), rb(1.1, 0.05, 0.05, M(0x3a2a20), 0, 0, 0.06, 0.01), rb(1.35, 0.06, 0.2, M(0xe9e0d2), 0, -0.6, 0.08, 0.02));
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.0), new THREE.MeshStandardMaterial({ map: sky, emissive: 0xffffff, emissiveMap: sky, emissiveIntensity: 0.7, roughness: 0.2 })); gl.position.z = 0.045; win.add(gl);
    items.push(Object.assign(at(win, wx, wy, Z0 + 0.04), { userData: { lv: 1, nb: 1 } })); g.userData.winGlass = gl;
  }
  const s = C.sign, sgT = signTex(name, hex(s[0]), s[1]);
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.36, 0.06), [M(s[0]), M(s[0]), M(s[0]), M(s[0]), M(0xffffff, { map: sgT }), M(s[0])]); sign.castShadow = true;
  g.add(at(sign, -0.75, WH - 0.2, Z0 + 0.05));
  // mebellar
  const it = (lv, obj, f = {}) => { obj.userData = Object.assign(obj.userData || {}, { lv, ...f }); items.push(obj); return obj; };
  it.list = { push: ([lv, obj, f]) => it(lv, obj, f || {}) };
  it.staff = (lv, x, z, ry = 0, col) => it(lv, at(person(7, 'stand', col ?? C.a), x, 0, z, ry), { nb: 1, person: 1 });
  const it3 = (lv, o, f) => it(Math.min(lv, 3), o, f); it3.staff = (lv, ...r) => it.staff(Math.min(lv, 3), ...r); it3.list = { push: ([lv, obj, f]) => it3(lv, obj, f || {}) }; (BUILD[k] || BUILD.chakana)(0, it3, spots); spots.forEach(sp => sp[0] = Math.min(sp[0], 3));
  // katta biznes: yangi zallar — mavjud jihozlardan nusxa (o'ngdagi zal va old qator)
  const safeClone = o => { const keep = []; o.traverse(c => { keep.push([c, c.userData]); c.userData = {}; }); const cl = o.clone(); keep.forEach(([c, u]) => c.userData = u); return cl; };
  const base0 = items.slice();
  for (const o of base0) {
    const u = o.userData; if (u.br || u.lv > 2) continue;
    if (!(o.position.x < X0 + 0.35 && o.position.y > 0.05)) { const c = safeClone(o); c.position.x += DXC; it(4, c, { tip: u.tip, nb: u.nb, person: u.person }); }
    if (o.position.z > -0.3 && o.position.y < 1.2) { const c = safeClone(o); c.position.z += DZC; it(4, c, { tip: u.tip, nb: u.nb, person: u.person }); }
  }
  spots.slice().forEach(sp => { if (sp[0] > 2) return; spots.push([4, sp[1] + DXC, sp[2], sp[3], sp[4]]); if (sp[2] > -0.3) spots.push([4, sp[1], sp[2] + DZC, sp[3], sp[4]]); });
  // bino darajasi: qavatlar va hashamat
  const lux = { P, ups: null, dyn: [] }; g.userData.lt2 = ltex;
  if (P) {
    const bx3 = new THREE.Box3(), base = []; for (const o of base0) { const u = o.userData; if (u.br || u.lv > 2) continue; if (RV && u.person) continue; o.updateMatrixWorld(true); bx3.setFromObject(o); base.push({ o: safeClone(o), mx: bx3.max.x, mz: bx3.max.z }); }
    lux.ups = buildUps(g, n, P, name, C, ftex, btex, base, spots); lux.topSign = g.userData.topSign; lux.yard = buildYard(g, n, P);
    const dy = (o, f) => { g.add(o); lux.dyn.push([o, f]); };
    for (const y of n > 1 ? [WH - 0.05, 0.06] : [WH - 0.05]) { const a = sh(new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.1), GOLD(P))), b = sh(new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 1), GOLD(P))); dy(a, (w, d) => { a.scale.x = w; a.position.set(X0 + w / 2, y, Z0 + 0.03); }); dy(b, (w, d) => { b.scale.z = d; b.position.set(X0 + 0.03, y, Z0 + d / 2); }); }
    if (n > 1) { const ch = chandelier(P, 1); dy(ch, (w, d) => ch.position.set(X0 + w * 0.6, 0, Z0 + d * 0.55)); }
    if (n > 2) { const a = column(P), b = column(P); dy(a, (w, d) => a.position.set(X0 + w - 0.12, 0, Z0 + 0.14)); dy(b, (w, d) => b.position.set(X0 + 0.16, 0, Z0 + d - 0.16)); }
    const st = rugR(1.3, 0.9, P.ac); dy(st, (w, d) => st.position.set(X0 + w * 0.5, 0.012, Z0 + d - 0.46));
  }
  // inqiroz izlari
  const ruin = [[rubble(7), -1.8, -0.4], [trash(), -1.65, -1.45], [G(cbox(0.42, 0.3, 0.36), at(cbox(0.36, 0.26, 0.3), 0.05, 0.3, 0.02)), -3.1, -0.15], [rubble(5), -3.3, -1.2], [cbox(0.4, 0.28, 0.34), -2.3, -0.1]];
  ruin.forEach(([o, x, z]) => it(0, at(o, x, 0, z, rnd() * 2), { br: 1 }));
  const fallen = frame(0.5, 0.4, 0x8a8075); fallen.rotation.set(-Math.PI / 2 + 0.15, 0, 0.4); it(0, at(fallen, -2.6, 0.03, -0.7), { br: 1 }); fallen.rotation.set(-Math.PI / 2 + 0.15, 0, 0.4);
  it(0, at(frame(0.6, 0.42, 'closed', 0x8a8075), -2.6, 1.45, Z0 + 0.06), { br: 1 });
  g.updateMatrixWorld(true); const _bb = new THREE.Box3();
  for (const o of items) { if (!o.parent) g.add(o); o.updateMatrixWorld(true); _bb.setFromObject(o); o.userData.mx = _bb.max.x; o.userData.mz = _bb.max.z; o.userData.base = o.scale.x || 1; o.userData.k = 0; o.userData.tk = 0; o.userData.dl = 0; o.userData.p0 = o.position.clone(); o.userData.r0 = o.rotation.clone(); o.scale.setScalar(0.0001); o.visible = false; }
  // osma chiroqlar uchun nuqtali yorug'lik
  g.userData = { ...lux, n, nowain: n > 0, items, spots, slab, floor, floorOv, back, left, backOv, leftOv, sign, wain, wainTop, ftex, ltex, btex, ctex, ptex, crack, winGlass: g.userData.winGlass, texs: texList.slice(), lamps: items.filter(o => o.userData.lamp) };
  g.userData.lamps.sort((a, b) => a.userData.lv - b.userData.lv);
  return g;
}

function layoutShell(w, d) {
  const u = room.userData, cx = X0 + w / 2, cz = Z0 + d / 2;
  u.slab.scale.set(w + T, 1, d + T); u.slab.position.set(X0 - T + (w + T) / 2, -0.15, Z0 - T + (d + T) / 2);
  u.floor.scale.set(w, d, 1); u.floor.position.set(cx, 0.003, cz); u.ctex.repeat.set(w / 2.6, d / 2.6);
  u.floorOv.scale.set(w, d, 1); u.floorOv.position.set(cx, 0.005, cz); u.ftex.repeat.set(w / 2.2, d / 2.2);
  u.back.scale.set(w + T, 1, 1); u.back.position.set(X0 - T + (w + T) / 2, WH / 2, Z0 - T / 2); u.ptex.repeat.set((w + T) / 2.5, 1);
  u.backOv.scale.set(w, 1, 1); u.backOv.position.set(cx, WH / 2, Z0 + 0.004); u.btex.repeat.set(w / 2.5, 1);
  u.left.scale.set(1, 1, d); u.left.position.set(X0 - T / 2, WH / 2, cz);
  u.leftOv.scale.set(d, 1, 1); u.leftOv.position.set(X0 + 0.004, WH / 2, cz); u.ltex.repeat.set(d / 2.5, 1);
  for (const [, f] of u.dyn) f(w, d); layoutUps(w, d);
  u.wain.scale.x = w; u.wain.position.x = cx; u.wainTop.scale.x = w; u.wainTop.position.x = cx;
  u.sign.position.x = cx; const ss = 0.62 + 0.38 * Math.min(1, Math.max(0, (w - SIZE[0][0]) / (ZW - SIZE[0][0]))) + 0.5 * Math.min(1, Math.max(0, (w - ZW) / (WMAX - ZW))); u.sign.scale.set(ss, ss, 1); u.sign.position.y = WH - 0.06 - 0.18 * ss;
}

function dispose(g) { if (!g) return; g.traverse(o => { if (o.geometry && !Object.values(geoCache).includes(o.geometry)) o.geometry.dispose(); }); (g.userData.texs || []).forEach(t => t.dispose()); }

/* ---------- odamlar ---------- */
let crowd = [], crowdKey = '';
function setCrowd(n, L, broken) {
  const key = n + '|' + L + '|' + broken; if (key === crowdKey) return; crowdKey = key;
  crowd.forEach(p => room.remove(p)); crowd = [];
  if (broken || !room) return;
  const ex = BN ? bsz(BN) : SIZE[L]; const spots = room.userData.spots.filter(s => s[0] <= (BN > 3 ? 4 : BN ? 3 : L) && s[1] <= X0 + ex[0] - 0.25 && s[2] <= Z0 + ex[1] - 0.2).slice(0, n);
  spots.forEach((s, i) => {
    const [, x, z, ry, pose] = s, p = person(i + (cur ? cur.name.length : 0), pose === 'walk' ? 'stand' : pose);
    at(p, x, pose === 'sit' ? -0.06 : 0, z, ry); p.userData.walk = pose === 'walk' ? { x0: x, z0: z, a: ry, t: i * 1.3 } : null; p.userData.in = 0; p.scale.setScalar(0.0001);
    room.add(p); crowd.push(p);
  });
}

/* ---------- sahna ---------- */
let shN = 0, bgT = null, tick = 0, hurt = false; // hurt: raqib zarbasi izi, xona xira va yoriq
function init() {
  R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(RV ? 2 : 3, window.devicePixelRatio || 1));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  scene = new THREE.Scene();
  const bg = document.createElement('canvas'); bg.width = 4; bg.height = 256; { const c = bg.getContext('2d'), gr = c.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5a514b'); gr.addColorStop(1, '#2c2725'); c.fillStyle = gr; c.fillRect(0, 0, 4, 256); }
  bgT = new THREE.CanvasTexture(bg); bgT.colorSpace = THREE.SRGBColorSpace; scene.background = bgT;
  // yumshoq aks (metall va oyna uchun)
  const env = new THREE.Scene(); env.add(new THREE.Mesh(new THREE.BoxGeometry(10, 10, 10), new THREE.MeshBasicMaterial({ color: 0x6a6058, side: THREE.BackSide })));
  const lp = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshBasicMaterial({ color: 0xfff1dc })); lp.position.set(0, 4.5, 0); lp.rotation.x = Math.PI / 2; env.add(lp);
  const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromScene(env, 0.04).texture; scene.environmentIntensity = 0.5;
  cam = new THREE.OrthographicCamera(-5, 5, 4, -4, 0.1, 100);
  hemi = new THREE.HemisphereLight(0xfff1dc, 0x3a2c22, 0.45); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xffe7c4, 1.35); sun.position.set(5, 10, 6); sun.castShadow = true;
  sun.shadow.mapSize.set(RV ? 1024 : 2048, RV ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 30 }); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.02; sun.shadow.radius = 5;
  scene.add(sun, sun.target);
  for (let i = 0; i < 3; i++) { const p = new THREE.PointLight(0xffb866, 0, 3.6, 1.4); scene.add(p); ptLights.push(p); }
  const gs = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.35 })); gs.rotation.x = -Math.PI / 2; gs.position.y = -0.39; gs.receiveShadow = true; scene.add(gs);
  clock2 = new THREE.Clock();
  new ResizeObserver(() => fit()).observe(document.body);
}

const AZ = 0.62, EL = 0.52;
const _v = new THREE.Vector3();
function fit(t = 0) {
  if (!host || !R.domElement.isConnected) return;
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  const sz0 = R.getSize(new THREE.Vector2()); if (sz0.x !== w || sz0.y !== h) R.setSize(w, h, false);
  const az = AZ + Math.sin(t * 0.2) * 0.035, D = 20, aspect = w / h;
  // kamera xona bilan birga silliq uzoqlashadi / yaqinlashadi
  const fw = fz.w + 0.35, fd = fz.d + 0.35 + ydT;
  const cx = X0 + fw / 2, cz = Z0 + fd / 2;
  cam.position.set(cx + Math.sin(az) * D * Math.cos(EL), 1.0 + D * Math.sin(EL), cz + Math.cos(az) * D * Math.cos(EL)); cam.lookAt(cx, 1.0, cz); cam.updateMatrixWorld();
  let x1 = 1e9, x2 = -1e9, y1 = 1e9, y2 = -1e9;
  for (const x of [X0 - T - 0.1, X0 + fw]) for (const y of [-0.35, hz]) for (const z of [Z0 - T - 0.1, Z0 + fd]) { _v.set(x, y, z).applyMatrix4(cam.matrixWorldInverse); x1 = Math.min(x1, _v.x); x2 = Math.max(x2, _v.x); y1 = Math.min(y1, _v.y); y2 = Math.max(y2, _v.y); }
  const stats = !!(host.parentElement && host.parentElement.querySelector('.stats'));
  const pb = stats ? 0.17 : 0.05, pt = 0.07, px = 0.04;
  const pr = host.dataset && host.dataset.char ? 0.3 : px; // o'ng tomon personaj uchun bo'sh qoladi
  const cw = x2 - x1, ch = y2 - y1, fh = Math.max(ch / (1 - pb - pt), cw / (1 - px - pr) / aspect), fwid = fh * aspect;
  const bot = y1 - pb * fh - (fh * (1 - pb - pt) - ch) / 2, lft = (x1 + x2) / 2 - fwid * (px + 1 - pr) / 2;
  { const hs = Math.max(7, Math.max(fw, fd) * 0.8, hz * 0.72); const sc = sun.shadow.camera; if (sc.right !== hs) { Object.assign(sc, { left: -hs, right: hs, top: hs, bottom: -hs, far: 60 }); sc.updateProjectionMatrix(); }
    const hy = Math.max(0, hz - WH) / 2; sun.position.set(cx + 5 + hy * 0.5, 10 + hy * 2, cz + 6 + hy * 0.6); sun.target.position.set(cx, hy, cz); sun.target.updateMatrixWorld(); }
  cam.left = lft; cam.right = lft + fwid; cam.bottom = bot; cam.top = bot + fh; cam.updateProjectionMatrix();
}

function applyState(st, anim) {
  const L = eL(st), br = eB(st), o = st[2]; if (BN && brokenOf(st)) hurt = true;
  hzT = BN ? flo(BN) * FH + 0.75 : WH; ydT = YD(BN); if (!anim && !running) hz = hzT;
  const sizeT = br ? BROKE : BN ? bsz(BN) : SIZE[L]; szT = { w: sizeT[0], d: sizeT[1] };
  if (!anim && !running) { sz = { ...szT }; fz = { ...szT }; }
  finT = br ? [0, 0] : [L >= 1 ? 1 : 0, L >= 2 ? 1 : 0]; if (!anim) fin = finT.slice(); finDelay = anim === 'up' ? 0.5 : 0;
  bkT = br ? 1 : hurt ? 0.38 : 0; if (!anim && !running) bk = bkT;
  // har bir element uchun maqsad: ko'rinadi / yo'qoladi
  const items = room.userData.items; let nUp = 0, nDn = 0;
  const vis = u => u.br ? br : u.lv <= (br ? 0 : BN ? BN > 3 ? 4 : 3 : L) && !(u.nb && br);
  const ext = br ? BROKE : BN ? bsz(BN) : SIZE[L];
  for (const ob of items) {
    const u = ob.userData, v = vis(u) && (u.br || (u.mx <= X0 + ext[0] + 0.08 && u.mz <= Z0 + ext[1] + 0.25)) ? 1 : 0;
    if (v !== u.tk) { u.dl = anim ? (v ? (anim === 'up' ? 1.5 : 0.55) + (nUp++) * 0.05 : (nDn++) * 0.05) : 0; u.tk = v; }
    if (!anim) { u.k = u.tk; u.dl = 0; }
  }
  const cust = br ? 0 : Math.max(0, Math.min([5, 7, 10, 15, 22][L], Math.round(st[1] / 9)));
  const n0 = crowd.length; setCrowd(cust, L, br);
  if (!anim) crowd.forEach(p => p.userData.in = 1); else crowd.forEach((p, i) => p.userData.in = i < n0 ? 1 : anim === 'up' ? -2.2 : 0);
  szDelay = anim === 'down' ? 0.45 + nDn * 0.05 : anim === 'up' ? 0.9 : 0; fzDelay = anim === 'up' ? 0.15 : anim === 'down' ? szDelay + 0.6 : 0;
  if (anim === 'down') { shake = 0.6; dust(); } if (anim === 'up') confetti();
  room.userData.trust = o;
  room.userData.area = AREA(szT.w, szT.d) * flo(BN); label.textContent = br ? 'Inqiroz · ' + room.userData.area + ' m²' : BN ? palOf(BN).n + ' · ' + room.userData.area + ' m²' : LVLN[L] + ' · ' + room.userData.area + ' m²';
}

function dust() { for (let i = 0; i < 16; i++) { const d = sp(0.2 + rnd() * 0.2, new THREE.MeshStandardMaterial({ color: 0xd8cfc0, transparent: true, opacity: 0.8, roughness: 1 }), X0 + rnd() * sz.w, 0.2, Z0 + rnd() * sz.d); d.castShadow = false; d.userData = { t: 0, life: 1.2, vx: (rnd() - 0.5) * 1.5, vy: 0.5 + rnd(), dust: 1 }; scene.add(d); fx.push(d); } }
function confetti() { const cols = [0xffd233, 0xd8452c, 0x4f73c4, 0x2f8a5c, 0xc2648c, 0xffffff]; for (let i = 0; i < 60; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.08), new THREE.MeshBasicMaterial({ color: cols[i % 6], side: THREE.DoubleSide, transparent: true })); c.position.set(X0 + szT.w * (0.2 + rnd() * 0.6), hz * 0.8 + rnd(), Z0 + szT.d * (0.2 + rnd() * 0.6)); c.userData = { t: 0, life: 2.6, vx: (rnd() - 0.5) * 3, vy: 1.5 + rnd() * 2, vz: (rnd() - 0.5) * 2, rs: rnd() * 10 }; scene.add(c); fx.push(c); } }

const backOut = x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); };
function frame2(dt, t) {
  // xona o'lchami silliq o'zgaradi
  if (fzDelay > 0) fzDelay -= dt; else { const k2 = Math.min(1, dt * 1.6), tw = Math.max(sz.w, szT.w), td = Math.max(sz.d, szT.d); fz.w += (tw - fz.w) * k2; fz.d += (td - fz.d) * k2; }
  if (finDelay > 0) finDelay -= dt; else for (let i = 0; i < 2; i++) fin[i] += (finT[i] - fin[i]) * Math.min(1, dt * 1.6);
  { const u0 = room.userData; u0.floorOv.material.opacity = fin[0]; u0.backOv.material.opacity = fin[1]; u0.leftOv.material.opacity = fin[1]; u0.wain.visible = u0.wainTop.visible = !u0.nowain && fin[1] > 0.02; u0.wain.scale.y = Math.max(0.001, fin[1]); u0.wain.position.y = 0.425 * fin[1]; u0.wainTop.position.y = 0.86 * fin[1]; }
  if (szDelay > 0) szDelay -= dt; const sp2 = szDelay > 0 ? 0 : Math.min(1, dt * 1.1); sz.w += (szT.w - sz.w) * sp2; sz.d += (szT.d - sz.d) * sp2; layoutShell(sz.w, sz.d);
  hz += (hzT - hz) * Math.min(1, dt * 1.8); if (room.userData.ups) for (const q of room.userData.ups) { const a = q.userData; if (a.drop > 0) { a.wait = (a.wait || 0) - dt; if (a.wait <= 0) { a.v = (a.v || 0) + dt * 7; a.drop = Math.max(0, a.drop - a.v * dt); if (a.drop === 0 && a.v > 0) { shake = 0.5; confetti(); a.v = 0; } } } }
  bk += (bkT - bk) * Math.min(1, dt * 2.5);
  const u = room.userData; u.crack.opacity = bk * 0.9;
  if (u.winGlass) u.winGlass.material.emissiveIntensity = 0.7 * (1 - bk * 0.8);
  hemi.intensity = (BN ? 0.8 : 0.45) - bk * 0.15; sun.intensity = 1.35 - bk * 0.55; hemi.color.setRGB(1, 0.94 - bk * 0.1, 0.86 + bk * 0.08);
  for (const ob of u.items) {
    const d = ob.userData; if (d.dl > 0) { d.dl -= dt; } else if (d.k !== d.tk) { const s = d.tk ? 1.6 : 2.6; d.k = d.tk ? Math.min(1, d.k + dt * s) : Math.max(0, d.k - dt * s); }
    const sc = d.tk ? backOut(d.k) : d.k; ob.visible = d.k > 0.001; if (ob.visible) ob.scale.setScalar(Math.max(0.0001, sc * d.base));
    if (d.tip) { ob.rotation.x = d.r0.x + bk * 1.45; ob.position.y = d.p0.y + bk * 0.2; }
  }
  // chiroqlar: osma lampalar yonadi; inqirozda lipillaydi
  const fl = bk > 0.5 ? (Math.sin(t * 23) > 0.6 || Math.sin(t * 7.3) > 0.85 ? 0.15 : 1) : 1;
  ptLights.forEach((p, i) => { const lm = u.lamps[i]; if (!lm || !lm.visible) { p.intensity = 0; return; } const b = lm.userData.lamp; const wp = b.getWorldPosition(_v); p.position.copy(wp).y -= 0.08; p.intensity = 3.2 * lm.userData.k * fl * (1 - bk * 0.6); });
  u.lamps.forEach(lm => { const b = lm.userData.lamp; b.material.emissiveIntensity = 3.5 * fl * (1 - bk * 0.7); });
  // odamlar
  for (const p of crowd) {
    const ud = p.userData; ud.in = Math.min(1, ud.in + dt * 1.8); p.scale.setScalar(ud.in <= 0 ? 0.0001 : 1.12 * Math.max(0.0001, backOut(ud.in)));
    const ph = t * 1.3 + ud.ph;
    ud.head.rotation.y = Math.sin(ph * 0.6) * 0.35;
    if (ud.walk) {
      // tasodifiy nuqtalar orasida yuradi, to'xtab atrofga qaraydi, keyin yangi joyga ketadi
      const w = ud.walk;
      if (w.px === undefined) { w.px = w.x0; w.pz = w.z0; w.h = w.a + Math.PI; w.wait = 0.5 + (w.t % 1.7); w.tx = null; w.sp = 0.42 + (w.t % 0.9) * 0.12; w.cyc = 0; }
      let moving = false;
      if (w.wait > 0) { w.wait -= dt; if (w.wait <= 0) { let tries = 0, nx, nz; do { const an = Math.random() * Math.PI * 2, rr = 0.35 + Math.random() * 0.65; nx = w.x0 + Math.cos(an) * rr * 1.1; nz = w.z0 + Math.sin(an) * rr * 0.6; tries++; } while (Math.hypot(nx - w.px, nz - w.pz) < 0.45 && tries < 6); w.tx = nx; w.tz = nz; } }
      else if (w.tx !== null) {
        const dx = w.tx - w.px, dz = w.tz - w.pz, d = Math.hypot(dx, dz);
        const want = Math.atan2(dx, dz) + Math.PI; let dh = want - w.h; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
        w.h += dh * Math.min(1, dt * 5);
        if (Math.abs(dh) < 0.6) { const st = Math.min(d, w.sp * dt * (d < 0.25 ? 0.6 + d * 1.6 : 1)); w.px += dx / d * st; w.pz += dz / d * st; moving = true; }
        if (d < 0.04) { w.tx = null; w.wait = 1.2 + Math.random() * 3.2; }
      }
      w.cyc += moving ? dt * 6.2 : 0;
      p.position.set(w.px, moving ? Math.abs(Math.cos(w.cyc)) * 0.025 : 0, w.pz); p.rotation.y = w.h;
      const k = moving ? 1 : 0, s = Math.sin(w.cyc) * k;
      const lerp = (o, v) => { o.rotation.x += (v - o.rotation.x) * Math.min(1, dt * 10); };
      lerp(ud.legs[0][0], s * 0.45); lerp(ud.legs[1][0], -s * 0.45); lerp(ud.legs[0][1], Math.max(0, -s) * 0.55); lerp(ud.legs[1][1], Math.max(0, s) * 0.55);
      lerp(ud.arms[0], moving ? -s * 0.35 : Math.sin(ph) * 0.06); lerp(ud.arms[1], moving ? s * 0.35 : -0.1);
      if (!moving) ud.head.rotation.y = Math.sin(ph * 0.45) * 0.6;
    } else if (ud.pose === 'stand') { if (ud.ry0 === undefined) ud.ry0 = p.rotation.y; p.rotation.y = ud.ry0 + Math.sin(ph * 0.23) * 0.35 + Math.sin(ph * 0.071) * 0.25; p.position.y = 0; ud.arms[0].rotation.x = Math.sin(ph * 0.9) * 0.1 + (Math.sin(ph * 0.31) > 0.7 ? -0.5 : 0); ud.arms[1].rotation.x = -Math.sin(ph * 0.8) * 0.12 - 0.1; }
    else { ud.arms[1].rotation.x = -0.6 + Math.max(0, Math.sin(ph * 0.7)) * -0.6; }
  }
  // titrash
  if (shake > 0) { shake -= dt; room.position.x = Math.sin(t * 55) * 0.06 * shake; } else room.position.x = 0;
  for (let i = fx.length - 1; i >= 0; i--) {
    const f = fx[i], d = f.userData; d.t += dt; const k3 = d.t / d.life;
    if (d.dust) { f.position.x += d.vx * dt; f.position.y += d.vy * dt * 0.5; f.scale.setScalar(1 + k3 * 1.6); f.material.opacity = 0.8 * (1 - k3); }
    else { d.vy -= 5 * dt; f.position.x += d.vx * dt; f.position.y += d.vy * dt; f.position.z += d.vz * dt; f.rotation.x += d.rs * dt; f.rotation.y += d.rs * 0.7 * dt; f.material.opacity = Math.min(1, (1 - k3) * 3); if (f.position.y < 0.05) { f.position.y = 0.05; d.vx *= 0.4; d.vz *= 0.4; d.vy = 0; } }
    if (d.t >= d.life) { scene.remove(f); f.geometry.dispose(); fx.splice(i, 1); }
  }
}

/* ---------- JAMOA OFISI: xodimlar o'z stolida o'tiradi. City chizuvchisidan foydalanadi, 2D canvas'ga ko'chiradi ---------- */
let ofc = null;
function worker(L) {
  const p = person(0, 'sit', parseInt(L.top.slice(1), 16)), ud = p.userData, c = h => M(parseInt(h.slice(1), 16), { r: 0.75 }), sk = c(L.skin), hc = c(L.hc);
  p.traverse(o => { if (o.isMesh && o.geometry.type === 'SphereGeometry') o.material = sk; });
  const h = ud.head; while (h.children.length) h.remove(h.children[0]); h.scale.setScalar(1.22);
  h.add(sp(0.125, sk)); const dk = M(0x241814, { r: 0.4 });
  for (const a of [-1, 1]) { const e = sp(0.0155, dk, a * 0.045, 0.008, 0.117); e.castShadow = false; h.add(e); const b = rb(0.034, 0.008, 0.01, hc, a * 0.046, 0.044, 0.117, 0.003); h.add(b); if (L.gl) { const g = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.005, 6, 18), dk); g.position.set(a * 0.046, 0.006, 0.122); h.add(g); } }
  h.add(sp(0.013, sk, 0, -0.018, 0.128)); { const mth = rb(0.04, 0.007, 0.008, M(0x9c4a40), 0, -0.052, 0.112, 0.003); h.add(mth); }
  const cap = (m, k = 0.55, r = 0.136, ry = -0.3) => { const q = sh(new THREE.Mesh(new THREE.SphereGeometry(r, 22, 12, 0, Math.PI * 2, 0, Math.PI * k), m)); q.position.set(0, 0.014, -0.012); q.rotation.x = ry; h.add(q); return q; };
  if (L.g === 'f') {
    if (L.hs === 5) { const s = c(L.sc); cap(s, 0.62, 0.142, -0.42); const n = sp(0.125, s, 0, -0.11, -0.025); n.scale.set(1.02, 0.75, 0.85); h.add(n); }
    else { cap(hc, 0.58);
      if ([0, 1, 7].includes(L.hs)) { const b = capsule(0.1, L.hs === 1 ? 0.03 : 0.12, hc); b.position.set(0, L.hs === 1 ? -0.05 : -0.1, -0.075); b.scale.set(1.25, 1, 0.6); h.add(b); }
      if (L.hs === 2) { const b = capsule(0.035, 0.14, hc); b.position.set(0, -0.03, -0.16); b.rotation.x = 0.35; h.add(b); }
      if (L.hs === 3) h.add(sp(0.055, hc, 0, 0.16, -0.03));
      if (L.hs === 6) for (const a of [-1, 1]) { const b = capsule(0.025, 0.16, hc); b.position.set(a * 0.115, -0.13, 0.01); h.add(b); }
      if (L.hs === 4) for (let i = 0; i < 9; i++) { const an = i / 9 * Math.PI * 2; if (Math.sin(an) > 0.6) continue; h.add(sp(0.06, hc, Math.cos(an) * 0.12, 0.03 + (i % 2) * 0.04, Math.sin(an) * 0.1 - 0.02)); } }
  } else {
    if (L.hs === 4) { for (const a of [-1, 1]) h.add(sp(0.045, hc, a * 0.105, 0.01, -0.03)); }
    else cap(L.hs === 6 ? hc : hc, L.hs === 2 ? 0.48 : 0.54);
    if (L.hs === 6) { h.add(cy(0.1, 0.13, 0.075, M(0x22252b, { r: 0.8 }), 0, 0.125, -0.015, 4)); h.children[h.children.length - 1].rotation.y = Math.PI / 4; }
    if (L.hs === 3) for (let i = 0; i < 6; i++) h.add(sp(0.05, hc, Math.cos(i) * 0.07, 0.115, Math.sin(i) * 0.06 - 0.02));
    if (L.brd === 2) { const b = sp(0.1, hc, 0, -0.06, 0.028); b.scale.set(1.05, 0.72, 0.95); h.add(b); const m2 = rb(0.045, 0.012, 0.01, M(0x9c4a40), 0, -0.052, 0.124, 0.004); h.add(m2); }
    if (L.brd === 1) h.add(rb(0.06, 0.014, 0.012, hc, 0, -0.036, 0.122, 0.005));
  }
  return p;
}
/* seats: shu zaldagi joylar (24 gacha), total: jami joy. 8 dan oshsa, qatorlar va dam olish burchagi qo'shiladi, jihozlar boyiydi */
function buildOffice(k, name, list, seats, total = seats) {
  const C = SECT[k] || SECT.chakana, rows = seats <= 8 ? 2 : seats <= 15 ? 3 : 4, cols = Math.max(2, Math.ceil(seats / rows)), LW = total > 8 && seats > 8 ? 2.3 : 0, W = cols * 1.42 + 0.75 + LW, D = 0.36 + rows * 1.67, g = new THREE.Group(), tl = texList; texList = [];
  const ftex = tex(1024, 1024, total >= 18 ? FLOORS.tile : FLOORS.wood || FLOORS[C.floor], [1, 1]), btex = tex(512, 512, WALLS.plaster(C.back), [1, 1]), cream = CREAM();
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.24, 0.3, D + 0.24), cream); slab.position.set(-0.12, -0.15, -0.12); g.add(slab);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(W, D), M(0xffffff, { map: ftex, r: 0.6 })); fl.rotation.x = -Math.PI / 2; fl.position.y = 0.004; fl.receiveShadow = true; g.add(fl);
  const wm = M(0xffffff, { map: btex, r: 0.95 }), bz = -D / 2, lx = -W / 2;
  const bw = sh(new THREE.Mesh(new THREE.BoxGeometry(W + 0.24, 2.05, 0.24), [cream, cream, cream, cream, wm, cream])); bw.position.set(-0.12, 1.025, bz - 0.12); g.add(bw);
  const lw = sh(new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.05, D), [wm, cream, cream, cream, cream, cream])); lw.position.set(lx - 0.12, 1.025, 0); g.add(lw);
  g.add(rb(W, 0.8, 0.04, M(C.wain, { r: 0.7 }), 0, 0.4, bz + 0.02, 0));
  const s = C.sign, sg = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.34, 0.06), [M(s[0]), M(s[0]), M(s[0]), M(s[0]), M(0xffffff, { map: signTex(name, hex(s[0]), s[1]) }), M(s[0])]); g.add(at(sg, 0, 1.78, bz + 0.04));
  // doska, soat, deraza, o'simlik, suv
  { const wb = G(rb(1.15, 0.72, 0.04, M(0x8e9196, { m: 0.4 }), 0, 0, 0, 0.02), rb(1.07, 0.64, 0.02, M(0xfbfbf8, { r: 0.4 }), 0, 0, 0.02, 0)); const col = [0xd8452c, 0x2f62ad, 0x2f8a5c, 0xe0b04a]; for (let i = 0; i < 4; i++) wb.add(rb(0.11, 0.14 + i * 0.1, 0.01, M(col[i]), -0.36 + i * 0.16, -0.26 + (0.14 + i * 0.1) / 2, 0.035, 0)); for (let i = 0; i < 3; i++) wb.add(rb(0.1, 0.1, 0.01, M([0xffd873, 0xf3a6a0, 0xa9d8c0][i]), 0.3, 0.18 - i * 0.17, 0.035, 0)); g.add(at(wb, lx + 0.03, 1.4, -0.7, Math.PI / 2)); }
  { const sky = boardTex('sky'), win = G(rb(1.15, 1.05, 0.08, M(0x3a2a20, { r: 0.5 }), 0, 0, 0, 0.03)), gl = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.9), new THREE.MeshStandardMaterial({ map: sky, emissive: 0xffffff, emissiveMap: sky, emissiveIntensity: 0.7 })); gl.position.z = 0.045; win.add(gl, rb(0.04, 0.9, 0.04, M(0x3a2a20), 0, 0, 0.05, 0), rb(1.25, 0.05, 0.18, M(0xe9e0d2), 0, -0.55, 0.08, 0.02)); g.add(at(win, lx + 0.04, 1.25, 0.9, Math.PI / 2)); }
  g.add(at(clock(), W / 2 - 0.5, 1.6, bz + 0.01)); g.add(at(plant(1), lx + 0.38, 0, bz + 0.38)); g.add(at(cooler(), W / 2 - 0.32, 0, bz + 0.3));
  if (LW) { // dam olish burchagi, yig'ilish stoli, chiroqlar
    const rx = W / 2 - 1.05, fz = D / 2;
    g.add(at(rugR(1.9, 1.9, C.wain), rx, 0, fz - 1.15), at(sofa(1.6, 0x6d7f8c), rx, 0, fz - 1.75), at(plant(1), W / 2 - 0.35, 0, fz - 0.4), at(G(cy(0.36, 0.36, 0.05, M(0xf0e4d0, { r: 0.4 }), 0, 0.4, 0, 28), cy(0.04, 0.16, 0.38, DARK(), 0, 0.2, 0, 14), at(cup(), 0.1, 0.42, 0.05)), rx, 0, fz - 0.85));
    if (total >= 14) { const mz = bz + 1.55; g.add(at(G(rb(1.15, 0.06, 0.8, M(0xb98a5a, { r: 0.4 }), 0, 0.74, 0, 0.03), rb(0.12, 0.7, 0.5, DARK(), 0, 0.36, 0, 0.02)), rx, 0, mz)); for (const [a, b, r] of [[-0.3, -0.62, 0], [0.3, -0.62, 0], [-0.3, 0.62, Math.PI], [0.3, 0.62, Math.PI]]) g.add(at(chair(0x4a5260), rx + a, 0, mz + b, r)); g.add(at(laptop(), rx, 0, mz)); }
    if (total >= 18) for (let i = 0; i < cols; i += 2) g.add(at(shelfW(1.0, 1, shelfFill([0xd8452c, 0x2f62ad, 0x2f8a5c, 0xe0b04a], 'prod')), -W / 2 + 1.5 + i * 1.42, 1.15, bz + 0.03));
    if (total >= 22) g.add(at(plant(1.15), lx + 0.4, 0, fz - 0.4), at(sofa(1.2, 0xb5533c), rx + 0.55, 0, 0.1, -Math.PI / 2));
  }
  const ppl = [], tags = [];
  for (let i = 0; i < seats; i++) {
    const x = -((cols - 1) * 1.42) / 2 + (i % cols) * 1.42 + 0.08 - LW / 2, z = bz + 1.3 + Math.floor(i / cols) * 1.67, w = list[i], grp = new THREE.Group();
    grp.add(desk(1.12, 0.56, w ? 0xd8b98c : 0xcfc6b8)); const ch = chair(w ? 0x4a5260 : 0x9a938a); ch.position.z = -0.46; if (!w || w.sick) { ch.position.z = -0.36; ch.rotation.y = 0.5; } grp.add(ch);
    if (w) { const lp = laptop(); lp.position.set(-0.16, 0, 0.02); lp.rotation.y = Math.PI; grp.add(lp); if (i % 3 !== 1) { const cp = cup([0xf5f1ea, 0xffd233, 0xc8693a][i % 3]); cp.position.set(0.34, 0.77, 0.08); grp.add(cp); } else grp.add(at(prod(0x4f8a45, 0.1, 0.1), 0.38, 0.77, 0.06));
      for (let q = 0; q < Math.min(5, w.lv); q++) grp.add(rb(0.2, 0.025, 0.15, M([0x2f62ad, 0xd8452c, 0x2f8a5c, 0xe0b04a, 0x7a5fb3][q]), 0.36, 0.78 + q * 0.026, -0.14, 0.004));
      if (!w.sick) { const p = worker(w.L); p.scale.setScalar(1.26); p.position.set(0, -0.13, -0.42); grp.add(p); p.userData.ph = i * 2.3; ppl.push(p); } }
    at(grp, x, 0, z); g.add(grp); tags.push(new THREE.Vector3(x, w ? 0.42 : 0.95, z + (w ? 0.34 : 0)));
  }
  g.userData.texs = texList; texList = tl; return { g, W, D, ppl, tags };
}
function officeLoop() {
  const o = ofc; if (!o) return; if (!o.cv.isConnected) { officeStop(); return; }
  requestAnimationFrame(officeLoop); const now = performance.now(); if (now - o.t < 45) return; o.t = now; drawOffice(now / 1000);
}
function drawOffice(t) {
  const o = ofc, w = o.cv.clientWidth, h = o.cv.clientHeight; if (!w || !h) return; const pr = Math.min(2.5, window.devicePixelRatio || 1), s0 = R.getSize(new THREE.Vector2()); if (R.getPixelRatio() !== pr) R.setPixelRatio(pr); if (s0.x !== w || s0.y !== h) R.setSize(w, h, false);
  if (o.cv.width !== Math.round(w * pr)) { o.cv.width = Math.round(w * pr); o.cv.height = Math.round(h * pr); }
  for (const p of o.ppl) { const u = p.userData, ph = t * 1.1 + u.ph; u.head.rotation.y = Math.sin(ph * 0.5) * 0.22; u.head.rotation.x = 0.1 + Math.sin(ph * 0.37) * 0.07; const ty = Math.sin(ph * 0.31) > -0.4; u.arms.forEach((a, i) => { a.rotation.x = -1.05 + (ty ? Math.sin(t * 11 + i * 2 + u.ph) * 0.05 : 0); a.rotation.z = (i ? -1 : 1) * 0.16; }); }
  const az = AZ, el = 0.6, d = 20; o.cam.position.set(Math.sin(az) * d * Math.cos(el), d * Math.sin(el), Math.cos(az) * d * Math.cos(el)); o.cam.lookAt(0, 0.8, 0); o.cam.updateMatrixWorld();
  if (o.big) { R.shadowMap.autoUpdate = false; if (++o.fr % 5 === 1) R.shadowMap.needsUpdate = true; } else R.shadowMap.autoUpdate = true;
  let x1 = 1e9, x2 = -1e9, y1 = 1e9, y2 = -1e9; for (const x of [-o.W / 2 - 0.24, o.W / 2]) for (const y of [-0.3, 2.05]) for (const z of [-o.D / 2 - 0.24, o.D / 2]) { _v.set(x, y, z).applyMatrix4(o.cam.matrixWorldInverse); x1 = Math.min(x1, _v.x); x2 = Math.max(x2, _v.x); y1 = Math.min(y1, _v.y); y2 = Math.max(y2, _v.y); }
  const asp = w / h, ff = Math.max((y2 - y1) / 0.97, (x2 - x1) / 0.98 / asp), mx0 = (x1 + x2) / 2, my0 = (y1 + y2) / 2;
  const [fh, cx, cy2, lab] = officeCam(o, ff, mx0, my0, x1, x2, y1, y2, asp); Object.assign(o.cam, { left: cx - fh * asp / 2, right: cx + fh * asp / 2, bottom: cy2 - fh / 2, top: cy2 + fh / 2 }); o.cam.updateProjectionMatrix();
  R.render(o.sc, o.cam); const c = o.cv.getContext('2d'); c.drawImage(R.domElement, 0, 0, o.cv.width, o.cv.height);
  const P = () => o.tags.map(v => { _v.copy(v).project(o.cam); return [(_v.x + 1) / 2 * w, (1 - _v.y) / 2 * h]; });
  if (o.place) { const f = o.place; o.place = null; o.mv = f(P()); } if (o.mv) o.mv(P(), lab);
}
/* OFIS KAMERASI. Kengayganda: yangi stoldan boshlab orqaga chekinadi. Katta ofisda: avval butun ko'rinish, keyin yaqinlashib, sekin aylanib chiqadi. Barmoq bilan surish mumkin */
const oView = { key: '', t0: 0, off: 0, px: 0, py: 0, hold: 0 };
function officeCam(o, ff, mx, my, x1, x2, y1, y2, asp) {
  const T = performance.now() / 1000, t = T - oView.t0, E = u => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
  let fh = ff, cx = mx, cy = my, lab = 1;
  const near = ff * Math.min(1, 6.9 / o.W), hx = Math.max(0, (x2 - x1) / 2 - near * asp * 0.42), hy = Math.max(0, (y2 - y1) / 2 - near * 0.42);
  if (o.big) { const k = E((t - (o.grow ? 4 : 1.8)) / 1.4), s = t - (o.grow ? 4 : 1.8), a = Math.max(0, s) * 0.2;
    let px = -Math.cos(a) * hx, py = Math.cos(a) * hy * 0.55 + Math.sin(a * 0.5) * hy * 0.35;
    if (T < oView.hold) { px = oView.px; py = oView.py; } else if (oView.hold) { const b = E((T - oView.hold) / 1.5); px = oView.px + (px - oView.px) * b; py = oView.py + (py - oView.py) * b; }
    oView.hx = hx; oView.hy = hy; oView.cur = [px, py]; fh = ff + (near - ff) * k; cx = mx + px * k; cy = my + py * k; lab = E((k - 0.6) / 0.4); }
  if (o.grow && t < 3.2) { const v = _v.copy(o.tags[o.tags.length - 1]).applyMatrix4(o.cam.matrixWorldInverse), k = E((t - 0.9) / 2), z = ff * 0.34; const vx = v.x, vy = v.y; fh = z + (ff - z) * k; cx = vx + (mx - vx) * k; cy = vy + (my - vy) * k; lab = o.big ? 0 : k; }
  o.upp = fh / Math.max(1, o.cv.clientHeight); return [fh, cx, cy, lab];
}
function officeDrag(o) { let p = null; const c = o.cv; c.style.touchAction = 'pan-y';
  c.addEventListener('pointerdown', e => { if (!o.big) return; p = [e.clientX, e.clientY, ...(oView.cur || [0, 0])]; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
  c.addEventListener('pointermove', e => { if (!p) return; const L = (v, m) => Math.max(-m, Math.min(m, v)); oView.px = L(p[2] - (e.clientX - p[0]) * o.upp, oView.hx || 0); oView.py = L(p[3] + (e.clientY - p[1]) * o.upp, oView.hy || 0); oView.hold = performance.now() / 1000 + 4; });
  for (const n of ['pointerup', 'pointercancel']) c.addEventListener(n, () => { p = null; }); }
function officeStop() { if (!ofc) return; oView.off = performance.now() / 1000; R.shadowMap.needsUpdate = true; dispose(ofc.g); ofc = null; R.setPixelRatio(Math.min(RV ? 2 : 3, window.devicePixelRatio || 1)); if (host) fit(); }

function loop() {
  if (ofc && ofc.cv.isConnected && host && R.domElement.isConnected) { requestAnimationFrame(loop); return; }
  if (!host || !R.domElement.isConnected) { running = false; return; }
  running = true; requestAnimationFrame(loop);
  if (host.dataset.slow && ++tick % 3) return; // orqadagi xona kamroq chiziladi (telefon qizimasin)
  const dt = Math.min(0.05, clock2.getDelta()), t = clock2.elapsedTime;
  frame2(dt, t); fit(t); R.shadowMap.autoUpdate = !BN; if (BN && (++shN % 4 === 0 || shN < 90)) R.shadowMap.needsUpdate = true; R.render(scene, cam);
}

window[NAME] = {
  person, // bino.js ko'chadagi odamlar uchun ishlatadi
  /* list: [{L: ko'rinish, lv: malaka, sick}], place(joylar): har stol ustidagi yorliq koordinatasi */
  office(cv, o) {
    try {
      if (!R) init(); officeStop();
      const b = buildOffice(o.k, o.name, o.list, o.seats, o.total), sc = new THREE.Scene(); sc.background = bgT; sc.environment = scene.environment; sc.environmentIntensity = 0.5;
      const su = new THREE.DirectionalLight(0xffe7c4, 1.35), hs = Math.max(5, b.W * 0.75); su.position.set(5, 10, 6); su.castShadow = true; su.shadow.mapSize.set(1024, 1024); Object.assign(su.shadow.camera, { left: -hs, right: hs, top: hs, bottom: -hs, near: 1, far: 30 }); su.shadow.bias = -0.0005; su.shadow.normalBias = 0.02; su.shadow.radius = 4;
      sc.add(new THREE.HemisphereLight(0xfff1dc, 0x3a2c22, 0.75), su, b.g);
      ofc = { ...b, cv, sc, cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100), t: 0, fr: 0, place: o.place, big: o.seats > 8, grow: o.grow }; const key = o.k + o.seats + '/' + o.hall, T = performance.now() / 1000; if (o.grow || key !== oView.key || T - oView.off > 1.5) Object.assign(oView, { key, t0: T, hold: 0 }); officeDrag(ofc); officeLoop(); return true;
    } catch (e) { console.warn('ofis', e); ofc = null; return false; }
  },
  officeStop, info: () => R && { ...R.info.render },
  hit() { if (room) { shake = 0.7; dust(); } },
  async snapshot(w, h) {
    if (!R || !room) return null;
    const pr = R.getPixelRatio(), keep = host;
    const fake = { clientWidth: w, clientHeight: h, parentElement: null, };
    host = fake; R.setPixelRatio(1); R.setSize(w, h, false);
    const isC = R.domElement.isConnected; fit(clock2.elapsedTime); R.render(scene, cam);
    const url = R.domElement.toDataURL('image/png');
    host = keep; R.setPixelRatio(pr); fit(clock2.elapsedTime); R.render(scene, cam);
    return url;
  },
  show(el, o) {
    try {
      if (!R) init();
      if (RV && o.color) setRival(o.color);
      host = el; const lay = el.classList.contains('lay'); scene.background = lay ? null : bgT; const keepC = el.querySelector('.bschar'); el.innerHTML = ''; el.appendChild(R.domElement); if (keepC) el.appendChild(keepC); el.style.setProperty('--sky', '1');
      label = document.createElement('span'); label.className = 'lvl'; el.appendChild(label);
      const pn = cur && cur.name === o.name ? cur.n : null; BN = Math.max(0, o.n || 0); if (!ofc) R.setPixelRatio(Math.min(RV ? 2 : BN ? 2.2 : 3, window.devicePixelRatio || 1));
      const prevL = o.prev ? eL(o.prev) : null, prevB = o.prev ? eB(o.prev) : null, L = eL(o.st), B = eB(o.st);
      const changed = !cur || cur.k !== o.k || cur.name !== o.name || cur.n !== BN;
      let anim = null;
      if (!changed && o.prev && (prevL !== L || prevB !== B)) anim = (L > prevL && !B) || (prevB && !B) ? 'up' : 'down';
      hurt = !!o.hurt; cur = { k: o.k, name: o.name, n: BN };
      if (changed) { if (room) { scene.remove(room); dispose(room); } room = buildRoom(o.k, o.name, BN); scene.add(room); crowd = []; crowdKey = ''; }
      const prevArea = room && room.userData.area; applyState(o.st, anim);
      if (changed) { sz = { ...szT }; fz = { ...szT }; bk = bkT; hz = hzT; const us = room.userData.ups; if (o.grow && us) { if (BN === 1) { us[0].userData.drop = 1; us[0].userData.wait = 0.9; } else { const a = bsz(BN - 1); sz = { w: a[0], d: a[1] }; fz = { ...sz }; szDelay = 0.9; fzDelay = 0.2; setTimeout(() => { try { confetti(); } catch (e) { } }, 1600); } } layoutShell(sz.w, sz.d); frame2(0, 0); }
      fit(clock2.elapsedTime);
      if (anim) { toast = document.createElement('span'); toast.className = 'lvlmsg ' + anim; toast.textContent = (anim === 'up' ? 'Kengaydi: ' : 'Qisqardi: ') + prevArea + ' → ' + room.userData.area + ' m²'; el.appendChild(toast); }
      if (!running) { clock2.getDelta(); loop(); }
      return anim;
    } catch (e) { el.style.display = 'none'; console.warn('3D sahna ishlamadi', e); }
  }
};
};
makeCity('City'); makeCity('City2');
if (window.__cityQ) { const q = window.__cityQ; window.__cityQ = null; q(); }
