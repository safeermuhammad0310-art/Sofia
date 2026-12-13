// Bozor sinovi: biznes binosi 3D (three.js)
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const scoreOf = s => s[0] * 0.6 + s[1] * 0.08 + s[2] * 0.4;
const lvlOf = s => { const v = scoreOf(s); return v < 44 ? 0 : v < 56 ? 1 : v < 68 ? 2 : v < 82 ? 3 : 4; };
const brokenOf = s => scoreOf(s) < 26 || s[0] < 2;
const LVLN = ['Kichkina boshlanish', 'Kichik biznes', 'Tanilgan joy', 'Katta biznes', 'Shahar brendi'];

const SECT = {
  ovqat:    { a: 0xc8693a, wall: 0xf3e4cf, roof: 'flat',     gr: 'shop',      win: 'rect',    emb: 'cup' },
  onlayn:   { a: 0x4f73c4, wall: 0xdfe5ee, roof: 'saw',      gr: 'warehouse', win: 'rect' },
  chakana:  { a: 0x2f8a5c, wall: 0xe8efe6, roof: 'flat',     gr: 'glass',     win: 'rect' },
  gozallik: { a: 0xc2648c, wall: 0xf6e3ea, roof: 'flat',     gr: 'shop',      win: 'tall',    cols: 1 },
  talim:    { a: 0x3f7fb5, wall: 0xe6dccb, roof: 'pediment', gr: 'shop',      win: 'rect',    cols: 1 },
  tibbiyot: { a: 0x22897a, wall: 0xf7f8f6, roof: 'flat',     gr: 'glass',     win: 'band',    emb: 'cross' },
  avto:     { a: 0xc14a33, wall: 0xe4e0da, roof: 'flat',     gr: 'garage',    win: 'rect' },
  qurilish: { a: 0xd6952a, wall: 0xb8664a, roof: 'flat',     gr: 'shop',      win: 'rect' },
  xizmat:   { a: 0x7a5fb3, wall: 0xece6f2, roof: 'pitch',    gr: 'shop',      win: 'rect' },
  turizm:   { a: 0x248aa3, wall: 0xf4efe6, roof: 'flat',     gr: 'shop',      win: 'balcony', emb: 'star' },
};

