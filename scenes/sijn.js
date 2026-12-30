(() => {
// يصوم النهار ويقوم الليل (al-Kafi 1:512, report 23: 'Ali b. Muhammad ← Muhammad b. Isma'il b. Ibrahim b. Musa b. Ja'far ←
// 'Ali b. 'Abd al-Ghaffar). Two rooms through one pinhole camera (metres: x across, y up, z away).
//   0–.34      Salih b. Wasif's hall by day: the 'Abbasids come in (0–.055), then Salih b. 'Ali and the others (.045–.09);
//              «ضيّق عليه» (al-Irshad 2:334), his answer; the view goes into the dark passage (.31–.34)
//   .34–.735   the place where he is held. Day: he sits, the two men stand over the room with spears; .45–.54 the sun
//              goes; night: he stands in prayer (bows .625, prostrates .655), the moon crosses the window, the two men,
//              their spears laid by, pray apart by the door; first light from .675
//   .735–.945  the hall: the two brought in (al-Irshad's telling, .74–.775); they speak; the visitors leave (.875–.93)
//   .945–1     the night again, under the gloss. Reduced motion (data-rest .61) shows this picture.
// al-'Askari only by Holy.draw. No blow, no chain, no spear pointed: the report has none. Light comes from the window and the
// lamp, never from him. Everybody praying faces the same way (the viewer's right), arms at their sides.
// Invented (art): both rooms, window, mat, lamp, moon; the number of visitors, all clothes; the spears; where the two men
// stand and pray; his bowing and prostration at the moments drawn.
// ---------- the figure kit (S.sijn.F), copied from hadi-life/scenes/khan.js: a man = 1 = his standing height, facing +x ----------
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0];
  g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1;
    A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]);
  }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]);
  for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]);
  g.closePath();
}
// a man on foot. pose 0 standing, 1 walking (ph); o.lamp: a hand held out and up (o.up 0..1 raises it; returns its
// point in px); o.bow 0..1 bends him forward from the hips; rim: a light edge laid under the fill, offset (o.rx, o.ry)
function man(g, x, y, h, dir, o, col, rim) {
  const pose = o.pose || 0, s = pose === 1 ? Math.sin(o.ph || 0) : 0, parts = [], P = () => { const q = new Path2D(); parts.push(q); return q; };
  const hx = .02, hy = -.92;
  if (pose === 1) { limb(P(), [[-.02, -.4], [-.04 + s * .1, -.2], [-.05 + s * .16, 0]], [.05, .04, .035]); limb(P(), [[.02, -.4], [.03 - s * .1, -.2], [.05 - s * .16, 0]], [.05, .04, .035]); }
  const up = [], P2 = () => { const q = new Path2D(); up.push(q); return q; };
  blob(P(), [[-.13 - s * .02, pose === 1 ? -.3 : 0], [-.15, -.35], [-.14, -.5], [.14, -.5], [.14, -.32], [.13 + s * .02, pose === 1 ? -.3 : 0]]);
  blob(P2(), [[-.15, -.46], [-.13, -.62], [-.12, -.8], [-.06, -.86], [.07, -.86], [.11, -.8], [.12, -.6], [.14, -.46]]);
  P2().arc(hx, hy, .068, 0, TAU);
  blob(P2(), [[hx - .04, hy - .06], [hx - .12, hy + .02], [hx - .12, hy + .14], [hx - .06, hy + .1], [hx - .02, hy + .03]]);
  let lp = null;
  if (o.lamp) { const u = o.up || 0; limb(P2(), [[.06, -.8], [.2, -.7 - u * .14], [.29, -.62 - u * .3]], [.04, .035, .03]); lp = [.3, -.64 - u * .3]; }
  const bow = (o.bow || 0) * .9;
  g.save(); g.translate(x, y); g.scale(h * dir, h);
  const paint = (fill) => {
    g.fillStyle = fill; parts.forEach((q) => g.fill(q));
    g.save(); g.translate(0, -.48); g.rotate(bow); g.translate(0, .48); up.forEach((q) => g.fill(q)); g.restore();
  };
  if (rim) { g.save(); g.translate(o.rx || 0, o.ry ?? -.016); paint(rim); g.restore(); }
  paint(col);
  g.restore();
  if (!lp) return null;
  const c = Math.cos(bow), sn = Math.sin(bow), ly = lp[1] + .48;
  return [x + (lp[0] * c - ly * sn) * h * dir, y + (lp[0] * sn + ly * c - .48) * h];
}
// man() made to read as a man and not a veiled woman: broad shoulders, a turban wound over the head (the hood hangs as
// its tail) with the turn of its cloth, and a sash, all turning with the bow. o.tc: the turban's own colour.
const SHOULDERS = [[-.17, -.7], [-.165, -.79], [-.12, -.845], [-.04, -.865], [.07, -.865], [.13, -.84], [.165, -.79], [.17, -.7], [.13, -.66], [-.13, -.66]];
const turbanOf = (g) => {
  g.beginPath(); g.ellipse(.022, -.962, .09, .05, -.06, 0, TAU); g.fill(); // the turban's wound band
  g.beginPath(); g.ellipse(.03, -.997, .062, .034, -.06, 0, TAU); g.fill(); // its crown
};
const clothOf = (g) => {
  g.strokeStyle = 'rgba(160,134,98,.78)'; g.lineWidth = .011; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-.058, -.95); g.quadraticCurveTo(.02, -.99, .105, -.965); g.moveTo(-.05, -.928); g.quadraticCurveTo(.03, -.955, .108, -.94); g.stroke();
};
function manM(g, x, y, h, dir, o, col, rim) {
  const hp = man(g, x, y, h, dir, o, col, rim), sw = o.pose === 1 ? Math.sin(o.ph || 0) : 0;
  g.save(); g.translate(x, y); g.scale(h * dir, h); g.translate(0, -.48); g.rotate((o.bow || 0) * .9); g.translate(0, .48);
  const shape = (fill, dx, dy) => {
    g.save(); g.translate(dx, dy); g.fillStyle = fill;
    g.beginPath(); blob(g, SHOULDERS); g.fill();
    turbanOf(g);
    g.restore();
  };
  if (rim) shape(rim, o.rx || 0, o.ry ?? -.016);
  shape(col, 0, 0);
  if (o.tc) { g.fillStyle = o.tc; turbanOf(g); }
  clothOf(g);
  g.fillStyle = '#3a2c1e'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .052); // the sash
  g.beginPath(); g.moveTo(.09, -.49); g.lineTo(.135, -.37); g.lineTo(.1, -.36); g.lineTo(.07, -.48); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,214,150,.18)'; g.fillRect(-.152 - sw * .02, -.535, .3 + sw * .04, .008);
  g.restore();
  return hp;
}
// a seated man, cross-legged, one Path2D made once and placed by setTransform; h = standing height
const SIT = new Path2D();
blob(SIT, [[-.27, 0], [-.3, -.08], [-.2, -.16], [-.17, -.3], [-.17, -.4], [-.13, -.47], [-.05, -.5], [.05, -.5], [.13, -.47], [.17, -.4], [.17, -.3], [.2, -.16], [.3, -.08], [.27, 0]]);
SIT.moveTo(.072, -.55); SIT.arc(0, -.55, .072, 0, TAU);
SIT.moveTo(.088, -.585); SIT.ellipse(0, -.585, .088, .05, 0, 0, TAU);
const sit = (g, x, y, h, col) => { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = col; g.fill(SIT); g.restore(); };
// a seated man whose turban has its own colour (the old man's pale turban on the cover: art)
const sitM = (g, x, y, h, col, tc) => {
  sit(g, x, y, h, col);
  if (tc) { g.save(); g.translate(x, y); g.scale(h, h); g.fillStyle = tc; g.beginPath(); g.ellipse(0, -.585, .088, .05, 0, 0, TAU); g.fill(); g.restore(); }
};
// a soft round light, made once per colour, drawn with 'lighter' by the caller
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = a0; }; // keeps the caller's alpha
// a man prostrating, facing +x; h = standing height
const SUJ = [[-.29, 0], [-.3, -.06], [-.25, -.12], [-.24, -.27], [-.13, -.35], [-.04, -.33], [.1, -.27], [.2, -.17], [.27, -.05], [.3, 0]];
function sujudM(g, x, y, h, col, tc, rim) {
  g.save(); g.translate(x, y); g.scale(h, h);
  const body = (c) => { g.fillStyle = c; g.beginPath(); blob(g, SUJ); g.fill(); g.beginPath(); g.arc(.3, -.075, .066, 0, TAU); g.fill(); };
  g.save(); g.translate(-.006, -.013); body(rim); g.restore(); body(col);
  g.fillStyle = tc; g.beginPath(); g.ellipse(.325, -.1, .05, .085, .5, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .01; g.beginPath(); g.moveTo(-.2, -.24); g.quadraticCurveTo(-.06, -.2, -.02, -.02); g.stroke();
  g.restore();
}
const F = { mixc, rgb, blob, limb, man, manM, sit, sitM, sujudM, glow };

// ---------- the camera and the shared shell (shape: hadi-life/scenes/qabr.js) ----------
const EYE = 3.2, ZB = 7.6, MAN = 1.7;
const A = { out: [-2.75, -1.45, 2.7], mid: [-.85, .45, 2.7], pas: [1.8, 2.8, 2.3] }, DOOR = [-2.75, -1.85, 2.05]; // doorways: x0, x1, height
const LAMP = [-.98, 1.42, ZB], HIM = [.62, 5.75];
const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), hmix = (a, b, k) => rgb(mixc(hex(a), hex(b), k));
function on(P, p) { // [p, x, z, facing] stops; feet follow the ground covered, so they run backwards with the scroll
  let d = 0, i = 1;
  for (; i < P.length - 1 && p > P[i][0]; i++) d += Math.hypot(P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]);
  const a = P[i - 1], b = P[i], k = seg(p, a[0], b[0]), l = Math.hypot(b[1] - a[1], b[2] - a[2]);
  return { x: mix(a[1], b[1], k), z: mix(a[2], b[2], k), dir: k > 0 ? b[3] : a[3], walk: k > 0 && k < 1 && l > .05, ph: (d + l * k) * 4.6 };
}
function cam(W, H) {
  const wide = W >= 1280, f = wide ? Math.min(W * .51, H * .82) : Math.min(W * .98, H * .5), vx = wide ? W * .29 : W / 2 - f * .04, vy = H * (wide ? .79 : .84) - f * EYE / 5.8;
  return { wide, W, H, f, vx, ceil: wide ? 4.6 : 5.6, win: [-.5, 1.6, 2.35, wide ? 4.2 : 5], P: (x, y, z) => [vx + f * x / z, vy - f * (y - EYE) / z] };
}
const poly = (g, C, pts) => { g.beginPath(); sub(g, C, pts); };
const sub = (g, C, pts) => { pts.forEach((q, i) => { const [x, y] = C.P(...q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); };
const face = (g, C, pts, col) => { poly(g, C, pts); g.fillStyle = col; g.fill(); };
const lin = (g, y0, y1, a, b, m) => { const q = g.createLinearGradient(0, y0, 0, y1); q.addColorStop(0, a); if (m) q.addColorStop(.5, m); q.addColorStop(1, b); return q; };
const shade = (g, C, x, y, r, s) => { const q = g.createRadialGradient(x, y, 0, x, y, r); s.forEach(([k, c]) => q.addColorStop(k, `rgba(8,6,13,${c})`)); g.fillStyle = q; g.fillRect(0, 0, C.W, C.H); };
function arch(g, C, [x0, x1, h, y0 = 0], m = 0) { // an opening in the back wall, m metres wider all round
  const [a, y] = C.P(x0 - m, y0 && y0 - m, ZB), [b, t] = C.P(x1 + m, h + m, ZB), r = (b - a) / 2;
  g.beginPath(); g.moveTo(a, y); g.lineTo(a, t + r); g.quadraticCurveTo(a + r * .08, t + r * .3, a + r, t); g.quadraticCurveTo(b - r * .08, t + r * .3, b, t + r); g.lineTo(b, y); g.closePath();
}
const sheet = (W, H, d) => { const cv = document.createElement('canvas'); cv.width = Math.round(W * d); cv.height = Math.round(H * d); const g = cv.getContext('2d'); g.scale(d, d); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const grain = (g, C, a) => { g.save(); g.globalCompositeOperation = 'overlay'; g.globalAlpha = a; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, C.W, C.H); g.restore(); };
function shell(g, C, col, R) {
  const { W, H, ceil: c } = C, X = 3.15, N = 2.2, back = C.P(0, c, ZB)[1], foot = C.P(0, 0, ZB)[1];
  g.fillStyle = col.dark; g.fillRect(0, 0, W, H);
  face(g, C, [[-X, c, N], [X, c, N], [X, c, ZB], [-X, c, ZB]], col.ceil);
  for (let z = 3; z < ZB; z += .62) { face(g, C, [[-X, c, z], [X, c, z], [X, c, z + .2], [-X, c, z + .2]], col.beam); face(g, C, [[-X, c, z], [X, c, z], [X, c - .13, z], [-X, c - .13, z]], col.beam2); }
  for (const s of [-X, X]) face(g, C, [[s, 0, N], [s, c, N], [s, c, ZB], [s, 0, ZB]], col.side);
  face(g, C, [[-X, 0, ZB], [X, 0, ZB], [X, c, ZB], [-X, c, ZB]], lin(g, back, foot, ...col.wall));
  face(g, C, [[-X, 0, N], [X, 0, N], [X, 0, ZB], [-X, 0, ZB]], lin(g, foot, H, ...col.floor));
  for (let i = 0; i < 170; i++) {
    const [x, y] = C.P(mix(-X, X, R()), c * R(), ZB), r = C.f * (.04 + R() * .14) / ZB; g.fillStyle = R() > .5 ? 'rgba(0,0,0,.035)' : 'rgba(230,200,220,.025)'; g.beginPath(); g.ellipse(x, y, r * 2.6, r, R() * .6 - .3, 0, TAU); g.fill();
  }
}

// ---------- Salih's hall by day (all art) ----------
function paintHall(C, d) {
  const [cv, g] = sheet(C.W, C.H, d), R = rng(512);
  shell(g, C, { dark: '#17111d', ceil: '#3d2f38', beam: '#5a4750', beam2: '#2a2029', side: '#8d7b7c', wall: ['#a8958f', '#d8c5ae', '#c4ae99'], floor: ['#b7a18b', '#5e4d4c'] }, R);
  const band = (y, h, c) => face(g, C, [[-3.15, y, ZB], [3.15, y, ZB], [3.15, y + h, ZB], [-3.15, y + h, ZB]], c);
  band(3.08, .34, '#4a2f63'); band(3.08, .04, '#d8b36a'); band(3.4, .04, '#d8b36a');
  for (let x = -3; x < 3.1; x += .3) face(g, C, [[x - .1, 3.26, ZB], [x, 3.15, ZB], [x + .1, 3.26, ZB], [x, 3.37, ZB]], '#a98ac4');
  for (const o of [A.out, A.mid, A.pas]) { arch(g, C, o, .13); g.fillStyle = '#efe0c6'; g.fill(); arch(g, C, o, .06); g.fillStyle = '#8b7466'; g.fill(); }
  const [, ay] = C.P(0, 0, ZB), u = C.f / ZB;
  for (const o of [A.out, A.mid]) { // the court beyond: sky, a wall, a palm
    g.save(); arch(g, C, o); g.clip(); const ax = C.P((o[0] + o[1]) / 2, 0, ZB)[0];
    g.fillStyle = lin(g, ay - 2.7 * u, ay, '#6d9bc6', '#e9e6d6', '#b4cfdd'); g.fillRect(ax - u, ay - 3 * u, u * 2, u * 3);
    g.fillStyle = '#cdb594'; g.fillRect(ax - u, ay - 1.02 * u, u * 2, u); g.fillStyle = 'rgba(90,66,70,.35)'; g.fillRect(ax - u, ay - .97 * u, u * 2, u * .05);
    g.strokeStyle = '#4e6650'; if (o === A.out) { g.lineWidth = u * .06; g.beginPath(); g.moveTo(ax + .1 * u, ay - .3 * u); g.lineTo(ax + .16 * u, ay - 1.75 * u); g.stroke();
      for (let i = 0; i < 8; i++) { const a = Math.PI * (1.04 + i * .13), c = Math.cos(a), s = Math.sin(a); g.lineWidth = u * .04; g.beginPath(); g.moveTo(ax + .16 * u, ay - 1.75 * u); g.quadraticCurveTo(ax + (.16 + c * .25) * u, ay - (1.75 - s * .3) * u, ax + (.16 + c * .48) * u, ay - (1.62 - s * .16) * u); g.stroke(); } }
    g.fillStyle = '#e4d3b2'; g.fillRect(ax - u, ay - .2 * u, u * 2, u * .24); g.restore();
  }
  arch(g, C, A.pas); g.fillStyle = lin(g, ay - 2.3 * u, ay, '#0b0812', '#251b2b'); g.fill();
  const rug = (m, c) => face(g, C, [[-2 + m, 0, 4.7 + m], [2.4 - m, 0, 4.7 + m], [2.4 - m, 0, 7 - m], [-2 + m, 0, 7 - m]], c);
  rug(0, '#3a2150'); rug(.1, '#cda765'); rug(.15, '#5b3173'); rug(.5, '#2f4157'); rug(.56, '#4a2862');
  for (let i = 0; i < 14; i++) for (const z of [5.03, 6.67]) { const x = -1.75 + i * .3; face(g, C, [[x - .08, 0, z], [x, 0, z - .08], [x + .08, 0, z], [x, 0, z + .08]], '#d3b172'); }
  for (const o of [A.out, A.mid]) { g.save(); g.globalCompositeOperation = 'lighter'; face(g, C, [[o[0], 0, ZB], [o[1], 0, ZB], [o[1] + .75, 0, 5.3], [o[0] + .75, 0, 5.3]], 'rgba(255,226,170,.17)'); g.restore(); } // the day on the floor
  const box = (x0, x1, y, z0, z1, top, front) => { face(g, C, [[x0, 0, z0], [x1, 0, z0], [x1, y, z0], [x0, y, z0]], front); face(g, C, [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]], top); };
  box(.62, 1.66, .66, 6.85, 7, '#3f5870', '#506d88'); box(.55, 1.75, .22, 6.1, 6.85, '#a04b45', '#5d2528');
  shade(g, C, ...C.P(0, 1.6, 6.4), C.f * 1.02, [[0, 0], [.5, .04], [.78, .4], [1, .86]]);
  grain(g, C, .16); return cv;
}
const SEAT = [1.15, .22, 6.45];
const VIS = [[-.12, 5.45, 0], [-.95, 5.75, .008], [-.45, 6.7, .016], [-1.75, 5.35, .045], [-1.62, 6.55, .053]].map(([x, z, s], i) => [[s - .012, -2.1, 8.9, 1], [s, -2.1, 7.5, 1], [s + .035, x, z, 1], [.874 + i * .003, x, z, 1], [.879 + i * .003, x, z, -1], [.91 + i * .003, -2.1, 7.5, -1], [.922 + i * .003, -2.1, 9, -1]]);
const CLOTH = [['#2a2430', '#e4dbc8'], ['#3b3d52', '#cdbfa2'], ['#5b4636', '#e0d6bd'], ['#33413f', '#d6c9ac'], ['#54364a', '#cdbd98']];
const GUARD = [['#6e3b34', '#c9b48c'], ['#3d4c60', '#b7a47e']];
const CALLED = [[[.738, 2.3, 8.9, -1], [.745, 2.3, 7.4, -1], [.77, 2.38, 5.65, -1], [1, 2.38, 5.65, -1]], [[.75, 2.3, 8.9, -1], [.757, 2.3, 7.4, -1], [.772, 2.1, 6.75, -1], [1, 2.1, 6.75, -1]]];

// ---------- the place where he is held (all art): one high latticed window, a door, a niche, a mat ----------
const TONE = {
  day: { dark: '#120e19', ceil: '#332a3a', beam: '#463a4c', beam2: '#241c2b', side: '#6b5f70', wall: ['#7d7181', '#aa9b9c', '#94868a'], floor: ['#9e8e88', '#5c505a'] },
  night: { dark: '#07050c', ceil: '#0d0917', beam: '#171126', beam2: '#08060e', side: '#1a132a', wall: ['#1d1631', '#33274e', '#291f42'], floor: ['#32264d', '#120d1f'] },
};
function paintCell(C, d, night) {
  const [cv, g] = sheet(C.W, C.H, d), R = rng(255), P = C.P, [w0, w1, v0, v1] = C.win, c = (a, b) => (night ? b : a);
  shell(g, C, TONE[night ? 'night' : 'day'], R);
  g.strokeStyle = c('rgba(50,36,50,.2)', 'rgba(8,4,16,.4)'); g.lineWidth = 1; // brick courses showing through
  for (let i = 1; i < C.ceil / .28; i++) for (let x = -3.1 + (i % 2) * .25; x < 3; x += .5) if (R() < .4) { const [a, b] = P(x, i * .28, ZB), [e, h] = P(Math.min(3.15, x + .5), i * .28 + .28, ZB); g.strokeRect(a, h, e - a, b - h); }
  for (let i = 0; i < 380; i++) { const z = mix(3.2, ZB, R()), [x, y] = P(mix(-3.1, 3.1, R()), 0, z), r = C.f * .012 / z * (1 + R() * 3); g.fillStyle = R() > .5 ? 'rgba(16,8,20,.2)' : c('rgba(210,180,220,.08)', 'rgba(170,140,220,.05)'); g.beginPath(); g.ellipse(x, y, r * 1.8, r * .8, 0, 0, TAU); g.fill(); }
  arch(g, C, DOOR, .1); g.fillStyle = c('#66595f', '#1c142c'); g.fill(); arch(g, C, DOOR); g.fillStyle = c('#4a3428', '#1a1220'); g.fill(); // the door, shut
  g.save(); arch(g, C, DOOR); g.clip(); g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 1.2; for (let x = DOOR[0] + .18; x < DOOR[1]; x += .18) { g.beginPath(); g.moveTo(...P(x, 0, ZB)); g.lineTo(...P(x, 2.1, ZB)); g.stroke(); }
  for (const y of [.4, 1.45]) face(g, C, [[DOOR[0], y, ZB], [DOOR[1], y, ZB], [DOOR[1], y + .09, ZB], [DOOR[0], y + .09, ZB]], c('#2c2024', '#0c0814')); g.restore();
  arch(g, C, [LAMP[0] - .17, LAMP[0] + .17, LAMP[1] + .42, LAMP[1] - .07]); g.fillStyle = c('#5a4c56', '#3a2436'); g.fill(); // the niche
  arch(g, C, [w0, w1, v1, v0], .16); g.fillStyle = c('#c3b3ae', '#46366a'); g.fill(); arch(g, C, [w0, w1, v1, v0], .07); g.fillStyle = c('#594c5a', '#140e22'); g.fill();
  const [m0, m1, n0, n1] = [-.5, 1.75, 5.2, 6.3], strip = (x0, x1, q) => face(g, C, [[x0, 0, n0], [x1, 0, n0], [x1, 0, n1], [x0, 0, n1]], q), w = (m1 - m0) / 56; // the mat
  strip(m0, m1, c('#b89f72', '#57466a')); for (let i = 0; i < 28; i++) strip(m0 + i * 2 * w, m0 + (i * 2 + 1) * w, c('rgba(84,56,40,.3)', 'rgba(14,8,26,.36)'));
  strip(m0 + .1, m0 + .15, c('#6d4a3a', '#2c2040')); strip(m1 - .15, m1 - .1, c('#6d4a3a', '#2c2040'));
  shade(g, C, ...P(.3, 1.7, 6.2), C.f * 1.05, c([[0, 0], [.45, .08], [.75, .45], [1, .88]], [[0, 0], [.35, .1], [.7, .55], [1, .92]]));
  grain(g, C, c(.18, .14)); return cv;
}
const STARS = (() => { const R = rng(1512); return Array.from({ length: 340 }, () => [R() * TAU, Math.sqrt(R()) * 3.2, .6 + R() * R() * 1.7, R() * 9]); })();
// the sky in the window. n: night 0..1, k: the red of the sunset 0..1, w: first light 0..1, u: the hours of the night 0..1
function sky(g, C, n, k, w, u, T) {
  const [w0, w1, v0, v1] = C.win, [ax, ay] = C.P(w0, v0, ZB), [bx, by] = C.P(w1, v1, ZB), s = C.f / ZB, col = (d, r, i, l) => rgb(mixc(mixc(mixc(hex(d), hex(i), n), hex(r), k), hex(l), w));
  g.save(); arch(g, C, [w0, w1, v1, v0]); g.clip();
  g.fillStyle = lin(g, by, ay, col('#6f9cc8', '#54407e', '#0a0618', '#181038'), col('#dfe6e6', '#f0a070', '#4b2f86', '#b48cc0'), col('#a6c4da', '#b56f8a', '#23134a', '#4b3480')); g.fillRect(ax, by, bx - ax, ay - by);
  const st = n * (1 - k) * (1 - w * .8);
  if (st > .02) { // the stars wheel about one point through the night
    const cx = mix(ax, bx, .3), cy = mix(ay, by, .75), a0 = u * 1.5;
    for (const [a, r, z, q] of STARS) { const x = cx + Math.cos(a + a0) * r * s, y = cy + Math.sin(a + a0) * r * s; g.fillStyle = `rgba(236,226,255,${st * (.55 + .35 * Math.sin(T * 1.7 + q))})`; g.beginPath(); g.arc(x, y, z * s * .012, 0, TAU); g.fill(); }
    const x = mix(ax - s * .3, bx + s * .3, u), y = mix(ay, by, .42 + .36 * Math.sin(u * Math.PI)), r = s * .17;
    g.save(); g.globalCompositeOperation = 'lighter'; F.glow(g, x, y, r * 6, '196,164,255', .55 * st); g.restore();
    g.fillStyle = `rgba(248,242,255,${st})`; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.fillStyle = `rgba(206,190,232,${.5 * st})`; for (const [i, j, q] of [[-.3, -.2, .26], [.25, .3, .2], [.3, -.35, .13]]) { g.beginPath(); g.arc(x + i * r, y + j * r, q * r, 0, TAU); g.fill(); }
  }
  g.fillStyle = hmix('#4a3d4a', '#0d0818', n); // the lattice
  const NX = 5, NY = 6, t = s * .035;
  for (let i = 1; i < NX; i++) g.fillRect(mix(ax, bx, i / NX) - t, by, t * 2, ay - by);
  for (let j = 1; j < NY; j++) g.fillRect(ax, mix(ay, by, j / NY) - t, bx - ax, t * 2);
  g.restore();
}
// what the window throws into the room: a latticed patch on the floor and the shafts that carry it; it slides with the hours
function beam(g, C, dx, col, a, front) {
  if (a <= .01) return;
  const [w0, w1, v0, v1] = C.win, dz = .47, NX = 5, NY = 6, fl = (x, y) => [mix(-3.15, 3.15, c01((x + dx * y + 3.15) / 6.3)), 0, ZB - dz * y], X = (i) => mix(w0, w1, i / NX), Y = (j) => mix(v0, v1, j / NY);
  const top = (x) => { const q = Math.abs(x - (w0 + w1) / 2) / ((w1 - w0) / 2); return v1 - (w1 - w0) / 2 * .95 * q ** 2.2; }; // the arch's line
  g.save(); arch(g, C, [w0, w1, v1, v0], .07); g.rect(0, 0, C.W, C.H); g.clip('evenodd'); g.globalCompositeOperation = 'lighter'; // not over the window itself
  if (!front) {
    g.fillStyle = `rgba(${col},${a})`; g.beginPath();
    for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) {
      const x0 = X(i) + .035, x1 = X(i + 1) - .035, y0 = Y(j) + .035, t0 = Math.min(Y(j + 1) - .035, top(x0)), t1 = Math.min(Y(j + 1) - .035, top(x1));
      if (t0 > y0 || t1 > y0) sub(g, C, [fl(x0, y0), fl(x1, y0), fl(x1, Math.max(y0, t1)), fl(x0, Math.max(y0, t0))]);
    }
    g.fill();
  }
  const yA = C.P(0, v1, ZB)[1], yB = C.P(0, 0, ZB - dz * v1)[1], q = g.createLinearGradient(0, yA, 0, yB), s = front ? .1 : .3;
  q.addColorStop(0, `rgba(${col},${a * s})`); q.addColorStop(1, `rgba(${col},${a * s * .25})`); g.fillStyle = q;
  for (let i = 0; i < NX; i++) { const x0 = X(i) + .035, x1 = X(i + 1) - .035, m = top((x0 + x1) / 2); poly(g, C, [[x0, m, ZB], [x1, m, ZB], fl(x1, m), fl(x1, v0), fl(x0, v0), [x0, v0, ZB]]); g.fill(); }
  g.restore();
}

