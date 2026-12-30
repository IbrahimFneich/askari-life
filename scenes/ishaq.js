(() => {
// كتابه إلى إسحاق بن إسماعيل: a scene of words (HTML, .ih-w); the canvas is the quiet picture behind each passage.
//   -.05–.175  the room at night: he writes at a low desk, a line of the sheet for each stretch of scroll; the moon crosses
//   .175–.355  the sheet itself in the lamplight; the five ends warm five of its lines, one by one
//   .355–.5    along a blind town wall in the dark to its one gate; the leaves part on «وهل تُدخل قريةٌ إلّا من بابها» (.437)
//   .5–.597    hard rock; a hairline of light runs through it on «لتصدّعت» (.536); the rock stays whole
//   .597–.647  the sheet again at first light: folded and sealed (no caption)
//   .647–1     the road at first light: a rider goes out with it and is gone before .706, before anyone is named; the light grows
// al-'Askari only by Holy.draw. al-Dihqan, al-'Amri and Ibrahim b. 'Abda are named in the captions and never drawn.
// Invented (art): the room, window, moon, desk, lamp, pen and ink; the fold and the seal; the town, its gate and lamp; the rock and
// its line of light; the rider, his mule, the hour, the road and all that stands on the horizon.
const mixc = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
const rgb = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const many = (n, f) => Array.from({ length: n }, f);
const sheet = (w, h, q) => { const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(w * q)); cv.height = Math.max(1, Math.ceil(h * q)); const g = cv.getContext('2d'); g.scale(q, q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, x0, y0, x1, y1, st) => { const q = g.createLinearGradient(x0, y0, x1, y1); st.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const arch = (g, x, w, y0, ys, ya) => { g.moveTo(x - w, y0); g.lineTo(x - w, ys); g.quadraticCurveTo(x - w * .92, ya + (ys - ya) * .3, x, ya); g.quadraticCurveTo(x + w * .92, ya + (ys - ya) * .3, x + w, ys); g.lineTo(x + w, y0); g.closePath(); };
const quad = (g, ...P) => { g.beginPath(); P.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); };
const grain = (g, w, h, a, op = 'overlay') => { g.save(); g.globalCompositeOperation = op; g.globalAlpha = a; g.fillStyle = g.createPattern(grainTile(), 'repeat'); g.fillRect(0, 0, w, h); g.restore(); };
const stains = (g, R, w, h, u, n) => { for (let i = 0; i < n; i++) { g.fillStyle = R() > .5 ? 'rgba(0,0,0,.03)' : 'rgba(255,222,190,.02)'; g.beginPath(); g.ellipse(R() * w, R() * h, u * (.05 + R() * .3), u * (.03 + R() * .14), R() * 3, 0, TAU); g.fill(); } };
const glows = {};
function glow(g, x, y, r, c, a) { // additive soft light
  if (r <= 0 || a <= 0) return;
  let cv = glows[c];
  if (!cv) { cv = glows[c] = document.createElement('canvas'); cv.width = cv.height = 128; const k = cv.getContext('2d'), q = k.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.25, `rgba(${c},.42)`); q.addColorStop(.6, `rgba(${c},.1)`); q.addColorStop(1, `rgba(${c},0)`); k.fillStyle = q; k.fillRect(0, 0, 128, 128); }
  g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha *= Math.min(1, a); g.drawImage(cv, x - r, y - r, r * 2, r * 2); g.restore();
}
function label(g, txt, x, y, size, a, col = '243,217,143') {
  if (a <= .01) return;
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), tx = enFit(g, s, x);
  g.save(); g.translate(tx, y - size * .3); g.scale(g.measureText(s).width / 2 + size * 1.5, size * 1.4); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, `rgba(14,9,24,${.46 * a})`); q.addColorStop(.6, `rgba(14,9,24,${.26 * a})`); q.addColorStop(1, 'rgba(14,9,24,0)'); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore();
  g.fillStyle = `rgba(0,0,0,${.65 * a})`; g.fillText(s, tx + 1, y + 1.5); g.fillStyle = `rgba(${col},${a})`; g.fillText(s, tx, y);
}
function flame(g, x, y, s, T) {
  const f = reduced ? 1 : .92 + .1 * Math.sin(T * 9) * Math.sin(T * 5.3), w = Math.sin(T * 5) * s * .06;
  g.fillStyle = '#ffdf9e'; g.beginPath(); g.moveTo(x - s * .16, y); g.quadraticCurveTo(x - s * .22, y - s * .35, x + w, y - s * f); g.quadraticCurveTo(x + s * .22, y - s * .35, x + s * .16, y); g.closePath(); g.fill();
  glow(g, x, y - s * .4, s * 1.3, '255,214,140', .9 * f);
}
function palm(g, x, y, h, c, T = 0) {
  g.strokeStyle = g.fillStyle = c; g.lineWidth = h * .045; g.beginPath(); g.moveTo(x + h * .05, y); g.quadraticCurveTo(x + h * .06, y - h * .5, x, y - h); g.stroke();
  for (let i = 0; i < 11; i++) { const a = Math.PI * (1.0 + i * .1) + Math.sin(T * .6 + i) * .012, r = h * (.42 + .06 * Math.sin(i * 2.3)), X = Math.cos(a) * r, Y = Math.sin(a) * r; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(x + X * .6, y - h + Y * .8 - h * .05, x + X, y - h + Y * .5 + h * .16); g.quadraticCurveTo(x + X * .5, y - h + Y * .42, x, y - h); g.fill(); }
}
function nearPalm(g, x, y, h, c, T) { // near enough to see the leaflets
  g.strokeStyle = c; g.lineWidth = h * .036; g.beginPath(); g.moveTo(x + h * .05, y); g.quadraticCurveTo(x + h * .06, y - h * .5, x, y - h); g.stroke();
  for (let i = 0; i < 15; i++) {
    const a = Math.PI * (.93 + i * .081) + Math.sin(T * .5 + i) * .012, r = h * (.4 + .07 * Math.sin(i * 2.3)), ex = x + Math.cos(a) * r, ey = y - h + Math.sin(a) * r * .55 + h * .17, mx = x + Math.cos(a) * r * .55, my = y - h + Math.sin(a) * r * .95 - h * .02;
    g.lineWidth = h * .007; g.beginPath(); g.moveTo(x, y - h); g.quadraticCurveTo(mx, my, ex, ey); g.stroke(); g.lineWidth = h * .0055; g.beginPath();
    for (let k = .14; k <= 1; k += .035) { const q = 1 - k, X = q * q * x + 2 * q * k * mx + k * k * ex, Y = q * q * (y - h) + 2 * q * k * my + k * k * ey, tx = 2 * q * (mx - x) + 2 * k * (ex - mx), ty = 2 * q * (my - y + h) + 2 * k * (ey - my), n = Math.hypot(tx, ty) || 1, l = h * .085 * Math.sin(Math.PI * (.12 + k * .8)); for (const s of [-1, 1]) { g.moveTo(X, Y); g.lineTo(X + (tx / n * .75 - ty / n * s * .6) * l, Y + (ty / n * .75 + tx / n * s * .6) * l + l * .3); } }
    g.stroke();
  }
}
const F = { mixc, rgb, glow, label, flame, palm, arch };