let R, scene, cam, sun, hemi, ground, clock, host, label, toast;
let bld = null, oldBld = null, props = null, people = [], cars = [], fx = [], rain = null;
let cur = null, camT = { y: 1, d: 14 }, camC = { y: 1, d: 14 }, skyT = 1, skyC = 1, grow = null, shake = 0, running = false;
const matCache = {};
const M = (c, o = {}) => { const mk = () => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? 0.8, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.t, opacity: o.t ?? 1, map: o.map || null }); if (o.map) return mk(); const key = c + JSON.stringify(o); return matCache[key] || (matCache[key] = mk()); };
const box = (w, h, d, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m; };
const cyl = (rt, rb, h, mat, x = 0, y = 0, z = 0, seg = 20) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };
const sph = (r, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat); m.position.set(x, y, z); m.castShadow = true; return m; };

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
const hex = n => '#' + n.toString(16).padStart(6, '0');
function signTex(text) {
  return canvasTex(1024, 160, (g, w, h) => {
    g.fillStyle = '#141414'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#FFD233'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
    let fs = 96; g.font = `900 ${fs}px Rubik, Arial, sans-serif`;
    while (g.measureText(text).width > w - 80 && fs > 30) { fs -= 4; g.font = `900 ${fs}px Rubik, Arial, sans-serif`; }
    g.fillStyle = '#FFD233'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 4);
  });
}
function stripeTex(a) { const t = canvasTex(256, 32, (g, w, h) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? '#fbf8f2' : hex(a); g.fillRect(i * 32, 0, 32, h); } }); t.wrapS = THREE.RepeatWrapping; return t; }
function rollTex() { return canvasTex(128, 128, (g, w, h) => { g.fillStyle = '#c9c6c0'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 10) { g.fillStyle = '#a9a59e'; g.fillRect(0, y, w, 3); } }); }
function brickTex() { const t = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#d8c9b6'; g.fillRect(0, 0, w, h); for (let r = 0; r < 16; r++) for (let c = -1; c < 5; c++) { const x = c * 64 + (r % 2 ? 32 : 0), y = r * 16; g.fillStyle = ['#b3603f', '#a95a3b', '#bd6a47', '#a4553a'][(r * 7 + c * 3 + 8) % 4]; g.fillRect(x + 2, y + 2, 60, 12); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
function textTex(text, bg, fg) { return canvasTex(256, 96, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = '900 54px Rubik, Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2, h / 2 + 3); }); }

/* ---------- binolar ---------- */
const GLASS = () => M(0x9cc7d9, { r: 0.12, m: 0.35 });
const LITG = () => M(0xffe2a0, { r: 0.3, e: 0xffc860, ei: 0.55 });
const DARKG = () => M(0x55606a, { r: 0.3, m: 0.3 });
const FRAME = () => M(0xf7f4ee, { r: 0.6 });

function windowAt(g, x, y, z, w, h, face, lit, broken) {
  const fr = box(face === 'z' ? w + 0.1 : 0.06, h + 0.1, face === 'z' ? 0.06 : w + 0.1, FRAME(), x, y, z, false);
  const gl = box(face === 'z' ? w : 0.08, h, face === 'z' ? 0.08 : w, broken ? DARKG() : lit ? LITG() : GLASS(), x, y, z, false);
  const sill = box(face === 'z' ? w + 0.2 : 0.14, 0.05, face === 'z' ? 0.14 : w + 0.2, FRAME(), x + (face === 'x' ? 0.04 : 0), y - h / 2 - 0.06, z + (face === 'z' ? 0.04 : 0));
  g.add(fr, gl, sill);
}

function awning(g, w, y, z, a, depth = 0.7) {
  const t = stripeTex(a); t.repeat.set(w / 1.2, 1);
  const m = box(w, 0.06, depth, M(0xffffff, { map: t, r: 0.9 }), 0, y, z + depth / 2 - 0.05);
  m.rotation.x = 0.32; g.add(m);
  const val = box(w, 0.16, 0.03, M(a), 0, y - 0.18, z + depth - 0.05); g.add(val);
}

function tree(x, z, s = 1, palm = false) {
  const g = new THREE.Group();
  if (palm) {
    const tr = cyl(0.07 * s, 0.11 * s, 2.4 * s, M(0x8a6a48), 0, 1.2 * s, 0, 8); tr.rotation.z = 0.08; g.add(tr);
    for (let i = 0; i < 7; i++) { const l = box(1.3 * s, 0.03, 0.32 * s, M(0x4f8f45, { r: 0.7 }), 0, 2.4 * s, 0); l.geometry.translate(0.6 * s, 0, 0); l.rotation.set(0, i * 0.9, -0.45); g.add(l); }
  } else {
    g.add(cyl(0.08 * s, 0.11 * s, 1.0 * s, M(0x7a5a3c), 0, 0.5 * s, 0, 8));
    const fm = M([0x6f9e57, 0x7eab5e, 0x5f8f4c][Math.abs(Math.round(x * 3)) % 3], { r: 0.9 });
    [[0, 1.35, 0, 0.62], [0.32, 1.15, 0.1, 0.45], [-0.28, 1.2, -0.1, 0.48], [0, 1.75, 0, 0.42]].forEach(([a, b, c, r]) => { const f = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 2), fm); f.position.set(a * s, b * s, c * s); f.castShadow = true; g.add(f); });
  }
  g.position.set(x, 0.1, z); return g;
}
function car(color, van = false, cross = false) {
  const g = new THREE.Group(), bm = M(color, { r: 0.35, m: 0.25 });
  if (van) { g.add(box(1.7, 0.75, 0.82, bm, 0, 0.55, 0)); g.add(box(0.45, 0.36, 0.84, GLASS(), 0.66, 0.72, 0)); if (cross) { g.add(box(0.5, 0.12, 0.84, M(0xd23b3b), -0.2, 0.6, 0)); } }
  else { g.add(box(1.6, 0.36, 0.8, bm, 0, 0.36, 0)); g.add(box(0.85, 0.32, 0.72, bm, -0.08, 0.68, 0)); g.add(box(0.87, 0.24, 0.74, GLASS(), -0.08, 0.7, 0)); }
  for (const [x, z] of [[0.52, 0.4], [-0.52, 0.4], [0.52, -0.4], [-0.52, -0.4]]) { const w = cyl(0.17, 0.17, 0.12, M(0x222222, { r: 0.6 }), x, 0.18, z, 14); w.rotation.x = Math.PI / 2; g.add(w); }
  return g;
}
function person(i) {
  const g = new THREE.Group(), cols = [0x4f73c4, 0xc2648c, 0x2f8a5c, 0xd6952a, 0x7a5fb3, 0xc14a33, 0x248aa3, 0x3b3b3b, 0xe7d9c2, 0x8a4f7d];
  const legs = M(0x2f3440, { r: 0.8 });
  g.add(box(0.09, 0.34, 0.09, legs, -0.06, 0.17, 0), box(0.09, 0.34, 0.09, legs, 0.06, 0.17, 0));
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.26, 4, 10), M(cols[i % cols.length], { r: 0.85 })); body.position.y = 0.55; body.castShadow = true; g.add(body);
  g.add(sph(0.12, M([0xe2b48c, 0xc99670, 0xf0cba6, 0xa87652][i % 4], { r: 0.7 }), 0, 0.88, 0));
  g.add(sph(0.125, M([0x2b211b, 0x4a3326, 0x1d1d1d, 0x6b4a2e][(i * 3) % 4], { r: 0.9 }), 0, 0.92, -0.02));
  g.scale.setScalar(1.05); return g;
}
function flag(x, y, z, a) {
  const g = new THREE.Group(); g.add(cyl(0.025, 0.025, 1.1, M(0xdddddd, { m: 0.6, r: 0.3 }), 0, 0.55, 0, 8));
  const f = box(0.5, 0.3, 0.02, M(a, { r: 0.9 }), 0.26, 0.92, 0); f.userData.flag = 1; g.add(f); g.position.set(x, y, z); return g;
}

