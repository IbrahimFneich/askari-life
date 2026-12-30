(() => {
// ---------- the figure kit: faceless men standing, walking and seated, a cusped arch, labels (S.wazir.F) ----------
// L/mixc/rgb/blob/limb/glow/label copied from hadi-life/scenes/khan.js (its kit S.khan.F); man, seat and arch are drawn new here.
// Units: a man = 1 = his standing height, y up is negative, facing +x. No face and no skin is ever drawn; al-'Askari is
// drawn only by Holy.draw (scenes/holy.js, who 'askari'), never by this kit.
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
    g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); g.beginPath(); g.ellipse(.014, -.915, .05, .06, 0, 0, TAU); g.fill();
    turban(g, -.962, o.tc);
  });
  g.restore();
}
// a man seated cross-legged; turn -1..1 leans him toward one side; o.back: seen from behind, no opening in the robe
function seat(g, x, y, h, turn, o) {
  g.save(); g.translate(x, y); g.transform(h, 0, -turn * .13 * h, h, 0, 0);
  const body = () => { g.beginPath(); g.moveTo(-.045, -.49); g.bezierCurveTo(-.1, -.475, -.148, -.455, -.155, -.39); g.bezierCurveTo(-.17, -.28, -.185, -.19, -.25, -.125); g.bezierCurveTo(-.32, -.07, -.31, 0, -.24, .006); g.quadraticCurveTo(0, .03, .24, .006); g.bezierCurveTo(.31, 0, .32, -.07, .25, -.125); g.bezierCurveTo(.185, -.19, .17, -.28, .155, -.39); g.bezierCurveTo(.148, -.455, .1, -.475, .045, -.49); g.closePath(); };
  if (o.rim) { g.save(); g.translate(o.rim[1], -.01); g.fillStyle = o.rim[0]; body(); g.fill(); g.beginPath(); g.arc(.012, -.545, .064, 0, TAU); g.fill(); g.restore(); }
  g.fillStyle = o.robe; body(); g.fill();
  if (!o.back) {
    g.fillStyle = o.inner; g.beginPath(); g.moveTo(-.025, -.49); g.lineTo(.04, -.49); g.lineTo(.045, -.13); g.lineTo(-.03, -.13); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = .009; g.fillStyle = o.robe;
    for (const k of [-1, 1]) { g.beginPath(); limb(g, [[k * .115, -.4], [k * .17, -.25], [k * .07, -.15]], [.045, .046, .034]); g.fill(); g.stroke(); }
    g.beginPath(); g.moveTo(-.24, -.04); g.quadraticCurveTo(-.08, -.1, .06, -.03); g.moveTo(.24, -.04); g.quadraticCurveTo(.1, -.09, -.02, -.055); g.stroke();
  } else { g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.05, -.44); g.quadraticCurveTo(-.09, -.2, -.14, -.02); g.moveTo(.06, -.44); g.quadraticCurveTo(.08, -.2, .13, -.02); g.stroke(); }
  g.fillStyle = HEAD; g.fillRect(-.022, -.52, .06, .05); g.beginPath(); g.ellipse(.014, -.536, .05, .06, 0, 0, TAU); g.fill();
  turban(g, -.583, o.tc);
  g.restore();
}
// getting up: k 0 seated → 1 on foot, the change-over where both are the same height
function rise(g, x, y, h, dir, k, o) {
  if (k >= 1) return man(g, x, y, h, dir, o);
  if (k <= 0) return seat(g, x, y, h, dir * .8, o);
  g.save(); g.translate(x, y); g.scale(1, k < .5 ? 1 + k * .5 : L(.76, 1, k * 2 - 1));
  if (k < .5) seat(g, 0, 0, h, dir * .8, o); else man(g, 0, 0, h, dir, o);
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
const F = { L, mixc, rgb, blob, limb, glow, label, man, seat, rise, arch };

// ---------- الغلاف «مجلس الوزير» (al-Kafi 1:503–504, report 1, told by Ahmad b. 'Ubaydallah b. Khaqan) ----------
//   0–.09     the title over the moment the report is about: he on the prayer mat, the host beside him, the son standing
//   .08–.32   the sitting in Qum, years later: Ahmad (the lilac turban all through) among the men of the town
//   .3–.41    his father's public morning: a chamberlain comes in and bows, «أبو محمّد بن الرضا بالباب»; «ائذنوا له»
//   .415–.515 he comes in; the father rises and walks to meet him; they stop apart: the embrace is told, never drawn
//   .52–.613  they walk back; he on the mat, the father beside him, turned to him
//   .615–.766 «الموفّق قد جاء»; the two lines; he leaves behind the rear line, a chamberlain before him
//   .75–.922  the same hall at night: father and son, the mat empty between them
//   .922–1    «ما استحقّها أحدٌ من بني هاشم غير هذا»: the night goes and the whole morning picture of the title comes back; held to the end
// «بالغداة» (1:504) is the report's own hour for the visit, so the hall has a morning and a night.
const sheet = (m) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(m.W * m.q); cv.height = Math.ceil(m.H * m.q); const g = cv.getContext('2d'); g.scale(m.q, m.q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, y0, y1, stops) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const star8 = (g, x, y, r) => { for (const a of [0, Math.PI / 4]) for (let i = 0; i <= 4; i++) { const t = a + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } };
const TONES = [ // morning, night
  { sky: ['#4b3f78', '#a884bd', '#f6cfae'], far: '#a487ab', tower: '#8b6f9c', wall: '#75608f', court: ['#dcb7a4', '#a98296'], face: ['#2c2140', '#4f3b5f', '#5d4560'], line: 'rgba(236,204,170,.5)', floor: ['#8a6a78', '#4b3650', '#1a1222'], rug: '#27415a', dais: ['#6d4a5a', '#38243a'], niche: ['#1d1430', '#35234a'], gilt: 'rgba(226,186,120,.75)' },
  { sky: ['#0a0716', '#1f1540', '#4a3172'], far: '#2a1d4a', tower: '#191031', wall: '#1d1437', court: ['#33254f', '#1f1636'], face: ['#0c0815', '#191126', '#22162c'], line: 'rgba(190,150,220,.2)', floor: ['#291c36', '#181022', '#08060d'], rug: '#141d33', dais: ['#33212f', '#180f1c'], niche: ['#0b0715', '#1a1028'], gilt: 'rgba(210,160,110,.32)' },
];
function paintHall(m, night) {
  const { W, H, fh, gy, by, dx, B, n0, daisR, wide } = m, [cv, g] = sheet(m), R = rng(503), C = TONES[night], cy = by - fh * .2, top = gy - fh * 2.05;
  // beyond the arches: sky, a spiral minaret as at Samarra (art), the court's far wall, palms, the court
  g.fillStyle = lin(g, top - fh * .2, cy, [[0, C.sky[0]], [.55, C.sky[1]], [1, C.sky[2]]]); g.fillRect(0, 0, W, by);
  if (night) for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(236,224,255,${(.25 + R() * .7).toFixed(2)})`; g.beginPath(); g.arc(R() * W, top + R() * (cy - top) * .85, (.4 + R() * .9) * (wide ? 1.1 : .8), 0, TAU); g.fill(); }
  else glow(g, dx + fh * .2, cy - fh * .3, fh * 2, '255,226,186', .7);
  g.fillStyle = C.far; g.beginPath(); g.moveTo(0, cy); for (let x = 0; x <= W + 10; x += fh * .1) g.lineTo(x, cy - fh * (.36 + .05 * Math.sin(x / fh * 2.1) + R() * .03)); g.lineTo(W, cy); g.fill();
  const tx = dx - B * (wide ? 2 : 1), th = fh * 1.2, tw = fh * .25;
  for (let i = 0; i < 6; i++) { const w0 = tw * (1 - i * .135), y0 = cy - fh * .1 - th * i / 6.6, hh = th / 6.6; g.fillStyle = C.tower; g.beginPath(); g.moveTo(tx - w0, y0); g.lineTo(tx + w0, y0); g.lineTo(tx + w0 * .95, y0 - hh * 1.02); g.lineTo(tx - w0 * .95, y0 - hh * 1.02); g.fill(); g.strokeStyle = night ? 'rgba(150,120,200,.3)' : 'rgba(250,214,190,.65)'; g.lineWidth = Math.max(1, fh * .014); g.beginPath(); g.moveTo(tx - w0 * 1.06, y0 - hh * .1); g.lineTo(tx + w0 * 1.06, y0 - hh * .75); g.stroke(); }
  g.fillStyle = C.tower; g.fillRect(tx - tw * .15, cy - fh * .1 - th * 1.02, tw * .3, th * .13);
  g.fillStyle = C.wall; g.beginPath(); g.moveTo(0, cy); for (let x = 0; x < W + fh; x += fh * .12) { g.lineTo(x, cy - fh * .22); g.lineTo(x + fh * .03, cy - fh * .28); g.lineTo(x + fh * .06, cy - fh * .22); } g.lineTo(W, cy); g.fill();
  for (const [px, ph] of [[dx + fh * .12, .95], [dx - B * (wide ? 1 : 1.25) - fh * .1, .75]]) { // palms
    const py = cy - fh * ph; g.strokeStyle = g.fillStyle = night ? '#120c22' : '#5b4668'; g.lineWidth = fh * .035; g.beginPath(); g.moveTo(px, cy); g.quadraticCurveTo(px + fh * .03, cy - fh * .4, px - fh * .02, py); g.stroke();
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.04 + i * .115), r = fh * .3, ex = px + Math.cos(a) * r, ey = py + Math.sin(a) * r * .5 + fh * .1; g.beginPath(); g.moveTo(px - fh * .02, py); g.quadraticCurveTo(px + Math.cos(a) * r * .6, py + Math.sin(a) * r * .85, ex, ey); g.quadraticCurveTo(px + Math.cos(a) * r * .5, py + Math.sin(a) * r * .5, px - fh * .02, py); g.fill(); }
  }
  g.fillStyle = lin(g, cy, by, [[0, C.court[0]], [1, C.court[1]]]); g.fillRect(0, cy, W, by - cy + 1);
  // the hall's wall, cut by the arcade; the bay over the seat stays closed
  const holes = []; for (let i = n0; dx + i * B < W + B; i++) holes.push(dx + i * B);
  const aw = B * .82, seatC = daisR / 2 - (wide ? 0 : fh * .02), sw = daisR * .8;
  g.beginPath(); g.rect(-2, -2, W + 4, by + 2); holes.forEach((x) => arch(g, x, aw, by + 3, top)); g.fillStyle = lin(g, 0, by, [[0, C.face[0]], [.6, C.face[1]], [1, C.face[2]]]); g.fill('evenodd');
  g.save(); g.beginPath(); g.rect(-2, -2, W + 4, by + 2); holes.forEach((x) => arch(g, x, aw, by + 3, top)); g.clip('evenodd');
  const s0 = fh * .3; g.strokeStyle = C.line; g.lineWidth = Math.max(.6, fh * .0045); g.globalAlpha = .34; // a carved star field
  g.beginPath(); for (let y = top - fh * .52, j = 0; y > -s0; y -= s0 * .72, j++) for (let x = (j % 2) * s0 / 2 - s0; x < W + s0; x += s0) star8(g, x, y, s0 * .34); g.stroke(); g.globalAlpha = 1;
  g.fillStyle = 'rgba(8,4,14,.35)'; g.fillRect(0, top - fh * .4, W, fh * .3); g.fillStyle = C.gilt; g.fillRect(0, top - fh * .41, W, Math.max(1, fh * .01)); g.fillRect(0, top - fh * .1, W, Math.max(1, fh * .01));
  g.strokeStyle = C.gilt; g.lineWidth = Math.max(.7, fh * .007); g.beginPath(); for (let x = fh * .12; x < W + fh; x += fh * .24) { star8(g, x, top - fh * .25, fh * .085); g.moveTo(x + fh * .035, top - fh * .25); g.arc(x, top - fh * .25, fh * .035, 0, TAU); } g.stroke();
  holes.forEach((x) => { for (const k of [-1, 1]) { const cx = x + k * B / 2; g.fillStyle = lin(g, top, by, [[0, 'rgba(255,220,190,.05)'], [1, 'rgba(0,0,0,.25)']]); g.fillRect(cx - B * .05, top + fh * .5, B * .1, by); g.fillStyle = C.gilt; g.fillRect(cx - B * .085, top + fh * .48, B * .17, fh * .03); g.fillRect(cx - B * .085, by - fh * .05, B * .17, fh * .02); } });
  g.restore();
  g.strokeStyle = C.gilt; g.lineWidth = Math.max(1, fh * .012); holes.forEach((x) => { g.beginPath(); arch(g, x, aw * 1.07, by, top - fh * .035); g.stroke(); });
  // the closed bay: a deep niche behind the seat, its back carved with stars
  g.beginPath(); arch(g, seatC, sw, by, top - fh * .02, 7); g.fillStyle = lin(g, top, by, [[0, C.niche[0]], [1, C.niche[1]]]); g.fill(); g.strokeStyle = C.gilt; g.stroke();
  g.save(); g.beginPath(); arch(g, seatC, sw, by, top - fh * .02, 7); g.clip();
  g.strokeStyle = C.gilt; g.globalAlpha = night ? .35 : .4; g.lineWidth = Math.max(.6, fh * .005); g.beginPath(); for (let j = 0, y = by - fh * .14; y > top; y -= fh * .21, j++) for (let x = seatC - sw - (j % 2) * fh * .12; x < seatC + sw; x += fh * .24) star8(g, x, y, fh * .08); g.stroke(); g.globalAlpha = 1; g.restore();
  // the door's two leaves, folded back, on the arch at the end of the hall
  for (const k of [-1, 1]) { const x = dx + k * aw / 2; g.fillStyle = night ? '#1a0f16' : '#4a2c2c'; g.beginPath(); g.moveTo(x, by - fh * 1.36); g.lineTo(x - k * aw * .13, by - fh * 1.28); g.lineTo(x - k * aw * .13, by + fh * .03); g.lineTo(x, by); g.fill(); g.strokeStyle = C.gilt; g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 4; i++) star8(g, x - k * aw * .065, by - fh * (.2 + i * .3), fh * .035); g.stroke(); }
  // the floor: tiles in perspective, light lying under the arches
  g.fillStyle = lin(g, by, H, [[0, C.floor[0]], [.45, C.floor[1]], [1, C.floor[2]]]); g.fillRect(0, by, W, H - by);
  g.strokeStyle = night ? 'rgba(190,150,230,.07)' : 'rgba(255,226,200,.14)'; g.lineWidth = 1; g.beginPath(); for (let i = -30; i < 60; i++) { const x = dx + i * fh * .3; g.moveTo(x, by); g.lineTo(dx + (x - dx) * 2.6, H); } for (let y = by + fh * .06, k = fh * .06; y < H; y += k *= 1.35) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  if (!night) { g.save(); g.globalCompositeOperation = 'lighter'; holes.forEach((x) => { g.fillStyle = lin(g, by, gy + fh * .55, [[0, 'rgba(255,206,160,.34)'], [1, 'rgba(255,196,160,0)']]); g.beginPath(); g.moveTo(x - aw * .46, by); g.lineTo(x + aw * .46, by); g.lineTo(x + aw * .1, gy + fh * .55); g.lineTo(x - aw * 1.3, gy + fh * .55); g.fill(); }); g.restore(); }
  // the runner from the door to the seat
  const ry = gy - fh * .1, rh = fh * .3; g.fillStyle = C.rug; g.beginPath(); g.moveTo(daisR - fh * .1, ry); g.lineTo(dx + fh * .32, ry); g.lineTo(dx + fh * .5, ry + rh); g.lineTo(daisR - fh * .1, ry + rh); g.fill();
  g.strokeStyle = C.gilt; g.lineWidth = Math.max(1, fh * .008); for (const k of [.12, .88]) { g.beginPath(); g.moveTo(daisR, ry + rh * k); g.lineTo(dx + fh * (.32 + .18 * k), ry + rh * k); g.stroke(); }
  g.globalAlpha = .6; g.save(); g.translate(0, ry + rh / 2); g.scale(1, .4); g.beginPath(); for (let x = daisR + fh * .2; x < dx + fh * .3; x += fh * .3) star8(g, x, 0, fh * .14); g.stroke(); g.restore(); g.globalAlpha = 1;
  // the raised seat: a low platform, its edge, bolsters against the wall
  const fy = gy + fh * .08; g.fillStyle = lin(g, by, fy, [[0, C.dais[1]], [1, C.dais[0]]]); g.fillRect(-2, by - fh * .02, daisR + 2, fy - by + fh * .02);
  g.fillStyle = lin(g, fy, fy + fh * .15, [[0, C.dais[1]], [1, '#0d0812']]); g.fillRect(-2, fy, daisR + 2, fh * .15); g.fillStyle = C.gilt; g.fillRect(-2, fy, daisR + 2, Math.max(1.5, fh * .012));
  g.strokeStyle = C.gilt; g.globalAlpha = .55; g.lineWidth = 1; g.beginPath(); for (let x = fh * .1; x < daisR; x += fh * .2) star8(g, x, fy + fh * .08, fh * .04); g.stroke(); g.globalAlpha = 1;
  for (let i = 0, bw = daisR / Math.round(daisR / (fh * .5)); i * bw < daisR - 2; i++) { const x = i * bw + fh * .02; g.fillStyle = [night ? '#2c1a30' : '#5e3654', night ? '#1f2038' : '#3a4468'][i % 2]; g.beginPath(); g.roundRect(x, by - fh * .17, bw - fh * .04, fh * .17, fh * .06); g.fill(); g.strokeStyle = C.gilt; g.globalAlpha = .4; g.stroke(); g.globalAlpha = 1; }
  // «مصلّاه»: the prayer mat, with a border
  const mx = m.mat, y0 = m.sy - fh * .1, y1 = m.sy + fh * .1, w = fh * .4; g.fillStyle = night ? '#6e5a48' : '#d8bd92'; g.beginPath(); g.moveTo(mx - w * .9, y0); g.lineTo(mx + w * .9, y0); g.lineTo(mx + w, y1); g.lineTo(mx - w, y1); g.fill();
  g.strokeStyle = night ? '#3d2436' : '#7d3350'; g.lineWidth = Math.max(1, fh * .012); g.beginPath(); g.moveTo(mx - w * .8, y0 + fh * .025); g.lineTo(mx + w * .8, y0 + fh * .025); g.lineTo(mx + w * .88, y1 - fh * .025); g.lineTo(mx - w * .88, y1 - fh * .025); g.closePath(); g.stroke();
  // the ceiling falls into shade
  g.fillStyle = lin(g, 0, top - fh * .3, [[0, 'rgba(6,4,11,.82)'], [1, 'rgba(6,4,11,0)']]); g.fillRect(0, 0, W, Math.max(0, top - fh * .3));
  return cv;
}
const MEN = ['#4a3350', '#33405f', '#5a3a36', '#33504f', '#553b5c', '#2f3854'].map((robe, i) => ({ robe, inner: ['#8d7c74', '#7f7486', '#94806a'][i % 3], tc: ['#cfc3b4', '#b9a98f', '#d9d2c6', '#a8a0b4'][i % 4] }));
const HOST = { robe: '#6b4526', inner: '#cdb691', tc: '#efe6d2', sash: '#c9a54e' }, SON = { robe: '#3d3560', inner: '#8c83ad', tc: '#c79fe6', sash: '#201833' };
const dim = (M, robe, tc, a, b) => ({ ...M, robe: rgb(mixc(hexc(M.robe), robe, a)), tc: rgb(mixc(hexc(M.tc), tc, b)) });
// the sitting in Qum: a plastered office room, its niches full of rolled registers (the land tax was his charge), warm lamplight
function paintQum(m) {
  const { W, H, fh, gy, wide, qx } = m, [cv, g] = sheet(m), R = rng(278), by = gy - fh * .3, top = by - fh * 1.75;
  g.fillStyle = lin(g, 0, by, [[0, '#1b1016'], [.45, '#5a3a2e'], [1, '#8d6245']]); g.fillRect(0, 0, W, by);
  for (let i = 0; i < 120; i++) { g.fillStyle = R() > .5 ? 'rgba(40,16,16,.05)' : 'rgba(255,214,160,.022)'; g.beginPath(); g.ellipse(R() * W, R() * by, fh * (.1 + R() * .4), fh * (.05 + R() * .2), R() * 3, 0, TAU); g.fill(); }
  const st = fh * 1.16, a0 = qx - Math.ceil(qx / st) * st;
  for (let x = a0; x < W + st; x += st) {
    const mid = Math.abs(x - qx) < 2; g.beginPath(); arch(g, x, fh * .86, mid ? by - fh * .02 : by - fh * .5, top); g.fillStyle = lin(g, top, by, [[0, '#241219'], [1, '#4a2a26']]); g.fill(); g.strokeStyle = 'rgba(238,190,130,.35)'; g.lineWidth = Math.max(1, fh * .014); g.stroke();
    if (mid) continue;
    for (const sh of [by - fh * .52, by - fh * .82]) { g.fillStyle = '#6e4630'; g.fillRect(x - fh * .42, sh, fh * .84, fh * .03); for (let k = 0; k < 9; k++) if (R() > .15) { const rx = x - fh * .36 + k * fh * .09, rr = fh * (.034 + R() * .012); g.fillStyle = ['#d9bf93', '#b9946a', '#e2cfab', '#8f5a48'][(R() * 4) | 0]; g.beginPath(); g.arc(rx, sh - rr, rr, 0, TAU); g.fill(); g.strokeStyle = 'rgba(60,28,20,.6)'; g.lineWidth = 1; g.beginPath(); g.arc(rx, sh - rr, rr * .45, 0, TAU); g.stroke(); } }
  }
  g.fillStyle = lin(g, by, H, [[0, '#7a4f38'], [.4, '#4a2c28'], [1, '#160b12']]); g.fillRect(0, by, W, H - by);
  g.fillStyle = '#7c3a34'; g.beginPath(); g.moveTo(qx - fh * 1.5, by + fh * .06); g.lineTo(qx + fh * 2.1, by + fh * .06); g.lineTo(qx + fh * 2.7, gy + fh * .55); g.lineTo(qx - fh * 2, gy + fh * .55); g.fill();
  g.strokeStyle = 'rgba(240,200,140,.5)'; g.lineWidth = Math.max(1, fh * .01); g.beginPath(); g.moveTo(qx - fh * 1.44, by + fh * .1); g.lineTo(qx + fh * 2.04, by + fh * .1); g.lineTo(qx + fh * 2.56, gy + fh * .5); g.lineTo(qx - fh * 1.88, gy + fh * .5); g.closePath(); g.stroke();
  const at = (ox, dy, k, turn, i) => seat(g, qx + ox * fh, gy + dy * fh, fh * k, turn, { ...MEN[i], rim: ['rgba(255,190,120,.6)', ox > 0 ? -.014 : .014] });
  at(-.72, -.13, .93, .6, 1); at(.78, -.13, .93, -.6, 3); at(1.42, -.1, .94, -.8, 0); if (wide) { at(2.02, -.06, .95, -.9, 2); at(-1.3, -.08, .95, .8, 4); }
  g.fillStyle = '#5a2f42'; g.beginPath(); g.ellipse(qx, gy, fh * .42, fh * .07, 0, 0, TAU); g.fill();
  seat(g, qx, gy - fh * .03, fh, 0, { ...SON, rim: ['rgba(255,200,130,.7)', .012] });
  g.fillStyle = '#3a1f1a'; g.fillRect(qx - fh * .26, gy + fh * .06, fh * .52, fh * .035); g.fillRect(qx - fh * .22, gy + fh * .09, fh * .035, fh * .1); g.fillRect(qx + fh * .185, gy + fh * .09, fh * .035, fh * .1);
  g.fillStyle = '#ecdcb6'; g.beginPath(); g.moveTo(qx - fh * .17, gy + fh * .06); g.lineTo(qx - fh * .14, gy + fh * .01); g.lineTo(qx + fh * .14, gy + fh * .01); g.lineTo(qx + fh * .17, gy + fh * .06); g.fill();
  (wide ? [[-1.5, .52, 1.06], [-.75, .62, 1.08], [.72, .62, 1.08], [1.5, .55, 1.06], [2.25, .5, 1.05]] : [[-.95, .46, 1], [.82, .5, 1.02], [1.7, .44, 1]]).forEach(([ox, dy, k], i) => seat(g, qx + ox * fh, gy + dy * fh, fh * k, 0, { ...dim(MEN[(i * 2 + 1) % 6], [18, 9, 16], [70, 44, 40], .62, .5), rim: ['rgba(255,180,110,.55)', ox > 0 ? -.012 : .012], back: true }));
  m.qlamp = [qx, top + fh * .62]; g.strokeStyle = '#1c0f12'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(qx, 0); g.lineTo(...m.qlamp); g.stroke();
  return cv;
}
const lampGlass = (g, x, y, s) => { g.fillStyle = 'rgba(255,214,150,.95)'; g.beginPath(); blob(g, [[x - s * .5, y - s * .7], [x - s * .25, y - s * .3], [x - s * .6, y + s * .2], [x - s * .2, y + s * .7], [x + s * .2, y + s * .7], [x + s * .6, y + s * .2], [x + s * .25, y - s * .3], [x + s * .5, y - s * .7]]); g.fill(); g.strokeStyle = 'rgba(120,70,40,.8)'; g.lineWidth = 1; g.stroke(); };
const R0 = rng(260), MOTES = Array.from({ length: 34 }, () => ({ u: R0(), v: R0(), ph: R0() * TAU, s: .5 + R0() }));

S.wazir = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 640;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#08060d'; g.fillRect(0, 0, W, Hc);
    // a still page lets the stage grow with its stacked captions: the picture keeps one screen at the stage's foot
    const H = Math.min(Hc, innerHeight), oy = Hc - H; g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      const fh = wide ? Math.min(H * .235, W * .142) : Math.min(H * .135, W * .29), gy = H * (wide ? .8 : .835), side = W * (wide ? .125 : .17), mat = side + fh * .78, daisR = mat + fh * .46, dx = wide ? W * .575 : W * .87;
      const B = (dx - daisR) / ((wide ? 2 : 1) + .5), m = { W, H, fh, gy, wide, q: Math.min(d, 1.5), by: gy - fh * .34, side, mat, daisR, dx, B, n0: wide ? -2 : -1, sy: gy - fh * .07, qx: wide ? W * .29 : W * .42, metA: dx - fh * .5, metH: dx - fh * 1.2 };
      st.m = m; st.day = paintHall(m, 0); st.nite = paintHall(m, 1); st.qum = paintQum(m); st.tmp = sheet(m); st.key = key;
    }
    const m = st.m, { fh, gy, by, side, mat, daisR, dx, B, sy } = m;
    const first = p < .2, close = p > .9, tab = first || close, N = ease.io(seg(p, .752, .788)) * (1 - smooth(seg(p, .927, .96))), qIn = seg(p, .081, .11), qOut = seg(p, .29, .325), qum = first ? qIn : 1 - qOut; // tab: the morning picture under the title, which comes back whole for the close
    const flick = reduced ? 1 : .88 + .12 * Math.sin(T * 8.3) * Math.sin(T * 5.1), RIM = ['rgba(255,206,170,.75)', .014], RIML = [RIM[0], -.014];
    const shade = (x, y, k = 1, a = .36) => { g.fillStyle = `rgba(10,5,16,${a})`; g.beginPath(); g.ellipse(x - fh * .06, y + 1, fh * .26 * k, fh * .04 * k, 0, 0, TAU); g.fill(); };
    const at = (x) => L(gy, sy, smooth(seg(-x, -daisR - fh * .1, -daisR + fh * .1))); // up onto the platform
    const holy = (o) => window.Holy && Holy.draw(g, { who: 'askari', h: fh, t: T, amb: .86, glow: .35, ...o });
    const go = (a, b, x0, x1) => { const k = seg(p, a, b), x = L(x0, x1, smooth(k)); return { x, walk: Math.min(1, 6 * Math.min(k, 1 - k)), ph: x / fh * 7 }; };

    if (qum < 1) {
      // ----- the hall by morning -----
      if (N < 1) {
        g.drawImage(st.day, 0, 0, W, H);
        g.save(); g.globalAlpha = first ? 1 - seg(p, .07, .083) : close ? seg(p, .945, .965) : 1 - seg(p, .752, .768); // the people go before the picture behind them changes
        const drawSon = () => { const x = (side + mat) / 2, y = by + fh * .07; shade(x, y); man(g, x, y, fh * .94, 1, { ...SON, rim: RIML }); }; // «قائماً على رأس أبي»
        const drawHost = () => {
          if (tab) { shade(side, sy, 1.2); return seat(g, side, sy, fh * .98, .9, { ...HOST, rim: RIML }); }
          const home = p > .51, w = home ? go(.522, .572, m.metH, side) : go(.457, .494, mat, m.metH), y = at(w.x);
          const k = home ? 1 - seg(p, .576, .59) + seg(p, .696, .708) : seg(p, .443, .457), left = home && w.walk > 0;
          shade(w.x, y, 1.1); rise(g, w.x, y, fh * .98, left ? -1 : 1, k, { ...HOST, walk: w.walk, ph: w.ph, rim: left ? RIM : RIML });
        };
        const drawHim = () => {
          if (tab) { shade(mat, sy, 1.2); return holy({ pose: 'sit', x: mat, y: sy }); }
          if (p < .414) return;
          const w = p > .51 ? go(.526, .574, m.metA, mat) : go(.414, .494, dx + fh * .3, m.metA), sat = seg(p, .574, .588) * (1 - seg(p, .694, .706)), away = seg(p, .708, .752);
          let x = w.x, y = at(x), a = seg(p, .414, .422), walking = w.walk;
          if (away > 0) { x = L(mat, dx + fh * .3, smooth(away)); y = L(at(x), by + fh * .09, smooth(seg(away, 0, .3))); a = 1 - seg(p, .745, .752); walking = away < 1 ? 1 : 0; }
          shade(x, y, 1.1, .36 * a);
          if (sat < 1) { // sitting down, the standing figure sinks to a seated head's height (.6) behind the line of the mat, then the seated one takes over
            g.save(); g.beginPath(); g.rect(0, 0, W, y + fh * (sat > 0 ? .005 : .1)); g.clip();
            holy({ pose: walking > .05 ? 'walk' : 'stand', phase: x / fh * 1.15, x, y: y + fh * .4 * smooth(sat), alpha: a }); g.restore();
          }
          if (sat > .8) holy({ pose: 'sit', x, y, alpha: seg(sat, .8, 1) * a });
        };
        const nB = wide ? 5 : 3, x0 = daisR + fh * .26, span = dx - fh * .28 - x0, lines = seg(p, .636, .672), lead = seg(p, .712, .752), leaving = p > .706;
        const line = (y, h, off, dark) => { for (let i = 0; i < nB; i++) {
          const u = seg(lines, i * .09, i * .09 + .6); if (u <= 0) continue;
          const x = L(dx + fh * .5, x0 + span * (i + off) / (nB - 1), smooth(u)), M0 = MEN[(i * 2 + (dark ? 1 : 0)) % 6];
          g.save(); g.globalAlpha *= seg(u, 0, .12); shade(x, y); man(g, x, y, h, u < 1 || dark ? -1 : 1, { ...(dark ? dim(M0, [16, 10, 22], [80, 62, 92], .55, .45) : M0), walk: u < 1 ? 1 : 0, ph: x / fh * 7, rim: dark ? ['rgba(255,196,160,.5)', .012] : RIM }); g.restore();
        } };
        drawSon();
        if (!tab) {
          // «خلف السماطين»: who walks along the arches comes before the rear line is drawn, a chamberlain ahead of him
          if (lead > 0) { const x = L(mat + fh * .62, dx + fh * .55, smooth(lead)); g.save(); g.globalAlpha = seg(p, .712, .718) * (1 - seg(p, .742, .75)); man(g, x, by + fh * .08, fh * .95, 1, { ...MEN[3], walk: 1, ph: x / fh * 7, rim: RIM }); g.restore(); }
          if (leaving) drawHim();
          line(gy - fh * .06, fh * .97, 0, false);
          for (const [a, b] of [[.316, .4], [.612, .668]]) { // the chamberlain with the news: in from the door, a bow, and back to it
            const s = b - a, k1 = seg(p, a, a + s * .24), k2 = seg(p, a + s * .74, b), al = seg(p, a, a + s * .08) * (1 - seg(p, b - s * .08, b)); if (al <= 0) continue;
            const x = L(L(dx + fh * .3, dx - fh * .55, smooth(k1)), dx + fh * .3, smooth(k2)), mv = (k1 > 0 && k1 < 1) || (k2 > 0 && k2 < 1) ? 1 : 0;
            g.save(); g.globalAlpha = al; shade(x, gy); man(g, x, gy, fh * .96, k2 > 0 ? 1 : -1, { ...MEN[1], sash: '#c9a54e', walk: mv, ph: x / fh * 7, bow: .55 * smooth(seg(p, a + s * .24, a + s * .34)) * (1 - smooth(seg(p, a + s * .6, a + s * .72))), rim: RIML }); g.restore();
          }
        }
        drawHost(); if (tab || !leaving) drawHim();
        if (!tab) line(gy + fh * .52, fh, .5, true);
        // the people of the public sitting, near us, their backs to us
        for (let i = 0; i < (wide ? 6 : 2); i++) seat(g, W * (wide ? .03 + i * .115 : .06 + i * .82), H + fh * (wide ? .1 : -.14) + (i % 2) * fh * .05, fh * (wide ? 1.12 : 1), 0, { ...dim(MEN[(i * 5 + 2) % 6], [12, 8, 18], [48, 36, 62], .74, .66), rim: ['rgba(255,190,160,.34)', .01], back: true });
        g.restore();
        // the morning in the arches: light falling in, motes in it
        g.save(); g.globalCompositeOperation = 'lighter';
        for (let i = m.n0; i <= 0; i++) { const x = dx + i * B, w = B * .36, q = g.createLinearGradient(x, gy - fh * 1.8, x - fh * .9, gy + fh * .4); q.addColorStop(0, 'rgba(255,214,176,0)'); q.addColorStop(.5, 'rgba(255,214,176,.13)'); q.addColorStop(1, 'rgba(255,204,170,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x - w, gy - fh * 1.7); g.lineTo(x + w, gy - fh * 1.5); g.lineTo(x - fh * .35, gy + fh * .4); g.lineTo(x - fh * 1.35, gy + fh * .4); g.fill(); }
        for (const q of MOTES) glow(g, L(daisR - fh * .4, dx + fh * .2, (q.u + T * .006) % 1), gy - fh * (.1 + q.v * 1.4) + Math.sin(T * .4 + q.ph) * fh * .05, fh * .022 * q.s, '255,226,196', .5 + .3 * Math.sin(T + q.ph));
        g.restore();
        const say = (a, b, c, e) => (reduced ? 0 : seg(p, a, b) * (1 - seg(p, c, e))), fs = Math.max(15, Math.min(23, fh * .115)); // cut from the caption
        label(g, 'ائذنوا له', mat, sy - fh * (window.EN?.on ? 1.34 : .82), fs * 1.2, say(.37, .378, .398, .408));
      }
      // ----- the same hall at night; the mat between the two is empty -----
      if (N > 0) {
        g.save(); g.globalAlpha = N; g.drawImage(st.nite, 0, 0, W, H); g.restore();
        const lx = side + fh * .39, ly = by - fh * .02, sx = mat + fh * (wide ? .98 : .92), y2 = gy + fh * .04;
        g.save(); g.globalCompositeOperation = 'lighter'; glow(g, lx, ly - fh * .72, fh * 1.7, '255,150,74', .5 * N * flick); g.translate(lx, gy); g.scale(1, .28); glow(g, 0, 0, fh * 1.7, '255,150,80', .5 * N * flick); g.restore();
        g.save(); g.globalAlpha = N; g.strokeStyle = '#b98a4a'; g.lineWidth = Math.max(1.5, fh * .018); g.beginPath(); g.moveTo(lx, ly + fh * .1); g.lineTo(lx, ly - fh * .68); g.moveTo(lx - fh * .09, ly + fh * .11); g.lineTo(lx + fh * .09, ly + fh * .11); g.stroke(); g.fillStyle = '#c99a55'; g.beginPath(); g.ellipse(lx, ly - fh * .68, fh * .075, fh * .025, 0, 0, TAU); g.fill();
        const f = fh * .11 * (reduced ? 1 : .9 + .16 * Math.sin(T * 10)); g.fillStyle = 'rgba(255,214,140,.97)'; g.beginPath(); g.moveTo(lx - fh * .024, ly - fh * .69); g.quadraticCurveTo(lx - fh * .03, ly - fh * .72, lx + Math.sin(T * 6) * fh * .006, ly - fh * .69 - f); g.quadraticCurveTo(lx + fh * .03, ly - fh * .72, lx + fh * .024, ly - fh * .69); g.fill(); g.restore();
        g.save(); g.globalAlpha = seg(p, .772, .79) * (1 - seg(p, .922, .938));
        shade(side, sy, 1.2, .5); seat(g, side, sy, fh * .98, .5, { ...HOST, robe: '#4c301e', inner: '#a88d64', tc: '#e2d3b4', rim: ['rgba(255,176,96,.8)', .016] });
        g.fillStyle = '#d9c294'; for (const [ox, w] of [[-.1, .1], [.06, .12]]) { g.beginPath(); g.moveTo(side + fh * (ox - w), sy + fh * .115); g.lineTo(side + fh * (ox - w * .8), sy + fh * .06); g.lineTo(side + fh * (ox + w), sy + fh * .055); g.lineTo(side + fh * (ox + w * .9), sy + fh * .11); g.fill(); } // the papers he looked into at night
        shade(sx, y2, 1.2, .5); seat(g, sx, y2, fh * .96, -.8, { ...SON, robe: '#2b2448', inner: '#5f567f', tc: '#b48bd6', rim: ['rgba(255,176,96,.8)', -.016] });
        g.restore();
      }
    }
    // ----- the sitting in Qum lies over the hall: it fades in, and his words clear it from where he sits -----
    if (qum > 0) {
      let src = st.qum;
      if (!first && qOut > 0) {
        const [tc, tg] = st.tmp, r = ease.io(qOut) * Math.hypot(W, H) * 1.5 + 1, q = tg.createRadialGradient(m.qx, gy - fh * .5, 0, m.qx, gy - fh * .5, r); q.addColorStop(0, '#000'); q.addColorStop(.55, '#000'); q.addColorStop(1, 'rgba(0,0,0,0)');
        tg.globalCompositeOperation = 'copy'; tg.drawImage(st.qum, 0, 0, W, H); tg.globalCompositeOperation = 'destination-out'; tg.fillStyle = q; tg.fillRect(0, 0, W, H); src = tc;
      }
      const a = first ? smooth(qum) : 1, [qx, qy] = m.qlamp;
      g.save(); g.globalAlpha = a; g.drawImage(src, 0, 0, W, H); g.globalAlpha = first ? a : 1 - seg(qOut, 0, .3); g.globalCompositeOperation = 'lighter'; glow(g, qx, qy, fh * 1.9, '255,170,90', .5 * flick); glow(g, qx, qy, fh * .4, '255,220,160', .8 * flick); g.globalCompositeOperation = 'source-over'; lampGlass(g, qx, qy, fh * .13); g.restore();
    }
    // grain and a vignette
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
    const vx = W * (wide ? .32 : .5), q = g.createRadialGradient(vx, gy - fh * .8, Math.min(W, H) * .4, vx, gy - fh * .8, Math.hypot(W, H) * .72);
    q.addColorStop(0, 'rgba(8,6,13,0)'); q.addColorStop(1, 'rgba(8,6,13,.62)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
  },
};
})();