const R0 = rng(1088), STARS = many(170, () => [R0(), R0(), .4 + R0() * .9, R0() * TAU]);
const stars = (g, W, h, T, a) => { if (a > .01) for (const [u, v, r, ph] of STARS) { g.fillStyle = `rgba(236,228,252,${((.45 + .3 * Math.sin(T * 1.1 + ph)) * a).toFixed(3)})`; g.beginPath(); g.arc(u * W, v * h, r, 0, TAU); g.fill(); } };
// ink that is no letter: words as low strokes on a line; k of the line is written, from x0 toward x1
const INK = many(14, () => many(9, () => [.5 + R0() * .9, R0(), R0()]));
function inkLine(g, i, x0, x1, y, s, k) {
  const W = INK[i % 14], sum = W.reduce((a, w) => a + w[0] + .28, 0), dir = Math.sign(x1 - x0), len = Math.abs(x1 - x0); let at = 0;
  g.beginPath();
  for (const [w, a, b] of W) {
    const p0 = at / sum, p1 = (at + w) / sum; at += w + .28; if (p0 >= k) break;
    const e = Math.min(p1, k), X = (f) => x0 + dir * len * f; g.moveTo(X(p0), y - s * a * .5);
    const n = 2 + (b * 2.9 | 0); for (let j = 0; j < n; j++) { const u = (z) => X(mix(p0, e, (j + z) / n)), up = s * (.35 + 1.5 * Math.abs(Math.sin(a * 41 + j * 7.3 + b * 19)) ** 2); g.bezierCurveTo(u(.25), y - up, u(.45), y - up * .5, u(.6), y + s * .25); g.quadraticCurveTo(u(.8), y + s * .3, u(1), y - s * .1); }
  }
  g.stroke();
}

// ---------- 1: الحجرة ----------
function paintRoom(m) {
  const { W, H, u, x, y, q } = m, [cv, g] = sheet(W, H, q), R = rng(484), by = y - u * .3;
  g.fillStyle = lin(g, 0, 0, 0, by, [[0, '#120c1c'], [.5, '#2b1d33'], [1, '#4a3142']]); g.fillRect(0, 0, W, by); stains(g, R, W, by, u, 130);
  // a broad shallow niche behind him, and shelf niches along the wall
  const nich = (cx, w, y0, top) => {
    g.fillStyle = lin(g, cx - w, 0, cx + w, 0, [[0, 'rgba(8,4,14,.72)'], [.35, 'rgba(18,10,26,.5)'], [1, 'rgba(40,24,42,.3)']]); g.beginPath(); arch(g, cx, w, y0, top + w * .95, top); g.fill();
    g.strokeStyle = 'rgba(240,196,150,.2)'; g.lineWidth = Math.max(1, u * .008); g.beginPath(); arch(g, cx, w * 1.07, y0, top + w, top - w * .1); g.stroke();
  };
  nich(x, u * .4, by, y - u * 1.22);
  for (let i = 1, cx = x + u * 1.12; cx < W + u * .4; cx += u * .84, i++) {
    nich(cx, u * .27, by - u * .4, by - u * 1.02); let yy = by - u * .4;
    for (let k = 0; k < 4 + (i % 2); k++) { const w = u * (.27 + R() * .12), bh = u * (.035 + R() * .015), c = ['#4f2b34', '#2f3a56', '#5d4a34', '#3d3052', '#6a4a3a'][(k + i) % 5]; yy -= bh; g.fillStyle = c; g.fillRect(cx - w / 2, yy, w, bh * .94); g.fillStyle = 'rgba(224,204,170,.5)'; g.fillRect(cx - w / 2 + w - u * .014, yy + bh * .16, u * .012, bh * .6); }
  }
  // the window on the night: cut clear, its sky is drawn live
  const [wx, ww, wb, wt] = m.win; g.strokeStyle = '#6a4a4e'; g.lineWidth = u * .03; g.beginPath(); arch(g, wx, ww * 1.06, wb, wt + ww * 1.05, wt - ww * .06); g.stroke();
  g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); arch(g, wx, ww, wb, wt + ww, wt); g.fill(); g.restore();
  g.strokeStyle = '#2a1b2a'; g.lineWidth = u * .012; g.beginPath(); for (const k of [-.5, 0, .5]) { g.moveTo(wx + k * ww, wb); g.lineTo(wx + k * ww, wt + ww * (k ? .32 : 0)); } for (const k of [.3, .55, .8]) { g.moveTo(wx - ww, mix(wt, wb, k)); g.lineTo(wx + ww, mix(wt, wb, k)); } g.stroke();
  g.fillStyle = '#7a565a'; g.fillRect(wx - ww * 1.2, wb, ww * 2.4, u * .03);
  // dado, floor, reed mat, a rug and the bolster behind him
  g.fillStyle = 'rgba(10,5,16,.32)'; g.fillRect(0, by - u * .2, W, u * .2); g.fillStyle = 'rgba(240,200,160,.18)'; g.fillRect(0, by - u * .205, W, Math.max(1, u * .007));
  g.fillStyle = lin(g, 0, by, 0, H, [[0, '#5b3f46'], [.4, '#36242f'], [1, '#0d0813']]); g.fillRect(0, by, W, H - by);
  const fl = (a, b) => [x + a * u * (1 + b * .9), by + b * u]; g.strokeStyle = 'rgba(12,6,18,.3)'; g.lineWidth = 1; g.beginPath(); for (let a = -3; a < 6; a += .09) { g.moveTo(...fl(a, 0)); g.lineTo(...fl(a, .9)); } for (let b = .03; b < .8; b *= 1.35) { g.moveTo(0, by + b * u); g.lineTo(W, by + b * u); } g.stroke();
  const rug = (k, c) => { g.fillStyle = c; quad(g, fl(-.82 * k, .16 - .1 * k), fl(.82 * k, .16 - .1 * k), fl(.84 * k, .24 + .2 * k), fl(-.84 * k, .24 + .2 * k)); g.fill(); };
  rug(1, '#3a1f3f'); rug(.96, '#a5804f'); rug(.935, '#46264c'); rug(.8, '#8a6a48'); rug(.785, '#331b3b');
  g.strokeStyle = 'rgba(200,160,110,.35)'; g.lineWidth = Math.max(1, u * .006); g.beginPath(); for (let a = -.6; a <= .61; a += .1) { const [X, Y] = fl(a, .39); g.moveTo(X, Y - u * .02); g.lineTo(X + u * .03, Y); g.lineTo(X, Y + u * .02); g.lineTo(X - u * .03, Y); g.closePath(); } g.stroke();
  g.fillStyle = lin(g, 0, y - u * .4, 0, y - u * .06, [[0, '#7b5a72'], [1, '#3a2638']]); g.beginPath(); g.roundRect(x - u * .44, y - u * .36, u * .88, u * .3, u * .09); g.fill(); g.strokeStyle = 'rgba(230,190,150,.25)'; g.stroke();
  grain(g, W, H, .05, 'source-atop');
  const v = g.createRadialGradient(x + u * .2, y - u * .4, u * .5, x + u * .2, y - u * .4, Math.hypot(W, H) * .75); v.addColorStop(0, 'rgba(9,6,14,0)'); v.addColorStop(1, 'rgba(9,6,14,.8)'); g.fillStyle = v; g.globalCompositeOperation = 'source-atop'; g.fillRect(0, 0, W, H);
  return cv;
}
function room(g, p, T, m, st) {
  const { W, H, u, x, y } = m, z = 1 + .1 * smooth(seg(p, -.02, .175)), [wx, ww, wb, wt] = m.win; st.room ||= paintRoom(m);
  g.save(); g.translate(x, y); g.scale(z, z); g.translate(-x, -y);
  g.fillStyle = lin(g, 0, wt, 0, wb, [[0, '#120d2c'], [1, '#3b2a62']]); g.fillRect(wx - ww * 1.1, wt - 2, ww * 2.2, wb - wt + 4); // the night in the window, the moon crossing it
  g.save(); g.beginPath(); g.rect(wx - ww, wt, ww * 2, wb - wt); g.clip(); for (const [a, b, r, ph] of STARS.slice(0, 40)) { g.fillStyle = `rgba(236,228,252,${(.5 + .3 * Math.sin(T + ph)).toFixed(2)})`; g.beginPath(); g.arc(wx + (a * 2 - 1) * ww, mix(wt, wb, b), r * .8, 0, TAU); g.fill(); }
  const mk = seg(p, -.05, .175), mx = wx + ww * mix(-.85, .85, mk), my = mix(wt, wb, .42 - .16 * Math.sin(mk * Math.PI)); glow(g, mx, my, ww * 1.5, '190,176,240', .5); g.fillStyle = '#ece6f6'; g.beginPath(); g.arc(mx, my, ww * .2, 0, TAU); g.fill(); g.restore();
  g.drawImage(st.room, 0, 0, W, H);
  const lx = x + u * .56, ly = y - u * .6, fk = reduced ? 1 : .93 + .07 * Math.sin(T * 7) * Math.sin(T * 4.3);
  glow(g, lx, ly, u * 1.5, '240,150,84', .46 * fk); g.save(); g.translate(lx - u * .1, y + u * .02); g.scale(1, .25); glow(g, 0, 0, u * 1.2, '240,160,96', .4 * fk); g.restore();
  // he, then the desk before him, so the cuffs rest behind its far edge
  g.fillStyle = 'rgba(8,4,14,.45)'; g.beginPath(); g.ellipse(x, y + u * .01, u * .42, u * .05, 0, 0, TAU); g.fill();
  const N = 9, w = seg(p, -.04, .168) * N, i = Math.min(N - 1, w | 0), f = Math.min(1, w - i), px = mix(-.12, .13, f), row = (j) => mix(-.118, -.176, j / (N - 1)), wd = (j) => mix(.17, .15, j / (N - 1));
  Holy.draw(g, { who: 'askari', pose: 'sit', x, y, h: u, t: T, amb: .8, glow: .3, arms: [[-.03 + px * .55, -.225], [.2, -.222]] });
  const D = (a, b) => [x + a * u, y + b * u];
  g.fillStyle = lin(g, 0, y - u * .2, 0, y - u * .09, [[0, '#5e3a2c'], [1, '#8a5a3c']]); quad(g, D(-.44, -.2), D(.44, -.2), D(.5, -.09), D(-.5, -.09)); g.fill();
  g.strokeStyle = 'rgba(40,18,14,.35)'; g.lineWidth = 1; g.beginPath(); for (const b of [-.17, -.14, -.112]) { g.moveTo(...D(-.47, b)); g.quadraticCurveTo(...D(0, b + .008), ...D(.47, b)); } g.stroke();
  g.fillStyle = lin(g, 0, y - u * .09, 0, y + u * .06, [[0, '#6b412d'], [1, '#2c1820']]); g.beginPath(); g.moveTo(...D(-.5, -.09)); g.lineTo(...D(.5, -.09)); g.lineTo(...D(.49, .06)); g.lineTo(...D(.42, .06)); g.quadraticCurveTo(...D(.38, -.03), ...D(.2, -.035)); g.lineTo(...D(-.2, -.035)); g.quadraticCurveTo(...D(-.38, -.03), ...D(-.42, .06)); g.lineTo(...D(-.49, .06)); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,206,150,.5)'; g.fillRect(...D(-.5, -.092), u, Math.max(1, u * .006));
  g.fillStyle = lin(g, x - u * .2, 0, x + u * .2, 0, [[0, '#d5c19a'], [1, '#f2e3bf']]); quad(g, D(-.165, -.188), D(.165, -.188), D(.19, -.1), D(-.19, -.1)); g.fill();
  g.strokeStyle = 'rgba(52,26,30,.82)'; g.lineWidth = Math.max(.7, u * .003); for (let j = 0; j <= i; j++) inkLine(g, j, x - u * wd(j) * .92, x + u * wd(j) * .92, y + u * row(j), u * .0026, j < i ? 1 : f); // from his side of the desk: the first line is the nearest to us
  // the reed pen from the cuff to the line, the inkpot, the lamp
  const [cx, cy] = D(-.03 + px * .55, -.232), nx = x + u * mix(-wd(i), wd(i), f) * .92, ny = y + u * row(i); g.strokeStyle = '#c89a5c'; g.lineWidth = Math.max(1.4, u * .009); g.beginPath(); g.moveTo(cx - u * .012, cy - u * .035); g.lineTo(nx, ny); g.stroke(); g.strokeStyle = '#2a1520'; g.lineWidth *= .7; g.beginPath(); g.moveTo(mix(cx, nx, .86), mix(cy, ny, .86)); g.lineTo(nx, ny); g.stroke();
  g.fillStyle = '#2b1d33'; g.beginPath(); g.roundRect(x + u * .27, y - u * .185, u * .07, u * .055, u * .012); g.fill(); g.fillStyle = '#7d6488'; g.beginPath(); g.ellipse(x + u * .305, y - u * .185, u * .035, u * .011, 0, 0, TAU); g.fill(); g.fillStyle = '#0c0712'; g.beginPath(); g.ellipse(x + u * .305, y - u * .185, u * .022, u * .007, 0, 0, TAU); g.fill();
  g.strokeStyle = '#a87a46'; g.lineWidth = Math.max(1.5, u * .014); g.beginPath(); g.moveTo(lx, y + u * .02); g.lineTo(lx, ly + u * .03); g.moveTo(lx - u * .075, y + u * .035); g.quadraticCurveTo(lx, y - u * .01, lx + u * .075, y + u * .035); g.stroke();
  g.fillStyle = '#c9975a'; g.beginPath(); g.ellipse(lx, ly + u * .02, u * .06, u * .02, 0, 0, TAU); g.fill(); flame(g, lx, ly + u * .012, u * .085, T);
  g.restore();
}