function buildBuilding(k, L, name, broken) {
  const S = SECT[k] || SECT.chakana, A = S.a, g = new THREE.Group();
  const W = [2.0, 3.2, 4.4, 5.0, 5.8][L], D = [1.6, 2.6, 3.0, 3.4, 3.8][L];
  const gfh = L === 0 ? 1.35 : 1.75, fh = 1.05, floors = [1, 1, 1, 2, 4][L], H = gfh + (floors - 1) * fh;
  const wallMat = k === 'qurilish' && L ? (() => { const t = brickTex(); t.repeat.set(W / 1.6, H / 1.6); return M(0xffffff, { map: t, r: 0.95 }); })() : M(L ? S.wall : 0xf6f0e4, { r: 0.92 });
  // poydevor
  g.add(box(W + 0.24, 0.16, D + 0.24, M(0x9b968c, { r: 0.95 }), 0, 0.08, 0));
  const body = box(W, H, D, wallMat, 0, 0.16 + H / 2, 0); g.add(body);
  const fz = D / 2 + 0.02, base = 0.16;
  if (L === 0) {
    // kioska
    g.add(box(W - 0.4, 0.6, 0.1, broken ? DARKG() : GLASS(), 0, base + 0.85, fz));
    g.add(box(W, 0.08, 0.35, M(A), 0, base + 0.52, fz + 0.12));
    awning(g, W + 0.3, base + 1.32, fz - 0.05, A, 0.55);
    const sg = box(W + 0.1, 0.36, 0.1, M(0xffffff, { map: signTex(name.toUpperCase()), r: 0.6 }), 0, base + H + 0.3, 0); g.add(sg);
    g.add(box(W + 0.16, 0.06, D + 0.16, M(A), 0, base + H + 0.03, 0));
    if (broken) sg.rotation.z = 0.12;
  } else {
    // qavat kamarlari
    for (let f = 1; f < floors; f++) g.add(box(W + 0.06, 0.08, D + 0.06, M(0xe9e3d8), 0, base + gfh + (f - 1) * fh, 0));
    // yuqori qavat oynalari
    for (let f = 1; f < floors; f++) {
      const y = base + gfh + (f - 1) * fh + fh * 0.52, n = Math.max(2, Math.floor(W / 0.95)), sp = W / n, ns = Math.max(1, Math.floor(D / 1.1));
      if (S.win === 'band') { g.add(box(W - 0.3, fh * 0.5, 0.08, broken ? DARKG() : GLASS(), 0, y, fz)); for (let i = 1; i < n; i++) g.add(box(0.05, fh * 0.5, 0.1, FRAME(), -W / 2 + 0.15 + (W - 0.3) / n * i, y, fz)); }
      else for (let i = 0; i < n; i++) {
        const x = -W / 2 + sp * (i + 0.5), lit = ((i * 5 + f * 3 + L) % 4) === 0, h = S.win === 'tall' ? fh * 0.66 : fh * 0.52;
        windowAt(g, x, y, fz, sp * 0.5, h, 'z', lit, broken);
        if (S.win === 'balcony') { g.add(box(sp * 0.78, 0.06, 0.4, M(0xeeeeee), x, y - h / 2 - 0.05, fz + 0.2)); g.add(box(sp * 0.78, 0.3, 0.03, M(A, { r: 0.5 }), x, y - h / 2 + 0.12, fz + 0.4)); }
      }
      for (let i = 0; i < ns; i++) windowAt(g, W / 2 + 0.02, y, -D / 2 + (D / ns) * (i + 0.5), 0.55, fh * 0.5, 'x', ((i + f) % 3) === 0, broken);
    }
    // birinchi qavat
    const doorW = L >= 3 ? 1.0 : 0.72, doorH = 1.0;
    if (S.gr === 'garage' || S.gr === 'warehouse') {
      const nd = S.gr === 'garage' ? Math.min(3, L) : Math.min(2, Math.ceil(L / 2)), gw = S.gr === 'garage' ? 1.05 : 1.6, gh = S.gr === 'garage' ? 1.0 : 1.1;
      const tot = nd * gw + (nd - 1) * 0.2 + 0.8, sx = -tot / 2;
      for (let i = 0; i < nd; i++) { const x = sx + i * (gw + 0.2) + gw / 2; g.add(box(gw, gh, 0.06, M(0xffffff, { map: rollTex(), r: 0.6, m: 0.3 }), x, base + gh / 2, fz)); g.add(box(gw + 0.12, 0.1, 0.12, M(A), x, base + gh + 0.04, fz + 0.03)); }
      g.add(box(0.55, 0.95, 0.06, M(A, { r: 0.5 }), sx + nd * (gw + 0.2) + 0.28, base + 0.48, fz));
      if (S.gr === 'warehouse' && L >= 2) g.add(box(W * 0.6, 0.3, 0.6, M(0x8f8a82), -W * 0.05, base, fz + 0.3));
    } else {
      g.add(box(doorW, doorH, 0.06, S.gr === 'glass' ? GLASS() : M(A, { r: 0.45 }), 0, base + doorH / 2, fz));
      g.add(box(doorW + 0.12, 0.08, 0.1, FRAME(), 0, base + doorH + 0.04, fz));
      const ww = W / 2 - doorW / 2 - 0.35, wx = doorW / 2 + 0.18 + ww / 2;
      if (ww > 0.3) for (const s of [-1, 1]) {
        if (S.gr === 'glass') { g.add(box(ww, 1.0, 0.07, broken ? DARKG() : GLASS(), s * wx, base + 0.62, fz)); for (let j = 1; j < 3; j++) g.add(box(0.04, 1.0, 0.09, FRAME(), s * (wx - ww / 2 + ww * j / 3), base + 0.62, fz)); }
        else windowAt(g, s * wx, base + 0.65, fz, ww, 0.78, 'z', L >= 3 && !broken, broken);
      }
      if (S.cols && L >= 2) for (const s of [-1, 1]) for (const xx of L >= 4 ? [doorW / 2 + 0.25, W / 2 - 0.2] : [doorW / 2 + 0.25]) { g.add(cyl(0.09, 0.1, gfh - 0.05, M(0xf8f5ee, { r: 0.6 }), s * xx, base + gfh / 2, fz + 0.45, 16)); }
      if (S.cols && L >= 2) g.add(box(W * (L >= 4 ? 1.02 : 0.5), 0.12, 0.62, M(0xf8f5ee), 0, base + gfh, fz + 0.3));
      if (!S.cols) awning(g, W * (L >= 3 ? 0.98 : 0.92), base + 1.2, fz, A, L >= 2 ? 0.8 : 0.65);
    }
    // peshlavha
    const sw = Math.min(W * 0.8, 4.2), sy = base + gfh - 0.2 + (S.cols && L >= 2 ? 0.12 : 0);
    const onCan = S.cols && L >= 2, sg = box(onCan ? Math.min(sw, 3.2) : sw, 0.36, 0.1, M(0xffffff, { map: signTex(name.toUpperCase()), r: 0.55 }), 0, onCan ? base + gfh + 0.25 : sy, onCan ? fz + 0.58 : fz + 0.06); if (broken) { sg.rotation.z = -0.1; sg.position.y -= 0.08; } g.add(sg);
    // tom
    const top = base + H;
    if (S.roof === 'pitch') {
      const sh = new THREE.Shape(); sh.moveTo(-W / 2 - 0.25, 0); sh.lineTo(0, 0.9 + L * 0.12); sh.lineTo(W / 2 + 0.25, 0); sh.lineTo(-W / 2 - 0.25, 0);
      const rg = new THREE.ExtrudeGeometry(sh, { depth: D + 0.4, bevelEnabled: false }); rg.translate(0, 0, -(D + 0.4) / 2);
      const r = new THREE.Mesh(rg, M(A, { r: 0.7 })); r.position.y = top; r.castShadow = true; g.add(r);
      const gw = sph(0.16, LITG(), 0, top + 0.38, D / 2 + 0.2); gw.scale.z = 0.3; g.add(gw);
    } else if (S.roof === 'saw') {
      const n = Math.max(2, Math.round(W / 1.4)), tw = W / n;
      for (let i = 0; i < n; i++) {
        const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0, 0.6); sh.lineTo(tw, 0); sh.lineTo(0, 0);
        const rg = new THREE.ExtrudeGeometry(sh, { depth: D, bevelEnabled: false }); rg.translate(-W / 2 + tw * i, 0, -D / 2);
        const r = new THREE.Mesh(rg, M(A, { r: 0.6 })); r.position.y = top; r.castShadow = true; g.add(r);
        g.add(box(0.04, 0.5, D - 0.1, GLASS(), -W / 2 + tw * i + 0.03, top + 0.28, 0));
      }
    } else if (S.roof === 'pediment' && L >= 2) {
      g.add(box(W + 0.2, 0.14, D + 0.2, M(0xefe8da), 0, top + 0.07, 0));
      const sh = new THREE.Shape(); sh.moveTo(-W / 2 - 0.1, 0); sh.lineTo(0, 0.75); sh.lineTo(W / 2 + 0.1, 0); sh.lineTo(-W / 2 - 0.1, 0);
      const pg = new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false }); const p = new THREE.Mesh(pg, M(A, { r: 0.7 })); p.position.set(0, top + 0.14, D / 2 - 0.15); p.castShadow = true; g.add(p);
      const ck = cyl(0.2, 0.2, 0.06, M(0xffffff), 0, top + 0.42, D / 2 + 0.18, 24); ck.rotation.x = Math.PI / 2; g.add(ck);
      const hd = box(0.03, 0.14, 0.02, M(0x111111), 0, top + 0.47, D / 2 + 0.22); g.add(hd);
      g.add(box(0.36, 0.26, D * 0.6, M(A, { r: 0.7 }), 0, top + 0.28, -0.1));
      const bell = cyl(0.04, 0.12, 0.16, M(0xd6a12a, { m: 0.7, r: 0.3 }), 0, top + 0.5, -0.1, 12); g.add(bell);
    } else {
      g.add(box(W + 0.12, 0.22, D + 0.12, M(L >= 3 ? A : 0xd9d3c7, { r: 0.8 }), 0, top + 0.11, 0));
      g.add(box(W - 0.1, 0.05, D - 0.1, M(0x8c8a86), 0, top + 0.2, 0));
      if (L >= 2 && !S.emb) { g.add(box(0.5, 0.35, 0.5, M(0xcfd2d4, { m: 0.4, r: 0.4 }), W / 2 - 0.6, top + 0.4, -D / 2 + 0.5)); g.add(box(0.35, 0.25, 0.35, M(0xcfd2d4, { m: 0.4, r: 0.4 }), -W / 2 + 0.5, top + 0.35, -D / 2 + 0.5)); }
    }
    // tomdagi belgi
    if (S.emb && L >= 2) {
      const ey = top + 0.95; const eg = new THREE.Group(); eg.position.set(0, ey, 0); if (S.emb === 'cup') eg.userData.spin = 1; else { eg.rotation.y = -0.45; eg.userData.sway = 1; }
      if (S.emb === 'cup') { eg.add(cyl(0.38, 0.28, 0.62, M(0xffffff, { r: 0.4 }), 0, 0, 0, 24)); eg.add(cyl(0.39, 0.39, 0.16, M(A), 0, 0.02, 0, 24)); const h = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 10, 20), M(0xffffff, { r: 0.4 })); h.position.x = 0.4; eg.add(h); eg.add(cyl(0.34, 0.34, 0.02, M(0x6b3e22), 0, 0.31, 0, 24)); }
      if (S.emb === 'cross') { eg.add(box(0.75, 0.75, 0.1, M(0xffffff)), box(0.22, 0.58, 0.14, M(0xd23b3b, { e: 0x601010, ei: 0.4 })), box(0.58, 0.22, 0.14, M(0xd23b3b, { e: 0x601010, ei: 0.4 }))); }
      if (S.emb === 'star') { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 0.17 : 0.4, a = i * Math.PI / 5 + Math.PI / 2; i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); } const sg2 = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02 }); sg2.center(); eg.add(new THREE.Mesh(sg2, M(0xffd233, { m: 0.5, r: 0.3, e: 0x7a5a00, ei: 0.3 }))); }
      eg.children.forEach(c => c.castShadow = true);
      g.add(cyl(0.04, 0.04, 0.55, M(0x888888, { m: 0.6 }), 0, top + 0.45, 0, 8)); g.add(eg);
    }
    if (L === 4) { g.add(flag(-W / 2 + 0.2, top + 0.2, D / 2 - 0.2, A), flag(W / 2 - 0.2, top + 0.2, D / 2 - 0.2, A)); }
    if (L >= 4 && !S.cols) { g.add(box(doorW + 0.6, 0.06, 1.2, M(0xb73030, { r: 0.9 }), 0, 0.1, fz + 0.6, false)); for (const s of [-1, 1]) g.add(cyl(0.03, 0.03, 0.4, M(0xd4af37, { m: 0.8, r: 0.3 }), s * (doorW / 2 + 0.35), 0.3, fz + 0.9, 8)); }
    if (broken) {
      for (const r of [0.5, -0.5]) { const b = box(doorW + 0.3, 0.14, 0.05, M(0x9b6b3e), 0, base + 0.55, fz + 0.06); b.rotation.z = r; g.add(b); }
      const yp = box(0.9, 0.32, 0.05, M(0xffffff, { map: textTex('YOPIQ', '#8f5f34', '#ffffff') }), 0, base + 0.55, fz + 0.1); yp.rotation.z = -0.08; g.add(yp);
    }
  }
  g.userData = { H: H + (S.emb && L >= 2 ? 1.4 : S.roof === 'pitch' ? 1.2 : 0.4) + 0.16, W, D };
  return g;
}