function words(g, txt, x, y, size, a) {
  if (a <= .01) return;
  const s = enTr(txt); g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir(); x = enFit(g, s, x);
  g.save(); g.translate(x, y - size * .3); g.scale(g.measureText(s).width / 2 + size * 1.3, size * 1.4); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); // a soft dark pool: the wall is pale
  q.addColorStop(0, `rgba(24,14,32,${.78 * a})`); q.addColorStop(.6, `rgba(24,14,32,${.55 * a})`); q.addColorStop(1, 'rgba(24,14,32,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  g.fillStyle = `rgba(20,10,26,${.75 * a})`; g.fillText(s, x + 1, y + 1.5); g.fillStyle = `rgba(255,240,205,${a})`; g.fillText(s, x, y);
}
const show = (p, a, b, c, d) => seg(p, a, b) * (1 - seg(p, c, d));
const PRAY = [[0, 'sit'], [.485, 'stand'], [.625, 'ruku'], [.645, 'stand'], [.657, 'sujud'], [.687, 'stand']], FADE = .0015; // all but a cut: he is never seen twice
const BOW = [[.572, .585, .592, .596], [.6, .609, .622, .626]], DOWN = [[.596, .597, .639, .64], [.627, .628, .673, .674]]; // the two men, each at his own prayer

