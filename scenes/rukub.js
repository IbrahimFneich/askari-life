(() => {
// كلّ اثنين وخميس (al-Ghayba of al-Tusi pp215–217, told by his servant Muhammad al-Shakiri): two sets.
//   A the street before the palace gate: a pinhole camera in metres (x across, y up, z away), painted once into a wide strip
//     that pans after him on phones; the crowd, the animals and the dust are drawn live over it.
//   -.05–.24  the day of the «nawba»: animals and men jammed together, restless
//   .24–.56   he rides in from the right; the quiet and the opening of the road run ahead of him (road())
//   .56–.60   he rides in at the gate; .605–.645 his servant leads the mount out
//   .655 cut  later the same day, the jam again   .70–.72 the doorkeepers call; the road opens from the gate outward
//   .72–.745  the mount is led in; .748–.825 he rides out and away to the right
//   B .835–1  the night: he is in sujud before the mihrab and does not move; the servant by the door sleeps, wakes (.872–.9)
//             and sleeps (.912–); the moon crosses the window
// He is drawn only by Holy.draw ('askari'). Its 'ride' brings a mount of its own with a red cloth, so his figure alone is
// clipped out of it (imamUp) and set on this kit's mount with the report's musk and blue cloth. He gets down and mounts
// behind the gate's jamb. The caliph and the inside of the palace are not drawn.
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; };
const mixA = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const css = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const poly = (q, pts, fs) => { q.beginPath(); pts.forEach((a, i) => (i ? q.lineTo(a[0], a[1]) : q.moveTo(a[0], a[1]))); q.closePath(); q.fillStyle = fs; q.fill(); };
const line = (q, a, b, w, c) => { q.strokeStyle = c; q.lineWidth = w; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(b[0], b[1]); q.stroke(); };
const grad = (gr, st) => { st.forEach(([k, c]) => gr.addColorStop(k, c)); return gr; };
const lin = (q, x0, y0, x1, y1, st) => grad(q.createLinearGradient(x0, y0, x1, y1), st);
const rad = (q, x, y, r, st) => grad(q.createRadialGradient(x, y, 0, x, y, Math.max(.01, r)), st);
const oval = (q, x, y, rx, ry, c, a = 0) => { q.fillStyle = c; q.beginPath(); q.ellipse(x, y, rx, ry, a, 0, TAU); q.fill(); };
const keyAt = (K, v) => { let i = 1; while (i < K.length - 1 && v > K[i][0]) i++; const A = K[i - 1], B = K[i]; return mix(A[1], B[1], smooth(seg(v, A[0], B[0]))); };
const star8 = (q, n, at) => { for (const e of [0, Math.PI / 4]) for (let k = 0; k <= 4; k++) { const a = e + k * Math.PI / 2, u = at(Math.cos(a) * n, Math.sin(a) * n); q[k ? 'lineTo' : 'moveTo'](u[0], u[1]); } }; // an eight-point star of two squares
function grain(q, W, H, a) { q.save(); q.globalCompositeOperation = 'overlay'; q.globalAlpha = a; q.fillStyle = q.createPattern(grainTile(), 'repeat'); q.fillRect(0, 0, W, H); q.restore(); }
function blob(g, P) {
  const n = P.length; let a = P[n - 1], b = P[0]; g.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
  for (let i = 0; i < n; i++) { a = P[i]; b = P[(i + 1) % n]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } g.closePath();
}
function limb(g, P, W) {
  const n = P.length, A = [], B = [];
  for (let i = 0; i < n; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1; A.push([P[i][0] - dy / l * W[i], P[i][1] + dx / l * W[i]]); B.push([P[i][0] + dy / l * W[i], P[i][1] - dx / l * W[i]]); }
  g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]); for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.closePath();
}