function buildProps(k, L, W, D, A, broken) {
  const g = new THREE.Group(), fz = D / 2, lx = -W / 2 - 1.3, rx = W / 2 + 1.3, add = (o, x, z, ry = 0) => { o.position.x = x; o.position.z = z; o.rotation.y = ry; g.add(o); return o; };
  const nT = [1, 2, 2, 3, 4][L];
  [[-6.2, -2.6], [6.2, -2.4], [-6.4, 1.2], [6.5, 0.6]].slice(0, nT).forEach(([x, z], i) => g.add(tree(x, z, 0.9 + i * 0.08, k === 'turizm')));
  if (L >= 2) { const hedge = box(W + 1.2, 0.35, 0.3, M(0x6a9a52, { r: 0.95 }), 0, 0.27, -D / 2 - 0.5); g.add(hedge); }
  const crate = (x, z, c) => { const o = new THREE.Group(); o.add(box(0.5, 0.3, 0.4, M(0xb98a52), 0, 0.25, 0)); for (let i = 0; i < 4; i++) o.add(sph(0.09, M(c, { r: 0.5 }), -0.15 + i * 0.1, 0.45, (i % 2) * 0.1 - 0.05)); return add(o, x, z); };
  const parcel = (x, z, s = 1, y = 0) => { const o = box(0.42 * s, 0.32 * s, 0.38 * s, M(0xc99a62, { r: 0.9 }), x, 0.26 * s + y, z); o.add(box(0.06, 0.33 * s, 0.39 * s, M(0xe6d6b4), 0, 0, 0)); g.add(o); };
  const umbrella = (x, z, c) => { const o = new THREE.Group(); o.add(cyl(0.3, 0.3, 0.05, M(0xffffff), 0, 0.55, 0, 16), cyl(0.03, 0.03, 0.55, M(0x555555), 0, 0.3, 0, 8), cyl(0.025, 0.025, 1.4, M(0x777777), 0, 0.8, 0, 6)); const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.35, 16), M(c, { r: 0.8 })); c1.position.y = 1.55; c1.castShadow = true; o.add(c1); for (const s of [-1, 1]) o.add(box(0.22, 0.4, 0.22, M(0x6b4a2e), s * 0.5, 0.25, 0)); return add(o, x, z); };
  switch (k) {
    case 'ovqat': if (L >= 1) umbrella(rx + 0.2, fz + 0.3, A); if (L >= 3) umbrella(lx - 0.2, fz + 0.3, 0xf3e4cf); if (L >= 4) umbrella(rx + 0.4, fz - 1.4, 0xf3e4cf); break;
    case 'onlayn': parcel(rx, fz - 0.2); if (L >= 1) parcel(rx + 0.5, fz - 0.1, 0.9); if (L >= 2) parcel(rx + 0.2, fz - 0.15, 0.85, 0.32); if (L >= 3) { const v = car(0x4f73c4, true); add(v, lx - 0.6, fz - 0.6, Math.PI / 2); } if (L >= 4) { const v = car(0xffffff, true); add(v, lx - 1.7, fz - 0.6, Math.PI / 2); } break;
    case 'chakana': crate(rx - 0.1, fz + 0.2, 0xd8452c); if (L >= 1) crate(rx + 0.5, fz + 0.2, 0xf0b52f); if (L >= 2) crate(lx + 0.2, fz + 0.2, 0x6fae4c); if (L >= 3) { const c = new THREE.Group(); c.add(box(0.5, 0.35, 0.35, M(0xb8bcc0, { m: 0.7, r: 0.3, t: 0.85 }), 0, 0.4, 0)); add(c, rx + 1.1, fz + 0.4); } break;
    case 'gozallik': { const p = cyl(0.07, 0.07, 0.9, M(0xffffff, { map: (() => { const t = canvasTex(64, 128, (gg, w, h) => { gg.fillStyle = '#fff'; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#d23b3b'; gg.lineWidth = 12; for (let y = -64; y < 192; y += 32) { gg.beginPath(); gg.moveTo(0, y); gg.lineTo(w, y + 40); gg.stroke(); } }); return t; })() }), W / 2 + 0.25, 0.9, fz + 0.1, 16); p.userData.spin = 1; g.add(p); for (let i = 0; i < Math.min(L + 1, 4); i++) { const pot = new THREE.Group(); pot.add(cyl(0.16, 0.12, 0.3, M(A), 0, 0.25, 0, 14)); const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.25, 1), M(0x6f9e57)); b.position.y = 0.55; b.castShadow = true; pot.add(b); add(pot, (i % 2 ? 1 : -1) * (W / 2 + 0.5 + Math.floor(i / 2) * 0.6), fz + 0.4); } } break;
    case 'talim': g.add(flag(lx, 0.1, fz + 0.3, A)); g.children[g.children.length - 1].scale.setScalar(1.6); if (L >= 2) { const b = new THREE.Group(); b.add(box(1.0, 0.06, 0.3, M(0x8a6a48), 0, 0.42, 0), box(1.0, 0.3, 0.05, M(0x8a6a48), 0, 0.6, -0.15), box(0.05, 0.4, 0.3, M(0x444444), -0.45, 0.2, 0), box(0.05, 0.4, 0.3, M(0x444444), 0.45, 0.2, 0)); add(b, rx + 0.3, fz + 0.2); } if (L >= 4) { const bus = car(0xf2c12e, true); bus.scale.set(1.5, 1.05, 1.05); add(bus, rx + 0.5, -D / 2 + 0.3, Math.PI / 2); } break;
    case 'tibbiyot': if (L >= 2) { const am = car(0xffffff, true, true); add(am, rx + 0.6, fz - 0.5, Math.PI / 2); } if (L >= 1) { const b = box(1.0, 0.06, 0.3, M(0x8a6a48), lx, 0.42, fz + 0.2); g.add(b); } break;
    case 'avto': for (let i = 0; i < Math.min(4, L + 1); i++) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.1, 10, 18), M(0x222222, { r: 0.7 })); t.rotation.x = Math.PI / 2; t.position.set(rx + 0.3, 0.18 + i * 0.2, fz - 0.2); t.castShadow = true; g.add(t); } if (L >= 1) add(car(A), lx - 0.4, fz + 0.9, 0.3); if (L >= 3) add(car(0x3f6fb0), lx - 0.6, fz - 1.0, 0.2); break;
    case 'qurilish': for (let i = 0; i < Math.min(3, L + 1); i++) g.add(box(0.8, 0.25, 0.5, M(0xb05a3c, { r: 0.95 }), rx + 0.2, 0.22 + i * 0.25, fz - 0.1)); if (L >= 1) { const ld = new THREE.Group(); ld.add(box(0.05, 1.6, 0.05, M(0xbfa070), -0.2, 0.8, 0), box(0.05, 1.6, 0.05, M(0xbfa070), 0.2, 0.8, 0)); for (let i = 0; i < 5; i++) ld.add(box(0.4, 0.04, 0.04, M(0xbfa070), 0, 0.25 + i * 0.3, 0)); ld.rotation.x = -0.15; add(ld, lx + 0.3, fz - 0.3); }
      if (L >= 3) { const cr = new THREE.Group(), y = M(0xf2b632, { r: 0.5, m: 0.3 }), h = 6.2; cr.add(box(0.25, h, 0.25, y, 0, h / 2, 0)); cr.add(box(4.2, 0.18, 0.2, y, 1.2, h, 0)); cr.add(box(0.6, 0.4, 0.4, M(0x777777), -0.8, h - 0.1, 0)); cr.add(cyl(0.01, 0.01, 1.8, M(0x333333), 3.0, h - 0.9, 0, 4)); const hk = box(0.4, 0.3, 0.3, M(0xb05a3c), 3.0, h - 1.9, 0); hk.userData.swing = 1; cr.add(hk); cr.userData.crane = 1; add(cr, -W / 2 - 1.0, -D / 2 - 0.6, -0.5); } break;
    case 'xizmat': { const tb = box(0.5, 0.3, 0.3, M(A), rx, 0.25, fz + 0.2); g.add(tb); if (L >= 2) add(car(A, true), lx - 0.5, fz - 0.4, Math.PI / 2); } break;
    case 'turizm': { const s = new THREE.Group(); s.add(box(0.36, 0.5, 0.2, M(A, { r: 0.5 }), 0, 0.35, 0), box(0.2, 0.06, 0.04, M(0x333333), 0, 0.66, 0)); add(s, rx, fz + 0.3, 0.4); if (L >= 3) { const pool = new THREE.Group(); pool.add(box(2.2, 0.12, 1.3, M(0xf2efe8), 0, 0.12, 0)); pool.add(box(1.9, 0.06, 1.0, M(0x4fb6d6, { r: 0.08, m: 0.1, e: 0x0e3f55, ei: 0.25 }), 0, 0.17, 0)); add(pool, rx + 0.9, -D / 2 + 0.4); } } break;
  }
  return g;
}

/* ---------- sahna ---------- */
function init() {
  R = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.35;
  scene = new THREE.Scene();
  cam = new THREE.PerspectiveCamera(30, 2, 0.1, 200);
  hemi = new THREE.HemisphereLight(0xeaf4ff, 0x9a8a6a, 1.15); scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff0d8, 2.4); sun.position.set(7, 13, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536); const sc = sun.shadow.camera; sc.left = -10; sc.right = 10; sc.top = 10; sc.bottom = -10; sc.near = 1; sc.far = 40; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
  scene.add(sun);
  ground = new THREE.Group();
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), M(0x9fc27a, { r: 1 })); grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; ground.add(grass);
  ground.add(box(15, 0.1, 9, M(0xd9d2c3, { r: 0.95 }), 0, 0.05, -0.3, false));
  const walk = box(40, 0.12, 1.6, M(0xe8e2d6, { r: 0.95 }), 0, 0.06, 4.9, false); ground.add(walk);
  ground.add(box(40, 0.06, 3.2, M(0x55585f, { r: 0.85 }), 0, 0.03, 7.3, false));
  for (let x = -18; x < 18; x += 2.2) ground.add(box(1.0, 0.07, 0.12, M(0xf3efe2), x, 0.04, 7.3, false));
  ground.add(box(40, 0.16, 0.14, M(0xbdb6a7), 0, 0.08, 5.75, false));
  // atrofdagi shahar: orqa fondagi binolar, chiroq ustunlari
  const winT = canvasTex(64, 128, (gx, w, h) => { gx.fillStyle = '#ffffff'; gx.fillRect(0, 0, w, h); for (let y = 10; y < h; y += 26) for (let x = 8; x < w; x += 28) { gx.fillStyle = '#9fb7c4'; gx.fillRect(x, y, 16, 15); } });
  winT.wrapS = winT.wrapT = THREE.RepeatWrapping;
  [[-9.5, -7.5, 3.2, 6.5, 0xd9cbb8], [-5.8, -9, 3.6, 9, 0xc9d2d8], [-1.6, -10, 4, 7.2, 0xe2d6c6], [2.8, -9.5, 3.4, 10.5, 0xcfc6d6], [6.6, -8.5, 3.6, 7.8, 0xd6cdbf], [10.4, -7, 3, 5.5, 0xc7d3c6], [-12.5, -3.5, 2.8, 4.5, 0xd8cfc0], [13, -2.5, 3, 4, 0xd2cabd]].forEach(([x, z, w, h, c]) => {
    const t = winT.clone(); t.needsUpdate = true; t.repeat.set(w / 1.0, h / 2.0);
    const mats = [M(c, { r: 0.95 }), M(c, { r: 0.95 }), M(0x9a958c), M(c), new THREE.MeshStandardMaterial({ color: c, map: t, roughness: 0.9 }), M(c)];
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, 2.6), mats); b.position.set(x, h / 2, z); b.castShadow = true; b.receiveShadow = true; ground.add(b);
    ground.add(box(w + 0.15, 0.18, 2.75, M(0xbdb5a8), x, h + 0.09, z));
  });
  for (const x of [-8.5, 8.5]) { const l = new THREE.Group(); l.add(cyl(0.05, 0.07, 2.2, M(0x3c3f44, { m: 0.6, r: 0.4 }), 0, 1.1, 0, 8)); l.add(box(0.5, 0.05, 0.06, M(0x3c3f44, { m: 0.6 }), 0.22, 2.18, 0)); const bulb = sph(0.1, M(0xfff1c8, { e: 0xffd27a, ei: 0.8 }), 0.42, 2.12, 0); bulb.castShadow = false; l.add(bulb); l.position.set(x, 0.1, 5.55); ground.add(l); }
  scene.add(ground);
  for (let i = 0; i < 2; i++) { const c = car([0xd9534f, 0x4a7bd0][i], i === 1); c.position.set(i ? 8 : -12, 0, i ? 6.6 : 8.0); c.rotation.y = i ? Math.PI : 0; c.userData.v = i ? -3.2 : 2.6; scene.add(c); cars.push(c); }
  clock = new THREE.Clock();
  new ResizeObserver(resize).observe(document.body);
}