S.sijn = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) { st.key = key; st.C = cam(W, H); st.hall = paintHall(st.C, d); st.day = paintCell(st.C, d, false); st.night = paintCell(st.C, d, true); }
    const C = st.C, { P, f, wide } = C, flick = .93 + .07 * Math.sin(T * 9.7) * Math.sin(T * 5.3);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    g.fillStyle = '#08060d'; g.fillRect(0, 0, W, Hc); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    const zoom = (k, x, y) => { g.translate(x, y); g.scale(k, k); g.translate(-x, -y); };
    const shadow = (x, y, h, w, a = .32) => { g.fillStyle = `rgba(8,4,14,${a})`; g.beginPath(); g.ellipse(x, y, h * w, h * .045, 0, 0, TAU); g.fill(); };
    const spear = (x, y, x1, y1, h) => { g.strokeStyle = '#2b1e1c'; g.lineWidth = h * .018; g.beginPath(); g.moveTo(x, y); g.lineTo(x1, y1); g.stroke(); const a = Math.atan2(y1 - y, x1 - x); g.save(); g.translate(x1, y1); g.rotate(a); g.fillStyle = '#9a94a4'; g.beginPath(); g.moveTo(-h * .01, -h * .022); g.lineTo(h * .1, 0); g.lineTo(-h * .01, h * .022); g.closePath(); g.fill(); g.restore(); };
    const black = (a) => { if (a > 0) { g.fillStyle = `rgba(5,3,9,${Math.min(1, a)})`; g.fillRect(0, 0, W, H); } };

    if (p < .34 || (p >= .735 && p < .945)) { // ----- the hall -----
      g.save(); zoom(p < .34 ? 1 + 2.4 * smooth(seg(p, .302, .338)) : 1, ...P(2.3, 1.2, ZB)); g.drawImage(st.hall, 0, 0, W, H);
      const L = [], RIM = 'rgba(255,240,206,.6)';
      const walker = (m, col, tc, door) => L.push([m.z, () => {
        const [x, y] = P(m.x, 0, m.z), h = f * MAN / m.z, seen = 1 - seg(m.z, 7.9, 8.9); if (seen <= 0) return;
        g.save(); if (m.z > ZB) { arch(g, C, door); g.clip(); } g.globalAlpha = seen; shadow(x, y, h, .24);
        F.manM(g, x, y, h, m.dir, { pose: m.walk ? 1 : 0, ph: m.ph, tc, rx: -.014 * m.dir, ry: -.008 }, col, RIM); g.restore();
      }]);
      VIS.forEach((v, i) => walker(on(v, p), ...CLOTH[i], A.out));
      if (p > .7) CALLED.forEach((v, i) => walker(on(v, p), ...GUARD[i], A.pas));
      L.push([SEAT[2], () => { const [x, y] = P(...SEAT), h = f * MAN / SEAT[2]; shadow(x, y, h, .33); F.sit(g, x - h * .013, y - h * .008, h, RIM); F.sitM(g, x, y, h, '#3a2140', '#efe6d2'); g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = h * .01; g.beginPath(); g.moveTo(x - h * .2, y - h * .07); g.quadraticCurveTo(x, y - h * .15, x + h * .2, y - h * .05); g.moveTo(x - h * .05, y - h * .45); g.quadraticCurveTo(x - h * .02, y - h * .3, x - h * .08, y - h * .15); g.stroke(); }]);
      L.sort((a, b) => b[0] - a[0]).forEach((q) => q[1]());
      const [lx, ly] = P(SEAT[0], 1.62, SEAT[2]); words(g, 'صالح بن وصيف', lx, ly, wide ? 19 : 15, show(p, .03, .05, .29, .305));
      g.restore();
      black(Math.max(show(p, .322, .338, .34, .341), p > .7 ? 1 - seg(p, .735, .752) : 0, p > .9 ? seg(p, .932, .944) : 0));
      return;
    }

    // ----- where he is held -----
    const end = p >= .945, q = end ? .61 : p; // under the gloss: the middle of the night again
    const n = smooth(seg(q, .47, .54)), red = Math.sin(Math.PI * seg(q, .44, .53)) ** 1.3, w = smooth(seg(q, .675, .72)), u = seg(q, .51, .72);
    const near = smooth(seg(q, .5, .6)), him = P(HIM[0], 0, HIM[1]), hh = f * MAN / HIM[1];
    g.save(); zoom(1 + (wide ? .26 : .22) * near, wide ? him[0] - hh * .3 : P(-1.5, 0, 6)[0], him[1] + hh * (wide ? .05 : .12));
    g.drawImage(st.day, 0, 0, W, H); if (n > 0) { g.globalAlpha = n; g.drawImage(st.night, 0, 0, W, H); g.globalAlpha = 1; }
    sky(g, C, n, red, w, u, T);
    // the sun's patch slides and reddens and dies; then the moon's
    const sun = [mix(-.28, .3, seg(q, .34, .51)), rgb(mixc([255, 226, 172], [255, 132, 92], red)).slice(5, -3), .34 * (1 - seg(q, .485, .515))], moon = [mix(.38, -.36, u), '178,142,255', .42 * smooth(seg(q, .53, .57)) * (1 - w * .85)];
    beam(g, C, ...sun); beam(g, C, ...moon);
    // the lamp in its niche
    const lit = smooth(seg(q, .49, .53)), [lx, ly] = P(...LAMP), s = f / ZB;
    g.fillStyle = hmix('#7d5a40', '#c08a50', lit); g.beginPath(); g.ellipse(lx, ly, s * .1, s * .045, 0, 0, Math.PI); g.fill();
    if (lit > 0) { g.save(); g.globalCompositeOperation = 'lighter'; F.glow(g, lx, ly - s * .08, s * 1.7, '255,160,84', .5 * lit * flick); F.glow(g, lx, ly - s * .08, s * .4, '255,196,120', .8 * lit * flick); g.restore(); g.fillStyle = `rgba(255,240,200,${lit})`; g.beginPath(); g.ellipse(lx, ly - s * .07, s * .022, s * .065 * flick, 0, 0, TAU); g.fill(); }
    // the two men, by the door, apart from him; far to near
    [[-1.4, 7.1, 1], [-2.05, 6.15, 0]].forEach(([x3, z, i]) => {
      const [x, y] = P(x3, 0, z), h = f * MAN / z, col = hmix(GUARD[i][0], '#120c20', n * .5), tc = hmix(GUARD[i][1], '#4a3a5c', n * .5), rim = rgb(mixc([255, 238, 208], [255, 168, 104], n), .55);
      const laid = smooth(seg(q, .485 + i * .012, .51 + i * .012)), down = show(q, ...DOWN[i]), bow = 1.55 * smooth(show(q, ...BOW[i]));
      if (laid > 0) { const [a, b] = P(-1.72 + i * .12, 0, 7.45), [e, k] = P(-1.62 + i * .12, 2, ZB); g.globalAlpha = laid; spear(a, b, e, k, h); g.globalAlpha = 1; } // the spears left against the wall
      shadow(x, y, h, down > .5 ? .34 : .24);
      if (down < 1) { g.globalAlpha = 1 - down; const hp = F.manM(g, x, y, h, 1, { lamp: laid < .5, up: .25, tc, rx: n > .5 ? .014 : -.012, ry: -.008, bow }, col, rim); if (laid < 1 && hp) { g.globalAlpha = 1 - laid; spear(hp[0], y, hp[0], y - h * 1.18, h); } }
      if (down > 0) { g.globalAlpha = down; F.sujudM(g, x, y, h, col, tc, rim); }
      g.globalAlpha = 1;
    });
    // he: only by Holy.draw
    let i = PRAY.length - 1; while (i && q < PRAY[i][0]) i--;
    const k = i ? seg(q, PRAY[i][0], PRAY[i][0] + FADE) : 1, o = { who: 'askari', x: him[0], y: him[1], h: hh, t: T, amb: mix(.95, .6, n), glow: mix(.05, .2, n) };
    shadow(...him, hh, .3, .4);
    if (window.Holy) { if (k < 1) Holy.draw(g, { ...o, pose: PRAY[i - 1][1], alpha: 1 - k }); Holy.draw(g, { ...o, pose: PRAY[i][1], alpha: k }); }
    beam(g, C, ...sun, true); beam(g, C, ...moon, true); // the light passes over him too
    g.save(); g.globalCompositeOperation = 'lighter'; // dust in the light
    for (let m = 0; m < 26; m++) { const a = m * 2.4, v = (m * .37 + T * .012) % 1, x3 = .5 + Math.sin(a + T * .05) * .8, [x, y] = P(x3, 3.1 * (1 - v), 6.6 - v); g.fillStyle = `rgba(${n > .5 ? '206,180,255' : '255,232,190'},${.4 * Math.sin(v * Math.PI) * (1 - red * .7)})`; g.beginPath(); g.arc(x, y, s * .011 * (1 + (m % 3) * .5), 0, TAU); g.fill(); }
    g.restore(); g.restore();
    black(end ? 1 - seg(p, .945, .965) : Math.max(1 - seg(p, .34, .362), seg(p, .722, .735)));
  },
};
})();
