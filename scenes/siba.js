(() => {
// وهي حوله (al-Kafi 1:513, report 26, 'Ali b. Muhammad ← «بعض أصحابنا»; al-Irshad 2:334–335 for what it adds).
//   0–.25     Nihrir's house at dusk: his wife speaks (.0–.13); he answers and turns from her (.14–.24)
//   .262–.515 the yard of the beasts from its rim: the lions pace; the grate lifts (.365–.395), he comes in and stands inside
//             the gate (.395–.435), the grate falls (.44–.458). Nobody is seen throwing him, and he is seen until the dark
//   .53–.80   the men come back to the rim with lamps (.535–.6); the light finds him standing in prayer, the lions lying round
//             him (.555–.625); held through the pull. Reduced motion (data-rest .72): this picture
//   .815–1    the grate lifts (.82–.845), he walks out between them (.85–.905) and stays in sight in the gateway to the end
// He is drawn only by Holy.draw ('askari'); every light is a torch, a lamp or the sky. The caliph is not drawn. No parted jaw,
// no blood, no bone. Invented (art): the house, the yard, its gate and torches, the hours, how many lions and how they lie,
// how many men look.
// The figure kit is copied from scenes/wazir.js (S.wazir.F); lion(), tube(), veiled() and the back view of man() are drawn here.
const L = (a, b, k) => a + (b - a) * k;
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
// a limb whose joints are rounded: the points and widths run through a Catmull-Rom curve
function tube(g, P, W) {
  const Q = [], V = [], n = P.length, N = 5, cr = (a, b, c, d, u) => .5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u ** 3);
  for (let i = 0; i < n - 1; i++) for (let k = i ? 1 : 0; k <= N; k++) {
    const u = k / N, a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n - 1, i + 2)];
    Q.push([cr(a[0], b[0], c[0], d[0], u), cr(a[1], b[1], c[1], d[1], u)]); V.push(L(W[i], W[i + 1], u));
  }
  limb(g, Q, V);
}
const glows = {};
function glowSprite(c) {
  if (glows[c]) return glows[c];
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d'), q = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`);
  g.fillStyle = q; g.fillRect(0, 0, 128, 128);
  return (glows[c] = cv);
}
const glow = (g, x, y, r, c, a) => { if (r <= 0 || a <= 0) return; const a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, a); g.drawImage(glowSprite(c), x - r, y - r, r * 2, r * 2); g.globalAlpha = a0; };
const HEAD = '#1a1220';
const turban = (g, y, tc) => {
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(30,18,34,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.moveTo(-.05, y + .032); g.quadraticCurveTo(.03, y, .096, y + .012); g.stroke();
};
// a man on foot; o: robe, inner, tc, sash, rim [css, dx], walk 0..1 with ph, back (seen from behind), lamp (a hand held out); returns that hand's point
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w, robe = o.robe;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  const skirt = () => { g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); };
  const top = () => { g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(.12, -.49); g.bezierCurveTo(.125, -.58, .165, -.68, .158, -.77); g.bezierCurveTo(.152, -.835, .11, -.86, .05, -.875); g.closePath(); };
  const arm = () => { g.beginPath(); tube(g, [[.115, -.78], [.22, -.7], [.3, -.8]], [.05, .048, .034]); g.fill(); };
  g.fillStyle = '#120c16'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * (.055 + s * .075) + .02, -.008, .05, .017, 0, 0, TAU); g.fill(); }
  if (o.rim) { g.save(); g.translate(o.rim[1], -.008); g.fillStyle = o.rim[0]; skirt(); g.fill(); top(); g.fill(); g.beginPath(); g.arc(.012, -.925, .062, 0, TAU); g.fill(); if (o.lamp) arm(); g.restore(); }
  g.fillStyle = robe; skirt(); g.fill(); top(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.02, -.5, -.06, -.86); g.closePath(); g.fill();
  if (!o.back) { g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.lineTo(.035, -.49); g.closePath(); g.fill(); }
  g.fillStyle = o.sash || '#2b1a26'; g.fillRect(-.122, -.535, .244, .042);
  g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008;
  if (o.back) { g.beginPath(); g.moveTo(-.04, -.83); g.quadraticCurveTo(-.075, -.68, -.06, -.55); g.moveTo(.05, -.83); g.quadraticCurveTo(.08, -.68, .06, -.55); g.moveTo(-.03, -.48); g.quadraticCurveTo(-.05, -.25, -.08, -.03); g.moveTo(.04, -.48); g.quadraticCurveTo(.06, -.25, .08, -.03); g.stroke(); }
  else { g.beginPath(); limb(g, [[-.115, -.78], [-.1, -.64], [.05, -.565]], [.05, .052, .036]); g.fill(); g.stroke(); g.beginPath(); limb(g, [[.118, -.78], [.15, -.65], [.07, -.58]], [.045, .046, .036]); g.fill(); g.stroke(); }
  if (o.lamp) arm();
  g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); g.beginPath(); g.ellipse(.014, -.915, .05, .06, 0, 0, TAU); g.fill();
  turban(g, -.962, o.tc);
  g.restore();
  return [x + .3 * h * dir, y - .8 * h];
}
// a woman: one veiled shape, no face, no disc, no body detail; rim [css, dx]
function veiled(g, x, y, h, c, rim) {
  const shape = (dx) => { g.beginPath(); g.moveTo(x + dx - h * .19, y); g.bezierCurveTo(x + dx - h * .18, y - h * .45, x + dx - h * .16, y - h * .66, x + dx - h * .1, y - h * .8); g.bezierCurveTo(x + dx - h * .1, y - h * 1.02, x + dx + h * .1, y - h * 1.02, x + dx + h * .1, y - h * .8); g.bezierCurveTo(x + dx + h * .16, y - h * .66, x + dx + h * .18, y - h * .45, x + dx + h * .19, y); g.closePath(); g.fill(); };
  g.fillStyle = rim[0]; shape(rim[1] * h); g.fillStyle = c; shape(0);
  g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = h * .009; g.beginPath(); for (const k of [-.09, .02, .1]) { g.moveTo(x + k * h * .5, y - h * .74); g.quadraticCurveTo(x + k * h * .9, y - h * .4, x + k * h * 1.3, y - h * .02); } g.stroke();
}
// ---------- the lion ----------
// Side on, faces +x (dir -1 mirrors, values between turn him); s = height at the shoulder, feet at y. o: lie, ph (the step, from
// the ground covered) with walk 0..1, down 0..1 (the head, to the paws when he lies), t, seed, eye 0..1. The mouth is always closed.
const COAT = [[140, 88, 46], [114, 70, 42], [150, 100, 56], [102, 63, 42]];
const MANE = (() => { const R = rng(1513), n = 34; return [0, 1, 2].map(() => Array.from({ length: n }, (_, i) => [i / n * TAU, (i % 2 ? .84 : 1.1) + (R() - .5) * .12])); })();
function lion(g, x, y, s, dir, o = {}) {
  const T = o.t || 0, sd = o.seed || 0, C = COAT[sd % 4], w = o.walk || 0, ph = o.ph || 0, down = o.down || 0, lie = !!o.lie, br = Math.sin(T * 1.3 + sd * 2) * .008;
  const lit = rgb(mixc(C, [255, 214, 150], .22)), mid = rgb(C), dk = rgb(mixc(C, [24, 12, 22], .5)), dk2 = rgb(mixc(C, [24, 12, 22], .68));
  const m0 = '#1f110f', m1 = '#43261a', m2 = '#7a4a28';
  const bob = w * Math.sin(ph * 2) * .012, hx = lie ? L(.86, 1.0, down) : .98, hy = lie ? L(-.74, -.235, down) : L(-.98, -.72, down) + bob, tilt = lie ? L(.02, .12, down) : L(.05, .3, down);
  const mx = lie ? L(.62, .7, down) : .67, my = lie ? L(-.6, -.36, down) : L(-.88, -.76, down) + bob, mr = [lie ? L(.38, .42, down) : .41, lie ? L(.43, .33, down) : .45];
  g.save(); g.translate(x, y); g.scale(s * dir, s);
  const bodyFill = () => { const q = g.createLinearGradient(0, lie ? -.62 : -1, 0, lie ? 0 : -.35); q.addColorStop(0, lit); q.addColorStop(.45, mid); q.addColorStop(1, dk); return q; };
  const paint = (flat) => {
    const F = (c) => { g.fillStyle = flat || c; };
    const paw = (px, py, c, z = 1) => { F(c); g.beginPath(); g.ellipse(px + .035, py - .045, .1 * z, .052 * z, 0, 0, TAU); g.fill(); if (!flat) { g.strokeStyle = 'rgba(20,10,16,.5)'; g.lineWidth = .012; g.beginPath(); for (const k of [.055, .09]) { g.moveTo(px + k, py - .06); g.lineTo(px + k + .012, py - .015); } g.stroke(); } };
    const fore = (lx, a, c) => { const sw = Math.sin(a) * .2 * w, up = Math.max(0, Math.cos(a)) * .09 * w; F(c); g.beginPath(); tube(g, [[lx, -.72], [lx - .03 + sw * .25, -.44], [lx + sw * .75 + up * .3, -.2 - up], [lx + sw, -.05 - up * .7]], [.17, .115, .075, .068]); g.fill(); paw(lx + sw, -up * .7, c); };
    const hind = (lx, a, c) => { const sw = Math.sin(a) * .2 * w, up = Math.max(0, Math.cos(a)) * .08 * w; F(c); g.beginPath(); tube(g, [[lx, -.74], [lx + .1 + sw * .4, -.47], [lx - .13 + sw * .8, -.24 - up], [lx - .06 + sw, -.05 - up * .7]], [.21, .15, .062, .06]); g.fill(); paw(lx - .06 + sw, -up * .7, c); };
    const tuft = (tx, ty, a) => { g.save(); g.translate(tx, ty); g.rotate(a); F(m0); g.beginPath(); blob(g, [[-.05, -.03], [.06, -.075], [.24, -.01], [.07, .075], [-.05, .035]]); g.fill(); g.restore(); };
    const wag = Math.sin(T * (lie ? .5 : 1.1) + sd) * (lie ? .02 : .07);
    if (lie) {
      F(dk2); g.beginPath(); tube(g, [[-.9, -.16], [-1.16, -.06], [-1.32, -.035], [-1.5, -.06 + wag]], [.05, .036, .03, .026]); g.fill(); tuft(-1.5, -.06 + wag, Math.PI + .15);
      F(dk2); g.beginPath(); tube(g, [[.5, -.2], [.72, -.11], [1.14, -.1]], [.13, .085, .062]); g.fill(); paw(1.18, -.05, dk2, .95); // the far foreleg
      F(bodyFill()); g.beginPath(); blob(g, [[-.98, .02], [-1.04, -.36], [-.8, -.68 + br], [-.42, -.6 + br], [.02, -.6 + br], [.4, -.72], [.68, -.6], [.8, -.25], [.62, .02], [-.3, .03]]); g.fill();
      if (!flat) { g.fillStyle = 'rgba(24,12,22,.3)'; g.beginPath(); g.ellipse(-.03, -.13, .34, .12, 0, 0, TAU); g.fill(); }
      F(dk2); g.beginPath(); tube(g, [[-.6, -.075], [-.4, -.065], [-.18, -.06]], [.09, .075, .06]); g.fill(); paw(-.16, 0, dk, .95); // the hind foot under the haunch
      F(mid); g.beginPath(); g.ellipse(-.62, -.31 + br, .32, .285, -.25, 0, TAU); g.fill();
      if (!flat) { g.strokeStyle = 'rgba(24,12,22,.42)'; g.lineWidth = .02; g.beginPath(); g.ellipse(-.62, -.31 + br, .32, .285, -.25, -.95, 1.25); g.stroke(); g.fillStyle = 'rgba(255,220,160,.12)'; g.beginPath(); g.ellipse(-.68, -.42, .2, .12, -.3, 0, TAU); g.fill(); }
    } else {
      F(dk2); g.beginPath(); tube(g, [[-.8, -.86], [-1.05, -.74], [-1.14, -.42], [-1.32, -.26 + wag]], [.055, .04, .032, .028]); g.fill(); tuft(-1.32, -.26 + wag, Math.PI * .92 - wag * 2);
      hind(-.6, ph + Math.PI, dk2); fore(.34, ph + Math.PI * 1.5, dk2);
      F(bodyFill()); g.beginPath(); blob(g, [[-.9, -.6], [-.88, -.9], [-.66, -1.02], [-.26, -.89], [.1, -.92], [.38, -1.08], [.66, -1], [.8, -.72], [.66, -.4], [.32, -.36], [-.1, -.46], [-.44, -.58], [-.68, -.46], [-.86, -.42]]); g.fill();
      hind(-.68, ph, mid); fore(.44, ph + Math.PI * .5, mid);
      if (!flat) { g.strokeStyle = 'rgba(24,12,22,.34)'; g.lineWidth = .02; g.beginPath(); g.moveTo(-.44, -.84); g.quadraticCurveTo(-.36, -.62, -.5, -.44); g.moveTo(.2, -.84); g.quadraticCurveTo(.16, -.62, .3, -.46); g.stroke(); g.fillStyle = 'rgba(255,220,160,.12)'; g.beginPath(); g.ellipse(-.66, -.84, .17, .1, .1, 0, TAU); g.fill(); }
    }
    // the mane: three ragged layers, dark to light, over neck, chest and shoulder; the locks hang back and down
    [[m0, 1, 0], [m1, .78, .24], [m2, .52, .5]].forEach(([c, k, u], j) => {
      if (flat && j) return;
      const cx = L(mx, hx - .06, u), cy = L(my, hy + .02, u);
      F(c); g.beginPath(); const at = (i, z) => { const [a, r] = MANE[j][i % 34], c0 = Math.cos(a), s0 = Math.sin(a), q = r * k * z, tip = i % 2 ? 0 : k; const py = cy + s0 * mr[1] * q * (s0 > 0 && !lie ? 1.16 : 1) + .07 * tip; return [cx + c0 * mr[0] * q - .1 * tip, lie ? Math.min(py, .012) : py]; };
      g.moveTo(...at(1, 1)); for (let i = 2; i < 36; i += 2) { g.quadraticCurveTo(...at(i - 1, 1.2), ...at(i, 1)); g.quadraticCurveTo(...at(i + 1, 1.12), ...at(i + 1, 1)); } g.closePath(); g.fill();
      if (!flat && j < 2) { g.strokeStyle = j ? 'rgba(170,108,56,.5)' : 'rgba(110,66,38,.6)'; g.lineWidth = .014; g.beginPath(); for (let i = 0; i < 34; i += 2) { const a = MANE[j][i][0], c0 = Math.cos(a), s0 = Math.sin(a), y1 = cy + s0 * mr[1] * k * .97 + .02; g.moveTo(cx + c0 * mr[0] * k * .6, cy + s0 * mr[1] * k * .56); g.quadraticCurveTo(cx + c0 * mr[0] * k * .8, cy + s0 * mr[1] * k * .7, cx + c0 * mr[0] * k * .97 - .03, lie ? Math.min(y1, 0) : y1); } g.stroke(); }
    });
    // the near foreleg of a lion lying down comes out from under the mane
    if (lie) { F(mid); g.beginPath(); tube(g, [[.5, -.14], [.74, -.075], [1.02, -.062]], [.1, .085, .066]); g.fill(); paw(1.05, 0, mid, 1.05); }
    // the head: a broad skull, a short square muzzle, a round ear
    g.save(); g.translate(hx, hy - (lie ? down * .06 : 0)); g.rotate(tilt);
    F(m1); g.beginPath(); g.ellipse(-.075, -.155, .062, .066, -.3, 0, TAU); g.fill(); F(dk); g.beginPath(); g.ellipse(-.068, -.15, .036, .042, -.3, 0, TAU); g.fill();
    F(mid); g.beginPath(); blob(g, [[-.17, -.02], [-.12, -.17], [.06, -.18], [.14, -.11], [.31, -.1], [.375, -.03], [.365, .1], [.24, .175], [.0, .18], [-.14, .12]]); g.fill();
    if (!flat) {
      g.fillStyle = 'rgba(255,224,170,.28)'; g.beginPath(); g.ellipse(.22, .03, .085, .05, .1, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,220,160,.2)'; g.beginPath(); g.ellipse(.06, -.115, .1, .035, .25, 0, TAU); g.fill();
      g.fillStyle = '#1a0d12'; g.beginPath(); blob(g, [[.28, -.078], [.36, -.062], [.36, .0], [.3, -.01]]); g.fill();
      g.strokeStyle = 'rgba(26,13,18,.7)'; g.lineWidth = .013; g.beginPath(); g.moveTo(.335, .0); g.quadraticCurveTo(.325, .05, .27, .058); g.quadraticCurveTo(.2, .06, .155, .1); g.stroke(); // the closed mouth
      g.fillStyle = m1; g.beginPath(); blob(g, [[.16, .11], [.33, .09], [.3, .17], [.2, .23], [.12, .18]]); g.fill();
      if (o.eye > 0) { g.fillStyle = `rgba(255,220,140,${o.eye})`; g.beginPath(); g.ellipse(.125, -.052, .021, .014, .2, 0, TAU); g.fill(); }
      else { g.strokeStyle = 'rgba(26,13,18,.75)'; g.lineWidth = .014; g.beginPath(); g.moveTo(.095, -.045); g.quadraticCurveTo(.125, -.03, .155, -.045); g.stroke(); }
    }
    g.restore();
  };
  if (o.rim) { g.save(); g.translate(0, -.022); paint(o.rim); g.restore(); }
  paint();
  g.restore();
}
const F = { L, mixc, rgb, blob, limb, tube, glow, man, veiled, lion };