function resize() { if (!host || !R.domElement.isConnected) return; const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }

function setPeople(n) {
  while (people.length > n) { const p = people.pop(); scene.remove(p); }
  while (people.length < n) {
    const i = people.length, p = person(i + (cur ? cur.k.length : 0)), q = i < 3 && n >= 4;
    p.userData = { v: q ? 0 : (0.6 + Math.random() * 0.6) * (Math.random() < 0.5 ? -1 : 1), q, ph: Math.random() * 6 };
    if (q) { p.position.set(0.9 + i * 0.55, 0.12, (bld ? bld.userData.D / 2 : 1.5) + 0.7); p.rotation.y = -Math.PI / 2; }
    else { p.position.set(-8 + Math.random() * 16, 0.12, 4.5 + Math.random() * 0.8); p.rotation.y = p.userData.v > 0 ? Math.PI / 2 : -Math.PI / 2; }
    p.scale.setScalar(0.001); p.userData.in = 0; scene.add(p); people.push(p);
  }
}

function setRain(on) {
  if (on && !rain) {
    const n = 500, pos = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { const x = (Math.random() - 0.5) * 24, y = Math.random() * 12, z = (Math.random() - 0.5) * 16; pos.set([x, y, z, x - 0.05, y - 0.35, z], i * 6); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    rain = new THREE.LineSegments(gg, new THREE.LineBasicMaterial({ color: 0xb8c6d4, transparent: true, opacity: 0.55 })); scene.add(rain);
  } else if (!on && rain) { scene.remove(rain); rain = null; }
}

function burst(H, up) {
  const cols = [0xffd233, 0xd8452c, 0x4f73c4, 0x2f8a5c, 0xc2648c, 0xffffff];
  for (let i = 0; i < 18; i++) { const d = sph(0.28 + Math.random() * 0.25, M(0xe9e1d0, { r: 1, t: 0.85 }), (Math.random() - 0.5) * 5, 0.3, (Math.random() - 0.5) * 3 + 1); d.castShadow = false; d.userData = { t: 0, life: 1.1, vx: (Math.random() - 0.5) * 2.5, vy: 0.6 + Math.random(), dust: 1 }; scene.add(d); fx.push(d); }
  if (up) for (let i = 0; i < 70; i++) { const c = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.09), new THREE.MeshBasicMaterial({ color: cols[i % cols.length], side: THREE.DoubleSide, transparent: true })); c.position.set((Math.random() - 0.5) * 3, H + 0.5 + Math.random(), (Math.random() - 0.5) * 2 + 0.5); c.userData = { t: 0, life: 2.4, vx: (Math.random() - 0.5) * 5, vy: 2 + Math.random() * 3, vz: (Math.random() - 0.5) * 3, rs: Math.random() * 10 }; scene.add(c); fx.push(c); }
}