// ---------- the figure kit (S.rukub.F) ----------
// a man on foot, 1 = his standing height, facing +x: shoulders, a wound turban, a flat dark head (from S.wazir.F man(); the
// arms are new). o: robe, inner, tc, sash; walk 0..1 with ph; bow; arms: [near, far], each null (folded) or a hand's place
const HEAD = '#1a1220';
const turban = (g, y, tc) => {
  g.fillStyle = tc; g.beginPath(); g.ellipse(.012, y, .088, .047, -.05, 0, TAU); g.fill(); g.beginPath(); g.ellipse(.016, y - .034, .062, .036, -.05, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(30,18,34,.42)'; g.lineWidth = .009; g.beginPath(); g.moveTo(-.068, y + .012); g.quadraticCurveTo(.015, y - .035, .094, y - .012); g.moveTo(-.055, y - .016); g.quadraticCurveTo(.02, y - .058, .078, y - .035); g.stroke();
};
const TOP = new Path2D('M-.05 -.875 C-.11 -.86 -.152 -.835 -.158 -.77 C-.165 -.68 -.125 -.56 -.12 -.49 L.12 -.49 C.125 -.58 .165 -.68 .158 -.77 C.152 -.835 .11 -.86 .05 -.875Z');
const TOPSH = new Path2D('M-.05 -.875 C-.11 -.86 -.152 -.835 -.158 -.77 C-.165 -.68 -.125 -.56 -.12 -.49 L-.05 -.49 Q-.02 -.7 -.06 -.86Z');
function sleeve(g, sx, to, near, robe) { // folded, or out to a hand's place; the sleeve closes over the hand
  const up = to && to[1] < -.8, el = to ? [mix(sx, to[0], .5) + (up ? .05 : 0), mix(-.77, to[1], .5) + (up ? .03 : .06)] : near ? [-.1, -.64] : [.15, -.65], hd = to || (near ? [.05, -.565] : [.07, -.58]);
  g.fillStyle = robe; g.strokeStyle = 'rgba(0,0,0,.3)'; g.lineWidth = .008; g.beginPath(); limb(g, [[sx, -.78], el, hd], [.05, .05, .036]); g.fill(); g.stroke();
}
function upper(g, o) {
  if (o.arms?.[1]) sleeve(g, .1, o.arms[1], 0, o.dark || o.robe);
  g.fillStyle = o.robe; g.fill(TOP); g.fillStyle = 'rgba(0,0,0,.2)'; g.fill(TOPSH);
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(0, -.875); g.lineTo(.05, -.872); g.lineTo(.088, -.49); g.lineTo(.035, -.49); g.closePath(); g.fill();
  g.fillStyle = o.sash || '#3a2430'; g.fillRect(-.122, -.535, .244, .042);
  if (!o.arms?.[1]) sleeve(g, .118, null, 0, o.robe);
  sleeve(g, -.115 + (o.arms?.[0] ? .06 : 0), o.arms?.[0], 1, o.robe);
  g.fillStyle = HEAD; g.fillRect(-.022, -.9, .06, .05); g.beginPath(); g.ellipse(.014, -.915, .05, .06, 0, 0, TAU); g.fill(); turban(g, -.962, o.tc);
}
function man(g, x, y, h, dir, o) {
  const w = o.walk || 0, s = Math.sin(o.ph || 0) * w;
  g.save(); g.translate(x, y - Math.abs(s) * h * .008); g.scale(h * dir, h);
  g.fillStyle = '#1b1218'; for (const k of [-1, 1]) { g.beginPath(); g.ellipse(k * (.055 + s * .075) + .02, -.008, .05, .017, 0, 0, TAU); g.fill(); }
  g.beginPath(); g.moveTo(-.118, -.52); g.bezierCurveTo(-.13, -.3, -.15 - w * .02, -.14, -.155 + s * .03 - w * .02, -.012); g.quadraticCurveTo(0, .014, .15 + s * .03 + w * .03, -.012); g.bezierCurveTo(.142, -.16, .13, -.32, .118, -.52); g.closePath(); g.fillStyle = o.robe; g.fill();
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.moveTo(-.118, -.5); g.bezierCurveTo(-.13, -.3, -.15, -.14, -.155 + s * .03, -.012); g.lineTo(-.06 + s * .03, 0); g.quadraticCurveTo(-.03, -.3, -.05, -.5); g.closePath(); g.fill();
  g.fillStyle = o.inner; g.beginPath(); g.moveTo(.035, -.5); g.lineTo(.085, -.5); g.lineTo(.105 + s * .03, -.01); g.lineTo(.03 + s * .03, 0); g.closePath(); g.fill();
  g.translate(0, -.5); g.rotate(o.bow || 0); g.translate(0, .5); upper(g, o); g.restore();
}
// a horse, a mule or a donkey side on, facing +x; s = height at the withers. o: kind, coat, low 0..1 (the head hangs), toss
// (radians the head is thrown up), ph with walk 0..1, paw 0..1 (a foreleg lifted), tack 'saddle' | 'pack' | 'his' | null,
// cloth, man (a rider's colours and arms, with sc = the animal's size against a horse's)
const KIND = { horse: { nl: .52, ear: .085, hl: .37, nw: 1, tail: 1 }, mule: { nl: .47, ear: .15, hl: .38, nw: .88, tail: .7 }, donkey: { nl: .43, ear: .21, hl: .41, nw: .86, tail: 0 } };
const BODY = (() => { const p = new Path2D(); blob(p, [[.2, -1.02], [.04, -.95], [-.12, -.93], [-.3, -1], [-.45, -.94], [-.51, -.8], [-.49, -.62], [-.36, -.52], [-.14, -.5], [.1, -.46], [.3, -.5], [.44, -.6], [.48, -.76], [.4, -.94]]); return p; })();
const coats = new Map();
function coatGrad(g, c) { // one gradient per coat, in the animal's own units
  const k = c.join(); let q = coats.get(k);
  if (!q) { q = lin(g, .1, -1.04, -.06, -.42, [[0, css(mixA(c, [255, 236, 200], .24))], [.38, css(c)], [1, css(mixA(c, [34, 20, 34], .55))]]); coats.set(k, q); }
  return q;
}
const HISCLOTH = new Path2D('M-.4 -.965 Q-.1 -.93 .3 -.965 L.31 -.6 Q-.05 -.55 -.42 -.6Z'), CLOTH = new Path2D('M-.24 -.95 Q-.05 -.93 .16 -.97 L.17 -.63 Q-.04 -.59 -.25 -.63Z');
function equid(g, x, y, s, dir, o) {
  const K = KIND[o.kind], c = o.coat, dk = mixA(c, [30, 18, 30], .5), hair = css(o.hair || mixA(c, [22, 14, 20], .72)), w = o.walk || 0, ph = o.ph || 0, low = o.low || 0, toss = o.toss || 0;
  g.save(); g.translate(x, y); g.scale(s * dir, s); g.translate(0, -Math.abs(Math.sin(ph)) * .012 * w);
  const leg = (hx, hy, kn, back, a, col, paw) => {
    const sw = Math.sin(ph + a) * w * .15, lift = Math.max(0, Math.cos(ph + a)) * w * .07 + paw * .16, kx = hx + (back ? -.05 : .01) + sw * .45 + paw * .1, fx = hx + (back ? -.02 : 0) + sw - paw * .02;
    g.fillStyle = col; g.beginPath(); limb(g, [[hx, hy], [mix(hx, kx, .55), mix(hy, kn, .5)], [kx, kn - lift * .4], [fx - .004, -.09 - lift], [fx + .012, -.03 - lift]], [back ? .115 : .085, back ? .075 : .055, .04, .026, .034]); g.fill();
    g.fillStyle = '#2a1d1e'; g.beginPath(); g.moveTo(fx - .022, -.045 - lift); g.lineTo(fx + .04, -.045 - lift); g.lineTo(fx + .055, -lift); g.lineTo(fx - .03, -lift); g.fill();
  };
  const far = css(dk); leg(-.29, -.68, -.33, 1, Math.PI, far, 0); leg(.35, -.62, -.31, 0, .2, far, 0);
  g.fillStyle = hair; g.beginPath(); const sy = Math.sin((o.t || 0) * 1.7 + x) * .03 * (1 - low * .6); // the tail
  if (K.tail) limb(g, [[-.48, -.9], [-.56, -.76], [-.57 + sy, -.5], [-.54 + sy * 2, -.26 - (1 - K.tail) * .1]], [.025, .045 * K.tail + .01, .055 * K.tail, .012]); else limb(g, [[-.48, -.88], [-.54, -.7], [-.54 + sy, -.5], [-.54 + sy, -.44], [-.53 + sy * 1.5, -.34]], [.02, .014, .012, .036, .008]); g.fill();
  const coat = coatGrad(g, c); g.fillStyle = coat; g.fill(BODY);
  const near = css(mixA(c, [30, 18, 30], .16)); leg(-.38, -.7, -.33, 1, 0, near, 0); leg(.27, -.62, -.31, 0, Math.PI + .2, near, o.paw || 0);
  // the neck and the head swing on the withers
  const na = mix(-1.02, .12, low) - toss * .3, bx = .33, by = -.8, dx = Math.cos(na), dy = Math.sin(na), px = bx + dx * K.nl, py = by + dy * K.nl, mx = bx + dx * K.nl * .5 + dy * .035, my = by + dy * K.nl * .5 - dx * .035;
  g.fillStyle = hair; g.beginPath(); limb(g, [[bx - .1, by - .16], [mx + dy * .1, my - dx * .1], [px + dy * .075, py - dx * .075], [px + dx * .05 + dy * .06, py + dy * .05 - dx * .06]], o.kind === 'horse' ? [.03, .06, .055, .03] : [.012, .026, .03, .02]); g.fill();
  g.fillStyle = coat; g.beginPath(); limb(g, [[bx - .07, by + .03], [mx, my], [px, py]], [.215 * K.nw, .132 * K.nw, .088]); g.fill();
  g.save(); g.translate(px, py); g.rotate(mix(.62, 1.02, low) - toss);
  const L = K.hl; for (const [e, col] of [[0, css(dk)], [.05, css(c)]]) { g.fillStyle = col; g.save(); g.translate(-.035 + e, -.06); g.rotate(-.87 + low * .75); g.beginPath(); blob(g, [[-.028, .01], [-.032, -K.ear * .55], [0, -K.ear * 1.08], [.03, -K.ear * .5], [.026, .01]]); g.fill(); g.restore(); }
  g.fillStyle = css(c); g.beginPath(); blob(g, [[-.07, -.05], [.02, -.098], [L * .4, -.082], [L * .78, -.052], [L * 1.02, -.04], [L * 1.06, .02], [L * .95, .062], [L * .66, .05], [L * .42, .085], [.06, .11], [-.06, .07]]); g.fill();
  oval(g, L * .97, .008, .052, .05, o.kind === 'donkey' ? 'rgba(236,224,206,.8)' : 'rgba(34,20,28,.45)'); oval(g, L * .36, -.035, .014, .012, '#140c12');
  g.strokeStyle = o.kind === 'donkey' ? '#8a5a34' : '#5c2c26'; g.lineWidth = .017; g.beginPath(); g.moveTo(L * .7, -.056); g.lineTo(L * .66, .05); g.moveTo(.03, -.095); g.quadraticCurveTo(.05, .02, .04, .1); g.moveTo(L * .68, -.01); g.lineTo(.05, .02); g.stroke(); // the halter
  g.restore();
  if (o.kind === 'donkey') { g.strokeStyle = hair; g.lineWidth = .022; g.beginPath(); g.moveTo(.17, -.98); g.quadraticCurveTo(.21, -.86, .2, -.72); g.stroke(); }
  if (o.tack === 'his') { // «بزيونٌ مسكيٌّ وأزرق»: dark musk, a blue figure and blue borders
    g.fillStyle = '#2f1f1d'; g.fill(HISCLOTH); g.save(); g.clip(HISCLOTH);
    g.fillStyle = '#2d5fa6'; g.fillRect(-.5, -.665, .9, .035); g.fillRect(-.385, -1, .03, .5); g.fillRect(.25, -1, .03, .5); g.fillStyle = '#7fb0e6'; g.fillRect(-.5, -.672, .9, .008); g.fillRect(-.5, -.632, .9, .008);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 3; j++) { g.fillStyle = '#3f78c4'; g.save(); g.translate(-.31 + i * .09 + (j % 2) * .045, -.73 - j * .075); g.rotate(Math.PI / 4); g.fillRect(-.015, -.015, .03, .03); g.restore(); } g.restore();
    g.strokeStyle = '#2d5fa6'; g.lineWidth = .02; g.beginPath(); for (let i = 0; i < 12; i++) { const a = -.4 + i * .064; g.moveTo(a, -.595); g.lineTo(a, -.545); } g.moveTo(.28, -.9); g.quadraticCurveTo(.42, -.8, .5, -.74); g.stroke();
    g.fillStyle = '#3a2522'; g.beginPath(); blob(g, [[-.24, -.94], [-.25, -1.05], [-.18, -1.04], [-.04, -.98], [.08, -1.05], [.14, -1.03], [.13, -.93]]); g.fill();
  } else if (o.tack === 'saddle') { g.fillStyle = o.cloth; g.fill(CLOTH); g.strokeStyle = 'rgba(255,226,170,.6)'; g.lineWidth = .014; g.stroke(CLOTH); g.fillStyle = '#4a2c1e'; g.beginPath(); blob(g, [[-.18, -.93], [-.2, -1.03], [-.12, -1.02], [0, -.97], [.09, -1.04], [.13, -.95]]); g.fill(); }
  else if (o.tack === 'pack') { g.fillStyle = o.cloth; g.beginPath(); blob(g, [[-.3, -.96], [-.32, -.66], [-.18, -.53], [.05, -.54], [.17, -.68], [.14, -1], [-.02, -1.1], [-.2, -1.08]]); g.fill(); g.strokeStyle = 'rgba(50,28,20,.5)'; g.lineWidth = .016; g.beginPath(); g.moveTo(-.2, -1.07); g.quadraticCurveTo(-.23, -.8, -.18, -.55); g.moveTo(.04, -1.07); g.quadraticCurveTo(.07, -.8, .04, -.55); g.stroke(); }
  if (o.man) { // a man in the saddle: his robe over the flank, then the upper body of man()
    const M = o.man, h = 1.2 / (o.sc || 1); g.save(); g.translate(-.05, -.98 + .5 * h); g.scale(h, h); g.beginPath(); g.moveTo(-.125, -.52); g.bezierCurveTo(-.17, -.4, -.1, -.24, -.02, -.12); g.lineTo(.1, -.12); g.bezierCurveTo(.13, -.26, .17, -.4, .12, -.52); g.closePath(); g.fillStyle = M.robe; g.fill(); g.fillStyle = 'rgba(0,0,0,.18)'; g.fill(); oval(g, .06, -.105, .055, .02, '#1b1218'); upper(g, M); g.restore();
  }
  g.restore();
}
// him on his mount. The outline below is ride()'s own cloak in scenes/holy.js, with the disc and the veil: only that much of
// Holy.draw's picture is kept, so its mount and red cloth stay out. All three parts wind the same way, so they add up.
const HIS = { kind: 'horse', coat: [214, 206, 196], hair: [150, 140, 138], tack: 'his' };
function imamUp(g, x, y, h, dir, ph, walk, T, a) {
  const by = y - Math.abs(Math.sin(ph)) * h * .0096 * walk;
  g.save(); g.globalAlpha *= a; equid(g, x, y, h * .8, dir, { ...HIS, ph, walk, t: T });
  g.translate(x, 0); g.scale(dir, 1); g.translate(-x, 0);
  const r = h * .072, sw = h * .1425, wh = h * .86, sx = x - wh * .62 * .04, sy = by - wh * .72 - wh * .16, ny = sy - h * .36, hy = ny - r * 1.1;
  g.beginPath(); g.moveTo(sx - r * .6, ny); g.quadraticCurveTo(sx - sw * .85, ny + r * .15, sx - sw * .9, ny + r * 1.1); g.bezierCurveTo(sx - sw, sy - h * .1, sx - sw * .9, sy, sx - sw * 1.1, sy + h * .2);
  g.quadraticCurveTo(sx, sy + h * .26, sx + sw * 1.3, sy + h * .2); g.bezierCurveTo(sx + sw * 1.1, sy, sx + sw, sy - h * .1, sx + sw * .9, ny + r * 1.1); g.quadraticCurveTo(sx + sw * .85, ny + r * .15, sx + r * .6, ny); g.closePath();
  g.moveTo(sx + r * 2.56, hy - r * .2); g.arc(sx, hy - r * .2, r * 2.56, 0, TAU, true); g.closePath(); g.rect(sx + r * 1.75, hy, -r * 3.5, r * 3.9);
  g.clip(); Holy.draw(g, { who: 'askari', pose: 'ride', mount: 'horse', x, y: by, h, t: 0, amb: 1, glow: .14 }); g.restore();
}
function label(g, txt, x, y, size, a) { // words cut from a caption, over a soft dark pool
  if (a <= .01) return;
  g.font = `${size.toFixed(1)}px ${FONT.naskh}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = enDir();
  const s = enTr(txt), hw = g.measureText(s).width / 2;
  if (window.EN?.on) { const q = g.getTransform(), l = -q.e / q.a, r = l + g.canvas.width / q.a; x = Math.max(l + hw + 8, Math.min(r - hw - 8, x)); } // the longer English stays in the frame; enFit does not know this context's pan
  g.save(); g.translate(x, y - size * .3); g.scale(hw + size * 2, size * 1.7); g.fillStyle = rad(g, 0, 0, 1, [[0, `rgba(20,12,24,${.8 * a})`], [.6, `rgba(20,12,24,${.52 * a})`], [1, 'rgba(20,12,24,0)']]); g.fillRect(-1, -1, 2, 2); g.restore();
  g.fillStyle = `rgba(243,217,143,${a})`; g.fillText(s, x, y);
}
const F = { blob, limb, man, equid, imamUp, label };

// ---------- A: the street ----------
const EYE = 4.6, ZW = 12, LANE = 8.2, GA = [-5.3, 6.6], GB = [-3.25, 10.9], OPEN = [.2, .8]; // the gate's face runs from GA to GB, turned to the street
const camera = (W, H) => {
  const wide = W > 820, f = wide ? Math.min(H * .8, W * .52) : Math.min(H * .56, W * 1.28), vx = W * (wide ? .47 : .5), vy = H * (wide ? .25 : .46);
  return { wide, f, vx, vy, P: (x, y, z) => [vx + f * x / z, vy - f * (y - EYE) / z] };
};
const gate = (P, t, y) => P(mix(GA[0], GB[0], t), y, mix(GA[1], GB[1], t));
// a pointed opening on a wall G(t, y), from t = lo to hi, springing at sp, its crown at top
const pointed = (G, lo, hi, sp, top) => { const a = [G(lo, 0)], mm = (lo + hi) / 2, w = (hi - lo) / 2; for (let k = 0; k <= 40; k++) { const u = -Math.cos(k / 40 * Math.PI); a.push(G(mm + u * w, sp + (top - sp) * (1 - Math.abs(u) ** 1.75) ** .72)); } a.push(G(hi, 0)); return a; };
function palm(q, x, y, h, air, r) {
  const c = mixA([58, 92, 74], air, .35), k = mixA([98, 72, 62], air, .35), top = y - h * .8; q.fillStyle = css(k); q.beginPath(); limb(q, [[x + h * .05, y], [x + h * .03, y - h * .45], [x, top]], [h * .024, h * .017, h * .015]); q.fill();
  for (let i = 0; i < 15; i++) {
    const an = -Math.PI * (-.08 + i * 1.16 / 14), len = h * (.32 + r() * .07), ex = x + Math.cos(an) * len, ey = top + Math.sin(an) * len * .55 + h * .1, mx = x + Math.cos(an) * len * .55, my = top - h * .02 + Math.sin(an) * len * .95;
    q.strokeStyle = css(mixA(c, [214, 214, 150], c01(Math.cos(an)) * .4 + (i % 2) * .08)); q.lineWidth = Math.max(.7, h * .008); q.beginPath(); q.moveTo(x, top); q.quadraticCurveTo(mx, my, ex, ey);
    for (let j = 2; j < 14; j++) { const u = j / 14, a = (1 - u) ** 2, b = 2 * u * (1 - u), d = u * u, X = a * x + b * mx + d * ex, Y = a * top + b * my + d * ey, l = h * .08 * Math.sin(Math.PI * (u * .8 + .15)); q.moveTo(X + Math.cos(an) * l * .5, Y + l); q.lineTo(X, Y); q.lineTo(X + Math.cos(an) * l * .8, Y - l * .3); } q.stroke();
  }
}
function plaster(q, r, x, y, w, h, m, lit = .13) { // stains, cracks, the damp at the foot
  q.save(); q.beginPath(); q.rect(x, y, w, h); q.clip();
  for (let i = 0; i < Math.min(500, w * h / (m * m) * 1.5); i++) { const a = x + r() * w, b = y + r() * h, s = m * (.25 + r() * .8); q.fillStyle = rad(q, a, b, s, [[0, r() > .5 ? `rgba(255,240,214,${lit})` : 'rgba(104,62,72,.11)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(a - s, b - s, s * 2, s * 2); }
  for (let i = 0; i < w / m; i++) { let a = x + r() * w, b = y + r() * h * .7; q.strokeStyle = 'rgba(96,58,58,.24)'; q.lineWidth = Math.max(.5, m * .013); q.beginPath(); q.moveTo(a, b); for (let k = 0; k < 4; k++) q.lineTo(a += (r() - .5) * m * .22, b += m * (.08 + r() * .14)); q.stroke(); }
  q.fillStyle = lin(q, 0, y + h - m * .8, 0, y + h, [[0, 'rgba(92,54,62,0)'], [1, 'rgba(92,54,62,.36)']]); q.fillRect(x, y + h - m * .8, w, m * .8); q.restore();
}
const STEP = [[0, 0], [0, .34], [.17, .34], [.17, .66], [.33, .66], [.33, .95], [.5, .95], [.5, .66], [.66, .66], [.66, .34], [.83, .34], [.83, 0]];
const merlons = (q, pt, x0, x1, y, st, c) => { for (let a = x0; a < x1 - st * .5; a += st) poly(q, STEP.map(([u, v]) => pt(a + u * st, y + v * .62)), c); };
function paintStreet(W, H, d, C, x0, WW) {
  const { P, f } = C, c = mk(WW * d, H * d), q = c.getContext('2d'), r = rng(216), air = [226, 208, 206]; q.scale(d, d); q.translate(-x0, 0); q.lineCap = 'round'; q.lineJoin = 'round';
  // the spiral minaret of the city, far off; roofs and palms before it
  { const z = 150, m = f / z, [tx, ty] = P(C.wide ? 4 : -2, 0, z), hh = m * 50; for (let i = 0; i < 6; i++) { const w0 = m * 17 * (1 - i * .145), y0 = ty - hh * (i / 6.4), h1 = hh / 6.4, co = mixA([204, 164, 144], air, .42 - i * .02); q.fillStyle = lin(q, tx - w0, 0, tx + w0, 0, [[0, css(mixA(co, [120, 88, 118], .34))], [.6, css(co)], [1, css(mixA(co, [255, 238, 210], .4))]]); q.beginPath(); q.moveTo(tx - w0, y0); q.lineTo(tx + w0, y0); q.lineTo(tx + w0 * .94, y0 - h1 * 1.03); q.lineTo(tx - w0 * .94, y0 - h1 * 1.03); q.fill(); line(q, [tx - w0 * 1.03, y0 - h1 * .12], [tx + w0 * 1.03, y0 - h1 * .8], Math.max(1, m * 1.1), 'rgba(120,84,108,.4)'); } q.fillStyle = css(mixA([204, 164, 144], air, .35)); q.fillRect(tx - m * 2.4, ty - hh * 1.04, m * 4.8, hh * .12); }
  for (const [a, b, z, h] of [[-9, 2, 30, 7.6], [1, 8, 27, 7], [7, 16, 31, 8.4], [15, 24, 28, 7.4], [22, 36, 30, 8.2], [34, 50, 28, 7.2]]) { const A = P(a, h, z), B = P(b, 0, z), m = f / z; q.fillStyle = css(mixA([222, 184, 152], air, .45)); q.fillRect(A[0], A[1], B[0] - A[0], B[1] - A[1]); q.fillStyle = css(mixA([150, 108, 116], air, .45)); for (let x = a + .8; x < b - .6; x += 1.7) { const s = P(x, h - 1.1, z); q.beginPath(); q.roundRect(s[0], s[1], m * .6, m, [m * .3, m * .3, 0, 0]); q.fill(); } }
  for (const [x, z, h] of [[-1.5, 26, 10.4], [3.6, 24, 9.6], [6.4, 23, 10.2], [13.5, 25, 10.8], [18, 24, 9.4], [27, 26, 10.6]]) { const [a, b] = P(x, 0, z); palm(q, a, b, f * h / z, air, r); }
  const gy = P(0, 0, ZW)[1]; q.fillStyle = lin(q, 0, gy, 0, H, [[0, '#e2c39a'], [.4, '#cfa67c'], [1, '#8d6250']]); q.fillRect(x0, gy - 1, WW, H - gy + 2); // the ground
  // the palace wall: half-round buttresses, a band of cut stucco, stepped merlons. Past x = 7.6 it gives way to houses.
  const m = f / ZW, XW = 7.6, hw = 6.2, A = P(-3.6, hw, ZW), B = P(XW, 0, ZW), ww = B[0] - A[0];
  merlons(q, (a, b) => P(a, b, ZW), -3.3, XW, hw, .8, '#e6c39a');
  q.fillStyle = lin(q, 0, A[1], 0, B[1], [[0, '#edcda2'], [.6, '#deb387'], [1, '#c4936f']]); q.fillRect(A[0], A[1], ww, B[1] - A[1]); plaster(q, r, A[0], A[1], ww, B[1] - A[1], m);
  { const s = P(-3.6, 5.7, ZW), h = m * .62; q.fillStyle = '#b8846a'; q.fillRect(s[0], s[1], ww, h); q.strokeStyle = 'rgba(255,232,196,.85)'; q.lineWidth = Math.max(.8, m * .03); q.beginPath(); for (let x = s[0] + h * .5; x < s[0] + ww; x += h * .9) star8(q, h * .36, (a, b) => [x + a, s[1] + h / 2 + b]); q.stroke(); q.fillStyle = 'rgba(255,238,208,.7)'; q.fillRect(s[0], s[1], ww, m * .05); q.fillStyle = 'rgba(80,44,62,.3)'; q.fillRect(s[0], s[1] + h, ww, m * .09); }
  for (let x = -1.35; x < XW; x += 2.95) { const a = P(x - .55, hw - 1.25, ZW), b = P(x + .55, 0, ZW), w = b[0] - a[0], h = b[1] - a[1]; poly(q, [[a[0], a[1] + m * .2], [a[0] - m * .6, a[1] + m * .7], [a[0] - m * .6, b[1]], [a[0], b[1]]], 'rgba(92,52,74,.26)'); q.fillStyle = lin(q, a[0], 0, b[0], 0, [[0, '#a8755f'], [.3, '#cb9a75'], [.72, '#f3d6ac'], [1, '#e2ba8e']]); q.fillRect(a[0], a[1], w, h); oval(q, a[0] + w / 2, a[1], w / 2, m * .13, '#f6deb8'); q.fillStyle = lin(q, 0, b[1] - m, 0, b[1], [[0, 'rgba(92,54,62,0)'], [1, 'rgba(92,54,62,.34)']]); q.fillRect(a[0], b[1] - m, w, m); }
  // the houses, their doors, lattices and awnings
  const COL = [['#33607e', '#e6d8bc'], ['#a5493f', '#ecd9b2'], ['#6c5a8c', '#e4d4bc'], ['#b9812f', '#efdfb6']];
  [[XW, 11.2, 4.6], [11.2, 14.6, 5.2], [14.6, 18.6, 4.4], [18.6, 23, 5]].forEach(([a, b, h], i) => {
    const s = P(a, h, ZW), e = P(b, 0, ZW), w = e[0] - s[0], hh = e[1] - s[1], tone = i % 2 ? [236, 206, 166] : [224, 186, 148]; q.fillStyle = lin(q, 0, s[1], 0, e[1], [[0, css(mixA(tone, [255, 244, 224], .3))], [1, css(mixA(tone, [150, 98, 86], .4))]]); q.fillRect(s[0], s[1], w, hh); plaster(q, r, s[0], s[1], w, hh, m); q.fillStyle = '#f7e2bf'; q.fillRect(s[0] - 1, s[1] - m * .08, w + 2, m * .13); q.fillStyle = 'rgba(88,48,66,.26)'; q.fillRect(s[0], s[1] + m * .05, w, m * .08);
    for (let x = a + .4; x < b - .2; x += .7) { const u = P(x, h - .5, ZW); q.fillStyle = '#6a4436'; q.fillRect(u[0], u[1], m * .11, m * .11); }
    const D = P(a + .6, 2.3, ZW), dw = m * 1.05; q.fillStyle = '#3a2228'; q.beginPath(); q.roundRect(D[0], D[1], dw, e[1] - D[1], [dw / 2, dw / 2, 0, 0]); q.fill();
    const L = P(b - 1.35, h - .95, ZW), lw = m * .8, lh = m; q.fillStyle = '#5a3630'; q.fillRect(L[0], L[1], lw, lh); q.strokeStyle = '#c2925e'; q.lineWidth = Math.max(.7, m * .025); q.beginPath(); for (let k = 0; k <= 5; k++) { q.moveTo(L[0] + lw * k / 5, L[1]); q.lineTo(L[0] + lw * k / 5, L[1] + lh); q.moveTo(L[0], L[1] + lh * k / 5); q.lineTo(L[0] + lw, L[1] + lh * k / 5); } q.stroke();
    const X0 = a + 1.8, X1 = b - .1, n = 7, u = P(X0, 2.3, ZW), v = P(X1, 0, ZW); q.fillStyle = 'rgba(60,32,48,.55)'; q.fillRect(u[0], u[1] + m * .25, v[0] - u[0], v[1] - u[1] - m * .25);
    for (let k = 0; k < n; k++) { const xa = mix(X0, X1, k / n), xb = mix(X0, X1, (k + 1) / n), p = [P(xa, 2.9, ZW), P(xb, 2.9, ZW), P(xb, 2.35, 11), P(xa, 2.35, 11)]; poly(q, p, COL[i][k % 2]); q.beginPath(); q.moveTo(p[3][0], p[3][1]); q.quadraticCurveTo((p[2][0] + p[3][0]) / 2, p[3][1] + m * .3, p[2][0], p[2][1]); q.fill(); }
  });
  // the gate: its lit face turned to the street, the pointed opening, a frame of stucco; the near tower in shade
  const G = (t, y) => gate(P, t, y), hg = 7.1, a0 = G(0, 0), a1 = G(1, 0);
  merlons(q, G, 0, 1, hg, .125, '#f0cfa2');
  poly(q, [a0, G(0, hg), G(1, hg), a1], lin(q, a0[0], 0, a1[0], 0, [[0, '#f8dfb4'], [1, '#e9c194']]));
  poly(q, [a1, G(1, hg), P(-3.1, hg, ZW), P(-3.1, 0, ZW)], '#b98668');
  poly(q, [G(.09, 0), G(.09, 6.3), G(.91, 6.3), G(.91, 0)], '#c08c6c');
  q.strokeStyle = 'rgba(255,234,198,.9)'; q.lineWidth = Math.max(.8, f * .0032); q.beginPath();
  const star = (t, y, s) => star8(q, s, (a, b) => G(t + a * .21, y + b));
  for (let y = .4; y < 6; y += .52) { star(.135, y, .2); star(.865, y, .2); } for (let t = .245; t < .8; t += .1) star(t, 6, .2); for (let t = .21; t < .82; t += .085) star(t, 5.45, .16); q.stroke();
  poly(q, pointed(G, OPEN[0] - .035, OPEN[1] + .035, 3.1, 5.15), '#f7e0b8'); poly(q, pointed(G, OPEN[0], OPEN[1], 3.05, 4.95), lin(q, G(.2, 0)[0], 0, G(.8, 0)[0], 0, [[0, '#1c1018'], [.55, '#2b1922'], [1, '#4a2e30']]));
  q.save(); q.clip(); // the passage: its far side and the daylight on its floor
  { const n = G(.2, 0), e = G(.8, 0), y0 = G(.8, 5)[1], w = f * .16; q.fillStyle = lin(q, e[0] - w * .5, 0, e[0], 0, [[0, 'rgba(110,70,58,0)'], [1, 'rgba(178,122,88,.75)']]); q.fillRect(e[0] - w * .5, y0, w * .5, e[1] - y0); poly(q, [n, e, [n[0], e[1]]], lin(q, (n[0] + e[0]) / 2, (n[1] + e[1]) / 2, n[0], e[1], [[0, 'rgba(206,150,106,.5)'], [1, 'rgba(110,66,58,.12)']])); } q.restore();
  const nx = a0[0], ny = P(0, hg, GA[1])[1], fy = a0[1]; q.fillStyle = lin(q, nx - f * .7, 0, nx, 0, [[0, '#6b4452'], [1, '#a4735f']]); q.fillRect(x0, ny, nx - x0, fy - ny); if (nx > x0) plaster(q, r, x0, ny, nx - x0, fy - ny, f / 7); merlons(q, (a, b) => P(a, b, GA[1]), GA[0] - .75 * 8, GA[0], hg, .75, '#a4735f');
  poly(q, [[x0, fy], [nx, fy], P(GA[0] - .9, 0, 5.2), [x0, P(0, 0, 5.2)[1]]], 'rgba(80,44,66,.32)');
  // the beaten earth: blots, pebbles, the marks of hooves
  q.save(); q.beginPath(); q.rect(x0, gy + 1, WW, H); q.clip();
  for (let k = 0; k < 130; k++) { const z = 1 / mix(1 / 11.5, 1 / 4.6, r()), y = P(0, 0, z)[1], X = x0 + r() * WW, s = f * (.5 + r()) / z; q.save(); q.translate(X, y); q.scale(1, .28); q.fillStyle = rad(q, 0, 0, s, [[0, r() > .5 ? 'rgba(255,236,206,.15)' : 'rgba(104,60,62,.14)'], [1, 'rgba(0,0,0,0)']]); q.fillRect(-s, -s, s * 2, s * 2); q.restore(); }
  for (let k = 0; k < WW * 1.1; k++) { const z = 1 / mix(1 / 11.8, 1 / 4.5, r()), y = P(0, 0, z)[1], X = x0 + r() * WW, s = Math.max(.5, f * (.012 + r() * .022) / z); if (k % 4) { oval(q, X + s * .5, y + s * .3, s, s * .5, 'rgba(84,48,48,.24)'); oval(q, X, y, s, s * .55, k % 3 ? 'rgba(250,228,192,.5)' : 'rgba(146,102,82,.5)'); } else { q.strokeStyle = 'rgba(96,56,52,.34)'; q.lineWidth = s * .6; q.beginPath(); q.ellipse(X, y, s * 2.2, s * 1.1, 0, .5, 5.2); q.stroke(); } }
  q.restore(); q.save(); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = .1; q.restore();
  return c;
}
// who fills the street
const COATS = { horse: [[122, 66, 42], [92, 54, 40], [66, 46, 44], [158, 98, 58], [104, 84, 82]], mule: [[108, 78, 62], [134, 104, 82], [82, 64, 62], [150, 120, 92]], donkey: [[140, 126, 122], [118, 102, 96], [156, 138, 122], [98, 84, 82]] };
const ROBES = [[70, 92, 128], [126, 62, 62], [84, 104, 84], [104, 82, 120], [148, 104, 60], [62, 74, 92], [116, 88, 78], [156, 128, 92]], TCS = ['#f0e6d2', '#d8c7a4', '#e4dccf', '#c2ad8a', '#b9c0c8'], CLO = ['#8e3b36', '#3f6b52', '#9a6a2c', '#6a4470', '#7c5a3e'];
const SIZE = { horse: 1.46, mule: 1.34, donkey: 1.06 };
const CROWD = (() => {
  const R = rng(215), out = [], pick = (a) => a[R() * a.length | 0], who = () => { const c = pick(ROBES); return { robe: css(c), dark: css(mixA(c, [20, 14, 26], .35)), inner: pick(['#d2bd9c', '#b9a48c', '#e0d0b0']), tc: pick(TCS), sash: pick(['#3a2430', '#5a3a26', '#2b2f45']) }; };
  [5, 5.75, 6.5, 7.25, 8, 8.8, 9.6, 10.5].forEach((z, row) => { for (let x = -2.5 + (row % 2) * .9 + (z < 6 ? -.6 : 0); x < 15; x += 1.95 + R() * .75) {
    const k = R(), kind = k < .36 ? 'horse' : k < .68 ? 'mule' : 'donkey', dir = R() > .5 ? 1 : -1, zz = z + (R() - .5) * .45, up = kind !== 'donkey' && R() < .3 && zz > LANE + .1, s = SIZE[kind] * (.94 + R() * .12), tack = up ? 'saddle' : pick(kind === 'donkey' ? ['pack', 'pack', null] : ['saddle', 'saddle', 'pack', null]);
    out.push({ x, z: zz, dir, s, kind, coat: pick(COATS[kind]), tack, cloth: pick(tack === 'pack' ? ['#b08a5a', '#8c6a4c', '#a59272'] : CLO), man: up ? who() : null, a: R() * TAU, v: .8 + R() * .7 });
    if (R() < (up ? .4 : .92)) out.push({ x: x + dir * (s * .62 + .3) + (R() - .5) * .2, z: zz + (R() > .5 ? .16 : -.16), dir: R() > .35 ? -dir : dir, h: 1.66 + R() * .14, who: who(), mood: R(), a: R() * TAU, v: .8 + R() * .8 });
  } });
  return out;
})();
const SHAK = { robe: '#6f7440', dark: '#4a4e2a', inner: '#e6d9b4', tc: '#f2ead6', sash: '#4a3020' }, BAWW = { robe: '#7a2f3c', dark: '#54202c', inner: '#d9b36a', tc: '#e9dcc0', sash: '#c9a54e' };
// where he is on his way in and out; how open and how quiet the road is at a place along the street
const RIDE = [[.245, 11.5], [.345, 5.8], [.545, -2.4], [.6, -7.4]], BACK = [[.746, -7.4], [.765, -4.2], [.826, 11.5]];
const along = (K, p) => { let i = 1; while (i < K.length - 1 && p > K[i][0]) i++; return mix(K[i - 1][1], K[i][1], seg(p, K[i - 1][0], K[i][0])); };
const CUT1 = .655, CUT2 = .835, CALL = .7;
const hisX = (p) => along(p < CUT1 ? RIDE : BACK, p);
function road(x, p) { // [open, quiet]
  if (p >= CUT1) { const q = p - CALL - (x + 3) * .0012; return [smooth(seg(q, .006, .032)), smooth(seg(q, 0, .02))]; }
  const hx = p < .245 ? 40 : hisX(p); return [smooth(seg(x, hx - 5.6, hx - 2.4)), smooth(seg(x, hx - 7.4, hx - 4))];
}
const PAN = [[0, 1.4], [.1, 2.2], [.24, 4.4], [.3, 6.6], [.345, 5.4], [.545, -2], [.58, -3.1], [.654, -2.7], [.656, -1.6], [.764, -3], [.795, 2.6], [.826, 6.4]];
const R31 = rng(31), CLOUDS = Array.from({ length: 8 }, () => [R31(), .06 + R31() * .6, .16 + R31() * .22, .012 + R31() * .012]), PUFF = Array.from({ length: 46 }, () => [R31(), R31(), R31(), R31()]);

function drawStreet(g, p, T, W, H, C, st) {
  const { P, f, wide } = C, late = p >= CUT1;
  g.fillStyle = lin(g, 0, 0, 0, C.vy + f * .2, late ? [[0, '#7f9cc0'], [.55, '#d9c8c6'], [1, '#f6dcb4']] : [[0, '#6fa5cc'], [.6, '#c5dbdc'], [1, '#f3e6cc']]); g.fillRect(0, 0, W, H);
  for (const [a, b, l, h] of CLOUDS) { const rx = l * W; g.save(); g.translate(((a + p * .15) % 1.2 - .1) * W, b * (C.vy + f * .05)); g.scale(1, h * H / rx); g.fillStyle = rad(g, 0, 0, rx, [[0, 'rgba(255,250,240,.7)'], [1, 'rgba(255,250,240,0)']]); g.fillRect(-rx, -rx, rx * 2, rx * 2); g.restore(); }
  const pan = wide ? 0 : -keyAt(PAN, p) * f / LANE; const Z = 1 + (wide ? .07 : .04) * (late ? smooth(seg(p, CUT1, .74)) * (1 - smooth(seg(p, .75, .8))) : 1 - smooth(seg(p, 0, .26)) + .8 * smooth(seg(p, .53, .6))), fx = W * (wide ? .3 : .5), fy = H * .72;
  g.save(); g.translate(fx * (1 - Z), fy * (1 - Z)); g.scale(Z, Z); g.translate(pan, 0); g.drawImage(st.L, st.x0, 0, st.WW, H); // a slow push in at the jam and at the gate
  const all = [], sun = late ? -.9 : -.45;
  const shade = (x, y, m, w) => { g.fillStyle = 'rgba(74,38,58,.3)'; g.beginPath(); g.ellipse(x + m * sun * w * .5, y, m * (w * .62 + Math.abs(sun) * w * .4), m * .1, 0, 0, TAU); g.fill(); };
  for (const o of CROWD) {
    const [op, quiet] = road(o.x, p), z1 = o.z > LANE ? 11.4 - (11.4 - o.z) * .42 : 4.75 + (o.z - 4.75) * .25, z = mix(o.z, z1, op), m = f / z, [x, y] = P(o.x, 0, z); if (x + pan < -m * 1.6 || x + pan > W + m * 1.6) continue;
    const loud = 1 - quiet, walk = Math.sin(Math.PI * op), ph = op * 11 + o.a, ln = (a, b) => [mix(a[0], b[0], loud), mix(a[1], b[1], loud)];
    all.push([z, () => {
      if (o.kind) {
        const n = Math.sin(T * o.v * 1.9 + o.a), jig = Math.sin(T * o.v * 3.1 + o.a * 2) * loud * .02;
        shade(x, y, m, o.s * .75); equid(g, x + jig * m, y, o.s * m, o.dir, { ...o, low: mix(.12 + .1 * Math.sin(o.a), .78 + .2 * Math.sin(o.a * 3), quiet), toss: loud * (.12 + .55 * Math.max(0, n) ** 3), ph, walk, paw: loud * Math.max(0, Math.sin(T * o.v * 1.4 + o.a * 1.7)) ** 6, t: T, man: o.man && { ...o.man, arms: loud > .02 ? [null, ln([.07, -.58], [.27, -.98 + .08 * Math.sin(T * 4 + o.a)])] : null }, sc: o.s / 1.46 });
      } else {
        const wv = Math.sin(T * o.v * 4 + o.a), hi = ln([.06, -.575], [.25 + wv * .05, -1.06 - wv * .05]), k = o.mood, arms = k < .3 ? [hi, null] : k < .5 ? [hi, ln([.07, -.58], [.3 - wv * .04, -.98 + wv * .06])] : k < .78 ? [[.3, -.68 + wv * .03 * loud], null] : null;
        shade(x, y, m, .34); man(g, x, y, o.h * m, o.dir, { ...o.who, arms, walk, ph, bow: loud * wv * .035 });
      }
    }]);
  }
  // the doorkeepers, and their call
  const call = late ? smooth(seg(p, CALL - .008, CALL)) * (1 - smooth(seg(p, .728, .738))) : 0;
  for (const [x, z] of [[-4.55, 6.35], [-2.75, 10.9]]) all.push([z, () => { const [a, b] = P(x, 0, z), h = 1.76 * f / z; shade(a, b, f / z, .34); line(g, [a - h * .2, b], [a - h * .2, b - h * 1.18], Math.max(1.2, h * .02), '#5a3a2a'); man(g, a, b, h, 1, { ...BAWW, arms: [[-.2, -.62], call > 0 ? [mix(.07, .17, call), mix(-.58, -.9, call)] : null] }); }]);
  // he comes, he leaves; the servant on foot after the mount
  const m = f / LANE, h = 1.75 * m, gy = P(0, 0, LANE)[1], X = (x) => C.vx + m * x, STRIDE = 3.6, ride = p < .245 ? 0 : p < .602 ? -1 : p > .746 && p < CUT2 ? 1 : 0, inside = (x) => 1 - seg(-x, 5.4, 6.9);
  if (ride) {
    const hx = hisX(p), sx = hx - ride * 1.75; all.push([LANE, () => { shade(X(hx), gy, m, 1.1 * inside(hx)); imamUp(g, X(hx), gy, h, ride, hx * STRIDE, 1, T, inside(hx)); }]);
    all.push([LANE + .12, () => { const y = P(0, 0, LANE + .12)[1]; g.save(); g.globalAlpha *= inside(sx); shade(X(sx), y, m, .34); man(g, X(sx), y, 1.68 * m, ride, { ...SHAK, walk: 1, ph: sx * 4.4 }); g.restore(); }]);
  }
  // the mount held by the servant: led out when he has gone in, waiting, led in at the call
  const lead = (hx, dir, walk) => { const x = X(hx), sx = X(hx + dir * 1.5); g.save(); g.globalAlpha *= inside(hx); shade(x, gy, m, 1.1); equid(g, x, gy, h * .8, dir, { ...HIS, ph: hx * STRIDE, walk, low: .3, t: T }); shade(sx, gy, m, .34); man(g, sx, gy, 1.68 * m, dir, { ...SHAK, walk, ph: hx * 4.4, arms: [[-.28, -.62], null] }); g.strokeStyle = '#4a2c22'; g.lineWidth = Math.max(1, m * .02); g.beginPath(); g.moveTo(sx - dir * m * .47, gy - m * 1.04); g.quadraticCurveTo(sx - dir * m * .55, gy - m * .9, x + dir * m * .98, gy - m * 1.2); g.stroke(); g.restore(); };
  if (p > .604 && p < CUT1) { const k = seg(p, .604, .642); all.push([LANE, () => lead(mix(-7.6, -2.6, k), 1, k < 1 ? 1 : 0)]); }
  if (late && p < .748) { const k = seg(p, .716, .746); all.push([LANE, () => lead(mix(-1.6, -7.6, k), -1, k > 0 && k < 1 ? 1 : 0)]); }
  // the near jamb and the tower, painted again over whoever is in the passage
  all.push([6.7, () => { const w = gate(P, OPEN[0], 0)[0] - st.x0, d = st.L.height / H; if (w > 1) g.drawImage(st.L, 0, 0, w * d, st.L.height, st.x0, 0, w, H); }]);
  all.sort((a, b) => b[0] - a[0]).forEach((e) => e[1]());
  // the dust of the jam: it lies down where the street falls quiet
  for (const [a, b, c, e] of PUFF) { const wx = -3 + a * 17, [op, quiet] = road(wx, p), z = 5 + b * 6, k = (1 - quiet) * .3 + Math.sin(Math.PI * op) * .24; if (k < .01) continue; const r0 = f / z * (.8 + c * 1.1), [x, y] = P(wx + Math.sin(T * .25 + e * 9) * .7, .35 + .9 * c + .25 * Math.sin(T * .4 + e * 20), z); g.fillStyle = rad(g, x, y, r0, [[0, `rgba(240,212,176,${k.toFixed(3)})`], [1, 'rgba(240,212,176,0)']]); g.fillRect(x - r0, y - r0, r0 * 2, r0 * 2); }
  if (call > 0) { const [x, y] = gate(P, .5, 3.5); label(g, 'هاتوا دابّة أبي محمّد', x, y, wide ? Math.min(28, f * .038) : 19, call); }
  g.restore();
  g.globalCompositeOperation = 'soft-light'; g.fillStyle = late ? 'rgba(255,140,70,.4)' : 'rgba(255,196,130,.14)'; g.fillRect(0, 0, W, H); g.globalCompositeOperation = 'source-over';
  g.fillStyle = lin(g, 0, H * .84, 0, H, [[0, 'rgba(24,12,20,0)'], [1, 'rgba(24,12,20,.55)']]); g.fillRect(0, H * .84, W, H * .16);
}

// ---------- B: his room at night ----------
// The mihrab's wall runs aslant from WA to WB, on the side he faces; the window and the door are in the back wall.
const NE = 2.7, NZ = 11, WA = [-3.9, 6.2], WB = [-1.15, NZ], HIM = [-1.05, 8.1], BED = [2.75, 9.1], WIN = [1.05, 1.5, 1.35, 3.05], DOOR = [3.15, 4.35];
const roomCam = (W, H) => { const wide = W > 820, f = wide ? Math.min(H * 1.36, W * .86) : Math.min(H * .62, W * 1.3), vx = W * (wide ? .39 : .43), vy = H * (wide ? .4 : .58); return { wide, f, P: (x, y, z) => [vx + f * x / z, vy - f * (y - NE) / z] }; };
const winPath = (q, P, e = 0) => { const [x, y, w, h] = WIN, a = P(x - e, y - e, NZ), b = P(x + w + e, h + e, NZ), r = (b[0] - a[0]) / 2; q.beginPath(); q.moveTo(a[0], a[1]); q.lineTo(a[0], b[1] + r); q.quadraticCurveTo(a[0] + r * .1, b[1] + r * .2, a[0] + r, b[1] - r * .1); q.quadraticCurveTo(b[0] - r * .1, b[1] + r * .2, b[0], b[1] + r); q.lineTo(b[0], a[1]); q.closePath(); };
function paintRoom(W, H, d, C) {
  const { P, f } = C, c = mk(W * d, H * d), q = c.getContext('2d'), r = rng(217), m = f / NZ; q.scale(d, d); q.lineCap = 'round'; q.lineJoin = 'round';
  const by = P(0, 0, NZ)[1]; q.fillStyle = lin(q, 0, 0, 0, by, [[0, '#120c1e'], [.6, '#33254a'], [1, '#3e2c4c']]); q.fillRect(0, 0, W, by + 1); plaster(q, r, 0, 0, W, by, m, .035);
  { const s = P(0, 3.95, NZ)[1]; q.fillStyle = 'rgba(16,8,24,.45)'; q.fillRect(0, s, W, m * .42); q.strokeStyle = 'rgba(207,168,238,.34)'; q.lineWidth = Math.max(.7, m * .018); q.beginPath(); for (let x = 0; x < W + m; x += m * .42) star8(q, m * .16, (a, b) => [x + a, s + m * .21 + b]); q.stroke(); }
  { const a = P(DOOR[0], 2.5, NZ), b = P(DOOR[1], 0, NZ), w = b[0] - a[0], h = b[1] - a[1]; q.fillStyle = '#1b1020'; q.fillRect(a[0] - m * .1, a[1] - m * .1, w + m * .2, h + m * .1); q.fillStyle = lin(q, a[0], 0, b[0], 0, [[0, '#5a3a36'], [1, '#3a2430']]); q.fillRect(a[0], a[1], w, h); q.strokeStyle = 'rgba(214,160,110,.35)'; q.lineWidth = Math.max(1, m * .025); for (const v of [.08, .54]) for (const u of [.1, .54]) q.strokeRect(a[0] + w * u, a[1] + h * v, w * .36, h * .38); oval(q, a[0] + w * .08, a[1] + h * .52, m * .04, m * .04, '#c79a54'); } // the door
  { const a = P(5.15, 2.45, NZ), w = m * 1.25, h = m * 1.15; q.fillStyle = '#5a4668'; q.fillRect(a[0] - m * .09, a[1] - m * .09, w + m * .18, h + m * .18); q.fillStyle = '#170e22'; q.fillRect(a[0], a[1], w, h); // a niche in the wall with his books
    for (const v of [.5, 1]) { let x = a[0] + m * .06; const y = a[1] + h * v; while (x < a[0] + w - m * .22) { const bw = m * (.07 + r() * .07), bh = m * (.3 + r() * .14); q.fillStyle = css(mixA([[92, 52, 62], [58, 66, 104], [112, 84, 62], [70, 82, 78]][r() * 4 | 0], [20, 12, 30], .25)); q.fillRect(x, y - bh, bw, bh); q.fillStyle = 'rgba(243,217,143,.3)'; q.fillRect(x, y - bh * .8, bw, m * .015); x += bw + m * .012; } q.fillStyle = '#5a4668'; q.fillRect(a[0], y - m * .01, w, m * .04); } }
  winPath(q, P, .16); q.fillStyle = '#5a4668'; q.fill(); winPath(q, P, .05); q.fillStyle = '#1a1026'; q.fill();
  q.fillStyle = lin(q, 0, by, 0, H, [[0, '#4a3446'], [.5, '#33233a'], [1, '#120b18']]); q.fillRect(0, by, W, H - by); // the floor and its matting
  for (let z = 10.6; z > 4.4; z -= .42) line(q, P(-9, 0, z), P(12, 0, z), Math.max(.6, f / z * .01), 'rgba(222,186,170,.09)'); for (let x = -12; x < 16; x += .55) line(q, P(x, 0, NZ), P(x, 0, 4.2), 1, 'rgba(222,186,170,.06)');
  // the mihrab's wall and its niche
  const G = (t, y) => P(mix(WA[0], WB[0], t), y, mix(WA[1], WB[1], t)), T0 = -1.1; poly(q, [G(T0, 0), G(T0, 7), G(1, 7), G(1, 0)], lin(q, G(0, 0)[0], 0, G(1, 0)[0], 0, [[0, '#4e3452'], [1, '#6a4a60']]));
  q.fillStyle = lin(q, 0, 0, 0, G(1, 3)[1], [[0, 'rgba(12,6,20,.8)'], [1, 'rgba(12,6,20,0)']]); q.fillRect(0, 0, G(1, 0)[0], G(1, 3)[1]);
  poly(q, [G(.2, 0), G(.2, 3.45), G(.9, 3.45), G(.9, 0)], '#7d5866'); q.strokeStyle = 'rgba(243,217,143,.5)'; q.lineWidth = Math.max(1, f * .0024); q.beginPath(); for (let y = .3; y < 3.3; y += .36) for (const t of [.245, .855]) star8(q, .13, (a, b) => G(t + a * .2, y + b)); q.stroke();
  poly(q, pointed(G, .29, .81, 1.75, 3.05), '#c49a72'); poly(q, pointed(G, .325, .775, 1.72, 2.9), lin(q, G(.325, 0)[0], 0, G(.775, 0)[0], 0, [[0, '#2a1930'], [.5, '#5e3f56'], [1, '#8a6070']]));
  q.save(); q.clip(); q.strokeStyle = 'rgba(243,217,143,.32)'; q.lineWidth = Math.max(.8, f * .0018); q.beginPath(); for (let i = -5; i <= 5; i++) { q.moveTo(...G(.55, 1.72)); q.lineTo(...G(.55 + i * .05, 2.95)); } q.moveTo(...G(.3, 1.72)); q.lineTo(...G(.8, 1.72)); q.stroke(); q.restore();
  // his mat, laid toward the mihrab
  const n = [-.868, .497], M = (a, b) => P(HIM[0] - .05 + n[0] * a - n[1] * -b, .01, HIM[1] + n[1] * a - n[0] * b), rect = (a, b, w) => [M(a, -w), M(a, w), M(b, w), M(b, -w)]; poly(q, rect(1.05, -.75, .5), '#a98a66'); q.strokeStyle = '#6e3350'; q.lineWidth = Math.max(1, f * .004); q.beginPath(); rect(.95, -.65, .41).forEach((s, k) => q[k ? 'lineTo' : 'moveTo'](s[0], s[1])); q.closePath(); q.stroke();
  poly(q, [P(BED[0] - 1.05, .02, BED[1] - .42), P(BED[0] + 1.25, .02, BED[1] - .42), P(BED[0] + 1.2, .02, BED[1] + .42), P(BED[0] - 1, .02, BED[1] + .42)], '#574a58'); // the servant's bedding by the door
  grain(q, W, H, .12); return c;
}
const STARS = Array.from({ length: 34 }, () => [R31(), R31(), .5 + R31(), R31() * TAU]);
function drawRoom(g, p, T, W, H, C, st) {
  const { P, f } = C, k = seg(p, .84, 1), fl = .93 + .07 * Math.sin(T * 7) * Math.sin(T * 4.3); g.drawImage(st.R, 0, 0, W, H);
  // the window: the moon crosses it while he has not moved
  const a = P(WIN[0], WIN[3], NZ), b = P(WIN[0] + WIN[2], WIN[1], NZ), ww = b[0] - a[0], wh = b[1] - a[1], mx = a[0] + ww * mix(-.02, 1.02, k), my = a[1] + wh * (.3 + .8 * (k - .35) ** 2), R = ww * .17;
  g.save(); winPath(g, P); g.clip(); g.fillStyle = lin(g, 0, a[1], 0, b[1], [[0, '#101638'], [1, '#33407a']]); g.fillRect(a[0], a[1] - ww, ww, wh + ww);
  for (const [u, v, s, q] of STARS) oval(g, a[0] + ((u + 1 + k * .5) % 1) * ww, a[1] - ww * .1 + v * wh, s, s, `rgba(236,232,255,${(.5 + .3 * Math.sin(T * 1.3 + q)).toFixed(3)})`);
  g.fillStyle = rad(g, mx, my, R * 5, [[0, 'rgba(226,226,255,.55)'], [1, 'rgba(226,226,255,0)']]); g.fillRect(a[0], a[1] - ww, ww, wh + ww); oval(g, mx, my, R, R, '#f1ecdc'); oval(g, mx - R * .25, my - R * .1, R * .24, R * .2, 'rgba(178,172,186,.4)'); oval(g, mx + R * .3, my + R * .3, R * .18, R * .14, 'rgba(178,172,186,.35)');
  g.strokeStyle = '#2b1b30'; g.lineWidth = Math.max(1.4, f * .0045); g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(a[0] + ww * i / 4, a[1] - ww); g.lineTo(a[0] + ww * i / 4, b[1]); } for (let i = 0; i < 4; i++) { const y = mix(a[1], b[1], (i + .4) / 4); g.moveTo(a[0], y); g.lineTo(b[0], y); } g.stroke(); g.restore();
  // its light on the floor, going the other way
  { const s = mix(1.1, -1.5, k), e = [P(WIN[0] + s * .35, 0, 10.5), P(WIN[0] + WIN[2] + s * .35, 0, 10.5), P(WIN[0] + WIN[2] + s, 0, 7), P(WIN[0] + s, 0, 7)], l = lin(g, 0, e[0][1], 0, e[2][1], [[0, 'rgba(150,160,230,.3)'], [1, 'rgba(150,160,230,.05)']]), q = (o, w, v) => [mix(o[0], w[0], v), o[1]]; g.save(); g.globalCompositeOperation = 'lighter'; for (let i = 0; i < 4; i++) { const A = (i + .08) / 4, B = (i + .92) / 4; poly(g, [q(e[0], e[1], A), q(e[0], e[1], B), q(e[3], e[2], B), q(e[3], e[2], A)], l); } g.restore(); }
  // the lamp hung before the mihrab's wall
  const [lx, ly] = P(-2.35, 2.35, 8.6), z = f / 8.6; line(g, [lx, 0], [lx, ly - z * .16], Math.max(1, z * .012), '#1a1020');
  g.save(); g.globalCompositeOperation = 'lighter'; for (const [r, q] of [[3.4, .3], [.8, .5]]) { g.fillStyle = rad(g, lx, ly, z * r, [[0, `rgba(255,178,96,${q * fl})`], [.35, `rgba(255,160,90,${q * .36 * fl})`], [1, 'rgba(255,150,90,0)']]); g.fillRect(lx - z * r, ly - z * r, z * r * 2, z * r * 2); } g.restore();
  g.fillStyle = 'rgba(200,140,84,.85)'; g.beginPath(); g.moveTo(lx - z * .13, ly - z * .06); g.quadraticCurveTo(lx - z * .11, ly + z * .13, lx, ly + z * .15); g.quadraticCurveTo(lx + z * .11, ly + z * .13, lx + z * .13, ly - z * .06); g.closePath(); g.fill(); oval(g, lx, ly - z * .08, z * .026, z * .075 * fl, '#fff0c4');
  // he: nothing here depends on p or T
  { const [x, y] = P(HIM[0], .01, HIM[1]), h = 1.75 * f / HIM[1]; oval(g, x, y, h * .4, h * .035, 'rgba(12,6,18,.42)'); Holy.draw(g, { who: 'askari', pose: 'sujud', flip: true, x, y, h, t: 0, amb: .74, glow: .22 }); }
  // the servant: asleep, propped up, asleep again
  const up = smooth(seg(p, .872, .884)) * (1 - smooth(seg(p, .9, .914))), [x, y] = P(BED[0], .04, BED[1]), h = 1.68 * f / BED[1], br = (1 - up) * Math.sin(T * 1.3) * .004; g.save(); g.translate(x, y); g.scale(h, h);
  oval(g, .05, 0, .62, .04, 'rgba(10,6,16,.4)'); g.fillStyle = '#8b7a80'; g.beginPath(); g.roundRect(.3, -.1, .3, .1, .045); g.fill();
  g.save(); g.translate(.1, -.085); g.rotate(mix(1.45, .1, up)); // hip to head, along the bed, then upright
  g.fillStyle = '#5f6838'; g.beginPath(); blob(g, [[-.115, .05], [-.125, -.2], [-.15, -.33], [-.06, -.4], [.06, -.4], [.14, -.33], [.12, -.2], [.12, .05]]); g.fill(); g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); blob(g, [[.02, .05], [.03, -.2], [.05, -.38], [.14, -.33], [.12, -.2], [.12, .05]]); g.fill(); oval(g, 0, -.44, .052, .062, HEAD); g.translate(-.012, .47); turban(g, -.957, '#cfc4b0'); g.restore();
  g.fillStyle = lin(g, 0, -.25, 0, 0, [[0, '#7a5a80'], [1, '#3a2844']]); g.beginPath(); g.moveTo(-.56, 0); g.bezierCurveTo(-.58, -.12, -.5, -.13, -.44, -.1); g.bezierCurveTo(-.34, -.13, -.28, -.2 - up * .03, -.18, -.19 - up * .03); g.bezierCurveTo(-.05, -.18, .05, -.21 - br, .16 + (1 - up) * .16, -.19 - br + up * .03); g.quadraticCurveTo(.26 + (1 - up) * .12, -.08, .24 + (1 - up) * .12, 0); g.closePath(); g.fill();
  g.strokeStyle = 'rgba(214,186,224,.3)'; g.lineWidth = .01; g.beginPath(); g.moveTo(-.4, -.1); g.quadraticCurveTo(-.25, -.09, -.18, -.02); g.moveTo(-.14, -.17); g.quadraticCurveTo(-.02, -.1, .02, -.02); g.stroke(); g.restore();
  g.fillStyle = rad(g, W * .4, H * .6, Math.max(W, H) * .8, [[0, 'rgba(10,6,18,0)'], [.45, 'rgba(10,6,18,.08)'], [1, 'rgba(10,6,18,.75)']]); g.fillRect(0, 0, W, H);
}

S.rukub = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, H = Math.min(Hc, innerHeight), oy = Hc - H, T = reduced && t === 0 ? 1.3 : t; // a still page: the picture keeps one screen at the stage's foot
    const key = `${W}x${H}x${d}`, night = p >= CUT2;
    if (st.key !== key) { st.key = key; st.C = camera(W, H); st.B = roomCam(W, H); st.L = st.R = null; const m = st.C.wide ? 0 : st.C.f / LANE; st.x0 = Math.floor(-3.3 * m); st.WW = Math.ceil(W + 10.8 * m); }
    if (!night && !st.L) st.L = paintStreet(W, H, d, st.C, st.x0, st.WW);
    if (night && !st.R) st.R = paintRoom(W, H, d, st.B);
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'round'; g.lineJoin = 'round';
    if (oy > 0) { g.fillStyle = '#0e0a14'; g.fillRect(0, 0, W, oy); }
    g.save(); g.beginPath(); g.rect(0, oy, W, H); g.clip(); g.translate(0, oy);
    if (night) drawRoom(g, p, T, W, H, st.B, st); else drawStreet(g, p, T, W, H, st.C, st);
    let dip = 0; if (!reduced) for (const c of [CUT1, CUT2]) dip = Math.max(dip, 1 - smooth(seg(Math.abs(p - c), .001, .012)));
    if (dip > 0) { g.fillStyle = `rgba(14,10,20,${dip.toFixed(3)})`; g.fillRect(0, 0, W, H); }
    g.restore();
  },
};
})();