// ---------- 2 and 5: the sheet on the desk ----------
function paintDesk(m) {
  const { W, H, q } = m, [cv, g] = sheet(W, H, q), R = rng(654), b = Math.min(W, H) * .2;
  g.fillStyle = lin(g, 0, 0, W, H, [[0, '#6a412f'], [.5, '#4a2b27'], [1, '#211119']]); g.fillRect(0, 0, W, H);
  for (let y = -b * .3, i = 0; y < H + b; y += b, i++) { // boards and their grain
    g.fillStyle = `rgba(${i % 2 ? '255,190,130' : '10,2,8'},.05)`; g.fillRect(0, y, W, b); g.fillStyle = 'rgba(10,3,8,.55)'; g.fillRect(0, y, W, 2); g.fillStyle = 'rgba(255,200,150,.1)'; g.fillRect(0, y + 2, W, 1);
    for (let k = 0; k < 26; k++) { const yy = y + R() * b, a = R() * 9, c = R() * TAU; g.strokeStyle = R() > .4 ? `rgba(18,6,10,${.08 + R() * .16})` : 'rgba(255,196,140,.06)'; g.lineWidth = .6 + R() * 1.4; g.beginPath(); for (let x = 0; x <= W + 30; x += 30) g.lineTo(x, yy + Math.sin(x / (b * 1.4) + c) * a * .6 + Math.sin(x / (b * 3.1) + c) * a); g.stroke(); }
    for (let k = 0; k < 1 + W / 700; k++) { const X = R() * W, Y = y + b * (.3 + R() * .4); for (let r = 5; r > 0; r--) { g.strokeStyle = 'rgba(18,6,10,.2)'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(X, Y, r * b * .045, r * b * .022, 0, 0, TAU); g.stroke(); } }
  }
  grain(g, W, H, .16); return cv;
}
const LINES = 13, lineY = (sh, i) => sh * (.085 + i * .0705);
function paintSheet(m) {
  const { sw, sh, q } = m, [cv, g] = sheet(sw, sh, Math.max(1.5, q)), R = rng(249);
  g.beginPath(); for (let i = 0; i <= 40; i++) g.lineTo(sw * i / 40, 1 + R() * 2); for (let i = 0; i <= 40; i++) g.lineTo(sw - 1 - R() * 2, sh * i / 40); for (let i = 40; i >= 0; i--) g.lineTo(sw * i / 40, sh - 1 - R() * 2); for (let i = 40; i >= 0; i--) g.lineTo(1 + R() * 2, sh * i / 40); g.closePath(); g.clip();
  g.fillStyle = lin(g, 0, 0, sw, sh, [[0, '#f0dfb8'], [.6, '#e0cb9f'], [1, '#c2a679']]); g.fillRect(0, 0, sw, sh);
  for (let i = 0; i < 260; i++) { g.strokeStyle = R() > .5 ? 'rgba(130,90,50,.1)' : 'rgba(255,250,226,.18)'; g.lineWidth = .7; const x = R() * sw, y = R() * sh, a = R() * TAU, l = sw * .03 * R(); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l, y + Math.sin(a) * l, x + Math.cos(a + .6) * l * 1.8, y + Math.sin(a + .6) * l * 1.8); g.stroke(); }
  g.fillStyle = 'rgba(120,76,40,.05)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(R() * sw, R() * sh, sw * (.05 + R() * .14), sw * (.04 + R() * .1), R() * 3, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(48,24,34,.86)'; g.lineWidth = Math.max(1.2, sw * .0062); for (let i = 0; i < LINES; i++) inkLine(g, i, sw * (i ? .91 : .7), sw * (i ? (i === LINES - 1 ? .4 : .09) : .3), lineY(sh, i), sh * .013, 1);
  return cv;
}
function desk(g, p, T, m, st) {
  const { W, H, sw, sh, sx, sy } = m, day = p > .55, z = day ? 1.02 : 1 + .07 * smooth(seg(p, .175, .355)); st.desk ||= paintDesk(m); st.sheet ||= paintSheet(m);
  const fk = reduced ? 1 : .94 + .06 * Math.sin(T * 7) * Math.sin(T * 4.3), k1 = ease.io(seg(p, .605, .614)), k2 = ease.io(seg(p, .615, .624)), k3 = smooth(seg(p, .626, .633)), th = sh / 3;
  g.save(); g.translate(sx, sy); g.scale(z, z); g.translate(-sx, -sy); g.drawImage(st.desk, 0, 0, W, H);
  g.translate(sx, sy); g.rotate(-.055 + (day ? .02 : .025 * smooth(seg(p, .175, .355))));
  const top = -sh / 2, cut = (y0, y1) => g.drawImage(st.sheet, 0, y0 / sh * st.sheet.height, st.sheet.width, (y1 - y0) / sh * st.sheet.height, -sw / 2, top + y0, sw, y1 - y0);
  const back = (yh, h, up) => { g.fillStyle = lin(g, 0, yh, 0, yh + up * h, [[0, '#cdb68a'], [1, '#e6d3a8']]); g.fillRect(-sw / 2, Math.min(yh, yh + up * h), sw, h); g.strokeStyle = 'rgba(110,74,40,.4)'; g.lineWidth = 1; g.strokeRect(-sw / 2, Math.min(yh, yh + up * h), sw, h); };
  g.save(); g.shadowColor = 'rgba(6,2,8,.7)'; g.shadowBlur = sw * .07; g.shadowOffsetX = sw * .02; g.shadowOffsetY = sw * .035; g.fillStyle = '#c9b184'; const y0 = top + (k2 < .5 ? th * k2 * 2 : th), y1 = top + sh - (k1 < .5 ? th * k1 * 2 : th); g.fillRect(-sw / 2 + 3, y0 + 3, sw - 6, y1 - y0 - 6); g.restore();
  const flap = (k, a, b, hinge, up) => { const c = Math.cos(k * Math.PI); if (k <= 0) return cut(a, b); if (c > 0) { g.save(); g.translate(0, hinge); g.scale(1, c); g.translate(0, -hinge); cut(a, b); g.fillStyle = `rgba(30,12,20,${.4 * (1 - c)})`; g.fillRect(-sw / 2, top + a, sw, b - a); g.restore(); } else back(hinge, -c * th, up); };
  cut(th, th * 2); flap(k1, th * 2, sh, top + th * 2, -1); flap(k2, 0, th, top + th, 1); // the foot folds up, then the head folds down over it
  // the five ends of the sentence, one line of the sheet for each
  if (!day) for (let i = 0; i < 5; i++) { const k = reduced ? 0 : smooth(seg(p, .261 + i * .012, .271 + i * .012)); if (k > 0) { const y = top + lineY(sh, 5 + i); g.fillStyle = `rgba(255,196,96,${.2 * k})`; g.beginPath(); g.roundRect(-sw * .44, y - sh * .024, sw * .88, sh * .05, sh * .02); g.fill(); g.strokeStyle = `rgba(150,74,8,${.95 * k})`; g.lineWidth = Math.max(1.4, sw * .0075); inkLine(g, 5 + i, sw * .41, sw * -.41, y, sh * .013, k); } }
  if (k3 > 0) { // clay pressed over the fold, plain: no name on it
    g.globalAlpha = Math.min(1, k3 * 3); const r = sw * .062 * mix(1.5, 1, k3); g.fillStyle = 'rgba(20,6,10,.45)'; g.beginPath(); g.ellipse(r * .12, r * .2, r * 1.08, r * 1.02, 0, 0, TAU); g.fill();
    g.fillStyle = '#7a3a34'; g.beginPath(); for (let i = 0; i < 26; i++) { const a = i / 26 * TAU, e = r * (1 + .06 * Math.sin(i * 2.7)); g.lineTo(Math.cos(a) * e, Math.sin(a) * e); } g.closePath(); g.fill();
    g.fillStyle = '#5f2a28'; g.beginPath(); g.arc(0, 0, r * .68, 0, TAU); g.fill(); g.strokeStyle = 'rgba(240,170,140,.4)'; g.lineWidth = Math.max(1, r * .06); g.beginPath(); g.arc(0, 0, r * .68, .3, 2.6); g.stroke(); g.globalAlpha = 1;
  }
  g.restore();
  // the inkpot and the resting pen
  const [ix, iy] = m.pot, r = sw * .1; g.fillStyle = 'rgba(6,2,8,.5)'; g.beginPath(); g.ellipse(ix + r * .25, iy + r * .3, r * 1.15, r * 1.05, 0, 0, TAU); g.fill(); g.fillStyle = lin(g, ix - r, iy - r, ix + r, iy + r, [[0, '#8d7096'], [1, '#2c1c38']]); g.beginPath(); g.arc(ix, iy, r, 0, TAU); g.fill(); g.fillStyle = '#1a0f22'; g.beginPath(); g.arc(ix, iy, r * .62, 0, TAU); g.fill(); g.fillStyle = 'rgba(230,200,240,.25)'; g.beginPath(); g.ellipse(ix - r * .2, iy - r * .25, r * .25, r * .1, -.6, 0, TAU); g.fill();
  g.save(); g.translate(ix + r * .1, iy + r * 1.9); g.rotate(-.35); g.fillStyle = 'rgba(6,2,8,.45)'; g.fillRect(-r * 1.6, r * .16, r * 4.4, r * .16); g.fillStyle = lin(g, 0, -r * .1, 0, r * .12, [[0, '#dcb06e'], [1, '#8a5a30']]); g.fillRect(-r * 1.4, -r * .1, r * 4.2, r * .21); g.fillStyle = '#2a1520'; g.beginPath(); g.moveTo(-r * 1.4, -r * .1); g.lineTo(-r * 1.95, r * .03); g.lineTo(-r * 1.4, r * .11); g.closePath(); g.fill(); g.restore();
  // the light: a lamp off the upper left by night, the window's blue by first light
  const qx = sx - sw * .5, qy = sy - sh * .42, v = g.createRadialGradient(qx, qy, sh * .15, sx, sy, Math.hypot(W, H) * (day ? .7 : .58)); v.addColorStop(0, day ? 'rgba(30,26,66,.2)' : 'rgba(9,5,14,0)'); v.addColorStop(.5, day ? 'rgba(18,14,44,.4)' : 'rgba(9,5,14,.4)'); v.addColorStop(1, day ? 'rgba(10,8,26,.86)' : 'rgba(9,5,14,.93)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
  if (day) { const w = sw * 1.7, k = .1 + .16 * smooth(seg(p, .597, .64)); g.save(); g.globalCompositeOperation = 'lighter'; g.transform(1, 0, .5, 1, sx - sy * .5, 0); g.fillStyle = lin(g, -w / 2, 0, w / 2, 0, [[0, 'rgba(170,150,215,0)'], [.3, `rgba(170,150,215,${k * .8})`], [.5, `rgba(214,170,190,${k})`], [.7, `rgba(170,150,215,${k * .8})`], [1, 'rgba(170,150,215,0)']]); g.fillRect(-w / 2, 0, w, H); g.restore(); } else glow(g, qx, qy, sh * 1.2, '240,150,84', .34 * fk);
}

// ---------- 3: القرية وبابها (a walled town, no name on it) ----------
function paintTown(m) { // [roofs, wall]: x runs over W + pan; the gate stands at gx
  const { W, H, wh, gy, pan, gx, aw, q } = m, TW = W + pan, R = rng(655), k = Math.min(q, 1.25), [far, f] = sheet(TW, H, k), [cv, g] = sheet(TW, H, k), top = gy - wh, gw = wh * .56, gt = gy - wh * 1.42;
  for (let row = 0; row < 3; row++) for (let x = -wh * .3; x < TW;) { // flat roofs climbing behind the wall
    const w = wh * (.28 + R() * .42), h = wh * (.48 + R() * .3 - row * .14), y = top - h * (.9 - row * .22); f.fillStyle = ['#251a40', '#1f1538', '#19112f'][row]; f.fillRect(x, y, w, H); f.fillStyle = 'rgba(178,150,226,.14)'; f.fillRect(x, y, w, Math.max(1, wh * .008)); f.fillStyle = 'rgba(6,3,14,.5)';
    if (R() > .35) f.fillRect(x + w * .3, y + wh * .07, wh * .035, wh * .06); if (R() > .8) palm(f, x + w * .5, y + wh * .1, wh * (.3 + R() * .2), '#150e28'); x += w * (.8 + R() * .3);
  }
  // the wall: courses of mud brick, stains, buttress towers, a stepped parapet
  const brick = (x, y, w, h, c0, c1) => { g.fillStyle = lin(g, 0, y, 0, y + h, [[0, c0], [1, c1]]); g.fillRect(x, y, w, h); g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.strokeStyle = 'rgba(8,4,16,.26)'; g.lineWidth = 1; g.beginPath(); for (let yy = y, i = 0; yy < y + h; yy += wh * .042, i++) { g.moveTo(x, yy); g.lineTo(x + w, yy); for (let xx = x + (i % 2) * wh * .05; xx < x + w; xx += wh * .1) { g.moveTo(xx, yy); g.lineTo(xx, yy + wh * .042); } } g.stroke();
    for (let i = 0; i < w * h / (wh * wh) * 60; i++) { g.fillStyle = R() > .45 ? 'rgba(6,3,14,.1)' : 'rgba(196,166,220,.05)'; g.beginPath(); g.ellipse(x + R() * w, y + R() * h, wh * (.02 + R() * .1), wh * (.02 + R() * .16), 0, 0, TAU); g.fill(); } g.restore(); };
  const merl = (x, w, y, c) => { g.fillStyle = c; for (let a = x; a < x + w - 1; a += wh * .12) { g.fillRect(a, y - wh * .05, wh * .085, wh * .055); g.fillRect(a + wh * .02, y - wh * .085, wh * .045, wh * .04); } };
  merl(0, TW, top, '#3b2a55'); brick(0, top, TW, wh, '#3f2d59', '#241835'); g.fillStyle = 'rgba(206,180,246,.2)'; g.fillRect(0, top, TW, Math.max(1, wh * .01));
  for (let x = gx % (wh * 1.55) - wh * .78; x < TW; x += wh * 1.55) { if (Math.abs(x - gx) < wh * .7) continue; const w = wh * .19, t = top - wh * .14; merl(x - w, w * 2, t, '#4a3768'); brick(x - w, t, w * 2, gy - t, '#4a3768', '#2a1c3e'); g.fillStyle = lin(g, x - w, 0, x + w, 0, [[0, 'rgba(200,176,246,.14)'], [.35, 'rgba(200,176,246,.02)'], [1, 'rgba(4,2,10,.55)']]); g.fillRect(x - w, t, w * 2, gy - t); g.fillStyle = 'rgba(4,2,10,.35)'; quad(g, [x + w, t + wh * .16], [x + w + wh * .2, top + wh * .2], [x + w + wh * .2, gy], [x + w, gy]); g.fill(); }
  // the gatehouse, and its passage cut clear so the light behind it is drawn live
  merl(gx - gw, gw * 2, gt, '#54406f'); brick(gx - gw, gt, gw * 2, gy - gt, '#54406f', '#35243f'); g.fillStyle = lin(g, gx - gw, 0, gx + gw, 0, [[0, 'rgba(200,176,246,.14)'], [.4, 'rgba(0,0,0,0)'], [1, 'rgba(4,2,10,.4)']]); g.fillRect(gx - gw, gt, gw * 2, gy - gt);
  g.fillStyle = 'rgba(6,3,14,.34)'; g.beginPath(); arch(g, gx, wh * .36, gy, gy - wh * .8, gy - wh * 1.18); g.fill(); g.strokeStyle = 'rgba(244,204,160,.3)'; g.lineWidth = Math.max(1, wh * .014); g.stroke();
  g.strokeStyle = 'rgba(226,190,160,.2)'; g.lineWidth = Math.max(1, wh * .008); g.beginPath(); for (let x = gx - gw + wh * .08; x < gx + gw; x += wh * .1) { const y = gt + wh * .1; g.moveTo(x, y - wh * .035); g.lineTo(x + wh * .035, y); g.lineTo(x, y + wh * .035); g.lineTo(x - wh * .035, y); g.closePath(); } g.stroke();
  // the plain before it, and the path that comes to the gate
  g.fillStyle = lin(g, 0, gy, 0, H, [[0, '#2c1f3c'], [.4, '#1a1226'], [1, '#0a0711']]); g.fillRect(0, gy, TW, H - gy);
  const dy = H - gy; g.fillStyle = 'rgba(150,122,160,.2)'; g.beginPath(); g.moveTo(gx - aw * .9, gy); g.lineTo(gx + aw * .9, gy); g.bezierCurveTo(gx + aw * 1.6, gy + dy * .4, gx + aw * 1.9, gy + dy * .6, gx + aw * 4.6, H); g.lineTo(gx + aw * .6, H); g.bezierCurveTo(gx - aw * .4, gy + dy * .6, gx - aw * .8, gy + dy * .4, gx - aw * .9, gy); g.fill();
  for (let i = 0; i < TW / 3; i++) { const b = R() ** 1.4, y = gy + b * dy, s = 1 + b * wh * .03; g.fillStyle = R() > .5 ? 'rgba(190,164,220,.12)' : 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(R() * TW, y, s * 1.8, s * .6, 0, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(14,8,22,.9)'; for (let i = 0; i < TW / wh * 5; i++) { const x = R() * TW, b = R(), y = gy + (.1 + b * .9) * dy, s = wh * (.03 + b * .07); if (Math.abs(x - gx) < aw * (1 + b * 3)) continue; g.lineWidth = Math.max(1, s * .09); g.beginPath(); for (let j = 0; j < 7; j++) { g.moveTo(x, y); g.quadraticCurveTo(x + (j - 3) * s * .1, y - s * .5, x + (j - 3) * s * .3, y - s * (.75 + .2 * Math.sin(j * 5))); } g.stroke(); }
  grain(g, TW, H, .05, 'source-atop'); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.beginPath(); arch(g, gx, aw, gy, gy - wh * .7, gy - wh * 1.02); g.fill(); g.restore();
  return [far, cv];
}
function town(g, p, T, m, st) {
  const { W, H, wh, gy, pan, gx, aw } = m, TW = W + pan; st.town ||= paintTown(m);
  const cam = pan * (1 - smooth(seg(p, .345, .428))), z = 1 + .14 * smooth(seg(p, .425, .5)), ajar = smooth(seg(p, .434, .458)), X = gx - cam, fk = reduced ? 1 : .94 + .06 * Math.sin(T * 6.3) * Math.sin(T * 3.9), gt = gy - wh * 1.02;
  g.fillStyle = lin(g, 0, 0, 0, gy, [[0, '#090617'], [.5, '#1a1038'], [1, '#54386f']]); g.fillRect(0, 0, W, H); stars(g, W, gy * .9, T, .9);
  g.save(); g.translate(X, gy); g.scale(z, z); g.translate(-X, -gy);
  g.drawImage(st.town[0], -cam * .86 - pan * .07, 0, TW, H); glow(g, W * .5, gy - wh, W * .7, '120,84,170', .16);
  if (X > -wh) { // behind the passage: a vaulted way in, in lamplight
    g.save(); g.beginPath(); g.rect(X - aw * 1.02, gt - 2, aw * 2.04, gy - gt + 3); g.clip();
    g.fillStyle = lin(g, 0, gt, 0, gy, [[0, '#4a2620'], [.6, '#a8683a'], [1, '#d39a58']]); g.fillRect(X - aw * 1.1, gt - 2, aw * 2.2, gy - gt + 4);
    for (const [k, c] of [[.8, '#8a5232'], [.6, '#b87842'], [.42, '#e0a862']]) { g.fillStyle = c; g.beginPath(); arch(g, X, aw * k, gy - wh * .08 * (1 - k), gy - wh * .7 * k - wh * .05, gy - wh * k - wh * .03); g.fill(); g.strokeStyle = 'rgba(70,30,20,.5)'; g.lineWidth = Math.max(1, wh * .008); g.stroke(); }
    g.beginPath(); arch(g, X, aw, gy, gy - wh * .7, gt); g.clip();
    for (const s of [-1, 1]) { // the two leaves
      const w = aw * mix(1, .2, ajar), x0 = X + s * aw, dy = wh * .06 * ajar; g.fillStyle = lin(g, x0, 0, x0 - s * w, 0, [[0, '#3a2220'], [1, rgb(mixc([78, 47, 39], [122, 74, 44], ajar))]]); quad(g, [x0, gt], [x0 - s * w, gt + dy], [x0 - s * w, gy + dy * .6], [x0, gy]); g.fill();
      g.strokeStyle = 'rgba(12,5,8,.55)'; g.lineWidth = Math.max(1, wh * .007); g.beginPath(); for (const k of [.25, .5, .75, 1]) { g.moveTo(x0 - s * w * k, gt); g.lineTo(x0 - s * w * k, gy + dy); } g.stroke(); g.fillStyle = 'rgba(220,170,110,.4)'; for (const v of [.2, .45, .7]) for (const k of [.13, .38, .63, .88]) { g.beginPath(); g.arc(x0 - s * w * k, gy - wh * v, Math.max(1, wh * .009), 0, TAU); g.fill(); }
    }
    g.restore();
  }
  g.drawImage(st.town[1], -cam, 0, TW, H);
  // the lamp at the gate, always lit: an ordinary lamp on its bracket; its light on the wall and the ground
  const lx = X, ly = gy - wh * 1.09; glow(g, lx, ly, wh * .95, '240,156,84', .5 * fk); g.strokeStyle = '#1a0f1c'; g.lineWidth = Math.max(1, wh * .012); g.beginPath(); g.moveTo(lx, ly - wh * .17); g.lineTo(lx, ly - wh * .05); g.stroke(); g.fillStyle = 'rgba(255,214,150,.85)'; quad(g, [lx - wh * .035, ly - wh * .05], [lx + wh * .035, ly - wh * .05], [lx + wh * .022, ly + wh * .035], [lx - wh * .022, ly + wh * .035]); g.fill(); g.stroke(); glow(g, lx, ly, wh * .16, '255,220,150', .9 * fk);
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = lin(g, 0, gy, 0, gy + wh * .75, [[0, `rgba(255,160,70,${((.1 + .3 * ajar) * fk).toFixed(3)})`], [1, 'rgba(240,160,90,0)']]); quad(g, [X - aw * mix(.5, .95, ajar), gy], [X + aw * mix(.5, .95, ajar), gy], [X + aw * mix(1.4, 2.6, ajar), gy + wh * .75], [X - aw * mix(.6, 1.2, ajar), gy + wh * .75]); g.fill(); g.restore();
  g.restore();
}

// ---------- 4: الصمّ الصلاب ----------
function paintRock(m) { // broken facets under a cold side light, computed once at a small size
  const { W, H } = m, k = Math.min(1, 620 / Math.max(W, H)), w = Math.ceil(W * k), h = Math.ceil(H * k), cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), im = g.createImageData(w, h), D = im.data;
  const hash = (x, y, s) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  const noise = (x, y, s) => { const a = Math.floor(x), b = Math.floor(y), u = smooth(x - a), v = smooth(y - b); return mix(mix(hash(a, b, s), hash(a + 1, b, s), u), mix(hash(a, b + 1, s), hash(a + 1, b + 1, s), u), v); };
  const cell = (x, y, s) => { let d1 = 9, d2 = 9, id = 0; const a = Math.floor(x), b = Math.floor(y); for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const e = Math.hypot(a + i + hash(a + i, b + j, s) - x, b + j + hash(a + i, b + j, s + 1) - y); if (e < d1) { d2 = d1; d1 = e; id = hash(a + i, b + j, s + 2); } else if (e < d2) d2 = e; } return [id, d2 - d1]; };
  for (let y = 0, n = 0; y < h; y++) for (let x = 0; x < w; x++, n += 4) {
    const u = x / 150, v = y / 150, X = u * 1.1 + v * .35 + noise(u * 2.2, v * 2.2, 3) * .6, Y = v * 1.7 - u * .3 + noise(u * 2.2, v * 2.2, 7) * .6;
    const [a, ea] = cell(X, Y, 11), [b, eb] = cell(X * 3.1, Y * 2.7, 23), fine = noise(x * .35, y * .35, 5) - .5, mid = noise(x * .06, y * .06, 9) - .5;
    let L = .2 + a * .34 + b * .16 + mid * .22 + fine * .09; L *= 1 - .5 * Math.exp(-ea * 26) - .3 * Math.exp(-eb * 22); L *= .84 - .42 * (y / h) + .14 * (1 - x / w);
    D[n] = L * 176 + 6; D[n + 1] = L * 150 + 4; D[n + 2] = L * 206 + 14; D[n + 3] = 255;
  }
  g.putImageData(im, 0, 0);
  const [o, c] = sheet(W, H, m.q); c.imageSmoothingQuality = 'high'; c.drawImage(cv, 0, 0, W, H); grain(c, W, H, .34); return o;
}
function crackPath(m) { // unit points: one main line and four short branches, each [start fraction, points]
  const R = rng(486), sub = (a, b, d, n) => { let P = [a, b]; for (let i = 0; i < n; i++, d *= .56) P = P.flatMap((q, j) => { if (!j) return [q]; const r = P[j - 1], dx = q[0] - r[0], dy = q[1] - r[1], e = (R() - .5) * d; return [[(q[0] + r[0]) / 2 - dy * e * 2, (q[1] + r[1]) / 2 + dx * e * 2], q]; }); return P; };
  const M = m.crack.flatMap((q, i, A) => (i ? sub(A[i - 1], q, .3, 6).slice(i > 1 ? 1 : 0) : []));
  return [[0, M], ...[[.3, .07, .03], [.66, -.05, .06]].map(([f, dx, dy]) => { const a = M[Math.floor(f * (M.length - 1))]; return [f, sub(a, [a[0] + dx * m.cs, a[1] + dy], .4, 4)]; })];
}
function rock(g, p, T, m, st) {
  const { W, H } = m, k = smooth(seg(p, .53, .572)), z = 1.04 + .05 * seg(p, .5, .597); st.rock ||= paintRock(m); st.crack ||= crackPath(m);
  g.save(); g.translate(W * .3, H * .6); g.scale(z, z); g.translate(-W * .3, -H * .6); g.drawImage(st.rock, 0, 0, W, H);
  if (k > 0) {
    const pulse = reduced ? 1 : .92 + .08 * Math.sin(T * 1.3), run = (f0, P) => { const n = (f0 ? seg(k, f0, Math.min(1, f0 + .3)) : k) * (P.length - 1); if (n <= 0) return null; const L = P.slice(0, Math.floor(n) + 1), e = P[Math.ceil(n)], b = L[L.length - 1], f = n % 1; if (f) L.push([mix(b[0], e[0], f), mix(b[1], e[1], f)]); return L.map(([a, c]) => [a * W, c * H]); };
    st.crack.forEach(([f0, P]) => { const L = run(f0, P); if (!L) return; const s = f0 ? .5 : 1;
      if (!f0) for (let i = 0; i < L.length; i += 9) glow(g, L[i][0], L[i][1], m.cg, '236,164,96', .035 * pulse);
      g.beginPath(); L.forEach(([a, c]) => g.lineTo(a, c)); g.strokeStyle = 'rgba(8,4,12,.8)'; g.lineWidth = 3.4 * s; g.stroke(); // its dark lips
      g.save(); g.globalCompositeOperation = 'lighter'; for (const [w, c] of [[6, 'rgba(240,150,70,.06)'], [1.7, 'rgba(255,190,112,.42)'], [.8, 'rgba(255,232,190,.7)']]) { g.strokeStyle = c; g.lineWidth = w * s * pulse; g.stroke(); } g.restore(); });
  }
  g.restore();
}

// ---------- 6: أوّل الضوء ----------
const roadAt = (m, s, to) => { const { H, hz } = m, y = hz + (H * 1.03 - hz) * (1 - s) ** 1.9, [x0, xm] = m.road, x = (1 - s) ** 2 * x0 + 2 * s * (1 - s) * xm + s * s * m.nis; return [to ? mix(x, m.bag, smooth(seg(s, .22, 1))) : x, y, (y - hz) / (H - hz)]; };
function paintLand(m, d) { // d 0: before the light, 1: the light has come
  const { W, H, hz, u, q } = m, [cv, g] = sheet(W, H, q), R = rng(579), C = (a, b, k = 1) => rgb(d ? b : a, k);
  const ridge = (y, amp, f, ph, c0, c1) => { g.fillStyle = lin(g, 0, y - amp * 1.4, 0, hz + u * .1, [[0, c0], [1, c1]]); g.beginPath(); g.moveTo(-4, hz + u * .1); for (let x = -4; x <= W + 8; x += 5) g.lineTo(x, y - amp * (.5 * Math.sin(x / u * f + ph) + .28 * Math.sin(x / u * f * 2.3 + ph * 2) + .12 * Math.sin(x / u * f * 6.1 + ph) + .05 * R())); g.lineTo(W + 8, hz + u * .1); g.closePath(); g.fill(); };
  ridge(hz - u * .3, u * .2, .7, 1, C([40, 30, 66], [150, 116, 156]), C([54, 40, 80], [226, 170, 160])); ridge(hz - u * .15, u * .13, 1.1, 4, C([32, 23, 54], [122, 92, 134]), C([42, 30, 64], [196, 146, 148])); ridge(hz - u * .04, u * .07, 1.7, 2, C([24, 17, 42], [94, 70, 110]), C([30, 21, 48], [150, 110, 126]));
  // two far towns on the horizon: walls, flat roofs, palms
  const townAt = (x, s, seed) => { const r = rng(seed), c = C([15, 10, 28], [70, 48, 82]); g.fillStyle = c; g.fillRect(x - s * 1.5, hz - s * .3, s * 3, s * .36); for (let a = -1.5; a < 1.45; a += .13) g.fillRect(x + a * s, hz - s * .36, s * .07, s * .08); for (let i = 0; i < 13; i++) { const w = s * (.18 + r() * .28), h = s * (.35 + r() * .42); g.fillRect(x + (r() - .5) * s * 2.6, hz - h, w, h); } for (let i = 0; i < 5; i++) palm(g, x + (r() - .5) * s * 3.6, hz + 1, s * (.5 + r() * .45), c); };
  townAt(m.nis, u * m.ts, 397); townAt(m.bag, u * m.ts * 1.2, 580);
  g.fillStyle = lin(g, 0, hz, 0, H, [[0, C([38, 27, 54], [190, 142, 138])], [.18, C([30, 21, 44], [140, 100, 112])], [.55, C([20, 14, 30], [78, 54, 74])], [1, C([9, 6, 14], [28, 18, 34])]]); g.fillRect(0, hz, W, H - hz);
  for (let i = 0; i < 30; i++) { const b = R() ** 2, y = hz + b * (H - hz), w = W * (.1 + R() * .4); g.fillStyle = R() > .5 ? C([60, 46, 80], [236, 180, 160], .07) : 'rgba(8,4,14,.12)'; g.beginPath(); g.ellipse(R() * W, y, w, 2 + b * u * .12, 0, 0, TAU); g.fill(); } // low swells of the ground
  const rv = hz + (H - hz) * .1; g.fillStyle = C([70, 56, 108], [244, 196, 176]); g.globalAlpha = .75; g.beginPath(); g.moveTo(W, rv - u * .03); g.bezierCurveTo(W * .8, rv + u * .03, W * .66, rv - u * .05, W * .42, rv - u * .02); g.bezierCurveTo(W * .66, rv - u * .01, W * .8, rv + u * .09, W, rv + u * .05); g.fill(); g.globalAlpha = 1; // a river
  for (const to of [1, 0]) { const A = [], B = []; for (let s = to ? .22 : 0; s <= 1.001; s += .02) { const [x, y, k] = roadAt(m, Math.min(1, s), to), w = u * (.012 + .34 * k); A.push([x - w, y]); B.unshift([x + w, y]); } quad(g, ...A, ...B); g.fillStyle = lin(g, 0, hz, 0, H, [[0, C([92, 72, 112], [252, 214, 182])], [.5, C([62, 46, 76], [170, 126, 128])], [1, C([30, 20, 38], [84, 58, 74])]]); g.globalAlpha = .8; g.fill(); g.globalAlpha = 1; }
  for (let i = 0; i < 520; i++) { const b = R() ** 1.5, y = hz + (.02 + b * .98) * (H - hz), s = .6 + b * u * .02; g.fillStyle = R() > .5 ? C([120, 100, 150], [255, 214, 180], .16) : 'rgba(6,3,10,.4)'; g.beginPath(); g.ellipse(R() * W, y, s * 1.7, s * .6, 0, 0, TAU); g.fill(); }
  for (let i = 0; i < 70; i++) { const b = .06 + R() * .9, y = hz + b * (H - hz), x = R() * W, s = u * (.02 + b * .13); let on = 0; for (let k = 0; k < 1; k += .05) { const [a, c, e] = roadAt(m, k, 0); if (Math.abs(c - y) < u * .12 && Math.abs(a - x) < u * (.05 + .42 * e)) on = 1; } if (on) continue; g.strokeStyle = C([12, 8, 20], [52, 34, 54]); g.lineWidth = Math.max(.8, s * .07); g.beginPath(); for (let k = 0; k < 9; k++) { g.moveTo(x, y); g.quadraticCurveTo(x + (k - 4) * s * .08, y - s * .5, x + (k - 4) * s * .22, y - s * (.7 + .25 * Math.sin(k * 4.1 + i))); } g.stroke(); }
  grain(g, W, H, .05, 'source-atop'); return cv;
}
const D0 = [[12, 9, 32], [38, 27, 74], [92, 62, 112]], D1 = [[58, 52, 104], [164, 118, 160], [250, 194, 156]];
function rider(g, x, y, s, T, c, tc, rim, a) { // a faceless man on a mule, going off to the left with a bag at the saddle
  const w = T * 5.2; g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(6,3,10,.35)'; g.beginPath(); g.ellipse(x, y, s * .5, s * .045, 0, 0, TAU); g.fill(); g.translate(x, y - Math.abs(Math.sin(w)) * s * .008); g.scale(-s, s);
  const all = (body, cloth, bag, tur) => { g.fillStyle = g.strokeStyle = body; for (const [l, f] of [[-.32, 0], [-.23, 3.1], [.2, 3.1], [.3, 0]]) { const k = Math.sin(w + f) * .09; g.lineWidth = .055; g.beginPath(); g.moveTo(l, -.58); g.quadraticCurveTo(l + k * .2, -.3, l + k, 0); g.stroke(); }
    g.beginPath(); g.ellipse(0, -.66, .43, .165, 0, 0, TAU); g.fill(); g.lineWidth = .17; g.beginPath(); g.moveTo(.32, -.7); g.quadraticCurveTo(.44, -.84, .53, -.98); g.stroke(); g.beginPath(); g.ellipse(.62, -.95, .165, .07, .55, 0, TAU); g.fill(); g.lineWidth = .035; g.beginPath(); g.moveTo(.51, -1.03); g.lineTo(.46, -1.22); g.moveTo(.56, -1.02); g.lineTo(.54, -1.21); g.moveTo(-.42, -.7); g.quadraticCurveTo(-.54, -.55, -.5, -.34); g.stroke();
    g.fillStyle = cloth; g.beginPath(); g.moveTo(-.2, -.5); g.bezierCurveTo(-.24, -.8, -.22, -1.12, -.1, -1.2); g.quadraticCurveTo(0, -1.24, .08, -1.18); g.bezierCurveTo(.18, -1.08, .16, -.86, .2, -.46); g.quadraticCurveTo(.02, -.4, -.2, -.5); g.fill(); g.lineWidth = .075; g.strokeStyle = cloth; g.beginPath(); g.moveTo(.06, -1.08); g.quadraticCurveTo(.16, -.92, .3, -.88); g.stroke();
    g.fillStyle = body; g.beginPath(); g.arc(.01, -1.28, .066, 0, TAU); g.fill(); g.fillStyle = tur; g.beginPath(); g.ellipse(.005, -1.335, .1, .052, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(0, -1.375, .068, .036, -.06, 0, TAU); g.fill(); g.fillStyle = bag; g.beginPath(); g.roundRect(-.35, -.8, .19, .25, .03); g.fill(); };
  g.save(); g.translate(.014, -.01); all(rim, rim, rim, rim); g.restore(); all(c, rgb([88, 62, 58]), '#8a6238', tc); g.strokeStyle = 'rgba(10,4,12,.4)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-.06, -1.16); g.quadraticCurveTo(-.1, -.8, -.08, -.48); g.moveTo(.05, -1.15); g.quadraticCurveTo(.08, -.8, .07, -.45); g.stroke(); g.restore();
}
function dawn(g, p, T, m0, st) {
  const m = m0.land, { W, H, hz, u } = m, d = smooth(seg(p, .64, .97)); st.land ||= [paintLand(m, 0), paintLand(m, 1)];
  const S = D0.map((c, i) => rgb(mixc(c, D1[i], .12 + .88 * d))); g.fillStyle = lin(g, 0, 0, 0, hz, [[0, S[0]], [.62, S[1]], [1, S[2]]]); g.fillRect(0, 0, W, hz + 2); stars(g, W, hz * .8, T, .9 * (1 - smooth(seg(p, .65, .82))));
  glow(g, m.nis, hz, W * .55, '255,176,130', .3 + .16 * d); g.save(); g.translate(m.nis + W * .12, hz - u * .5); g.scale(1, .16); glow(g, 0, 0, W * .5, '255,190,160', .16 * d); g.restore();
  for (const [a, b, w, h] of [[.3, .62, .3, .012], [.12, .72, .22, .01], [.55, .5, .34, .014], [.72, .76, .2, .009]]) { g.fillStyle = `rgba(${mixc([80, 60, 120], [255, 200, 176], d).join(',')},.2)`; g.beginPath(); g.ellipse((a * W + T * 1.2) % (W * 1.3), hz * b, W * w, H * h, 0, 0, TAU); g.fill(); } // thin cloud
  g.drawImage(st.land[0], 0, 0, W, H); g.globalAlpha = d; g.drawImage(st.land[1], 0, 0, W, H); g.globalAlpha = 1;
  g.save(); g.translate(W * .4, hz + u * .06); g.scale(1, .07); glow(g, 0, 0, W * .6, '236,190,200', .22 + .2 * d); g.restore(); // haze lying on the plain
  const [x, y, k] = roadAt(m, mix(.13, .93, seg(p, .64, .706)), 0), a = 1 - seg(p, .696, .706);
  if (a > 0) rider(g, x, y, u * (.05 + .72 * k), T, rgb(mixc([26, 17, 34], [52, 36, 50], d)), '#cfc0b4', 'rgba(255,190,150,.6)', a);
  // the near edge: a dark bank and palms, as if from the last wall of the town
  const c = rgb(mixc([7, 4, 13], [22, 13, 28], d)); g.fillStyle = c; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .945); g.quadraticCurveTo(W * .12, H * .93, W * .22, H); g.moveTo(W, H); g.lineTo(W, H * .9); g.quadraticCurveTo(W * .8, H * .92, W * .66, H); g.fill();
  nearPalm(g, W * m.palm, H, H * m.ph, c, T); nearPalm(g, W * (m.palm + .045), H * 1.02, H * m.ph * .74, c, T + 2);
  if (reduced) return;
  const fs = Math.max(15, Math.min(24, u * .13)); off = 1 - seg(p, .787, .796); label(g, 'نيسابور', m.nis, hz - u * .42, fs, seg(p, .66, .672) * off); label(g, 'بغداد', m.bag, hz - u * .46, fs, seg(p, .738, .748) * off); // «البلدة» in the next caption is left as the text leaves it
}

const CUTS = [.175, .355, .5, .597, .647], PICS = [room, desk, town, rock, desk, dawn];
S.ishaq = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820, H = Math.min(Hc, innerHeight), oy = Hc - H, key = `${W}x${H}x${d}`; // a still page: the picture keeps one screen at the stage's foot
    if (st.key !== key) {
      st.key = key; st.room = st.desk = st.sheet = st.town = st.rock = st.crack = st.land = null; // each picture is painted when it is first shown
      const u = wide ? Math.min(H * .56, W * .36) : Math.min(H * .345, W * .74), x = W * (wide ? .25 : .47), y = H * (wide ? .87 : .85), by = y - u * .3, wh = H * (wide ? .36 : .25), sh = wide ? H * .74 : H * .37;
      const m = st.m = { W, H, q: Math.min(d, 1.5), u, x, y, win: [x - u * .47, u * .12, by - u * .62, by - u * 1.12],
        sh, sw: sh * .74, sx: W * (wide ? .22 : .43), sy: H * (wide ? .52 : .74), pot: wide ? [W * .47, H * .8] : [W * .86, H * .74],
        wh, gy: H * (wide ? .84 : .83), pan: W * (wide ? .95 : 1.5), gx: W * (wide ? .23 : .5), aw: wh * .25,
        crack: wide ? [[.1, -.04], [.155, .3], [.2, .55], [.265, .78], [.3, 1.05]] : [[.3, .36], [.4, .56], [.52, .74], [.58, .88], [.7, 1.05]], cs: wide ? .7 : 1.5, cg: Math.min(W, H) * .16 };
      m.land = { W, H, q: m.q, u: H * (wide ? .34 : .24), hz: H * (wide ? .72 : .71), road: wide ? [W * .5, W * .52] : [W * .6, W * .95], nis: W * (wide ? .15 : .24), bag: W * (wide ? .5 : .72), palm: wide ? .9 : .92, ph: wide ? .46 : .2, ts: wide ? .3 : .19 };
    }
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#0a0712'; g.fillRect(0, 0, W, Hc); g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(0, oy);
    PICS[CUTS.filter((c) => p >= c).length](g, p, reduced && t === 0 ? 1.3 : t, st.m, st);
    const v = g.createRadialGradient(W * .4, H * .6, Math.min(W, H) * .45, W * .4, H * .6, Math.hypot(W, H) * .75); v.addColorStop(0, 'rgba(8,5,14,0)'); v.addColorStop(1, 'rgba(8,5,14,.55)'); g.fillStyle = v; g.fillRect(0, 0, W, H);
    const dip = Math.max(...CUTS.map((c) => 1 - Math.abs(p - c) / .009)); if (dip > 0) { g.fillStyle = `rgba(10,7,18,${smooth(dip).toFixed(3)})`; g.fillRect(0, 0, W, H); }
    g.restore();
  },
};
})();