const sheet = (W, H, q) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(W * q); cv.height = Math.ceil(H * q); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), rgb(c))); return q; };
const arch = (g, x, by, aw, top) => { g.moveTo(x - aw, by); g.lineTo(x - aw, top + aw); g.quadraticCurveTo(x - aw * .9, top + aw * .2, x, top - aw * .15); g.quadraticCurveTo(x + aw * .9, top + aw * .2, x + aw, top + aw); g.lineTo(x + aw, by); g.closePath(); };
const palm = (g, x, y, h) => {
  g.lineWidth = h * .05; g.beginPath(); g.moveTo(x + h * .04, y); g.quadraticCurveTo(x + h * .05, y - h * .5, x, y - h); g.stroke();
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .12), r = h * .5, X = Math.cos(a) * r, Y = Math.sin(a) * r; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + X * .6, y - h + Y * .8 - h * .05, x + X, y - h + Y * .5 + h * .16); g.quadraticCurveTo(x + X * .5, y - h + Y * .45, x, y - h); g.fill(); }
};
const minaret = (g, x, y, u) => { for (let i = 0; i < 6; i++) { const w = u * .3 * (1 - i * .135), a = y - u * i / 6, h = u / 6; g.beginPath(); g.moveTo(x - w, a); g.lineTo(x + w, a - h * .25); g.lineTo(x + w * .94, a - h); g.lineTo(x - w * .94, a - h); g.closePath(); g.fill(); } g.fillRect(x - u * .045, y - u * 1.09, u * .09, u * .1); };
const flame = (g, x, y, s, T, ph) => { const f = s * (reduced ? 1 : .9 + .16 * Math.sin(T * 10 + ph)); for (const [c, k] of [['rgba(255,150,70,.95)', 1], ['rgba(255,232,170,.97)', .55]]) { g.fillStyle = c; g.beginPath(); g.moveTo(x - s * .2 * k, y); g.quadraticCurveTo(x - s * .28 * k, y - f * .45 * k, x + Math.sin(T * 6 + ph) * s * .06, y - f * k); g.quadraticCurveTo(x + s * .28 * k, y - f * .45 * k, x + s * .2 * k, y); g.closePath(); g.fill(); } };