function dispose(g) { if (!g) return; g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material.map) { o.material.map.dispose(); o.material.dispose(); } }); }
function applyState(st, anim) {
  const L = lvlOf(st), br = brokenOf(st), o = st[2];
  const nb = buildBuilding(cur.k, L, cur.name, br), np = buildProps(cur.k, L, nb.userData.W, nb.userData.D, (SECT[cur.k] || SECT.chakana).a, br);
  if (oldBld) { scene.remove(oldBld); dispose(oldBld); oldBld = null; }
  if (bld && anim) { oldBld = bld; oldBld.userData.out = 0; } else if (bld) { scene.remove(bld); dispose(bld); }
  if (props) { scene.remove(props); dispose(props); }
  bld = nb; props = np; scene.add(bld, props);
  if (anim) { grow = { t: 0, up: anim === 'up' }; bld.scale.set(1, anim === 'up' ? 0.02 : 1, 1); if (anim === 'down') shake = 0.7; burst(nb.userData.H, anim === 'up'); }
  else { bld.scale.set(1, 1, 1); if (oldBld) { scene.remove(oldBld); oldBld = null; } }
  const H = nb.userData.H; camT = { y: Math.max(1.2, H * 0.42), d: 5.2 + H * 1.3 + nb.userData.W * 0.75 };
  if (!anim && !running) camC = { ...camT };
  skyT = br ? 0 : o < 35 ? 0.25 : o < 60 ? 0.7 : 1;
  setRain(br || o < 30);
  setPeople(br ? 0 : Math.max(0, Math.min(10, Math.round(st[1] / 14))));
  label.textContent = br ? 'Inqiroz' : LVLN[L];
}

