(() => {
// ---------- the figure kit (S.kahf.F): copied from this site's scenes/wazir.js (S.wazir.F); man() gains a reaching sleeve ----------
// Units: a man = 1 = his standing height, y up is negative, facing +x. No face and no skin is ever drawn; al-'Askari is
// drawn only by Holy.draw (who 'askari'), never by this kit.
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
// a canvas label (plain words from the draft, or words cut from a checked caption), with a soft dark shadow under it
function label(g, txt, x, y, size, a, col = '243,217,143', font = FONT.naskh, weight = '', align = 'center') {
  if (a <= .01) return;
  g.font = `${weight}${weight ? ' ' : ''}${size.toFixed(1)}px ${font}`; g.textAlign = align; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = align === 'center' ? enFit(g, s, x) : x;
  if (window.EN?.on && align === 'right') { const w = g.measureText(s).width; if (w > x - 6) g.font = g.font.replace(/([\d.]+)px/, (m, v) => `${(v * (x - 6) / w).toFixed(1)}px`); } // English runs wider: a right-set label stays inside the frame
  g.fillStyle = `rgba(0,0,0,${(.6 * Math.min(1, a)).toFixed(3)})`; g.fillText(s, tx + 1, y + 1.5);
  g.fillStyle = `rgba(${col},${Math.min(1, a).toFixed(3)})`; g.fillText(s, tx, y);
}
const hexc = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const turban = (g, y, tc) => {
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(30,18,34,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.moveTo(-.05, y + .032); g.quadraticCurveTo(.03, y, .096, y + .012); g.stroke();
};
const HEAD = '#1a1220'; // the head under the turban: one flat dark shape for every man
// a man on foot. o: robe, inner, tc (turban), rim [css, dx] a light edge, walk 0..1 with ph, bow 0..1
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w, robe = o.robe;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  const skirt = () => { g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); };
  const top = () => { g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(.12, -.49); g.bezierCurveTo(.125, -.58, .165, -.68, .158, -.77); g.bezierCurveTo(.152, -.835, .11, -.86, .05, -.875); g.closePath(); };
  const lean = (f) => { g.save(); g.translate(0, -.5); g.rotate((o.bow || 0) * .85); g.translate(0, .5); f(); g.restore(); };
  g.fillStyle = '#120c16'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * (.055 + s * .075) + .02, -.008, .05, .017, 0, 0, TAU); g.fill(); } // shoes
  if (o.rim) { g.save(); g.translate(o.rim[1], -.008); g.fillStyle = o.rim[0]; skirt(); g.fill(); lean(() => { top(); g.fill(); g.beginPath(); g.arc(.012, -.925, .062, 0, TAU); g.fill(); }); g.restore(); }
  g.fillStyle = robe; skirt(); g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.03, -.3, -.05, -.5); g.closePath(); g.fill();
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(.035, -.5); g.lineTo(.085, -.5); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.closePath(); g.fill();
  lean(() => {
    g.fillStyle = robe; top(); g.fill();
    g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.05, -.875); g.bezierCurveTo(-.11, -.86, -.152, -.835, -.158, -.77); g.bezierCurveTo(-.165, -.68, -.125, -.56, -.12, -.49); g.lineTo(-.05, -.49); g.quadraticCurveTo(-.02, -.7, -.06, -.86); g.closePath(); g.fill();
    g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.035, -.49); g.closePath(); g.fill();
    g.fillStyle = o.sash || '#2b1a26'; g.fillRect(-.122, -.535, .244, .042);
    g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008; // the sleeves, folded before him
    g.beginPath(); limb(g, [[-.115, -.78], [-.1, -.64], [.05, -.565]], [.05, .052, .036]); g.fill(); g.stroke();
    g.beginPath(); limb(g, [[.118, -.78], [.15, -.65], [.07, -.58]], [.045, .046, .036]); g.fill(); g.stroke();
    if (o.reach) { const [rx, ry] = o.reach; g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.beginPath(); limb(g, [[.1, -.78], [L(.1, rx, .55), L(-.78, ry, .5) + .05], [rx, ry]], [.046, .05, .042]); g.fill(); g.stroke(); }
    g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); g.beginPath(); g.ellipse(.014, -.915, .05, .06, 0, 0, TAU); g.fill();
    turban(g, -.962, o.tc);
  });
  g.restore();
}
// a cusped pointed arch from the floor: base line, crown, width (adds to the current path)
function arch(g, x, w, base, top, n = 5) {
  const a = w / 2, sp = Math.min(base, top + w * .72), P = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / n, l = u <= 1, t = (l ? u : 2 - u) * Math.PI / 2; P.push([x + (l ? -1 : 1) * a * Math.cos(t), sp - (sp - top) * (Math.sin(t) * .84 + .16 * t / (Math.PI / 2))]); }
  g.moveTo(x - a, base); g.lineTo(x - a, sp);
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - x, dy = my - sp, l = Math.hypot(dx, dy) || 1, b = w * .075; g.quadraticCurveTo(mx + dx / l * b, my + dy / l * b, x1, y1); }
  g.lineTo(x + a, base); g.closePath();
}
const F = { L, mixc, rgb, blob, limb, glow, label, man, arch };