// ---------- the house at dusk ----------
function paintHouse(m) {
  const { W, H, fh, cx, iy, u } = m, [cv, g] = sheet(W, H, m.q), R = rng(26), by = iy - fh * .34, top = by - fh * 1.62;
  g.fillStyle = lin(g, 0, by, [20, 12, 26], [74, 46, 58], [128, 82, 72]); g.fillRect(0, 0, W, by);
  for (let i = 0; i < 130; i++) { g.fillStyle = R() > .5 ? 'rgba(30,12,24,.06)' : 'rgba(255,206,160,.03)'; g.beginPath(); g.ellipse(R() * W, R() * by, fh * (.08 + R() * .35), fh * (.04 + R() * .16), R() * 3, 0, TAU); g.fill(); }
  g.fillStyle = '#24141f'; for (let x = -fh * .1; x < W + fh; x += fh * .36) { g.beginPath(); g.roundRect(x, top - fh * .5, fh * .15, fh * .16, fh * .03); g.fill(); } // the ends of the beams
  g.fillStyle = 'rgba(18,9,18,.5)'; g.fillRect(0, top - fh * .6, W, fh * .12); g.fillStyle = 'rgba(18,9,18,.22)'; g.fillRect(0, top - fh * .34, W, fh * .1);
  g.fillStyle = '#3f2636'; g.fillRect(0, top - fh * .1, W, fh * .2); g.fillStyle = 'rgba(226,176,112,.6)'; g.fillRect(0, top - fh * .11, W, fh * .014); g.fillRect(0, top + fh * .1, W, fh * .014);
  g.strokeStyle = 'rgba(226,176,112,.55)'; g.lineWidth = Math.max(1, fh * .009); g.beginPath(); for (let x = fh * .1; x < W + fh; x += fh * .2) { g.moveTo(x - fh * .07, top); g.lineTo(x, top - fh * .065); g.lineTo(x + fh * .07, top); g.lineTo(x, top + fh * .065); g.closePath(); } g.stroke();
  // the window: the last light and the town
  const wx = m.win, aw = fh * .37, wb = by - fh * .42, wt = by - fh * 1.38;
  g.fillStyle = '#4c2f35'; g.beginPath(); arch(g, wx, wb + fh * .05, aw + fh * .07, wt - fh * .06); g.fill();
  g.save(); g.beginPath(); arch(g, wx, wb, aw, wt); g.clip(); g.fillStyle = lin(g, wt, wb, [44, 30, 82], [150, 78, 110], [244, 158, 96]); g.fillRect(wx - aw, wt - aw, aw * 2, wb - wt + aw); glow(g, wx - aw * .3, wb - fh * .16, fh * .6, '255,196,120', .7);
  g.fillStyle = g.strokeStyle = '#5a3353'; minaret(g, wx + aw * .42, wb - fh * .1, fh * .46); g.fillStyle = g.strokeStyle = '#33203c'; palm(g, wx - aw * .5, wb, fh * .42); g.fillRect(wx - aw, wb - fh * .15, aw * 2, fh * .2); for (let x = wx - aw; x < wx + aw; x += fh * .07) g.fillRect(x, wb - fh * .185, fh * .038, fh * .05);
  g.strokeStyle = '#2a1722'; g.lineWidth = fh * .016; g.beginPath(); for (const k of [-.5, 0, .5]) { g.moveTo(wx + k * aw, wt - fh * .1); g.lineTo(wx + k * aw, wb); } for (const k of [.3, .62]) { g.moveTo(wx - aw, L(wb, wt, k)); g.lineTo(wx + aw, L(wb, wt, k)); } g.stroke(); g.restore();
  // a door, barred from this side
  const dx = m.door, dw = fh * .36, dt = by - fh * 1.3; g.fillStyle = '#4c2f35'; g.beginPath(); arch(g, dx, by, dw + fh * .08, dt - fh * .07); g.fill();
  g.save(); g.beginPath(); arch(g, dx, by, dw, dt); g.clip(); g.fillStyle = lin(g, dt, by, [70, 42, 32], [50, 29, 27]); g.fillRect(dx - dw, dt - dw, dw * 2, by - dt + dw); g.strokeStyle = 'rgba(16,7,12,.6)'; g.lineWidth = fh * .01; g.beginPath(); for (let k = -3; k < 4; k++) { g.moveTo(dx + k * dw * .3, dt - dw); g.lineTo(dx + k * dw * .3, by); } g.stroke();
  for (const v of [.18, .92]) { g.fillStyle = '#251620'; g.fillRect(dx - dw, by - fh * v, dw * 2, fh * .055); g.fillStyle = '#a77c4c'; for (let k = -3; k < 4; k++) { g.beginPath(); g.arc(dx + k * dw * .3 + dw * .15, by - fh * (v - .027), fh * .011, 0, TAU); g.fill(); } } g.restore();
  g.fillStyle = '#8a5a38'; g.beginPath(); g.roundRect(dx - dw * 1.3, by - fh * .6, dw * 2.6, fh * .09, fh * .02); g.fill(); g.fillStyle = 'rgba(20,8,14,.35)'; g.fillRect(dx - dw * 1.3, by - fh * .535, dw * 2.6, fh * .025); g.fillStyle = '#1d1219'; for (const k of [-1, 1]) g.fillRect(dx + k * dw * 1.13 - fh * .035, by - fh * .64, fh * .07, fh * .16);
  // the keeper's gear on its pegs: collars and coiled leads
  for (const [k, r] of [[-.2, .1], [.06, .085], [.27, .1]]) { const X = m.peg + k * fh * u, Y = by - fh * 1.12; g.strokeStyle = '#2a1822'; g.lineWidth = fh * .028; g.beginPath(); g.moveTo(X, Y - fh * .01); g.lineTo(X, Y + fh * .03); g.stroke(); for (let j = 0; j < 3; j++) { g.strokeStyle = ['#4a2c24', '#5e3a2a', '#3c2320'][j]; g.lineWidth = fh * .016; g.beginPath(); g.ellipse(X + (j - 1) * fh * .012, Y + fh * (r + .03), fh * r * .62, fh * (r + j * .012), 0, 0, TAU); g.stroke(); } }
  // the floor and its rug
  g.fillStyle = lin(g, by, H, [112, 72, 66], [56, 34, 44], [18, 10, 20]); g.fillRect(0, by, W, H - by);
  g.strokeStyle = 'rgba(255,214,170,.08)'; g.lineWidth = 1; g.beginPath(); for (let i = -20; i < 40; i++) { const x = cx + i * fh * .34; g.moveTo(x, by); g.lineTo(cx + (x - cx) * 2.4, H); } for (let y = by + fh * .07, k = fh * .07; y < H; y += k *= 1.4) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  const rug = (d, c, st) => { const a = fh * (1.12 * u - d), b = fh * (1.42 * u - d); g.beginPath(); g.moveTo(cx - a, iy - fh * (.17 - d * .6)); g.lineTo(cx + a, iy - fh * (.17 - d * .6)); g.lineTo(cx + b, iy + fh * (.26 - d)); g.lineTo(cx - b, iy + fh * (.26 - d)); g.closePath(); if (st) { g.strokeStyle = c; g.lineWidth = Math.max(1, fh * .012); g.stroke(); } else { g.fillStyle = c; g.fill(); } };
  rug(0, '#5c2536'); rug(.04, '#d0a062', 1); rug(.07, '#7c3543'); rug(.1, '#33284c', 1);
  const q = g.createRadialGradient(cx, by - fh * .5, fh * .6, cx, by - fh * .5, fh * 3.4); q.addColorStop(0, 'rgba(12,7,16,0)'); q.addColorStop(1, 'rgba(12,7,16,.86)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  return cv;
}
const KEEPER = { robe: '#6d2f2c', inner: '#c39a6a', tc: '#d9c8a4', sash: '#20131c' };
function house(g, p, T, m, st) {
  const { W, H, fh, cx, iy, u } = m, fl = reduced ? 1 : .92 + .08 * Math.sin(T * 8) * Math.sin(T * 5.1), lx = cx + fh * .02, ly = iy - fh * .3;
  g.drawImage(st.house, 0, 0, W, H);
  const pool = (x, y, r) => { g.fillStyle = 'rgba(12,5,14,.4)'; g.beginPath(); g.ellipse(x, y + 1, fh * r, fh * .04, 0, 0, TAU); g.fill(); };
  // the lamp on its stand, between the two and behind them
  g.save(); g.globalCompositeOperation = 'lighter'; glow(g, lx, ly - fh * .74, fh * 1.8, '255,158,84', .5 * fl); g.translate(lx, iy); g.scale(1, .26); glow(g, 0, 0, fh * 1.5, '255,158,84', .42 * fl); g.restore();
  g.strokeStyle = '#b98a4a'; g.lineWidth = Math.max(1.5, fh * .018); g.beginPath(); g.moveTo(lx, ly + fh * .12); g.lineTo(lx, ly - fh * .7); g.moveTo(lx - fh * .09, ly + fh * .14); g.lineTo(lx, ly + fh * .06); g.lineTo(lx + fh * .09, ly + fh * .14); g.stroke(); g.fillStyle = '#c99a55'; g.beginPath(); g.ellipse(lx, ly - fh * .7, fh * .075, fh * .025, 0, 0, TAU); g.fill(); flame(g, lx, ly - fh * .71, fh * .12, T, 0);
  // she speaks to him; he hears her with his face to her, and with his answer turns from her
  const near = smooth(seg(p, -.02, .05)), turn = seg(p, .15, .165), go = smooth(seg(p, .168, .235)), wx = cx - fh * u * L(.78, .56, near), nx = cx + fh * u * L(.52, .98, go);
  pool(wx, iy, .24); veiled(g, wx, iy, fh * .94, '#3d2a55', ['rgba(255,190,124,.75)', .013]);
  pool(nx, iy + fh * .03, .22); man(g, nx, iy + fh * .03, fh, turn < .5 ? -1 : 1, { ...KEEPER, walk: go > 0 && go < 1 ? 1 : 0, ph: go * 9, rim: ['rgba(255,190,124,.8)', turn < .5 ? .014 : -.014] });
}

// ---------- the yard of the beasts ---------- metres: x across, y up from its floor, z away; seen from its rim
const EYE = 4.6, ZB = 13, TOP = 4, GATE = [1.15, 3], HIM = 8.6;
function cam(W, H, wide) {
  const f = wide ? Math.min(H * .945, W * .6) : Math.min(W * 1.46, H * .7), vx = wide ? W * .325 : W * .5, vy = H * (wide ? .715 : .705) - f * EYE / HIM;
  return { f, vx, vy, X: wide ? 6.3 : 3.9, P: (x, y, z) => [vx + f * x / z, vy - f * (y - EYE) / z] };
}
const face = (g, C, pts, c) => { g.beginPath(); pts.forEach((q, i) => { const [x, y] = C.P(...q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = c; g.fill(); };
const gateArch = (g, C, pad = 0) => { const [x, y] = C.P(0, 0, ZB), k = C.f / ZB; arch(g, x, y + 1, (GATE[0] + pad) * k, y - (GATE[1] + pad) * k); };
const TORCH = [-2, 2];
function paintYard(m, C) { // all but the sky and what shows through the gate, which stay clear
  const { W, H, wide } = m, [cv, g] = sheet(W, H, m.q), R = rng(513), { P, f, X } = C, k = f / ZB, [, b0] = P(0, 0, ZB), [, t0] = P(0, TOP, ZB), N = 2.6;
  // the ground at the height of the rim, then the town on the skyline
  const hz = C.vy; g.fillStyle = g.strokeStyle = '#2b1d3a'; const un = k * 2.6;
  g.beginPath(); g.moveTo(0, hz + 2); for (let x = 0; x < W + 20;) { const w = un * (.2 + R() * .4), h = un * (.06 + R() * .16); g.lineTo(x, hz - h); g.lineTo(x + w, hz - h); x += w; } g.lineTo(W, hz + 2); g.closePath(); g.fill();
  minaret(g, C.vx - k * (wide ? 5 : 2.6), hz, un * .95); for (const [x, h] of wide ? [[3.4, .62], [4.3, .8], [-7.2, .7], [9, .7]] : [[2, .62], [2.9, .8]]) palm(g, C.vx + x * k, hz, un * h);
  g.fillStyle = lin(g, hz, t0 + 4, [52, 36, 58], [92, 62, 68]); g.fillRect(0, hz, W, H);
  // the floor: trodden sand, lighter where the torches reach it
  const floor = [[-X, 0, N], [X, 0, N], [X, 0, ZB], [-X, 0, ZB]]; face(g, C, floor, lin(g, b0, H, [158, 108, 80], [172, 120, 86], [118, 78, 68]));
  g.save(); g.beginPath(); floor.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](...P(...q))); g.clip();
  for (let i = 0; i < 700; i++) { const z = 1 / L(1 / ZB, 1 / 5, R()), [x, y] = P((R() * 2 - 1) * X, 0, z), r = f / z * (.02 + R() * .12); g.fillStyle = R() > .5 ? 'rgba(70,36,44,.09)' : 'rgba(255,214,160,.08)'; g.beginPath(); g.ellipse(x, y, r * 2, r * .4, 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(66,34,42,.3)'; for (let j = 0; j < 9; j++) { let x = (R() * 2 - 1) * X, z = 6 + R() * 6, a = R() * TAU; for (let i = 0; i < 9; i++) { x += Math.cos(a) * .42; z += Math.sin(a) * .42; a += (R() - .5) * .5; if (z < 5.4 || z > 12.6) break; const [px, py] = P(x, 0, z), r = f / z * .055; g.beginPath(); g.ellipse(px + (i % 2 ? r * 1.6 : 0), py, r * 1.3, r * .5, 0, 0, TAU); g.fill(); } } // their tracks
  g.restore();
  // the walls of baked brick
  const wall = (pts, c) => face(g, C, pts, c);
  for (const s of [-1, 1]) { wall([[s * X, 0, N], [s * X, 0, ZB], [s * X, TOP, ZB], [s * X, TOP, N]], s < 0 ? '#5d3b40' : '#54353c'); wall([[s * X, TOP, N], [s * X, TOP, ZB], [s * (X + .7), TOP, ZB], [s * (X + .7), TOP, N]], '#8d6357'); }
  g.strokeStyle = 'rgba(24,10,20,.28)'; g.lineWidth = 1; g.beginPath(); for (const s of [-1, 1]) for (let y = .3; y < TOP; y += .3) { g.moveTo(...P(s * X, y, N)); g.lineTo(...P(s * X, y, ZB)); } g.stroke();
  wall([[-X, 0, ZB], [X, 0, ZB], [X, TOP, ZB], [-X, TOP, ZB]], lin(g, t0, b0, [122, 80, 70], [150, 100, 78], [112, 72, 64]));
  g.beginPath(); for (let i = 1; i * .2 < TOP; i++) { const y = i * .2; g.moveTo(...P(-X, y, ZB)); g.lineTo(...P(X, y, ZB)); if (k > 34) for (let x = -X + (i % 2) * .25; x < X; x += .5) { g.moveTo(...P(x, y, ZB)); g.lineTo(...P(x, y - .2, ZB)); } } g.stroke();
  for (let i = 0; i < 260; i++) { const [x, y] = P((R() * 2 - 1) * X, R() * TOP, ZB); g.fillStyle = R() > .5 ? 'rgba(40,16,26,.14)' : 'rgba(255,206,150,.09)'; g.fillRect(x, y, k * .24, k * .09); }
  // blind arches along it, a band of sawtooth brick, the coping
  for (let j = 3.35; j < X - .6; j += 1.95) for (const x of [-j, j]) { const [px, py] = P(x, 0, ZB); g.fillStyle = '#8f6152'; g.beginPath(); arch(g, px, py - k * .3, k * .74, py - k * 2.75); g.fill(); g.fillStyle = lin(g, py - k * 2.7, py, [70, 42, 50], [98, 62, 60]); g.beginPath(); arch(g, px, py - k * .3, k * .62, py - k * 2.6); g.fill(); }
  g.fillStyle = 'rgba(36,16,28,.5)'; for (let x = -X; x < X; x += .26) { const [a, b] = P(x, 3.42, ZB); g.beginPath(); g.moveTo(a, b); g.lineTo(a + k * .13, b - k * .22); g.lineTo(a + k * .26, b); g.closePath(); g.fill(); }
  wall([[-X, 3.72, ZB], [X, 3.72, ZB], [X, TOP, ZB], [-X, TOP, ZB]], '#ad7f66'); wall([[-X - .7, TOP, ZB], [X + .7, TOP, ZB], [X + .7, TOP, ZB + 1.1], [-X - .7, TOP, ZB + 1.1]], '#c1937a');
  // the gate's frame
  g.fillStyle = '#c09070'; g.beginPath(); gateArch(g, C, .3); g.fill(); g.fillStyle = '#6a4243'; g.beginPath(); gateArch(g, C, .12); g.fill();
  // where the wall meets the floor it is dark
  const foot = g.createLinearGradient(0, b0, 0, b0 + k * .8); foot.addColorStop(0, 'rgba(38,16,28,.5)'); foot.addColorStop(1, 'rgba(38,16,28,0)'); g.fillStyle = foot; g.fillRect(0, b0, W, k * .8);
  for (let i = 0; i < 16; i++) { const s = i % 2 ? 1 : -1, z = 7 + R() * 5.6, [x, y] = P(s * (X - .2 - R() * .5), 0, z), r = f / z * (.1 + R() * .2); g.fillStyle = '#5b3b40'; g.beginPath(); blob(g, [[x - r, y], [x - r * .8, y - r * .7], [x, y - r * 1.05], [x + r * .9, y - r * .6], [x + r, y]]); g.fill(); g.fillStyle = 'rgba(255,196,140,.25)'; g.beginPath(); g.ellipse(x - s * r * .2, y - r * .72, r * .5, r * .16, 0, 0, TAU); g.fill(); }
  g.globalCompositeOperation = 'overlay'; g.globalAlpha = .16; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, hz, W, H - hz); g.globalAlpha = 1;
  // the torches' light falls off into the corners
  g.globalCompositeOperation = 'source-over'; const [vx, vy] = P(0, .6, 9.4), q = g.createRadialGradient(vx, vy, f * .3, vx, vy, f * (wide ? .92 : 1)); q.addColorStop(0, 'rgba(18,9,24,0)'); q.addColorStop(1, 'rgba(18,9,24,.82)'); g.fillStyle = q; g.fillRect(0, hz, W, H - hz);
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); gateArch(g, C); g.fill();
  return cv;
}
// pacing: [middle, half the beat, z, start, metres over the phase, seed]; lying awake: [x, z, dir, seed]
const PACE = [[-2.9, 2.1, 10.6, .1, 9, 0], [3, 1.9, 10.2, .55, 8, 1], [-2.5, 1.7, 8.3, .8, 10, 2], [2, 1.5, 7.4, .3, 9, 3], [-3.2, 1.6, 6.7, .4, 7, 1]], WAKE = [[4.3, 8.7, -1, 2], [-5, 9.3, 1, 3]];
const PACE_M = [[-2.15, .8, 11, .1, 6, 0], [2.25, .8, 9.9, .55, 5.5, 1], [-.75, 1.5, 8.3, .8, 8, 2], [.6, 1.35, 6.9, .3, 7, 3]], WAKE_M = [];
// round him, their heads down: [x, z, dir, down, seed]
const REST = [[-2.3, 11.3, 1, 1, 1], [2.75, 10.9, 1, 1, 3], [-3.05, 9.3, 1, 1, 0], [2.6, 8.7, -1, 1, 2], [-1.6, 6.95, 1, 1, 3], [2.15, 7.25, -1, 1, 1], [-4.9, 10.5, 1, .75, 2]];
const REST_M = [[-2, 11.3, 1, 1, 1], [2.4, 10.9, 1, 1, 3], [-2.1, 9.25, 1, 1, 0], [1.95, 8.7, -1, 1, 2], [-1.4, 6.8, 1, 1, 3], [1.95, 7.3, -1, 1, 1]];
const many = (seed, n, f) => { const R = rng(seed); return Array.from({ length: n }, () => f(R)); };
const STARS = many(1, 120, (R) => [R(), R(), .4 + R() * .9, R() * TAU]), MOTES = many(9, 26, (R) => [R(), R(), R() * TAU, .5 + R()]);
const LION = 1.02; // metres at the shoulder
const WATCH = [{ robe: '#33284a', tc: '#a996a0' }, { robe: '#4b2c34', tc: '#c4ad8c' }, { robe: '#2b3a4c', tc: '#b3a59a' }, { robe: '#43343a', tc: '#9a8a90' }];
function yard(g, p, T, m, st) {
  const { W, H, wide } = m, C = st.C, { P, f } = C, later = p > .52, fl = reduced ? 1 : .92 + .08 * Math.sin(T * 8.3) * Math.sin(T * 5.7), hz = C.vy;
  const seen = later ? smooth(seg(p, .555, .625)) : 1, dawn = smooth(seg(p, .81, .95)), z0 = later ? 1 + .07 * smooth(seg(p, .6, .72)) * (1 - smooth(seg(p, .8, .87))) : 1 + .05 * (1 - smooth(seg(p, .25, .34)));
  g.save(); { const [x, y] = P(0, .9, HIM); g.translate(x, y); g.scale(z0, z0); g.translate(-x, -y); }
  // the sky: the last of dusk, then night, then before dawn
  const hi = later ? mixc([10, 8, 26], [40, 36, 82], dawn) : [36, 24, 66], lo = later ? mixc([58, 38, 92], [196, 150, 168], dawn) : [206, 112, 98];
  g.fillStyle = lin(g, -H * .1, hz + 4, hi, mixc(hi, lo, .45), lo); g.fillRect(-W, -H, W * 3, H + hz + 6);
  for (const [a, b, r, ph] of STARS) { const k = (later ? 1 - dawn * .8 : .35) * (.55 + .35 * Math.sin(T * 1.4 + ph)) * (1 - b * .5); g.fillStyle = `rgba(238,230,252,${k.toFixed(3)})`; g.beginPath(); g.arc(a * W, b * hz * .95, r, 0, TAU); g.fill(); }
  // through the gate: a vaulted passage, dim
  const [gx, gy] = P(0, 0, ZB), k = f / ZB, lift = later ? smooth(seg(p, .82, .845)) : smooth(seg(p, .365, .395)) * (1 - ease.in(seg(p, .44, .458)));
  g.save(); g.beginPath(); gateArch(g, C, .02); g.clip(); g.fillStyle = lin(g, gy - 3.2 * k, gy - .4 * k, [22, 12, 24], [66, 42, 46]); g.fillRect(gx - 2 * k, gy - 4 * k, 4 * k, 4 * k); g.fillStyle = lin(g, gy - .42 * k, gy, [92, 60, 56], [134, 90, 70]); g.fillRect(gx - 2 * k, gy - .42 * k, 4 * k, .6 * k);
  g.strokeStyle = 'rgba(180,120,90,.25)'; g.lineWidth = Math.max(1, k * .05); for (const s of [.62, .8]) { g.beginPath(); arch(g, gx, gy - .3 * k, GATE[0] * s * k, gy - GATE[1] * (s + .12) * k); g.stroke(); } g.restore();
  // ----- he, and the lions -----
  const come = seg(p, .395, .435), leave = seg(p, .85, .905), him = later ? { z: L(HIM, 13.85, smooth(leave)), mv: leave > 0 && leave < 1 } : { z: L(14.4, 11.7, smooth(come)), mv: come > 0 && come < 1 }, there = later || p > .365;
  const holy = () => {
    const [x, y] = P(0, 0, him.z), h = f * 1.7 / him.z; g.fillStyle = 'rgba(40,16,26,.38)'; g.beginPath(); g.ellipse(x, y + 1, h * .24, h * .045, 0, 0, TAU); g.fill();
    if (window.Holy) Holy.draw(g, { who: 'askari', pose: him.mv ? 'walk' : 'stand', phase: him.z * .62, x, y, h, t: T, amb: .84, glow: .14, arms: later && p < .845 ? [[-.142, -.4], [.142, -.4]] : undefined }); // in prayer his sleeves hang straight down
  };
  if (there && him.z > ZB) { g.save(); g.beginPath(); gateArch(g, C, .02); g.clip(); holy(); g.restore(); }
  g.drawImage(st.yard, 0, 0, W, H);
  { // the grate: it lifts into the wall
    g.save(); g.beginPath(); gateArch(g, C); g.clip(); const up = lift * 3.05 * k; g.strokeStyle = '#1c1019'; g.lineWidth = Math.max(1.6, k * .085); g.beginPath(); for (let i = -4; i <= 4; i++) { g.moveTo(gx + i * .27 * k, gy - 3.4 * k - up); g.lineTo(gx + i * .27 * k, gy - .02 * k - up); } for (let y = .35; y < 3.3; y += .5) { g.moveTo(gx - 1.3 * k, gy - y * k - up); g.lineTo(gx + 1.3 * k, gy - y * k - up); } g.stroke();
    g.strokeStyle = 'rgba(255,190,130,.28)'; g.lineWidth = Math.max(.7, k * .02); g.beginPath(); for (let i = -4; i <= 4; i++) { g.moveTo(gx + (i * .27 - .03) * k, gy - 3.4 * k - up); g.lineTo(gx + (i * .27 - .03) * k, gy - .05 * k - up); } g.stroke(); g.restore();
  }
  // the torches, and their light on the wall and the sand
  const burn = fl * (later ? .8 : 1);
  g.save(); g.globalCompositeOperation = 'lighter'; for (const tx of TORCH) { const [x, y] = P(tx, 2.55, ZB); glow(g, x, y, k * 2.7, '255,140,70', .5 * burn); g.save(); g.translate(...P(tx * .9, 0, 11.4)); g.scale(1, .3); glow(g, 0, 0, k * 4.4, '255,150,80', .34 * burn); g.restore(); } g.restore();
  for (const tx of TORCH) { const [x, y] = P(tx, 2.4, ZB); g.strokeStyle = '#21131a'; g.lineWidth = Math.max(1.5, k * .07); g.beginPath(); g.moveTo(x, y + k * .5); g.lineTo(x, y); g.moveTo(x - k * .13, y); g.lineTo(x + k * .13, y); g.stroke(); flame(g, x, y, k * .42, T, tx); }
  if (later) { g.save(); g.globalCompositeOperation = 'lighter'; g.translate(...P(0, 0, 7.6)); g.scale(1, .3); glow(g, 0, 0, f * .52, '255,164,92', .34 * fl * seen); g.restore(); } // the men's lamps on the sand
  const items = [];
  const put = (x, z, dir, o) => items.push([z, () => {
    const [X, Y] = P(x, 0, z), s = f * LION / z; g.fillStyle = 'rgba(40,16,26,.42)'; g.beginPath(); g.ellipse(X, Y + s * .01, s * (o.lie ? 1.18 : .98) * Math.max(.4, Math.abs(dir)), s * .1, 0, 0, TAU); g.fill();
    lion(g, X, Y, s, dir, { t: T, rim: 'rgba(255,196,128,.85)', ...o });
  }]);
  if (later) for (const [x, z, dir, down, seed] of wide ? REST : REST_M) put(x, z, dir, { lie: true, down, seed });
  else {
    const q = seg(p, .25, .52);
    for (const [c, a, z, u0, d, seed] of wide ? PACE : PACE_M) { // to and fro, turning at each end; the steps follow the ground covered
      const v = u0 + q * d / (4 * a), w = v - Math.floor(v), tri = w < .5 ? w * 4 - 1 : 3 - w * 4, e = Math.min(w, Math.abs(w - .5), 1 - w), turn = smooth(Math.min(1, e / .035)); // at the end of the beat he narrows, turns, and widens again
      put(c + tri * a, z, (w < .5 ? 1 : -1) * Math.max(.3, turn), { walk: turn, ph: q * d / LION * TAU / 1.5 + seed, down: .55 + .35 * Math.sin(q * 9 + seed), seed, eye: .95 });
    }
    for (const [x, z, dir, seed] of wide ? WAKE : WAKE_M) put(x, z, dir, { lie: true, down: .1, seed, eye: .95 });
  }
  if (there && him.z <= ZB) items.push([him.z, holy]);
  items.sort((a, b) => b[0] - a[0]).forEach((i) => i[1]());
  // dust in the light
  g.save(); g.globalCompositeOperation = 'lighter'; for (const [a, b, ph, r] of MOTES) { const [x, y] = P(((a + T * .008) % 1 * 2 - 1) * 4, .2 + b * 2.4, 9 + b * 3); glow(g, x, y + Math.sin(T * .4 + ph) * 4, k * .07 * r, '255,206,150', .4); } g.restore();
  g.restore();
  if (seen < 1) { g.fillStyle = `rgba(12,7,18,${(.8 * (1 - seen)).toFixed(3)})`; g.fillRect(0, 0, W, H); } // before the lamps come
  // the rim we look over, and the men who come back to it
  const ry = H * (wide ? .94 : .95), h = H * (wide ? .34 : .19);
  if (later) (wide ? [[.012, 0, -1, 0], [.078, .012, 1, 1], [.612, .02, -1, 1], [.68, .006, 1, 0]] : [[.1, 0, 1, 1], [.93, .012, -1, 1]]).forEach(([x, late, dir, lamp], i) => {
    const near = smooth(seg(p, .535 + late, .59 + late)); if (near <= 0) return;
    const X = W * x + (x < .5 ? -1 : 1) * (1 - near) * h * 1.1, Y = H + h * (.42 + (1 - near) * .1), a = X + .3 * h * dir, b = Y - .8 * h, s = h * .05;
    if (lamp) { g.save(); g.globalCompositeOperation = 'lighter'; glow(g, a, b + s * 2, h * 1.15, '255,160,84', .5 * fl * near); g.restore(); }
    man(g, X, Y, h, dir, { ...WATCH[i], back: true, lamp, walk: near < 1 ? 1 : 0, ph: near * 8, rim: ['rgba(255,186,116,.75)', .013] });
    if (lamp) { g.strokeStyle = '#c9954f'; g.lineWidth = Math.max(1, h * .008); g.beginPath(); g.moveTo(a, b); g.lineTo(a, b + s); g.moveTo(a - s * .7, b + s * 1.2); g.lineTo(a + s * .7, b + s * 1.2); g.moveTo(a - s * .7, b + s * 3); g.lineTo(a + s * .7, b + s * 3); g.stroke(); g.fillStyle = 'rgba(255,220,150,.92)'; g.beginPath(); g.roundRect(a - s * .55, b + s * 1.2, s * 1.1, s * 1.75, s * .2); g.fill(); g.strokeStyle = '#7a5230'; g.strokeRect(a - s * .55, b + s * 1.2, s * 1.1, s * 1.75); }
  });
  g.fillStyle = lin(g, ry, H, [58, 36, 44], [22, 12, 22]); g.fillRect(0, ry, W, H - ry + 1); g.fillStyle = 'rgba(255,186,124,.5)'; g.fillRect(0, ry, W, Math.max(1.5, H * .0028));
  g.strokeStyle = 'rgba(12,5,12,.5)'; g.lineWidth = 1.2; g.beginPath(); for (let x = 0; x < W + 60; x += wide ? 64 : 40) { g.moveTo(x, ry + 2); g.lineTo(x, H); } g.moveTo(0, L(ry, H, .55)); g.lineTo(W, L(ry, H, .55)); g.stroke();
}

const CUTS = [.255, .52]; // the pictures change in the dark
S.siba = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      const fh = wide ? Math.min(H * .33, W * .2) : Math.min(W * .4, H * .19), cx = W * (wide ? .31 : .5), u = wide ? 1 : .78;
      const m = { W, H, wide, q: d, fh, cx, u, iy: H * (wide ? .83 : .86), win: cx - fh * (wide ? 1.12 : .86), door: cx + fh * (wide ? 1.18 : .84), peg: cx + fh * (wide ? .3 : .02) };
      st.m = m; st.C = cam(W, H, wide); st.house = paintHouse(m); st.yard = paintYard(m, st.C); st.key = key;
    }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#0c0712'; g.fillRect(0, 0, W, Hc);
    g.save(); g.beginPath(); g.rect(0, Hc - H, W, H); g.clip(); g.translate(0, Hc - H); // a still page: the picture keeps one screen at the stage's foot
    (p < CUTS[0] ? house : yard)(g, p, T, st.m, st);
    const dip = Math.max(...CUTS.map((c) => 1 - Math.abs(p - c) / .014)); if (dip > 0) { g.fillStyle = `rgba(12,7,18,${smooth(dip).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    g.restore();
  },
};
})();