function loop() {
  if (!host || !R.domElement.isConnected) { running = false; return; }
  running = true; requestAnimationFrame(loop);
  const dt = Math.min(0.05, clock.getDelta()), t = clock.elapsedTime;
  if (grow) {
    grow.t += dt; const x = Math.min(1, grow.t / 1.1);
    if (grow.up) { const c1 = 1.70158, c3 = c1 + 1, e = 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); bld.scale.y = Math.max(0.02, e); }
    if (oldBld) { oldBld.userData.out += dt; const k2 = Math.max(0, 1 - oldBld.userData.out / 0.35); oldBld.scale.set(k2 ? 1 : 1, Math.max(0.01, k2), 1); if (!k2) { scene.remove(oldBld); dispose(oldBld); oldBld = null; } }
    if (x >= 1) grow = null;
  }
  if (shake > 0) { shake -= dt; bld.position.x = Math.sin(t * 60) * 0.08 * shake; } else if (bld) bld.position.x = 0;
  camC.y += (camT.y - camC.y) * Math.min(1, dt * 2.2); camC.d += (camT.d - camC.d) * Math.min(1, dt * 2.2);
  const az = -0.62 + Math.sin(t * 0.18) * 0.07, el = 0.33;
  cam.position.set(Math.sin(az) * camC.d * Math.cos(el), camC.y + camC.d * Math.sin(el), Math.cos(az) * camC.d * Math.cos(el));
  cam.lookAt(0.3, camC.y - 0.55, 0.9);
  skyC += (skyT - skyC) * Math.min(1, dt * 1.5);
  sun.intensity = 0.6 + skyC * 1.9; hemi.intensity = 0.8 + skyC * 0.4;
  host.style.setProperty('--sky', skyC.toFixed(3));
  for (const p of people) {
    p.userData.in = Math.min(1, p.userData.in + dt * 2); p.scale.setScalar(1.05 * p.userData.in);
    if (p.userData.v) { p.position.x += p.userData.v * dt; if (p.position.x > 9) p.position.x = -9; if (p.position.x < -9) p.position.x = 9; p.position.y = 0.12 + Math.abs(Math.sin(t * 7 + p.userData.ph)) * 0.05; p.children[0].rotation.x = Math.sin(t * 7 + p.userData.ph) * 0.4; p.children[1].rotation.x = -Math.sin(t * 7 + p.userData.ph) * 0.4; }
    else p.rotation.y = -Math.PI / 2 + Math.sin(t * 0.8 + p.userData.ph) * 0.25;
  }
  for (const c of cars) { c.position.x += c.userData.v * dt; if (c.position.x > 16) c.position.x = -16; if (c.position.x < -16) c.position.x = 16; }
  scene.traverse(o => { if (o.userData.spin) o.rotation.y += dt * 1.2; if (o.userData.sway) o.rotation.y = -0.45 + Math.sin(t * 0.9) * 0.18; if (o.userData.flag) o.rotation.y = Math.sin(t * 3 + o.id) * 0.3; if (o.userData.swing) o.position.x = 3.0 + Math.sin(t * 0.9) * 0.15; if (o.userData.crane) o.rotation.y = -0.5 + Math.sin(t * 0.25) * 0.25; });
  for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i], u = f.userData; u.t += dt; const k3 = u.t / u.life;
    if (u.dust) { f.position.x += u.vx * dt; f.position.y += u.vy * dt * 0.5; f.scale.setScalar(1 + k3 * 1.6); f.material.opacity = 0.85 * (1 - k3); }
    else { u.vy -= 6 * dt; f.position.x += u.vx * dt; f.position.y += u.vy * dt; f.position.z += u.vz * dt; f.rotation.x += u.rs * dt; f.rotation.y += u.rs * 0.7 * dt; f.material.opacity = Math.min(1, (1 - k3) * 3); if (f.position.y < 0.1) { f.position.y = 0.1; u.vx *= 0.5; u.vz *= 0.5; u.vy = 0; } }
    if (u.t >= u.life) { scene.remove(f); fx.splice(i, 1); } }
  if (rain) { const a = rain.geometry.attributes.position; for (let i = 0; i < a.count; i += 2) { let y = a.getY(i) - dt * 14; if (y < 0) y += 12; a.setY(i, y); a.setY(i + 1, y - 0.35); } a.needsUpdate = true; }
  R.render(scene, cam);
}