// ---------- عطاؤه: two reports of his giving (al-Kafi 1:506 report 3; 1:507 report 5) ----------
//   road   0–.33     the two men walk; the father's wish (.11–.185) and the son's (.22–.3) as hollow coins over their heads
//   door   .33–.435  the servant comes out and calls them by name; they go in
//   room   .435–.55  he sits; the father answers with bowed head
//   out    .55–.795  the hollow wishes are back in the same places; the father's purse fills his (.604–.648), the son's purse
//                    fills his (.694–.735); the mountain goes and the road to Sura' comes (.738–.762). Rest: .768
//   earth  .795–1    the whip on the ground (.83–.862), the kerchief (.866–.884), the gold (.888–.906), held to the end
// ONE table (WISH) and ONE function (heaps) draw the wish and the purse, so the two can only be the same.
// Dirhams are silver, dinars gold (the reports' own two coins). One drawn dirham stands for ten.
const WISH = {
  father: [['الكسوة', 20], ['الدين', 20], ['النفقة', 10]],
  son: [['حمار', 10], ['النفقة', 10], ['الكسوة', 10]],
};
const SAID = { father: [0, 1, 2], son: [0, 2, 1] }; // the order in which the servant names the parts: the heaps fill in it, the places stay as wished
const sheet = (W, H, q) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(W * q); cv.height = Math.ceil(H * q); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, y0, y1, ...cs) => { const q = g.createLinearGradient(0, y0, 0, y1); cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q; };
const star8 = (g, x, y, r) => { for (const a of [0, Math.PI / 4]) for (let i = 0; i <= 4; i++) { const t = a + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } };
const poly = (g, P) => { g.beginPath(); P.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x, y)); g.closePath(); };
function mottle(g, R, n, x0, y0, w, h, s, c, a) { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${c},${(a * (.3 + R())).toFixed(3)})`; g.beginPath(); g.ellipse(x0 + R() * w, y0 + R() * h, s * (.4 + R()), s * (.12 + R() * .3), 0, 0, TAU); g.fill(); } }
function clouds(g, R, W, hz, c, n = 7) { for (let i = 0; i < n; i++) { const x = R() * W, y = hz * (.12 + R() * .62), w = W * (.12 + R() * .2); g.save(); g.translate(x, y); g.scale(1, .045 + R() * .05); glow(g, 0, 0, w, c, .5 + R() * .4); g.translate(w * .4, w * 1.2); glow(g, 0, 0, w * .7, c, .4); g.restore(); } }
function palm(g, x, y, h, c, lit, lean = .04) {
  const tx = x + lean * h, ty = y - h; g.strokeStyle = c; g.lineWidth = h * .042; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x - lean * h * .4, y - h * .5, tx, ty); g.stroke();
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (.98 + i * .087), r = h * (.34 + (i % 3) * .03), ex = tx + Math.cos(a) * r, ey = ty + Math.sin(a) * r * .55 + h * .12, mx = tx + Math.cos(a) * r * .55, my = ty + Math.sin(a) * r * .8 - h * .02;
    g.fillStyle = i % 2 ? c : lit; g.beginPath(); g.moveTo(tx, ty); g.quadraticCurveTo(mx, my, ex, ey); g.quadraticCurveTo(mx, my + h * .075, tx, ty + h * .015); g.fill();
  }
}
const tuft = (g, R, x, y, s, c) => { g.strokeStyle = c; g.lineWidth = Math.max(.7, s * .07); g.beginPath(); for (let i = 0; i < 7; i++) { const a = (i - 3) * .24 + (R() - .5) * .2; g.moveTo(x + (i - 3) * s * .04, y); g.quadraticCurveTo(x + a * s * .4, y - s * .6, x + a * s, y - s * (.6 + R() * .4)); } g.stroke(); };
function town(g, x, y, u, c, lit) { // a walled town with a spiral minaret, as at Samarra (art)
  g.fillStyle = c; g.beginPath(); g.moveTo(x - u * 5, y + u * .3); for (let i = 0; i <= 40; i++) { const X = x - u * 5 + i * u * .25, t = i % 2 ? .1 : 0; g.lineTo(X, y - u * (.42 + t)); g.lineTo(X + u * .2, y - u * (.42 + t)); } g.lineTo(x + u * 5.2, y + u * .3); g.fill();
  for (const [a, w, h] of [[-3.6, .8, .85], [-2.2, .6, 1.05], [.9, 1, .8], [2.4, .7, 1.1], [3.7, .9, .75]]) { g.fillRect(x + a * u, y - h * u, w * u, h * u); g.beginPath(); g.ellipse(x + (a + w / 2) * u, y - h * u, w * u * .36, w * u * .4, 0, Math.PI, TAU); g.fill(); }
  for (let i = 0; i < 6; i++) { const w = u * .52 * (1 - i * .14), y0 = y - u * .3 - i * u * .36; g.fillStyle = c; poly(g, [[x - w, y0], [x + w, y0], [x + w * .94, y0 - u * .37], [x - w * .94, y0 - u * .37]]); g.fill(); g.strokeStyle = lit; g.lineWidth = Math.max(.8, u * .035); g.beginPath(); g.moveTo(x - w, y0 - u * .04); g.lineTo(x + w, y0 - u * .28); g.stroke(); }
  g.fillStyle = c; g.fillRect(x - u * .08, y - u * 2.62, u * .16, u * .2);
}

// ---------- the painted sheets ----------
function paintSky(m, stops, sun, cloud, seed) { // sky to the horizon m.hz
  const { W, H, q, hz } = m, [cv, g] = sheet(W, H, q), R = rng(seed);
  g.fillStyle = lin(g, 0, hz, ...stops); g.fillRect(0, 0, W, H);
  if (sun) { glow(g, sun[0], sun[1], sun[2], '255,226,176', .8); glow(g, sun[0], sun[1], sun[2] * .25, '255,246,220', .9); }
  clouds(g, R, W, hz, cloud); return [cv, g];
}
function paintRoad(m) {
  const { W, H, q, hz, fh, gy } = m, R = rng(506);
  const [sky, s] = paintSky(m, ['#3f5f92', '#7f97bd', '#cdbfc6', '#f3d3ac'], [W * .1, hz - fh * .1, fh * 2.6], '255,240,232', 11);
  s.fillStyle = '#a99bb4'; s.beginPath(); s.moveTo(0, hz); for (let x = 0; x <= W + 8; x += 8) s.lineTo(x, hz - fh * (.16 + .07 * Math.sin(x / fh * 1.3) + .03 * Math.sin(x / fh * 4.1))); s.lineTo(W, hz + 4); s.fill();
  const fw = W * 1.16, [far, f] = sheet(fw, H, q); // the town they come to, groves along the fields
  town(f, W * .2, hz + fh * .02, fh * .3, '#8b7690', 'rgba(255,226,190,.6)');
  for (let i = 0; i < 46; i++) { const x = R() * fw, h = fh * (.22 + R() * .2); if (Math.abs(x - W * .2) < fh * .7) continue; palm(f, x, hz + fh * (.04 + R() * .05), h, '#6d6a72', '#847f7a', (R() - .5) * .12); }
  f.save(); f.translate(fw / 2, hz + fh * .05); f.scale(1, .05); glow(f, 0, 0, fw * .7, '250,222,192', .8); f.restore();
  const nw = W * 1.9, [near, n] = sheet(nw, H, q), t0 = hz + fh * .08; // the land and the road in it
  n.fillStyle = lin(n, t0, H, '#d3b592', '#b98e68', '#7d5a48', '#3a2832'); n.beginPath(); n.moveTo(0, t0 + 3); for (let x = 0; x <= nw + 10; x += 10) n.lineTo(x, t0 + Math.sin(x / fh * 1.7) * fh * .015); n.lineTo(nw, H); n.lineTo(0, H); n.fill();
  for (let i = 0; i < 7; i++) { const y = t0 + fh * (.05 + i * .045); n.fillStyle = i % 2 ? 'rgba(122,124,72,.4)' : 'rgba(150,140,84,.32)'; n.beginPath(); n.moveTo(0, y); for (let x = 0; x <= nw; x += fh * .4) n.lineTo(x, y + Math.sin(x / fh + i) * fh * .012); for (let x = nw; x >= 0; x -= fh * .4) n.lineTo(x, y + fh * .022 + Math.sin(x / fh * 1.4 + i) * fh * .012); n.fill(); }
  mottle(n, R, 180, 0, t0, nw, H - t0, fh * .5, '255,226,186', .06); mottle(n, R, 160, 0, t0, nw, H - t0, fh * .4, '60,34,40', .07);
  const ry = gy - fh * .16, rb = gy + fh * .2; n.fillStyle = lin(n, ry, rb, '#e3c39c', '#cda37b'); n.beginPath(); n.moveTo(0, ry); for (let x = 0; x <= nw; x += 14) n.lineTo(x, ry + Math.sin(x / fh * 2.1) * fh * .018); for (let x = nw; x >= 0; x -= 14) n.lineTo(x, rb + Math.sin(x / fh * 1.6) * fh * .025); n.fill();
  for (const k of [.3, .72]) { n.strokeStyle = 'rgba(104,66,50,.28)'; n.lineWidth = fh * .022; n.beginPath(); for (let x = 0; x <= nw; x += 14) n[x ? 'lineTo' : 'moveTo'](x, L(ry, rb, k) + Math.sin(x / fh * 1.3 + k) * fh * .012); n.stroke(); }
  for (let i = 0; i < 420; i++) { const y = t0 + fh * .3 + R() * (H - t0 - fh * .3), z = (y - t0) / (H - t0), r = fh * (.006 + R() * .014) * (.5 + z), x = R() * nw; n.fillStyle = 'rgba(50,30,36,.4)'; n.beginPath(); n.ellipse(x + r * .5, y + r * .4, r * 1.2, r * .5, 0, 0, TAU); n.fill(); n.fillStyle = R() > .5 ? '#e6cba8' : '#a47f66'; n.beginPath(); n.ellipse(x, y, r, r * .6, 0, 0, TAU); n.fill(); }
  for (let i = 0; i < 6; i++) palm(n, nw * (i + .3 + R() * .4) / 6, gy - fh * .3, fh * (.62 + R() * .3), '#54534a', '#77764f', (R() - .5) * .14);
  for (let i = 0; i < 60; i++) { const y = R() > .4 ? rb + fh * (.03 + R() * .5) : ry - fh * R() * .12; tuft(n, R, R() * nw, y, fh * (.06 + R() * .09), y > rb ? '#5b4a38' : '#8d8152'); }
  n.fillStyle = lin(n, H - fh * .45, H, 'rgba(20,12,24,0)', 'rgba(20,12,24,.75)'); n.fillRect(0, H - fh * .45, nw, fh * .45);
  return { sky, far, near, fw, nw };
}
function paintDoor(m) {
  const { W, H, fh, gy, dx, wide, at, aw } = m, R = rng(2506), top = gy - fh * (wide ? 2.75 : 2.55), by = gy - fh * .3;
  const [cv, g] = paintSky({ ...m, hz: top + fh * .5 }, ['#3f5f92', '#8aa0c2', '#ead0b8'], null, '255,244,234', 12);
  for (const [x, h] of [[.04, 1.35], [.13, 1.05], [.55, 1.2], [.74, 1.4], [.93, 1.1]]) palm(g, W * x, top + fh * .75, fh * h, '#4d5148', '#6f7350', .06);
  // the wall of the house, in the shade of the morning
  g.fillStyle = lin(g, top, by, '#b58f86', '#94707a', '#6f5466'); g.fillRect(0, top, W, by - top + 1);
  for (let x = -fh * .1; x < W + fh; x += fh * .3) { g.fillStyle = '#b58f86'; g.beginPath(); g.moveTo(x, top + 1); g.lineTo(x, top - fh * .1); g.quadraticCurveTo(x + fh * .1, top - fh * .24, x + fh * .2, top - fh * .1); g.lineTo(x + fh * .2, top + 1); g.fill(); g.strokeStyle = 'rgba(255,224,190,.7)'; g.lineWidth = Math.max(1, fh * .01); g.beginPath(); g.moveTo(x, top - fh * .1); g.quadraticCurveTo(x + fh * .1, top - fh * .24, x + fh * .2, top - fh * .1); g.stroke(); }
  g.strokeStyle = 'rgba(60,32,52,.13)'; g.lineWidth = 1; g.beginPath(); for (let y = top + fh * .4, i = 0; y < by; y += fh * .1, i++) { g.moveTo(0, y); g.lineTo(W, y); for (let x = (i % 2) * fh * .14; x < W; x += fh * .28) { g.moveTo(x, y); g.lineTo(x, y + fh * .1); } } g.stroke();
  mottle(g, R, 90, 0, top, W, by - top, fh * .5, '255,214,190', .05); mottle(g, R, 90, 0, top, W, by - top, fh * .45, '50,24,46', .06);
  g.fillStyle = 'rgba(50,26,48,.3)'; g.fillRect(0, top + fh * .07, W, fh * .26); g.fillStyle = 'rgba(255,220,180,.6)'; g.fillRect(0, top + fh * .06, W, Math.max(1, fh * .012)); g.fillRect(0, top + fh * .32, W, Math.max(1, fh * .012));
  g.strokeStyle = 'rgba(255,214,170,.6)'; g.lineWidth = Math.max(.8, fh * .008); g.beginPath(); for (let x = fh * .1; x < W + fh; x += fh * .24) { star8(g, x, top + fh * .195, fh * .085); g.moveTo(x + fh * .035, top + fh * .195); g.arc(x, top + fh * .195, fh * .035, 0, TAU); } g.stroke();
  // the door in its frame
  g.fillStyle = '#c59e8b'; g.fillRect(dx - aw * .82, at - fh * .2, aw * 1.64, by - at + fh * .2); g.strokeStyle = 'rgba(80,42,54,.5)'; g.lineWidth = Math.max(1, fh * .01); g.strokeRect(dx - aw * .75, at - fh * .14, aw * 1.5, by - at + fh * .14);
  g.fillStyle = '#8a4a54'; g.beginPath(); arch(g, dx, aw * 1.16, by, at - fh * .05); g.fill(); g.strokeStyle = 'rgba(255,224,176,.8)'; g.stroke();
  g.beginPath(); arch(g, dx, aw, by, at); g.fillStyle = lin(g, at, by, '#150c1a', '#33202e'); g.fill(); g.save(); g.clip(); glow(g, dx + aw * .1, by - fh * .35, fh * .8, '255,196,130', .5); g.restore();
  for (const k of [-1, 1]) { const x = dx + k * aw / 2; g.fillStyle = '#5a3527'; poly(g, [[x, by - fh * .92], [x - k * aw * .16, by - fh * .86], [x - k * aw * .16, by + fh * .04], [x, by]]); g.fill(); g.strokeStyle = 'rgba(236,190,130,.55)'; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 3; i++) star8(g, x - k * aw * .08, by - fh * (.18 + i * .27), fh * .035); g.stroke(); }
  // the street before it: sun beyond the shadow of the wall
  g.fillStyle = lin(g, by, H, '#8a6872', '#a98068', '#6d4c48', '#2c1d28'); g.fillRect(0, by, W, H - by); g.fillStyle = 'rgba(255,214,160,.42)'; poly(g, [[0, gy + fh * .1], [W, gy + fh * .02], [W, gy + fh * .34], [0, gy + fh * .46]]); g.fill();
  mottle(g, R, 130, 0, by, W, H - by, fh * .35, '255,224,190', .06); mottle(g, R, 110, 0, by, W, H - by, fh * .3, '44,22,36', .08);
  g.fillStyle = '#b08b83'; poly(g, [[dx - aw * .75, by - 1], [dx + aw * .75, by - 1], [dx + aw * .86, by + fh * .07], [dx - aw * .86, by + fh * .07]]); g.fill(); g.fillStyle = '#77565f'; g.fillRect(dx - aw * .86, by + fh * .07, aw * 1.72, fh * .035);
  g.fillStyle = lin(g, by, by + fh * .16, 'rgba(36,18,38,.4)', 'rgba(36,18,38,0)'); g.fillRect(0, by, W, fh * .16);
  for (let i = 0; i < 150; i++) { const x = R() * W, y = by + fh * .1 + R() * (H - by), r = fh * (.005 + R() * .011); g.fillStyle = R() > .5 ? 'rgba(255,226,196,.5)' : 'rgba(50,26,36,.45)'; g.beginPath(); g.ellipse(x, y, r, r * .55, 0, 0, TAU); g.fill(); }
  g.fillStyle = lin(g, H - fh * .45, H, 'rgba(20,12,24,0)', 'rgba(20,12,24,.75)'); g.fillRect(0, H - fh * .45, W, fh * .45);
  return cv;
}
function paintRoom(m) {
  const { W, H, q, fh, gy, sx, wide } = m, [cv, g] = sheet(W, H, q), R = rng(1506), by = gy - fh * .34, top = by - fh * 1.55;
  g.fillStyle = lin(g, 0, by, '#33233f', '#6b4c5e', '#a07a70'); g.fillRect(0, 0, W, by); mottle(g, R, 120, 0, 0, W, by, fh * .5, '255,214,180', .035); mottle(g, R, 80, 0, 0, W, by, fh * .4, '30,12,34', .06);
  g.fillStyle = 'rgba(30,16,36,.35)'; g.fillRect(0, top - fh * .42, W, fh * .27); g.fillStyle = 'rgba(236,196,140,.6)'; g.fillRect(0, top - fh * .43, W, Math.max(1, fh * .01)); g.fillRect(0, top - fh * .15, W, Math.max(1, fh * .01));
  g.strokeStyle = 'rgba(236,196,140,.5)'; g.lineWidth = Math.max(.7, fh * .007); g.beginPath(); for (let x = fh * .12; x < W + fh; x += fh * .24) star8(g, x, top - fh * .285, fh * .085); g.stroke();
  // his niche, and plain bays beside it: books, then a window on the day
  const bay = (x, w, k) => {
    g.beginPath(); arch(g, x, w, k === 'win' ? by - fh * .5 : k === 'book' ? by - fh * .45 : by, top + (k ? fh * .2 : 0), k ? 4 : 6);
    g.fillStyle = k === 'win' ? lin(g, top, by, '#7ea0c8', '#e9d3b4') : lin(g, top, by, '#2a1a33', '#4e3344'); g.fill(); g.strokeStyle = 'rgba(240,204,150,.75)'; g.lineWidth = Math.max(1, fh * .014); g.stroke();
    g.save(); g.clip();
    if (!k) { g.strokeStyle = 'rgba(236,190,150,.26)'; g.lineWidth = Math.max(.6, fh * .006); g.beginPath(); for (let j = 0, y = by - fh * .1; y > top; y -= fh * .2, j++) for (let X = x - w - (j % 2) * fh * .115; X < x + w; X += fh * .23) star8(g, X, y, fh * .075); g.stroke(); }
    if (k === 'win') { palm(g, x + w * .1, by - fh * .4, fh * .75, '#6b7a62', '#8c9668'); g.strokeStyle = '#4c2f2c'; g.lineWidth = fh * .014; g.beginPath(); for (let i = -4; i <= 4; i++) { g.moveTo(x + i * w * .12, top); g.lineTo(x + i * w * .12, by); g.moveTo(x - w, by - fh * (.5 + (i + 4) * .12)); g.lineTo(x + w, by - fh * (.5 + (i + 4) * .12)); } g.stroke(); }
    if (k === 'book') for (const y of [by - fh * .45, by - fh * .75]) { g.fillStyle = '#8c6250'; g.fillRect(x - w, y - fh * .03, w * 2, fh * .03); for (let X = x - w * .42; X < x + w * .4;) { const bw = fh * (.03 + R() * .03), bh = fh * (.13 + R() * .07); g.fillStyle = ['#7d3350', '#c8a878', '#4a5a78', '#8b5a3a', '#5c6a4c'][(R() * 5) | 0]; g.fillRect(X, y - fh * .03 - bh, bw * .9, bh); X += bw; } }
    g.restore();
  };
  const st = fh * .98; bay(sx, fh * .92); for (let i = 1; sx + i * st < W + st; i++) bay(sx + i * st, fh * .56, i % 2 ? 'win' : 'book'); for (let i = 1; sx - i * st > -st; i++) bay(sx - i * st, fh * .56, i % 2 ? 'book' : 'win');
  g.fillStyle = lin(g, by, H, '#8d6860', '#5a3d4a', '#1e1320'); g.fillRect(0, by, W, H - by);
  const ry = by + fh * .1, rb = gy + fh * .26, x0 = sx - fh * .8, x1 = sx + fh * (wide ? 2.35 : 1.62); g.fillStyle = '#6d2f3f'; poly(g, [[x0, ry], [x1, ry], [x1 + fh * .3, rb], [x0 - fh * .3, rb]]); g.fill(); g.strokeStyle = 'rgba(244,208,150,.7)'; g.lineWidth = Math.max(1, fh * .012); poly(g, [[x0 + fh * .01, ry + fh * .035], [x1 - fh * .01, ry + fh * .035], [x1 + fh * .2, rb - fh * .04], [x0 - fh * .2, rb - fh * .04]]); g.stroke();
  g.save(); g.translate(0, (ry + rb) / 2); g.scale(1, .4); g.strokeStyle = 'rgba(244,208,150,.45)'; g.beginPath(); for (let x = x0 + fh * .1; x < x1; x += fh * .32) { star8(g, x, 0, fh * .15); star8(g, x, 0, fh * .07); } g.stroke(); g.restore();
  g.fillStyle = '#c9b28e'; poly(g, [[sx - fh * .42, gy - fh * .14], [sx + fh * .42, gy - fh * .14], [sx + fh * .48, gy + fh * .06], [sx - fh * .48, gy + fh * .06]]); g.fill(); g.strokeStyle = '#7d3350'; g.stroke();
  for (const [x, c] of [[-.62, '#40557a'], [.3, '#6a3b5c']]) { g.fillStyle = c; g.beginPath(); g.roundRect(sx + fh * x, by - fh * .06, fh * .34, fh * .24, fh * .08); g.fill(); g.strokeStyle = 'rgba(244,208,150,.5)'; g.lineWidth = 1; g.stroke(); }
  g.save(); g.globalCompositeOperation = 'lighter'; for (let i = -1; i < 4; i += 2) { const x = sx + i * st; g.fillStyle = lin(g, top, rb, 'rgba(255,220,170,.22)', 'rgba(255,210,160,.1)', 'rgba(255,210,160,0)'); poly(g, [[x - fh * .24, top + fh * .4], [x + fh * .24, top + fh * .4], [x - fh * .2, rb + fh * .1], [x - fh * .95, rb + fh * .1]]); g.fill(); } g.restore();
  g.fillStyle = lin(g, H - fh * .5, H, 'rgba(14,8,18,0)', 'rgba(14,8,18,.8)'); g.fillRect(0, H - fh * .5, W, fh * .5); g.fillStyle = lin(g, 0, Math.max(1, top - fh * .2), 'rgba(14,8,20,.7)', 'rgba(14,8,20,0)'); g.fillRect(0, 0, W, Math.max(0, top - fh * .2));
  return cv;
}
function paintEarth(m) { // bare ground by a garden wall, late in the day
  const { W, H, fh, gy, cx } = m, hz = gy - fh * .62, R = rng(507), [cv, g] = paintSky({ ...m, hz }, ['#3b2f62', '#8d6391', '#e2946f', '#ffd09a'], [m.wide ? W * .3 : W * .5, hz - fh * .1, fh * 2.4], '255,190,150', 13);
  g.fillStyle = '#7f5a7c'; g.beginPath(); g.moveTo(0, hz + 4); for (let x = 0; x <= W + 8; x += 8) g.lineTo(x, hz - fh * (.13 + .06 * Math.sin(x / fh * 1.9 + 1) + .025 * Math.sin(x / fh * 6))); g.lineTo(W, hz + 4); g.fill();
  town(g, W * (m.wide ? .5 : .84), hz + fh * .03, fh * .17, '#5f4266', 'rgba(255,190,140,.6)');
  for (let i = 0; i < 15; i++) { const x = W * (i + R() * .8) / 15; palm(g, x, hz + fh * .14, fh * (.42 + R() * .42), '#3b2a42', '#5a3c48', (R() - .5) * .14); }
  g.fillStyle = lin(g, hz - fh * .02, hz + fh * .24, '#a2685c', '#6e4450'); g.fillRect(0, hz - fh * .02, W, fh * .26); g.fillStyle = 'rgba(255,206,150,.85)'; g.fillRect(0, hz - fh * .035, W, Math.max(1.5, fh * .018));
  g.strokeStyle = 'rgba(50,22,40,.2)'; g.lineWidth = 1; g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(0, hz + i * fh * .06); g.lineTo(W, hz + i * fh * .06); } g.stroke();
  g.fillStyle = lin(g, hz + fh * .22, H, '#a8705a', '#94604f', '#4d3038', '#1d1220'); g.fillRect(0, hz + fh * .22, W, H); g.fillStyle = lin(g, hz + fh * .22, hz + fh * .4, 'rgba(40,18,40,.5)', 'rgba(40,18,40,0)'); g.fillRect(0, hz + fh * .22, W, fh * .18);
  mottle(g, R, 170, 0, hz + fh * .24, W, H, fh * .4, '255,190,140', .06); mottle(g, R, 170, 0, hz + fh * .24, W, H, fh * .32, '40,16,34', .09);
  g.save(); g.translate(cx, gy + fh * .06); g.scale(1, .22); glow(g, 0, 0, fh * 1.5, '255,196,140', .45); g.restore();
  for (let i = 0; i < 300; i++) { const y = hz + fh * .3 + R() * (H - hz), r = fh * (.005 + R() * .014), x = R() * W; if (Math.hypot(x - cx, (y - gy - fh * .1) * 3) < fh * .42) continue; g.fillStyle = 'rgba(34,14,30,.5)'; g.beginPath(); g.ellipse(x - r * .6, y + r * .3, r * 1.4, r * .5, 0, 0, TAU); g.fill(); g.fillStyle = R() > .5 ? '#d99e7a' : '#8d5d50'; g.beginPath(); g.ellipse(x, y, r, r * .6, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 26; i++) { const y = R() > .5 ? hz + fh * (.26 + R() * .1) : gy + fh * (.32 + R() * .3); tuft(g, R, R() * W, y, fh * (.06 + R() * .09), '#4e3138'); }
  g.fillStyle = lin(g, H - fh * .4, H, 'rgba(18,10,22,0)', 'rgba(18,10,22,.8)'); g.fillRect(0, H - fh * .4, W, fh * .4);
  return cv;
}
// «الجبل» and the road to «سوراء»: two small pictures of one size, so the second can take the first one's place
function paintAway(m, sura) {
  const { q } = m, w = m.rw * 1.12, h = m.vh, [cv, g] = sheet(w, h, q), R = rng(77);
  g.fillStyle = sura ? lin(g, 0, h, '#7fa3c6', '#f0d6ae', '#c9a66f') : lin(g, 0, h, '#5b74a6', '#c3c6dc', '#a9a0b8'); g.fillRect(0, 0, w, h);
  if (!sura) {
    const ridge = (P, c0, c1) => { g.beginPath(); g.moveTo(0, h); P.forEach(([x, y]) => g.lineTo(x * w, y * h)); g.lineTo(w, h); g.closePath(); g.fillStyle = lin(g, h * .1, h, c0, c1); g.fill(); };
    ridge([[0, .6], [.12, .5], [.22, .56], [.34, .38], [.42, .46], [.62, .4], [.74, .3], [.86, .48], [1, .42]], '#8d96bb', '#a7a5c0');
    ridge([[0, .78], [.14, .62], [.24, .66], [.36, .34], [.43, .24], [.49, .12], [.55, .26], [.6, .32], [.7, .54], [.8, .5], [.9, .66], [1, .7]], '#4b4d7c', '#7d7899');
    g.fillStyle = '#f2f1f8'; poly(g, [[.49, .12], [.55, .26], [.6, .32], [.555, .36], [.53, .31], [.5, .42], [.47, .32], [.44, .37], [.4, .33], [.43, .24]].map(([x, y]) => [x * w, y * h])); g.fill();
    g.fillStyle = 'rgba(30,28,66,.4)'; poly(g, [[.49, .12], [.55, .26], [.6, .32], [.7, .54], [.78, .9], [.56, .9], [.53, .5], [.5, .36]].map(([x, y]) => [x * w, y * h])); g.fill();
    ridge([[0, .86], [.2, .78], [.4, .84], [.6, .76], [.8, .83], [1, .78]], '#5f5a7c', '#77697f');
  } else {
    g.fillStyle = '#b9b7a4'; g.beginPath(); g.moveTo(0, h * .5); for (let x = 0; x <= 1.001; x += .05) g.lineTo(x * w, h * (.47 - .02 * Math.sin(x * 9))); g.lineTo(w, h); g.lineTo(0, h); g.fill();
    g.fillStyle = lin(g, h * .48, h, '#a7a868', '#8b7d4c', '#6f5a40'); g.fillRect(0, h * .5, w, h * .5);
    for (let i = 0; i < 26; i++) palm(g, w * (.5 + R() * .5), h * (.53 + R() * .05), h * (.18 + R() * .14), '#4a5a3c', '#6c7a48', (R() - .5) * .1);
    g.fillStyle = '#d9b98e'; for (const [x, a, b] of [[.7, .07, .1], [.77, .1, .15], [.86, .07, .11]]) { g.fillRect(w * x, h * (.56 - b), w * a, h * b); g.fillStyle = '#c39f78'; }
    const C = (t) => [w * (.1 + .7 * t + .1 * Math.sin(t * 7.2)), h * (.98 - .42 * Math.pow(t, .72))], A = [], B = []; for (let t = 0; t <= 1.001; t += .04) { const [x, y] = C(t), k = w * .055 * (1 - t * .84); A.push([x - k, y]); B.unshift([x + k, y]); }
    poly(g, [...A, ...B]); g.fillStyle = '#f6e2ba'; g.fill(); g.strokeStyle = 'rgba(120,84,50,.5)'; g.lineWidth = 1; g.stroke();
  }
  g.globalCompositeOperation = 'destination-in'; g.save(); g.translate(w / 2, h / 2); g.scale(w / 2, h / 2); const v = g.createRadialGradient(0, 0, 0, 0, 0, 1); v.addColorStop(0, '#000'); v.addColorStop(.66, 'rgba(0,0,0,.95)'); v.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = v; g.fillRect(-1, -1, 2, 2); g.restore();
  return cv;
}

// ---------- the coins ----------
const slots = (m, x, who) => { // the place of every coin of one man's sum, first part on the right
  const out = []; WISH[who].forEach(([, n], c) => { const cx = x + (1 - c) * m.cell, st = n / 10; for (let i = 0; i < n; i++) out.push({ c, i, x: cx + ((i / 10 | 0) - (st - 1) / 2) * m.cw * 1.12, y: m.base - (i % 10) * m.th }); }); return out;
};
function coin(g, x, y, r, th, c) { // a plain disc on its side: no writing
  g.fillStyle = c[0]; g.beginPath(); g.ellipse(x, y, r, r * .34, 0, 0, Math.PI); g.lineTo(x - r, y - th * .8); g.lineTo(x + r, y - th * .8); g.lineTo(x + r, y); g.fill();
  g.fillStyle = c[1]; g.beginPath(); g.ellipse(x, y - th * .8, r, r * .34, 0, 0, TAU); g.fill(); g.strokeStyle = c[2]; g.lineWidth = Math.max(.5, r * .06); g.stroke();
}
const SILVER = ['#7f8499', '#eceef6', '#a3a8bd'], GOLD = ['#8a5a16', '#f0c458', '#a8741f'];
// one man's sum. wish 0..1: the hollow coins come part by part; pay 0..1: silver flies from the purse at `from` into those same places
function heaps(g, m, x, who, { wish = 1, pay = 0, a = 1, from, high = 0 }) {
  if (a <= 0 || wish <= 0) return;
  const P = slots(m, x, who), n = WISH[who].length, order = SAID[who], r = m.cw / 2, N = P.length;
  g.save(); g.globalAlpha *= a; const a1 = g.globalAlpha;
  const bed = seg(wish, 0, .2), hh = (m.fs * 1.9 + m.th * 11 + high * m.vh * .95) / 2 + m.fs * .5, cy = m.ly + m.fs * .7 - hh; // the dusk behind the coins, so silver reads on a bright sky
  for (let i = 0; i < 26; i++) { const e = (13 - i) * m.fs * .06, bw = m.rw * .5 + e, bh = hh + e; g.fillStyle = `rgba(26,18,46,${.075 * bed})`; g.beginPath(); g.roundRect(x - bw, cy - bh, bw * 2, bh * 2, m.fs * 1.1); g.fill(); }
  for (const s of P) { const at = s.c + (s.i / 10 % 1) * .5, k = seg(wish, at / n, (at + .3) / n); if (k <= 0) continue; g.globalAlpha = a1 * k; g.fillStyle = 'rgba(214,206,240,.16)'; g.strokeStyle = 'rgba(226,220,250,.8)'; g.lineWidth = Math.max(.6, r * .06); g.beginPath(); g.ellipse(s.x, s.y - m.th * .8, r, r * .34, 0, 0, TAU); g.fill(); g.stroke(); }
  g.globalAlpha = a1;
  if (pay > 0) P.forEach((s) => {
    const before = order.slice(0, order.indexOf(s.c)).reduce((t, c) => t + WISH[who][c][1], 0) + s.i, u = seg(pay, before / N * .8, before / N * .8 + .2); if (u <= 0) return;
    const e = ease.io(u); coin(g, L(from[0], s.x, e), L(from[1], s.y, e) - Math.sin(Math.PI * e) * m.fh * .16, r * L(.5, 1, e), m.th, SILVER);
  });
  WISH[who].forEach(([t], c) => label(g, t, x + (1 - c) * m.cell, m.ly, m.fs * (window.EN?.on ? .88 : 1), seg(wish, c / n, (c + .5) / n), pay >= 1 ? '255,236,180' : '240,234,252'));
  g.restore();
}
function away(g, m, st, x, k, turn) { // the son's journey over his heaps: the mountain, then the road in its place
  if (k <= 0) return;
  const w = m.rw * 1.12, y = m.base - m.th * 10 - m.fs * .5 - m.vh, a0 = g.globalAlpha, f = k * (1 - smooth(seg(turn, 0, .62))), r = k * smooth(seg(turn, .38, 1));
  g.globalAlpha = a0 * f; if (f > 0) g.drawImage(st.mtn, x - w / 2, y, w, m.vh); g.globalAlpha = a0 * r; if (r > 0) g.drawImage(st.sura, x - w / 2, y, w, m.vh); g.globalAlpha = a0;
  label(g, 'الجبل', x, y + m.vh * .9, m.fs, f, '240,234,252'); label(g, 'سوراء', x, y + m.vh * .9, m.fs * 1.12, r, '255,224,150');
}
function purse(g, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.fillStyle = '#7a4630'; g.beginPath(); blob(g, [[-.1, .6], [-.62, .4], [-.55, -.15], [-.18, -.45], [.18, -.45], [.55, -.15], [.62, .4], [.1, .6]]); g.fill();
  g.fillStyle = '#9c6040'; g.beginPath(); blob(g, [[-.2, -.42], [-.34, -.8], [0, -.68], [.34, -.8], [.2, -.42]]); g.fill(); g.strokeStyle = '#e8c17a'; g.lineWidth = .1; g.beginPath(); g.moveTo(-.22, -.42); g.lineTo(.22, -.42); g.stroke(); g.restore();
}

const FATHER = { robe: '#4d5a7e', inner: '#c9bfae', tc: '#ece4d2', sash: '#2c2f48' }, SON = { robe: '#8a5d36', inner: '#dcc9a4', tc: '#d3b67c', sash: '#4a2c1c' };
const GHULAM = { robe: '#4f6b5c', inner: '#b8b498', tc: '#a9b59c', sash: '#24382e' }, HASHIM = { robe: '#3c5a66', inner: '#cfc4ae', tc: '#e6ddc8', sash: '#1f3038' };
const R0 = rng(5007), HEAP = Array.from({ length: 74 }, () => { const a = R0() * TAU, r = Math.sqrt(R0()); return { x: Math.cos(a) * r, y: Math.sin(a) * r, z: (1 - r) * (.5 + R0() * .5) }; }).sort((a, b) => a.y - b.y);
const FURROWS = [[-.17, -.01, .2, .03], [.17, .035, -.19, .055], [-.18, .075, .16, .1], [.14, .1, -.1, .13]];
const CUTS = [['road', .33], ['door', .435], ['room', .55], ['out', .795], ['earth', 9]];

S.kahf = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const d = cv.width / W, wide = W > 640, H = Math.min(Hc, innerHeight), oy = Hc - H; // a still page: the picture keeps one screen at the stage's foot
    const T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      const fh = wide ? Math.min(H * .285, W * .175) : Math.min(H * .165, W * .37), gy = H * (wide ? .86 : .885), rw = wide ? Math.min(W * .205, H * .345) : W * .435, fs = wide ? Math.max(15, fh * .085) : 14.5;
      const xf = W * (wide ? .142 : .247), xs = W * (wide ? .4 : .757), cell = rw / 3, cw = cell * .39, th = cw * .235, ly = gy - fh * 1.11;
      const m = { W, H, wide, fh, gy, rw, fs, xf, xs, cell, cw, th, ly, base: ly - fs * 1.35, vh: rw * .4, hz: gy - fh * .72, dx: (xf + xs) / 2, aw: fh * .62, at: gy - fh * 1.5, sx: W * (wide ? .15 : .27), cx: W * (wide ? .285 : .5), q: Math.min(d, 1.5) };
      st.m = m; st.road = paintRoad(m); st.door = paintDoor(m); st.room = paintRoom(m); st.mtn = paintAway(m, false); st.sura = paintAway(m, true);
      st.big = { ...m, fh: fh * 1.22, gy: H * (wide ? .8 : .86) }; st.earth = paintEarth(st.big); st.key = key;
    }
    const m = st.m, { fh, gy, xf, xs, dx } = m;
    const RIM = (k) => ['rgba(255,226,184,.8)', k * .014];
    const shade = (g, x, y, h = fh) => { g.fillStyle = 'rgba(40,18,36,.3)'; g.beginPath(); g.ellipse(x + h * .1, y + 1, h * .27, h * .036, 0, 0, TAU); g.fill(); };
    const walker = (g, x, y, dir, o, w, a = 1) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; shade(g, x, y); man(g, x, y, fh, dir, { ...o, walk: w, ph: x / fh * 7 + (o.ph0 || 0), rim: RIM(-1) }); g.restore(); };
    const step = (a, b, x0, x1) => { const k = seg(p, a, b); return [L(x0, x1, smooth(k)), Math.min(1, 6 * Math.min(k, 1 - k))]; };
    const sets = {
      road(g) {
        const { sky, far, near, fw, nw } = st.road, k = seg(p, -.05, .345), ex = (nw - W) * (1 - k);
        g.drawImage(sky, 0, 0, W, H); g.drawImage(far, -(fw - W) * (1 - k), 0, fw, H); g.drawImage(near, -ex, 0, nw, H);
        // the ground passes under them, so they walk in their places
        for (const [x, o, ph] of [[xf, FATHER, 0], [xs, SON, 1.7]]) { shade(g, x, gy); man(g, x, gy, fh, -1, { ...o, walk: 1, ph: -ex / fh * 7 + ph, bow: o === FATHER ? .1 : .04, rim: RIM(-1) }); }
        heaps(g, m, xf, 'father', { wish: seg(p, .112, .185) });
        const w = seg(p, .224, .285), c = seg(p, .285, .3);
        heaps(g, m, xs, 'son', { wish: w, high: c }); away(g, m, st, xs, c, 0);
        for (let i = 0; i < 3; i++) { const a = seg(w, i * .06, i * .06 + .1); g.fillStyle = `rgba(226,220,250,${.75 * a})`; g.beginPath(); g.ellipse(xs + fh * (.12 + i * .05), gy - fh * (.95 + i * .03), fh * (.012 + i * .007), fh * (.009 + i * .005), 0, 0, TAU); g.fill(); } // a thought, not a word
      },
      door(g) {
        g.drawImage(st.door, 0, 0, W, H);
        const by = gy - fh * .27, inn = seg(p, .405, .428), sv = seg(p, .358, .374), gone = 1 - seg(p, .398, .408);
        walker(g, dx, L(by, by + fh * .06, sv), 1, { ...GHULAM, reach: [.3, -.62], bow: .06 }, 0, sv * gone);
        for (const [x0, o, late] of [[xf, FATHER, 0], [xs, SON, .18]]) {
          const a = step(.322, .352, x0 + W * .3, x0), e = smooth(seg(inn, late, late + .75)), x = L(a[0], dx, e), y = L(gy, by, e);
          walker(g, x, y, e > 0 ? Math.sign(dx - x0) : x0 < dx && p > .352 ? 1 : -1, o, e > 0 ? 1 : a[1], 1 - seg(inn, late + .62, late + .8));
        }
      },
      room(g) {
        g.drawImage(st.room, 0, 0, W, H);
        const { sx } = m, x1 = sx + fh * (wide ? 1.1 : .93), x2 = x1 + fh * (wide ? .72 : .6), bow = .1 + .16 * smooth(seg(p, .48, .5));
        shade(g, sx, gy - fh * .02, fh * 1.25); Holy.draw(g, { who: 'askari', pose: 'sit', x: sx, y: gy - fh * .03, h: fh * 1.06, t: T, amb: .9, glow: .25 });
        shade(g, x2, gy - fh * .04); man(g, x2, gy - fh * .04, fh, -1, { ...SON, bow: .1, rim: RIM(-1) }); shade(g, x1, gy); man(g, x1, gy, fh, -1, { ...FATHER, bow, rim: RIM(-1) });
      },
      out(g) {
        g.drawImage(st.door, 0, 0, W, H);
        const by = gy - fh * .27, fx = xf + fh * .52, sx = xs - fh * .52, py = gy - fh * .55;
        const [ax, aw] = step(.55, .578, dx, xf), [bx, bw] = step(.555, .583, dx, xs), ka = smooth(seg(p, .55, .578)), kb = smooth(seg(p, .555, .583));
        const o1 = seg(p, .572, .596), o2 = seg(p, .664, .684), givF = seg(p, .594, .6) * (1 - seg(p, .604, .61)), givS = seg(p, .684, .69) * (1 - seg(p, .694, .7));
        // the servant after them: to the father, then to the son, then back in at the door
        const o3 = smooth(seg(p, .704, .728)), gx = L(o2 > 0 ? L(fx, sx, smooth(o2)) : L(dx, fx, smooth(o1)), dx, o3), gy2 = L(by, gy, smooth(seg(o1, 0, .6)) * (1 - o3)), mv = (o1 > 0 && o1 < 1) || (o2 > 0 && o2 < 1) || (o3 > 0 && o3 < 1) ? 1 : 0, gd = o2 > 0 ? 1 : -1;
        const lift = (v) => (v > 0 ? [L(.1, .3, v), L(-.56, -.6, v)] : undefined);
        walker(g, gx, gy2, gd, { ...GHULAM, reach: lift(Math.max(givF, givS)) }, mv, seg(o1, 0, .1) * (1 - seg(o3, .75, 1)));
        walker(g, ax, L(by, gy, ka), aw > 0 ? -1 : 1, { ...FATHER, reach: lift(givF) }, aw, seg(p, .55, .553));
        walker(g, bx, L(by, gy, kb), bw > 0 ? 1 : -1, { ...SON, ph0: 1, reach: lift(givS) }, bw, seg(p, .555, .558));
        const ps = fh * .085, k1 = smooth(seg(p, .596, .606)), k2 = smooth(seg(p, .686, .696)), hf = [xf + fh * .13, py], hs = [xs - fh * .13, py];
        if (o1 > .1) { purse(g, L(gx - fh * .16, hf[0], k1), L(gy2 - fh * .58, hf[1], k1), ps); purse(g, L(gx + fh * .15, hs[0], k2), L(gy2 - fh * .58, hs[1], k2), ps); }
        const w = seg(p, .578, .594);
        heaps(g, m, xf, 'father', { a: w, pay: seg(p, .604, .648), from: hf });
        heaps(g, m, xs, 'son', { a: w, pay: seg(p, .694, .735), from: hs, high: 1 });
        away(g, m, st, xs, w, seg(p, .738, .762));
      },
      earth(g) {
        const b = st.big, f = b.fh, y = b.gy, cx = b.cx, hx = cx - f * (wide ? .72 : .62), ax = cx + f * (wide ? .72 : .6), sy = y + f * .07;
        g.drawImage(st.earth, 0, 0, W, H);
        const k = seg(p, .83, .862), up = smooth(seg(p, .815, .83)) * (1 - smooth(seg(p, .862, .872))), th = smooth(seg(p, .866, .884)), off = smooth(seg(p, .888, .906)), n = FURROWS.length;
        // what the whip's end leaves in the earth
        g.save(); g.translate(cx, sy); g.fillStyle = `rgba(58,28,34,${.5 * k})`; g.beginPath(); g.ellipse(0, f * .05, f * .24, f * .07, 0, 0, TAU); g.fill();
        g.globalAlpha *= 1 - .85 * th; FURROWS.forEach(([x0, y0, x1, y1], i) => { const u = seg(k, i / n, (i + 1) / n); if (u <= 0) return; const X = L(x0, x1, u) * f, Y = L(y0, y1, u) * f; for (const [o, c, w] of [[0, 'rgba(44,18,28,.85)', .02], [-.012, 'rgba(255,200,150,.55)', .007]]) { g.strokeStyle = c; g.lineWidth = f * w; g.beginPath(); g.moveTo(x0 * f, (y0 + o) * f); g.quadraticCurveTo((x0 * f + X) / 2, (y0 + o) * f + f * .02, X, Y + o * f); g.stroke(); } }); g.restore();
        // the gold in the earth's place, uncovered as the cloth is drawn off
        if (th >= 1) for (const c of HEAP) coin(g, cx + c.x * f * .2, sy + f * (.045 + c.y * .055 - c.z * .1), f * .03, f * .009, GOLD);
        if (off > .5) for (let i = 0; i < 5; i++) { const c = HEAP[(i * 13 + 7) % HEAP.length]; glow(g, cx + c.x * f * .2, sy + f * (.03 + c.y * .055 - c.z * .1), f * .05, '255,240,190', .5 * Math.max(0, Math.sin(T * 1.3 + i * 1.9)) * off); }
        shade(g, ax, y, f); man(g, ax, y, f, -1, { ...HASHIM, bow: .08 + .16 * smooth(seg(p, .905, .925)), rim: ['rgba(255,196,140,.8)', .014] });
        // he: the whip in his sleeve; then the cloth, let fall and drawn aside
        const hand = up > 0 ? [L(.12, .27, up), L(-.5, -.42, up)] : th > 0 && off < 1 ? [L(.24, .2, off), -.46] : undefined;
        shade(g, hx, y, f); Holy.draw(g, { who: 'askari', pose: 'stand', x: hx, y, h: f, t: T, amb: .85, glow: .3, arms: hand && [hand] });
        if (up > 0) {
          const i = Math.min(n - 1, k * n | 0), F0 = FURROWS[i], u = Math.min(1, k * n - i), tx = cx + L(F0[0], F0[2], u) * f, ty = L(y - f * .3, sy + L(F0[1], F0[3], u) * f, up), X = hx + hand[0] * f, Y = y + hand[1] * f;
          g.strokeStyle = '#2a1512'; g.lineWidth = f * .022; g.beginPath(); g.moveTo(X - f * .05, Y - f * .05); g.lineTo(L(X, tx, .35), L(Y, ty, .35)); g.stroke(); g.strokeStyle = '#4a2820'; g.lineWidth = f * .011; g.beginPath(); g.moveTo(L(X, tx, .35), L(Y, ty, .35)); g.quadraticCurveTo(L(X, tx, .7) + f * .03, L(Y, ty, .7) - f * .02, tx, ty); g.stroke();
          if (k > 0 && k < 1) for (let j = 0; j < 4; j++) glow(g, tx + (j - 1.5) * f * .04, ty - f * (.02 + .02 * j), f * (.05 + .02 * j), '226,176,140', .4);
        }
        if (th > 0) { // the kerchief: falls from his sleeve, lies over the place, then lies beside it
          const X = L(L(hx + f * .24, cx, th), cx - f * .36, off), Y = L(L(y - f * .42, sy + f * .03, th), sy + f * .1, off), w = f * L(.1, L(.27, .15, off), th), hh = f * L(.12, L(.1, .045, off), th), bulge = f * .075 * (th >= 1 ? 1 - off : 0), sw = (1 - th) * f * .03;
          g.fillStyle = '#efe6d6'; g.strokeStyle = 'rgba(120,80,80,.55)'; g.lineWidth = Math.max(.8, f * .006); g.beginPath(); g.moveTo(X - w, Y + hh * .5); g.quadraticCurveTo(X - w * .7, Y - hh * .7 - bulge * .4, X - w * .3 + sw, Y - hh * .7 - bulge); g.quadraticCurveTo(X + w * .3, Y - hh * .9 - bulge, X + w * .72, Y - hh * .5 - bulge * .3); g.lineTo(X + w, Y + hh * .4); g.quadraticCurveTo(X + w * .4, Y + hh * .75, X + w * .1, Y + hh * .85); g.quadraticCurveTo(X - w * .5, Y + hh * .9, X - w, Y + hh * .5); g.fill(); g.stroke();
          g.strokeStyle = 'rgba(150,110,110,.5)'; g.beginPath(); g.moveTo(X - w * .6, Y + hh * .45); g.quadraticCurveTo(X - w * .2, Y - hh * .2 - bulge * .6, X, Y - hh * .6 - bulge); g.moveTo(X + w * .6, Y + hh * .3); g.quadraticCurveTo(X + w * .4, Y - hh * .1 - bulge * .4, X + w * .25, Y - hh * .6 - bulge); g.stroke(); g.strokeStyle = '#8c4a5e'; g.lineWidth = Math.max(.8, f * .005); g.beginPath(); g.moveTo(X - w * .9, Y + hh * .4); g.quadraticCurveTo(X, Y + hh * .85, X + w * .92, Y + hh * .3); g.stroke();
        }
      },
    };
    // from one set to the next through the dark: no figure of one is ever laid over a figure of the other
    const main = st.g, X = .01, i = CUTS.findIndex(([, e]) => p < e), cut = Math.max(1 - Math.abs(p - CUTS[i][1]) / X, i ? 1 - Math.abs(p - CUTS[i - 1][1]) / X : 0);
    main.setTransform(d, 0, 0, d, 0, 0); main.globalAlpha = 1; main.globalCompositeOperation = 'source-over'; main.lineCap = main.lineJoin = 'round';
    main.fillStyle = '#0b0812'; main.fillRect(0, 0, W, Hc); main.save(); main.translate(0, oy); sets[CUTS[i][0]](main);
    if (cut > 0) { main.globalAlpha = smooth(cut); main.fillStyle = '#0b0812'; main.fillRect(0, 0, W, H); main.globalAlpha = 1; }
    main.restore();
    st.pat = st.pat || main.createPattern(grainTile(), 'repeat'); main.globalCompositeOperation = 'overlay'; main.globalAlpha = .07; main.fillStyle = st.pat; main.fillRect(0, 0, W, Hc); main.globalAlpha = 1; main.globalCompositeOperation = 'source-over';
  },
};
})();