window.City = {
  async snapshot(w, h) {
    if (!R || !bld) return null;
    const ow = R.domElement.width / R.getPixelRatio(), oh = R.domElement.height / R.getPixelRatio(), pr = R.getPixelRatio();
    R.setPixelRatio(1); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    for (const p of people) p.scale.setScalar(1.05);
    R.render(scene, cam); const url = R.domElement.toDataURL('image/png');
    R.setPixelRatio(pr); R.setSize(ow, oh, false); cam.aspect = ow / oh; cam.updateProjectionMatrix();
    return url;
  },
  show(el, o) {
    try {
      if (!R) init();
      host = el; el.innerHTML = ''; el.appendChild(R.domElement);
      label = document.createElement('span'); label.className = 'lvl'; el.appendChild(label);
      const prevL = o.prev ? lvlOf(o.prev) : null, prevB = o.prev ? brokenOf(o.prev) : null, L = lvlOf(o.st), B = brokenOf(o.st);
      const changed = !cur || cur.k !== o.k || cur.name !== o.name;
      let anim = null;
      if (!changed && o.prev && (prevL !== L || prevB !== B)) anim = (L > prevL && !B) || (prevB && !B) ? 'up' : 'down';
      cur = { k: o.k, name: o.name };
      resize();
      if (changed || anim || !bld) applyState(o.st, anim); else applyState(o.st, null);
      if (anim) { toast = document.createElement('span'); toast.className = 'lvlmsg ' + anim; toast.textContent = anim === 'up' ? 'Biznes kengaydi!' : 'Biznes qisqardi'; el.appendChild(toast); }
      if (!running) { clock.getDelta(); loop(); }
      return anim;
    } catch (e) { el.style.display = 'none'; console.warn('3D sahna ishlamadi', e); }
  }
};
if (document.fonts) document.fonts.load('900 40px Rubik').catch(() => {});
if (window.__cityQ) { const q = window.__cityQ; window.__cityQ = null; window.City.show(...q); }
