(() => {
// بغل المستعين (al-Kafi 1:507, report 4, Ahmad b. al-Harith al-Qazwini from his father, the farrier).
// We stand in the shade of a great iwan, behind the caliph's high seat, and look out at the sunlit court. The caliph is
// that seat's dark back under its canopy and nothing more; al-'Askari only by Holy.draw ('askari'); the farrier wears
// the ochre robe and the leather apron all through; the trainers are faceless men by the far arcade.
//   -.05–.2   the mule alone; it rears (.045–.1), throws its hind feet (.125–.175); the trainers give way
//   .205–.27  he comes in, the farrier behind him   .275–.3 his sleeve on its quarters   .29–.37 it stands; it sweats
//   .375–.445 he goes to the seat, sits             .48–.58 the bridle: the farrier steps up and stops, he lays down
//             the taylasan, rises, bridles it, comes back, sits                       .6–.687 the saddle, the same way
//   .694–.736 he goes to its far side and mounts    .74–.805 the run round the court (each turn is out of sight, behind
//             the seat and behind the pier)         .805–.845 the hamlaja, an amble: the two legs of one side together
//   .848–.89  he gets down, goes to his place       .92–1 the farrier takes the rein and leads it on
// Invented (art): the court, iwan, seat, canopy, carpet, saddle stand, number of men, hour, colours, the rearing and
// the kick, the path of the ride. The mule is ours in every state; under the rider Holy's own mule is clipped away.
// ---------- the figure kit, copied from scenes/wazir.js (S.wazir.F) ----------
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
// a cusped pointed arch from the floor: base line, crown, width (adds to the current path)
function arch(g, x, w, base, top, n = 5) {
  const a = w / 2, sp = Math.min(base, top + w * .72), P = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / n, l = u <= 1, t = (l ? u : 2 - u) * Math.PI / 2; P.push([x + (l ? -1 : 1) * a * Math.cos(t), sp - (sp - top) * (Math.sin(t) * .84 + .16 * t / (Math.PI / 2))]); }
  g.moveTo(x - a, base); g.lineTo(x - a, sp);
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - x, dy = my - sp, l = Math.hypot(dx, dy) || 1, b = w * .075; g.quadraticCurveTo(mx + dx / l * b, my + dy / l * b, x1, y1); }
  g.lineTo(x + a, base); g.closePath();
}
// ---------- the mule: one drawing for every state (S.baghl.F.mule) ----------
// Units: 1 = its height at the withers; facing +x; y up is negative; origin on the ground under the trunk's middle.
// o: rear 0..1 (up on planted hind feet), kick 0..1 (hind feet thrown back), calm 0..1 (ears, head, tail), gait null |
// 'walk' | 'run' | 'amble' with dist (ground covered, same units), mv 0..1 how much the gait has taken hold, paw 0..1,
// sweat 0..1, bridle / saddle 0..1, t (ears, tail, breath only). Returns {back, bit, croup} in px.
const COAT = { hi: [176, 112, 66], mid: [139, 80, 45], lo: [84, 45, 30], leg: [38, 24, 26], pale: [214, 184, 148], wet: [62, 32, 27] };
const rot = ([x, y], [cx, cy], a) => { const c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c]; };
// two bones from A to B; the joint goes to the side `bend`
const joint = (A, B, a, b, bend) => { const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.min(a + b - .001, Math.max(.06, Math.hypot(dx, dy))), l = Math.hypot(dx, dy) || 1, k = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - k * k)); return [A[0] + dx / l * k - dy / l * h * bend, A[1] + dy / l * k + dx / l * h * bend]; };
const GAIT = { // step half-length, part of the cycle on the ground, lift, phase of [near hind, near fore, far hind, far fore], bob
  walk: { a: .17, st: .62, lift: .07, ph: [0, .25, .5, .75], bob: .006 },
  amble: { a: .2, st: .54, lift: .1, ph: [0, .06, .5, .56], bob: .004 }, // the easy pace: the two legs of one side go together
  run: { a: .34, st: .36, lift: .2, ph: [0, .46, .13, .6], bob: .035 },
};
function mule(g, X, Y, s, dir, o) {
  const { rear = 0, kick = 0, calm = 0, gait = null, dist = 0, sweat = 0, bridle = 0, saddle = 0, paw = 0, t = 0 } = o, mv = gait ? o.mv ?? 1 : 0;
  const G = GAIT[gait] || GAIT.walk, cyc = dist / (2 * G.a / G.st), run = gait === 'run' ? mv : 0;
  const C = Object.fromEntries(Object.entries(COAT).map(([k, c]) => [k, k === 'wet' || k === 'leg' ? c : mixc(c, COAT.wet, sweat * (k === 'pale' ? .15 : .52))]));
  const HIP = [-.36, -.6], SHO = [.3, -.58], pitch = -rear * .82 + kick * .34 + run * .05 * Math.sin(cyc * TAU + .6), piv = kick > 0 ? SHO : HIP;
  const dy = -mv * G.bob * (1 + Math.sin(cyc * TAU * (gait === 'run' ? 1 : 2))) + rear * .03;
  const B = (q) => { const r = rot(q, piv, pitch); return [r[0], r[1] + dy]; };
  g.save(); g.translate(X, Y); g.scale(s * dir, s); g.lineCap = g.lineJoin = 'round';
  // ----- legs: [pivot, resting foot, phase, hind, far]
  const leg = (P0, foot, i, hind, far) => {
    const P = B(P0); let F = [foot, -.085], hoofA = 0;
    if (mv > 0) {
      const u = ((cyc + G.ph[i]) % 1 + 1) % 1, sw = u > G.st, k = sw ? (u - G.st) / (1 - G.st) : u / G.st;
      const fx = foot + (sw ? -G.a + 2 * G.a * smooth(k) : G.a - 2 * G.a * k), fy = -.085 - (sw ? Math.sin(k * Math.PI) * G.lift : 0);
      F = [mix(foot, fx, mv), mix(-.085, fy, mv)]; hoofA = (sw ? Math.sin(k * Math.PI) * .9 : 0) * mv;
    }
    if (!hind && rear > 0) { const q = [P[0] + (far ? .26 : .17), P[1] + (far ? .1 : .2) + .03 * Math.sin(t * 7 + i)]; F = [mix(F[0], q[0], rear), mix(F[1], q[1], rear)]; hoofA = 1.1 * rear; }
    if (hind && rear > 0) F = [mix(F[0], foot + (far ? .1 : .02), rear), F[1]];
    if (hind && kick > 0) { const q = [P[0] - (far ? .4 : .47), P[1] - (far ? .1 : .02)]; F = [mix(F[0], q[0], kick), mix(F[1], q[1], kick)]; hoofA = 1.75 * kick; }
    if (!hind && !far && paw > 0) { F = [F[0] + .1 * paw, F[1] - .09 * paw]; hoofA = .5 * paw; }
    const K = hind ? joint(P, F, .29, .27, 1) : joint(P, F, .27, .245, -1), d = far ? .55 : 0, dk = (c) => rgb(mixc(c, [24, 14, 22], d));
    const q = g.createLinearGradient(0, P[1], 0, F[1] + .03); if (kick > .5 && hind) { q.addColorStop(0, dk(C.mid)); q.addColorStop(1, dk(C.leg)); } else { q.addColorStop(0, dk(C.mid)); q.addColorStop(.42, dk(C.lo)); q.addColorStop(.62, dk(C.leg)); q.addColorStop(1, dk(C.leg)); }
    g.fillStyle = q;
    const m = (a, b, k) => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
    g.beginPath(); limb(g, hind ? [P, m(P, K, .5), m(P, K, .88), K, m(K, F, .25), m(K, F, .8), F] : [P, m(P, K, .5), m(P, K, .86), K, m(K, F, .22), m(K, F, .8), F], hind ? [.105, .088, .046, .043, .031, .026, .034] : [.085, .064, .042, .043, .028, .025, .033]); g.fill();
    if (hind) { g.beginPath(); g.arc(P[0], P[1], .1, 0, TAU); g.fill(); }
    g.beginPath(); g.arc(K[0], K[1], hind ? .04 : .041, 0, TAU); g.fill();
    // pastern and hoof
    g.save(); g.translate(F[0], F[1]); g.rotate(hoofA); g.fillStyle = dk(C.leg);
    g.beginPath(); limb(g, [[0, 0], [.022, .038]], [.032, .029]); g.fill();
    g.fillStyle = far ? '#17101a' : '#2a1d20'; g.beginPath(); g.moveTo(-.008, .034); g.lineTo(.05, .026); g.lineTo(.078, .085); g.lineTo(-.02, .085); g.closePath(); g.fill();
    if (!far) { g.strokeStyle = 'rgba(230,190,150,.3)'; g.lineWidth = .006; g.beginPath(); g.moveTo(.05, .03); g.lineTo(.076, .083); g.stroke(); }
    g.restore();
  };
  leg([.27, -.56], .32, 3, false, true); leg([-.33, -.6], -.33, 2, true, true);
  leg([.33, -.58], .39, 1, false, false); leg([-.38, -.62], -.42, 0, true, false);
  // ----- everything above the legs turns with the trunk
  g.save(); g.translate(0, dy); g.translate(piv[0], piv[1]); g.rotate(pitch); g.translate(-piv[0], -piv[1]);
  // tail: lashing or hanging
  const lash = (1 - calm) * (.22 * Math.sin(t * 5.2) + .12) + calm * .03 * Math.sin(t * 1.3) + run * .35 + rear * .15 + kick * .5, T0 = [-.525, -.86], T1 = [-.6 - lash * .25, -.7 - lash * .12], T2 = [-.585 - lash * .75, -.46 - lash * .34];
  const T3 = [T2[0] - .02 - lash * .14, T2[1] + .15], tl = Array.from({ length: 13 }, (_, i) => { const u = i / 12, v = 1 - u; return [0, 1].map((k) => v ** 3 * T0[k] + 3 * v * v * u * (T1[k] - .02 * (1 - k)) + 3 * v * u * u * T2[k] + u ** 3 * T3[k]); });
  g.fillStyle = rgb(C.leg); g.beginPath(); limb(g, tl, tl.map((_, i) => (i < 5 ? .03 : .03 + .034 * Math.sin((i - 4) / 8 * Math.PI * .8)) * (i === 12 ? .1 : i === 11 ? .6 : 1))); g.fill();
  const TR = new Path2D(); // the trunk, one closed line from the tail over the back to the chest and along the belly
  TR.moveTo(-.535, -.845); TR.bezierCurveTo(-.5, -.965, -.4, -1.0, -.29, -.975); TR.bezierCurveTo(-.17, -.945, -.1, -.925, .0, -.925); TR.bezierCurveTo(.1, -.928, .16, -.995, .26, -1.0);
  TR.bezierCurveTo(.38, -1.0, .47, -.9, .5, -.78); TR.bezierCurveTo(.52, -.68, .47, -.58, .39, -.53); TR.bezierCurveTo(.3, -.475, .16, -.455, .04, -.465);
  TR.bezierCurveTo(-.1, -.48, -.2, -.52, -.27, -.56); TR.bezierCurveTo(-.33, -.5, -.42, -.49, -.48, -.56); TR.bezierCurveTo(-.565, -.65, -.575, -.76, -.535, -.845); TR.closePath();
  // neck and head: a = the neck's rise, hd = the head's fall from the poll
  const level = calm * (1 - run * .3), a = mix(1.16, .84, level) - run * .2 + rear * .1 + .02 * Math.sin(t * 1.1) - kick * .55, hd = mix(.62, .98, level) - run * .22 + kick * .3 - rear * .05;
  const N0 = [.3, -.8], nl = .56, PL = [N0[0] + nl * Math.cos(a), N0[1] - nl * Math.sin(a)], nx = Math.sin(a), ny = Math.cos(a); // (nx, ny): from the crest to the throat
  const at = (k, w) => [N0[0] + (PL[0] - N0[0]) * k + nx * w, N0[1] + (PL[1] - N0[1]) * k + ny * w];
  const NK = new Path2D(), n0 = at(-.12, -.2), n1 = at(.35, -.155), n2 = at(.8, -.1), n3 = at(1.04, -.055), n4 = at(1.0, .085), n5 = at(.6, .1), n6 = at(.18, .17), n7 = at(-.28, .19);
  NK.moveTo(...n0); NK.bezierCurveTo(...n1, ...n2, ...n3); NK.lineTo(...n4); NK.bezierCurveTo(...n5, ...n6, ...n7); NK.closePath();
  const coat = g.createLinearGradient(0, -1.05, 0, -.45); coat.addColorStop(0, rgb(C.hi)); coat.addColorStop(.38, rgb(C.mid)); coat.addColorStop(1, rgb(C.lo));
  const ear = (dx, far) => { // long ears: pinned back when wild, loose and forward when calm
    const e = mix(-1.02, .12, calm) - run * .35 + (far ? .16 : 0) + (calm > .5 ? .09 * Math.sin(t * (far ? 1.7 : 1.3)) : .06 * Math.sin(t * 9));
    g.save(); g.translate(PL[0] + dx, PL[1] - .035); g.rotate(e); g.fillStyle = far ? rgb(mixc(C.lo, C.leg, .4)) : rgb(C.mid); g.beginPath(); g.moveTo(-.034, .015); g.bezierCurveTo(-.066, -.1, -.034, -.22, .008, -.275); g.bezierCurveTo(.046, -.2, .052, -.08, .034, .015); g.closePath(); g.fill();
    if (!far) { g.fillStyle = rgb(C.leg, .55); g.beginPath(); g.moveTo(-.012, 0); g.bezierCurveTo(-.03, -.1, -.012, -.18, .008, -.235); g.bezierCurveTo(.026, -.17, .024, -.08, .014, 0); g.closePath(); g.fill(); }
    g.restore();
  };
  ear(.035, true);
  g.strokeStyle = rgb(C.leg); g.lineWidth = .06; g.beginPath(); { const c0 = at(-.02, -.185), c1 = at(.35, -.165), c2 = at(.8, -.112), c3 = at(1.05, -.06); g.moveTo(...c0); g.bezierCurveTo(...c1, ...c2, ...c3); } g.stroke(); // the short upright mane
  g.fillStyle = coat; g.fill(TR); g.fill(NK);
  g.save(); const both = new Path2D(); both.addPath(TR); both.addPath(NK); g.clip(both);
  const soft = (x, y, rx, ry, r, c, al) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(rx, ry); const q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, rgb(c, al)); q.addColorStop(1, rgb(c, 0)); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); };
  const LT = [244, 190, 130];
  soft(-.36, -.86, .2, .15, .2, LT, .5); soft(.24, -.84, .15, .16, -.4, LT, .36); soft(-.03, -.8, .24, .1, 0, LT, .22); soft(...at(.45, -.05), .2, .07, -a, LT, .34);
  soft(-.2, -.63, .12, .2, .3, C.leg, .5); soft(.1, -.56, .3, .1, 0, C.leg, .38); soft(.13, -.74, .06, .2, .25, C.leg, .42); soft(...at(.05, .12), .22, .1, -a, C.leg, .36); soft(-.27, -.52, .16, .07, .2, C.pale, .22);
  g.strokeStyle = rgb(C.leg, .3); g.lineWidth = .009; g.beginPath(); g.moveTo(.19, -.95); g.quadraticCurveTo(.1, -.76, .2, -.58); g.moveTo(-.24, -.92); g.quadraticCurveTo(-.17, -.74, -.27, -.58); g.moveTo(.43, -.86); g.quadraticCurveTo(.36, -.72, .4, -.58); g.stroke();
  if (sweat > 0) { // the coat goes dark and wet, and shines, and the wet runs down
    for (const [x, y, rx, ry] of [[-.36, -.78, .23, .23], [.27, -.76, .2, .24], [-.03, -.62, .3, .16], [.46, -.95, .15, .2]]) soft(x, y, rx, ry, 0, C.wet, .8 * sweat);
    g.strokeStyle = `rgba(255,232,206,${.55 * sweat})`; g.lineWidth = .011; g.beginPath(); g.moveTo(-.47, -.9); g.quadraticCurveTo(-.38, -.965, -.27, -.93); g.moveTo(.24, -.95); g.quadraticCurveTo(.33, -.95, .38, -.87); g.stroke();
    const R = rng(77); for (let i = 0; i < 15; i++) { const x = -.5 + R() * .94, y0 = -.86 + R() * .18, l = (.1 + R() * .22) * seg(sweat, R() * .5, 1); g.strokeStyle = `rgba(255,236,214,${(.12 + R() * .24) * sweat})`; g.lineWidth = .005 + R() * .006; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + .012, y0 + l * .5, x, y0 + l); g.stroke(); }
  }
  g.restore();
  g.strokeStyle = 'rgba(255,222,178,.6)'; g.lineWidth = .012; g.beginPath(); g.moveTo(-.525, -.865); g.bezierCurveTo(-.49, -.965, -.4, -.995, -.29, -.97); g.bezierCurveTo(-.17, -.94, -.1, -.92, 0, -.92); g.bezierCurveTo(.07, -.92, .1, -.95, .15, -.97); g.stroke(); // the sun along the back
  // the head: along +x from the poll to the muzzle
  g.save(); g.translate(PL[0], PL[1]); g.rotate(hd); const HB = [.05, .0];
  const HP = new Path2D(); HP.moveTo(-.055, -.02); HP.bezierCurveTo(-.03, -.085, .06, -.09, .12, -.075); HP.bezierCurveTo(.2, -.06, .3, -.058, .365, -.062); HP.bezierCurveTo(.42, -.06, .435, -.01, .42, .03); HP.bezierCurveTo(.405, .062, .36, .062, .325, .052); HP.bezierCurveTo(.25, .04, .2, .06, .15, .1); HP.bezierCurveTo(.09, .145, -.03, .14, -.055, .07); HP.closePath();
  const hq = g.createLinearGradient(0, 0, .43, 0); hq.addColorStop(0, rgb(C.mid)); hq.addColorStop(.6, rgb(C.mid)); hq.addColorStop(.76, rgb(C.pale)); hq.addColorStop(1, rgb(C.pale)); g.fillStyle = hq; g.fill(HP);
  g.save(); g.clip(HP); soft(.06, .09, .1, .07, .3, C.leg, .32); soft(.16, -.06, .2, .04, 0, LT, .5); soft(.425, -.03, .05, .07, 0, C.leg, .55); if (sweat) soft(.05, .02, .16, .1, 0, C.wet, .55 * sweat); g.restore();
  g.fillStyle = '#1a1014'; g.beginPath(); g.ellipse(.125, -.026, .02, mix(.016, .013, calm), .15, 0, TAU); g.fill(); g.fillStyle = 'rgba(255,240,214,.85)'; g.beginPath(); g.arc(.13, -.032, .0045, 0, TAU); g.fill();
  g.strokeStyle = rgb(C.leg, .7); g.lineWidth = .009; g.beginPath(); g.ellipse(.395, -.028, .015, .01, -.6, 0, TAU); g.moveTo(.418, .026); g.quadraticCurveTo(.38, .022, .345, .03); g.stroke();
  if (bridle > 0) { // red leather, gilt studs
    g.save(); g.globalAlpha *= bridle; g.strokeStyle = '#8d2430'; g.lineWidth = .019; g.beginPath(); g.moveTo(-.005, -.07); g.quadraticCurveTo(.02, .03, .0, .125); g.moveTo(.0, -.06); g.quadraticCurveTo(.045, -.1, .085, -.082); g.moveTo(.0, .02); g.lineTo(.33, .02); g.moveTo(.27, -.06); g.quadraticCurveTo(.285, 0, .27, .048); g.stroke();
    g.fillStyle = '#efc766'; for (const [x, y] of [[.01, .02], [.278, .02], [.075, -.082], [.335, .022]]) { g.beginPath(); g.arc(x, y, .0145, 0, TAU); g.fill(); }
    g.restore();
  }
  g.restore();
  ear(-.012, false);
  const bitL = [PL[0] + .335 * Math.cos(hd) - .022 * Math.sin(hd), PL[1] + .335 * Math.sin(hd) + .022 * Math.cos(hd)];
  if (bridle > 0) { const e = o.rider ? [.185, -1.06] : [.2, -1.0]; g.save(); g.globalAlpha *= bridle; g.strokeStyle = '#8d2430'; g.lineWidth = .016; g.beginPath(); g.moveTo(...bitL); g.quadraticCurveTo(mix(bitL[0], e[0], .5), mix(bitL[1], e[1], .5) + .13, ...e); g.stroke(); g.restore(); }
  if (saddle > 0) { g.save(); g.globalAlpha *= saddle; saddleAt(g, 0, -.925, true); g.restore(); }
  g.restore();
  g.restore();
  const out = (q) => { const r = B(q); return [X + r[0] * s * dir, Y + r[1] * s]; };
  return { back: out([0, -.925]), bit: out(bitL), croup: out([-.38, -.96]), belly: out([0, -.46]) };
}
// the saddle, seat at (x, y); on: with its girth and hanging cloth (on the mule), else as it is carried or lies on its stand
function saddleAt(g, x, y, on) {
  g.save(); g.translate(x, y); const low = on ? .29 : .2;
  if (on) { g.strokeStyle = '#4a1f22'; g.lineWidth = .035; g.beginPath(); g.moveTo(.05, .1); g.quadraticCurveTo(.09, .3, .06, .43); g.stroke(); }
  g.fillStyle = '#223b63'; g.beginPath(); g.moveTo(-.2, -.02); g.quadraticCurveTo(0, .02, .17, -.045); g.lineTo(.19, low - .03); g.quadraticCurveTo(0, low + .03, -.21, low); g.closePath(); g.fill();
  g.strokeStyle = '#e0b559'; g.lineWidth = .013; g.beginPath(); g.moveTo(-.185, .0); g.lineTo(-.193, low - .022); g.quadraticCurveTo(0, low + .005, .172, low - .05); g.lineTo(.155, -.02); g.stroke();
  g.lineWidth = .008; for (let i = 0; i < 4; i++) { const u = -.13 + i * .088; g.beginPath(); g.moveTo(u, low - .1); g.lineTo(u + .026, low - .065); g.lineTo(u, low - .03); g.lineTo(u - .026, low - .065); g.closePath(); g.stroke(); }
  g.fillStyle = '#6d2a26'; g.beginPath(); g.moveTo(-.17, -.1); g.bezierCurveTo(-.15, -.03, .05, -.02, .1, -.12); g.bezierCurveTo(.13, -.15, .155, -.11, .145, -.06); g.bezierCurveTo(.14, .02, .1, .08, .06, .11); g.bezierCurveTo(-.03, .13, -.13, .08, -.165, .02); g.bezierCurveTo(-.2, -.02, -.2, -.09, -.17, -.1); g.closePath(); g.fill();
  g.strokeStyle = '#e8b98a'; g.lineWidth = .01; g.beginPath(); g.moveTo(-.165, -.09); g.bezierCurveTo(-.14, -.025, .05, -.015, .105, -.11); g.stroke();
  if (on) { g.strokeStyle = '#4a1f22'; g.lineWidth = .014; g.beginPath(); g.moveTo(.0, .08); g.lineTo(.01, .33); g.stroke(); g.strokeStyle = '#d9b25c'; g.lineWidth = .016; g.beginPath(); g.moveTo(-.025, .39); g.quadraticCurveTo(.01, .31, .045, .39); g.closePath(); g.stroke(); }
  g.restore();
}
const F = { L, mixc, rgb, blob, limb, glow, label, man, arch, mule, saddleAt };

// ---------- the painted court and the iwan we look out of ----------
const sheet = (m) => { const cv = document.createElement('canvas'); cv.width = Math.ceil(m.W * m.q); cv.height = Math.ceil(m.H * m.q); const g = cv.getContext('2d'); g.scale(m.q, m.q); g.lineCap = g.lineJoin = 'round'; return [cv, g]; };
const lin = (g, y0, y1, stops) => { const q = g.createLinearGradient(0, y0, 0, y1); stops.forEach(([k, c]) => q.addColorStop(k, c)); return q; };
const star8 = (g, x, y, r) => { for (const a of [0, Math.PI / 4]) for (let i = 0; i <= 4; i++) { const t = a + i * Math.PI / 2; g[i ? 'lineTo' : 'moveTo'](x + Math.cos(t) * r, y + Math.sin(t) * r); } };
function paintCourt(m) {
  const { W, H, fh, gy, by, wide, cy, sx } = m, [cv, g] = sheet(m), R = rng(507), top = by - fh * (wide ? 1.9 : 1.62), B = fh * .92, aTop = by - fh * 1.22, skyT = m.aTop - fh * .1;
  g.fillStyle = lin(g, skyT, by - fh * .8, [[0, '#2c7fa3'], [.5, '#86c3c9'], [1, '#fbe6bf']]); g.fillRect(0, 0, W, by);
  for (let i = 0; i < 9; i++) { const x = R() * W, y = mix(skyT + fh * .3, top - fh * .1, R()); for (let k = 0; k < 6; k++) glow(g, x + (k - 2.5) * fh * .2, y + R() * fh * .06, fh * (.12 + R() * .16), '255,246,226', .22); }
  // beyond the wall: the spiral minaret, palms
  const tx = W * (wide ? .3 : .3), th = fh * (wide ? .84 : .66), tw = fh * (wide ? .3 : .24), tb = top + fh * .1;
  for (let i = 0; i < 6; i++) { const w0 = tw * (1 - i * .135), y0 = tb - th * i / 6.6, hh = th / 6.6, q = g.createLinearGradient(tx - w0, 0, tx + w0, 0); q.addColorStop(0, '#f1d3a4'); q.addColorStop(.55, '#d9b087'); q.addColorStop(1, '#a98484'); g.fillStyle = q; g.beginPath(); g.moveTo(tx - w0, y0); g.lineTo(tx + w0, y0); g.lineTo(tx + w0 * .95, y0 - hh * 1.02); g.lineTo(tx - w0 * .95, y0 - hh * 1.02); g.fill(); g.strokeStyle = 'rgba(120,80,84,.55)'; g.lineWidth = Math.max(1, fh * .016); g.beginPath(); g.moveTo(tx - w0 * 1.05, y0 - hh * .1); g.lineTo(tx + w0 * 1.05, y0 - hh * .75); g.stroke(); }
  g.fillStyle = '#c79b7d'; g.fillRect(tx - tw * .15, tb - th * 1.02, tw * .3, th * .12);
  for (const [u, ph] of wide ? [[.1, .7], [.47, .85], [.53, .6]] : [[.72, .5], [.88, .62]]) {
    const px = W * u, py = top - fh * ph * .7; g.strokeStyle = '#6b5a52'; g.lineWidth = fh * .04; g.beginPath(); g.moveTo(px, top + fh * .2); g.quadraticCurveTo(px + fh * .04, top - fh * .2, px - fh * .02, py); g.stroke();
    for (let i = 0; i < 11; i++) { const a = Math.PI * (1.0 + i * .1), r = fh * .36, ex = px + Math.cos(a) * r, ey = py + Math.sin(a) * r * .5 + fh * .13; g.fillStyle = i % 2 ? '#3f7563' : '#57937a'; g.beginPath(); g.moveTo(px - fh * .02, py); g.quadraticCurveTo(px + Math.cos(a) * r * .6, py + Math.sin(a) * r * .9, ex, ey); g.quadraticCurveTo(px + Math.cos(a) * r * .5, py + Math.sin(a) * r * .5, px - fh * .02, py); g.fill(); }
  }
  // the far arcade in the sun: a carved face, a turquoise tile band, cool shade behind the arches
  const holes = []; for (let x = m.sx - B * 4; x < W + B; x += B) holes.push(x);
  g.fillStyle = lin(g, aTop, by, [[0, '#3c3a5e'], [.6, '#6a5570'], [1, '#b98d7c']]); g.fillRect(0, top, W, by - top);
  holes.forEach((x, i) => { g.fillStyle = 'rgba(30,20,48,.5)'; g.beginPath(); arch(g, x, B * .42, by - fh * .06, by - fh * .74, 3); g.fill(); g.strokeStyle = 'rgba(240,206,150,.35)'; g.lineWidth = Math.max(1, fh * .009); g.stroke(); });
  const face = () => { g.beginPath(); g.rect(-2, top, W + 4, by - top); holes.forEach((x) => arch(g, x, B * .78, by + 2, aTop)); };
  face(); g.fillStyle = lin(g, top, by, [[0, '#f6ddb2'], [.5, '#e9c594'], [1, '#d2a477']]); g.fill('evenodd');
  g.fillStyle = '#f0d3a2'; g.beginPath(); g.moveTo(0, top + 1); for (let x = 0; x < W + fh; x += fh * .15) { g.lineTo(x, top); g.lineTo(x + fh * .03, top - fh * .09); g.lineTo(x + fh * .09, top - fh * .09); g.lineTo(x + fh * .12, top); } g.lineTo(W, top + 1); g.fill();
  g.save(); face(); g.clip('evenodd');
  const bt = top + fh * .1, bh = fh * .22; g.fillStyle = lin(g, bt, bt + bh, [[0, '#2f8f9b'], [1, '#246f86']]); g.fillRect(0, bt, W, bh); g.fillStyle = '#f4d998'; g.fillRect(0, bt, W, Math.max(1, fh * .012)); g.fillRect(0, bt + bh, W, Math.max(1, fh * .012));
  g.strokeStyle = 'rgba(250,230,180,.85)'; g.lineWidth = Math.max(.7, fh * .007); g.beginPath(); for (let x = fh * .1; x < W + fh; x += fh * .21) star8(g, x, bt + bh / 2, fh * .075); g.stroke();
  g.strokeStyle = 'rgba(150,100,70,.22)'; g.lineWidth = 1; g.beginPath(); for (let y = bt + bh + fh * .09, j = 0; y < by; y += fh * .09, j++) { g.moveTo(0, y); g.lineTo(W, y); for (let x = (j % 2) * fh * .12; x < W; x += fh * .24) { g.moveTo(x, y); g.lineTo(x, y - fh * .09); } } g.stroke();
  g.restore();
  g.strokeStyle = '#fbeac2'; g.lineWidth = Math.max(1, fh * .016); holes.forEach((x) => { g.beginPath(); arch(g, x, B * .82, by, aTop - fh * .025); g.stroke(); });
  holes.forEach((x) => { const cx = x + B / 2; g.fillStyle = '#f8e4bb'; g.fillRect(cx - B * .13, by - fh * .67, B * .26, fh * .035); g.fillStyle = '#b78862'; g.fillRect(cx - B * .13, by - fh * .05, B * .26, fh * .05); });
  // the floor of the court: pale stone in the sun, joints running to a far point, a tiled border
  g.fillStyle = lin(g, by, gy + fh * .7, [[0, '#d9b58c'], [.12, '#f1d9ae'], [.6, '#e6c496'], [1, '#c99c74']]); g.fillRect(0, by, W, H - by);
  const vx = m.ox1 * .5; g.strokeStyle = 'rgba(140,90,64,.24)'; g.lineWidth = 1; g.beginPath(); for (let i = -30; i < 60; i++) { const x = vx + i * fh * .34; g.moveTo(x, by); g.lineTo(vx + (x - vx) * 2.4, by + fh * 1.7); } for (let y = by + fh * .07, k = fh * .07; y < H; y += k *= 1.3) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
  for (let i = 0; i < 90; i++) { g.fillStyle = R() > .5 ? 'rgba(150,96,66,.05)' : 'rgba(255,246,220,.09)'; const y = by + R() * (H - by); g.beginPath(); g.ellipse(R() * W, y, fh * (.08 + R() * .3), fh * (.015 + R() * .04), 0, 0, TAU); g.fill(); }
  g.fillStyle = 'rgba(70,44,72,.34)'; g.beginPath(); g.moveTo(0, by); g.lineTo(W, by); g.lineTo(W, by + fh * .06); g.lineTo(0, by + fh * .06); g.fill();
  // his place: a carpet beside the seat
  const w = m.cw, y0 = cy - fh * .13, y1 = cy + fh * .13; g.fillStyle = '#7b2738'; g.beginPath(); g.moveTo(sx - w * .92, y0); g.lineTo(sx + w * .92, y0); g.lineTo(sx + w, y1); g.lineTo(sx - w, y1); g.fill();
  g.strokeStyle = '#f0cd84'; g.lineWidth = Math.max(1, fh * .012); g.beginPath(); g.moveTo(sx - w * .84, y0 + fh * .03); g.lineTo(sx + w * .84, y0 + fh * .03); g.lineTo(sx + w * .91, y1 - fh * .03); g.lineTo(sx - w * .91, y1 - fh * .03); g.closePath(); g.stroke();
  g.save(); g.translate(0, cy); g.scale(1, .36); g.globalAlpha = .8; g.lineWidth = Math.max(1, fh * .01); g.beginPath(); for (let i = -2; i <= 2; i++) star8(g, sx + i * w * .34, 0, fh * .12); g.stroke(); g.restore();
  return cv;
}
// the iwan: its dark wall cut by one wide cusped arch, the floor in shade, the seat seen from behind under its canopy
function bigArch(g, m) {
  const { ox0, ox1, aTop, rise, th } = m, x = (ox0 + ox1) / 2, a = (ox1 - ox0) / 2, sp = aTop + rise, n = 6, P = [];
  for (let i = 0; i <= n * 2; i++) { const u = i / n, l = u <= 1, t = (l ? u : 2 - u) * Math.PI / 2; P.push([x + (l ? -1 : 1) * a * Math.cos(t), sp - rise * (Math.sin(t) * .84 + .16 * t / (Math.PI / 2))]); }
  g.moveTo(ox0, th); g.lineTo(ox0, sp);
  for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = mx - x, dy = my - sp, l = Math.hypot(dx, dy) || 1, b = m.fh * .17; g.quadraticCurveTo(mx + dx / l * b, my + dy / l * b, x1, y1); }
  g.lineTo(ox1, th); g.closePath();
}
function paintIwan(m) {
  const { W, H, fh, gy, wide, ox1, th } = m, [cv, g] = sheet(m);
  g.beginPath(); g.rect(-2, -2, W + 4, H + 4); bigArch(g, m); g.fillStyle = lin(g, 0, H, [[0, '#0f0a18'], [.55, '#21162e'], [1, '#2c1d34']]); g.fill('evenodd');
  g.save(); g.beginPath(); g.rect(-2, -2, W + 4, th + 2); bigArch(g, m); g.clip('evenodd');
  const s0 = fh * .36; g.strokeStyle = 'rgba(226,186,120,.2)'; g.lineWidth = Math.max(.6, fh * .005); g.beginPath(); for (let y = 0, j = 0; y < th; y += s0 * .72, j++) for (let x = (j % 2) * s0 / 2; x < W + s0; x += s0) star8(g, x, y, s0 * .34); g.stroke();
  if (wide) { const q = g.createLinearGradient(ox1, 0, ox1 + fh * .8, 0); q.addColorStop(0, 'rgba(255,206,150,.3)'); q.addColorStop(1, 'rgba(255,206,150,0)'); g.fillStyle = q; g.fillRect(ox1, 0, fh * .8, th); }
  g.restore();
  g.save(); g.beginPath(); g.rect(-2, -2, W + 4, th + 2); g.clip(); g.strokeStyle = 'rgba(245,205,130,.9)'; g.lineWidth = Math.max(1.5, fh * .02); g.beginPath(); bigArch(g, m); g.stroke(); g.restore();
  // the floor in shade, the sun reaching over the step
  g.fillStyle = lin(g, th, H, [[0, '#5d3f4c'], [.2, '#38243a'], [1, '#120b1a']]); g.fillRect(0, th, W, H - th); g.fillStyle = 'rgba(250,214,150,.8)'; g.fillRect(0, th, wide ? ox1 : W, Math.max(1.5, fh * .012));
  g.strokeStyle = 'rgba(236,190,150,.1)'; g.lineWidth = 1; g.beginPath(); for (let i = -20; i < 40; i++) { const x = ox1 * .5 + i * fh * .5; g.moveTo(x, th); g.lineTo(ox1 * .5 + (x - ox1 * .5) * 1.5, H); } g.stroke();
  // the canopy: a hanging of dark silk with a fringe
  const cx = m.tx, cw = m.tw * 1.75, c0 = m.ct, sw = fh * .17;
  g.fillStyle = lin(g, c0, c0 + fh * .55, [[0, '#2a0f1e'], [1, '#5a2135']]); g.beginPath(); g.moveTo(-2, c0 - fh * .32); g.lineTo(cx + cw * .8, c0 - fh * .32); g.lineTo(cx + cw, c0); const n = wide ? 5 : 3, step = (cx + cw + 2) / n;
  for (let i = 0; i < n; i++) { const x1 = cx + cw - i * step; g.quadraticCurveTo(x1 - step / 2, c0 + sw * 1.7, x1 - step, c0); } g.closePath(); g.fill();
  g.strokeStyle = '#d2a24f'; g.lineWidth = Math.max(1.2, fh * .014); g.beginPath(); g.moveTo(cx + cw, c0); for (let i = 0; i < n; i++) { const x1 = cx + cw - i * step; g.quadraticCurveTo(x1 - step / 2, c0 + sw * 1.7, x1 - step, c0); } g.moveTo(cx + cw * .8, c0 - fh * .32); g.lineTo(cx + cw, c0); g.stroke();
  g.lineWidth = Math.max(.7, fh * .006); g.beginPath(); for (let i = 0; i < n; i++) for (let k = 0; k <= 9; k++) { const u = k / 9, x = cx + cw - (i + u) * step, y = c0 + 2 * u * (1 - u) * sw * 1.7; g.moveTo(x, y); g.lineTo(x, y + fh * .055); } g.stroke();
  g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = fh * .012; g.beginPath(); for (let i = 1; i < n * 2; i++) { const x = cx + cw - i * step / 2; g.moveTo(x, c0 + (i % 2 ? sw * .7 : 0)); g.lineTo(x, c0 - fh * .32); } g.stroke();
  g.fillStyle = '#3a2119'; g.fillRect(cx + cw * .93, c0, fh * .045, H - c0); g.fillStyle = 'rgba(245,190,120,.65)'; g.fillRect(cx + cw * .93 + fh * .035, c0, fh * .01, H - c0); g.fillStyle = '#d2a24f'; g.beginPath(); g.arc(cx + cw * .93 + fh * .022, c0 - fh * .02, fh * .045, 0, TAU); g.fill();
  // the back of the high seat; nobody is seen in it
  const a = m.tw, t0 = m.tt; g.fillStyle = lin(g, t0, H, [[0, '#3b2230'], [1, '#160d18']]); g.beginPath(); arch(g, cx, a * 2, H + 4, t0, 4); g.fill(); g.strokeStyle = '#d2a24f'; g.lineWidth = Math.max(1.5, fh * .02); g.stroke();
  g.save(); g.beginPath(); arch(g, cx, a * 1.66, H + 4, t0 + a * .2, 4); g.fillStyle = 'rgba(12,6,16,.5)'; g.fill(); g.strokeStyle = 'rgba(210,162,79,.55)'; g.lineWidth = Math.max(1, fh * .008); g.stroke(); g.clip(); g.beginPath(); for (let j = 0, y = t0 + a * .5; y < H; y += a * .5, j++) for (let x = cx - a - (j % 2) * a * .28; x < cx + a * 1.2; x += a * .56) star8(g, x, y, a * .2); g.stroke(); g.restore();
  g.fillStyle = '#d2a24f'; for (const k of [-1, 0, 1]) { g.beginPath(); g.arc(cx + k * a, k ? t0 + a * 1.05 : t0 - fh * .05, fh * .04, 0, TAU); g.fill(); }
  const vq = g.createLinearGradient(cx + a, 0, cx + a * .5, 0); vq.addColorStop(0, 'rgba(255,196,130,.32)'); vq.addColorStop(1, 'rgba(255,196,130,0)'); g.fillStyle = vq; g.beginPath(); arch(g, cx, a * 2, H + 4, t0, 4); g.fill();
  if (!wide) { g.fillStyle = lin(g, 0, m.aTop + fh * .3, [[0, 'rgba(9,6,14,.75)'], [1, 'rgba(9,6,14,0)']]); g.fillRect(0, 0, W, m.aTop + fh * .3); }
  return cv;
}
const MEN = [['#2f6470', '#c9b48e', '#f2e8d2'], ['#6d3f63', '#d3b9a0', '#e0cda8'], ['#45598a', '#cdb79a', '#f0e4cc'], ['#7a5a3a', '#dcc6a0', '#c9d3cf']].map(([robe, inner, tc]) => ({ robe, inner, tc }));
const FARRIER = { robe: '#c0812f', inner: '#5b3320', tc: '#e9d7a6', sash: '#5b3320' };
// where a walker is at p: keys [p, x, y]; w: how much he is walking
function walkAt(p, K) {
  let i = 0; while (i < K.length - 2 && p > K[i + 1][0]) i++;
  const [a, x0, y0] = K[i], [b, x1, y1] = K[i + 1], k = seg(p, a, b), e = smooth(k), mv = Math.abs(x1 - x0) + Math.abs(y1 - y0) > 1;
  return { x: mix(x0, x1, e), y: mix(y0, y1, e), walk: mv ? Math.min(1, 7 * Math.min(k, 1 - k)) : 0, dir: x1 < x0 ? -1 : 1 };
}
// he in the saddle: Holy's 'ride' pose with its seat set on our mule's back; the clip keeps its cloak and head only
function rider(g, back, h, dir, T, alpha) {
  if (alpha <= 0) return;
  const sx = back[0], sy = back[1] - .02 * h, Y = sy + .6864 * h, n = -.36, r = .072, w = .1425;
  g.save(); g.save(); g.translate(sx, sy); g.scale(dir * h, h); g.beginPath(); g.rect(-.2, -.9, .4, .86);
  g.moveTo(-w * .9, n + r * 1.1); g.lineTo(w * .9, n + r * 1.1); g.bezierCurveTo(w, -.1, w * 1.1, 0, w * 1.3, .2); g.quadraticCurveTo(0, .26, -w * 1.1, .2); g.bezierCurveTo(-w * .9, 0, -w, -.1, -w * .9, n + r * 1.1); g.closePath(); g.restore(); g.clip();
  Holy.draw(g, { who: 'askari', pose: 'ride', mount: 'mule', x: sx + dir * .01934 * h, y: Y, h, t: 0, flip: dir < 0, amb: 1, glow: 0, alpha, arms: [[.15, -.785]] });
  g.restore();
}
// the taylasan: a dark blue cloth over his shoulders until he lays it down
function taylasan(g, hd, h, a) {
  if (a <= 0 || !hd) return;
  g.save(); g.globalAlpha *= a; g.translate(hd.x, hd.y); g.scale(h, h);
  for (const k of [-1, 1]) { g.fillStyle = k < 0 ? '#24406b' : '#2d4d7d'; g.beginPath(); g.moveTo(k * .07, .085); g.quadraticCurveTo(k * .135, .1, k * .158, .17); g.lineTo(k * .168, .4); g.lineTo(k * .1, .415); g.quadraticCurveTo(k * .13, .25, k * .07, .085); g.fill(); g.strokeStyle = '#e0c07a'; g.lineWidth = .007; g.beginPath(); g.moveTo(k * .166, .375); g.lineTo(k * .106, .39); g.stroke(); }
  g.restore();
}
const R0 = rng(93), MOTES = Array.from({ length: 30 }, () => ({ u: R0(), v: R0(), ph: R0() * TAU, s: .5 + R0() }));

S.baghl = {
  F,
  init(el, st) { st.cv = el.querySelector('.cv'); st.g = st.cv.getContext('2d'); },
  frame(p, t, el, st) {
    const cv = st.cv; fit(cv);
    const W = cv.clientWidth, Hc = cv.clientHeight; if (W < 2 || Hc < 2) return;
    const g = st.g, d = cv.width / W, wide = W > 820;
    g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = g.lineJoin = 'round';
    g.fillStyle = '#120b1a'; g.fillRect(0, 0, W, Hc);
    // a still page lets the stage grow with its stacked captions: the picture keeps one screen at the stage's foot
    const H = Math.min(Hc, innerHeight), oy = Hc - H; g.translate(0, oy);
    const T = reduced && t === 0 ? 1.3 : t, key = `${W}x${H}x${d}`;
    if (st.key !== key) {
      const fh = wide ? Math.min(H * .222, W * .138) : Math.min(H * .126, W * .27), gy = H * (wide ? .79 : .8), s = fh * .92, mx = W * (wide ? .43 : .66);
      const m = { W, H, fh, gy, s, wide, q: Math.min(d, 2), by: gy - fh * .62, cy: gy + fh * .24, sx: wide ? W * .235 : W * .275, cw: fh * (wide ? .56 : .44), mx, mx2: W * (wide ? .36 : .45), ox0: wide ? -W * .02 : -W * .03, ox1: W * (wide ? .64 : 1.03), aTop: H * (wide ? .05 : .4), rise: wide ? H * .3 : H * .13, th: gy + fh * .6, tx: wide ? W * .055 : W * .03, tw: fh * (wide ? .37 : .33), tt: gy - fh * (wide ? .72 : .6), ct: gy - fh * (wide ? 2.35 : 1.95) };
      st.m = m; st.court = paintCourt(m); st.iwan = paintIwan(m); st.key = key;
    }
    const m = st.m, { fh, gy, by, cy, s, mx, mx2, sx, ox1 } = m;
    const Z = (z) => [mix(by + fh * .07, gy, z), mix(.8, 1, z)]; // depth in the court → ground line, scale
    const shade = (x, y, k = 1, a = .3) => { g.fillStyle = `rgba(74,38,52,${a})`; g.beginPath(); g.ellipse(x + fh * .07, y + 1, fh * .25 * k, fh * .042 * Math.min(1.4, k), 0, 0, TAU); g.fill(); };
    const bump = (a, b, c, e) => smooth(seg(p, a, b)) * (1 - smooth(seg(p, c, e)));
    g.drawImage(st.court, 0, 0, W, H);

    // ----- the mule at p -----
    const touch = seg(p, .278, .298), calm = smooth(seg(p, .29, .34)), sweat = smooth(seg(p, .3, .36)) * (1 - .55 * seg(p, .6, .8)), rear = bump(.045, .068, .08, .104), kick = bump(.128, .142, .15, .178);
    const M = { rear, kick, calm, sweat, bridle: seg(p, .541, .549), saddle: seg(p, .6495, .65), t: T, x: mx, z: 1, dir: -1, paw: bump(.012, .02, .026, .036) + bump(.19, .198, .204, .214) };
    const off = s * 1.35, run = seg(p, .74, .805), amb = seg(p, .805, .845), lead = seg(p, .942, 1); // the way round: out behind the seat, back along the far arcade, across, and in again at the easy pace
    if (run > 0) {
      const l1 = mx + off, l2 = ox1 + off * 2, tot = l1 + l2 * 2, D = tot * (run < .12 ? run * run / .24 : (run - .06) / .94);
      if (run < 1) {
        M.gait = 'run'; M.mv = seg(run, 0, .06);
        if (D < l1) M.x = mx - D; else if (D < l1 + l2) { M.x = -off + (D - l1); M.dir = 1; M.z = .16; } else M.x = ox1 + off - (D - l1 - l2);
        M.dist = D / s;
      } else {
        const k = amb < .8 ? amb / .9 : 1 - (1 - amb) ** 2 / .36; M.dir = 1; M.gait = 'amble'; M.x = mix(-off, mx2, k); M.mv = 1 - seg(amb, .9, 1); M.dist = (M.x + off) / s;
        if (lead > 0) { const u = lead < .2 ? lead * lead / .36 : (lead - .1) / .9; M.gait = 'walk'; M.x = mx2 + W * (wide ? .085 : .13) * u; M.mv = seg(lead, 0, .1) * (1 - seg(lead, .97, 1)); M.dist = (M.x - mx2) / s; }
      }
    }
    const [mY, mk] = Z(M.z), riding = seg(p, .729, .735) * (1 - seg(p, .848, .853)); M.rider = riding > .5;
    // where things will be, without drawing: the mule at home is still, so its points are fixed
    const head = (dir, x) => [x + dir * s * .93, gy - s * 1.0];

    // ----- the trainers by the far arcade -----
    const give = Math.max(rear, kick), calmMen = smooth(seg(p, .3, .36));
    (wide ? [[.168, 1, 0], [.238, 1, 1], [.545, -1, 2], [.6, -1, 3]] : [[.2, 1, 0], [.4, 1, 1], [.93, -1, 2]]).forEach(([u, dir, i]) => {
      const x = W * u - dir * fh * .16 * give, [y, k] = Z(i % 2 ? .02 : .08), h = fh * k; shade(x, y, .9, .26);
      man(g, x, y, h, dir, { ...MEN[i], walk: give > .02 && give < .98 ? 1 : 0, ph: x / fh * 9, bow: -.1 * give + .05 * calmMen, rim: ['rgba(255,238,200,.85)', dir * -.012] });
      if (i % 2) { g.strokeStyle = '#8a5f38'; g.lineWidth = Math.max(1.5, h * .02); g.beginPath(); g.moveTo(x + dir * h * .12, y); g.lineTo(x + dir * h * .16, y - h * 1.1); g.stroke(); } // a trainer's staff
      else { g.strokeStyle = '#e8d2a0'; g.lineWidth = Math.max(1, h * .015); for (let j = 0; j < 3; j++) { g.beginPath(); g.ellipse(x + dir * h * .07, y - h * .46, h * (.05 + j * .012), h * (.09 + j * .012), .1, 0, TAU); g.stroke(); } } // a coil of rope
    });
    // ----- the stand: the saddle on it and the bridle over its end, until he takes them -----
    const kx = wide ? mx - s * 1.27 : mx - s * 1.16, ky = gy - fh * .34, kh = fh * .46;
    shade(kx, ky, 1.1, .26); g.strokeStyle = '#7a4c2c'; g.lineWidth = Math.max(2, fh * .032); g.beginPath(); for (const k of [-1, 1]) { g.moveTo(kx + k * fh * .13, ky - kh); g.lineTo(kx + k * fh * .2, ky); g.moveTo(kx + k * fh * .13, ky - kh); g.lineTo(kx + k * fh * .08, ky - fh * .03); } g.stroke(); g.lineWidth = Math.max(2.5, fh * .045); g.beginPath(); g.moveTo(kx - fh * .22, ky - kh); g.lineTo(kx + fh * .22, ky - kh); g.stroke();
    if (p < .631) { g.save(); g.translate(kx + fh * .02, ky - kh); g.scale(-s * .86, s * .86); saddleAt(g, 0, -.03, false); g.restore(); }
    const loop = (x, y, k = 1) => { g.strokeStyle = '#8d2430'; g.lineWidth = Math.max(1.4, fh * .017); g.beginPath(); g.ellipse(x, y + fh * .1 * k, fh * .05, fh * .1 * k, .1, 0, TAU); g.moveTo(x, y); g.quadraticCurveTo(x + fh * .09, y + fh * .18, x + fh * .02, y + fh * .3); g.stroke(); g.fillStyle = '#efc766'; g.beginPath(); g.arc(x + fh * .01, y + fh * .2 * k, fh * .013, 0, TAU); g.fill(); };
    if (p < .526) loop(kx - fh * .19, ky - kh);

    // ----- the men who move -----
    const cr = [mx + s * .38 + fh * .25, gy + fh * .05], fx = wide ? Math.min(ox1 - fh * .22, cr[0] + fh * .46) : W * .94, [fy] = Z(.3), hs = [mx - s * .9 - fh * .2, gy + fh * .06], ss = [mx + fh * .4, gy + fh * .07], far = gy - fh * .16;
    const holy = (o) => Holy.draw(g, { who: 'askari', h: fh, t: T, amb: 1, glow: .12, ...o });
    const HK = [[.205, ox1 + fh * .4, gy + fh * .05], [.27, ...cr], [.373, ...cr], [.43, sx, cy], [.514, sx, cy], [.533, ...hs], [.553, ...hs], [.571, sx, cy], [.62, sx, cy], [.643, ...ss], [.658, ...ss], [.677, sx, cy], [.699, sx, cy], [.706, Math.min(mx - s * 1.2, sx + fh * .3), far], [.717, mx, far], [.73, mx, far]];
    const HK2 = [[.853, mx2, far], [.863, mx2, far], [.874, mx2 - s * .75, far], [.888, sx, cy], [1, sx, cy]];
    const drawMule = () => {
      if (run > 0 && run < 1) for (let i = 1; i < 16; i++) { const u = i / 15; glow(g, M.x - M.dir * s * mk * (.3 + i * .16), mY - s * mk * (.05 + u * .2 + .04 * Math.sin(i * 2.3)), s * mk * (.12 + u * .26), '176,120,84', .95 * (1 - u) * M.mv); } // dust
      if (give > .05) for (let i = 0; i < 9; i++) glow(g, mx + (i - 4) * s * .16 + (kick ? s * .4 : 0), gy - s * .06 * (i % 3) * give, s * (.1 + .16 * give), '176,120,84', .8 * give);
      if (sweat > .3 && !run) { g.fillStyle = `rgba(110,66,52,${.3 * sweat})`; g.beginPath(); g.ellipse(mx + s * .05, gy + fh * .012, s * .36, fh * .035, 0, 0, TAU); g.fill(); }
      shade(M.x, mY, (rear ? 1.3 : 2.1) * mk, .34);
      const at = mule(g, M.x, mY, s * mk, M.dir, M);
      if (sweat > .3 && p < .52) for (let i = 0; i < 9; i++) { const u = (T * (.55 + (i % 4) * .1) + i * .37) % 1, x = mx + s * (-.36 + i * .085); g.fillStyle = `rgba(92,62,78,${.8 * sweat * (1 - seg(p, .45, .52))})`; g.beginPath(); g.ellipse(x, gy - s * .47 * (1 - u * u), fh * .0065, fh * .015, 0, 0, TAU); g.fill(); } // «سال العرق منه»
      rider(g, at.back, fh * mk, M.dir, T, riding);
      return at;
    };
    const drawHim = (at) => {
      if (p < .2 || riding >= 1) return;
      const late = p > .8, w = walkAt(p, late ? HK2 : HK), sat = late ? 0 : Math.max(bump(.431, .444, .502, .513), bump(.572, .581, .611, .619), bump(.678, .686, .692, .698));
      const up = late ? 1 - smooth(seg(p, .853, .862)) : smooth(seg(p, .718, .73)), a = late ? seg(p, .848, .853) : 1 - seg(p, .729, .735), shawl = 1 - seg(p, .498, .503);
      let arms; const to = (q, y) => [(q[0] - w.x) / fh, (q[1] - y) / fh], lerp = (A, B, k) => [mix(A[0], B[0], k), mix(A[1], B[1], k)], rest = [-.13, -.5];
      if (p > .272 && p < .374) { const k = smooth(touch) * (1 - smooth(seg(p, .362, .373))); if (k > .02) arms = [lerp(rest, to([mx + s * .39, gy - s * .95], w.y), k)]; }
      else if (p > .522 && p < .56) { const b = to(head(-1, mx), w.y), k = smooth(seg(p, .533, .54)) * (1 - smooth(seg(p, .549, .555))); arms = [lerp([.15, -.52], [b[0] - .02, b[1] - .02], k), lerp([.1, -.48], [b[0] + .02, b[1] - .13], k)]; if (k < .05 && p > .55) arms = undefined; }
      else if (p > .629 && p < .662) { const k = smooth(seg(p, .643, .65)) * (1 - smooth(seg(p, .653, .659))); arms = p < .65 || k > .05 ? [lerp([-.12, -.52], to([mx + s * .16, gy - s * .9], w.y), k), lerp([.12, -.52], [-.14, -.76], k)] : undefined; }
      const y = w.y - up * (late ? 1 : 1) * fh * (.8295 + .02 - .4702 - .16 + .0195);
      if (up < .5 && w.y >= gy - fh * .3) shade(w.x, w.y, sat > .5 ? 1.35 : 1, .3 * a);
      let hd;
      if (sat < 1) { g.save(); g.beginPath(); g.rect(0, 0, W, w.y + fh * (sat > 0 ? .005 : .1)); g.clip(); const yy = y + fh * .4 * sat; hd = holy({ pose: w.walk > .05 ? 'walk' : 'stand', phase: w.x / fh * 1.15, x: w.x, y: yy, alpha: a, arms }); taylasan(g, hd, fh, shawl * a * (1 - seg(sat, .8, 1))); g.restore(); }
      if (sat > .8) { const k = seg(sat, .8, 1); hd = holy({ pose: 'sit', x: w.x, y: w.y, alpha: k }); if (hd) { g.save(); g.beginPath(); g.rect(0, 0, W, hd.y + fh * .36); g.clip(); taylasan(g, hd, fh, shawl * k); g.restore(); } }
      if (p > .526 && p < .541) loop(w.x + fh * (arms ? arms[0][0] : 0), w.y + fh * (arms ? arms[0][1] : -.5), .9);
      if (p > .631 && p < .65) { const k = smooth(seg(p, .643, .65)); g.save(); g.translate(mix(w.x, mx, k), mix(w.y - fh * .56, gy - s * .925, k) - fh * .1 * Math.sin(k * Math.PI)); g.scale(-s, s); saddleAt(g, 0, 0, false); g.restore(); }
    };
    // the farrier: behind him at the door, then by the pier; he steps up at the word and stops; at the end he takes the rein
    const farrier = (at) => {
      if (p < .2) return;
      let w, dir = -1, arm = null, bow = 0;
      if (p < .9) { w = walkAt(p, [[.212, ox1 + fh * .8, gy], [.274, fx, gy], [.38, fx, gy], [.41, fx, fy], [.476, fx, fy], [.486, fx - fh * .2, fy], [.505, fx - fh * .2, fy], [.52, fx, fy], [.594, fx, fy], [.602, fx - fh * .2, fy], [.616, fx - fh * .2, fy], [.63, fx, fy], [1, fx, fy]]); dir = w.dir < 0 || w.walk === 0 ? -1 : 1; bow = .25 * bump(.93, .94, .95, .96); }
      else { const hx = mx2 + s * .93 + fh * .3; w = walkAt(p, [[.918, fx, fy], [.936, hx, gy - fh * .02], [1.2, hx, gy - fh * .02]]); if (lead > 0) { w.x = at.bit[0] + fh * .3; w.walk = M.mv; dir = 1; } if (p > .934) arm = at.bit; }
      const k = mix(.86, 1, seg(w.y, fy, gy)), h = fh * .97 * k; shade(w.x, w.y, .95, .3);
      man(g, w.x, w.y, h, dir, { ...FARRIER, walk: w.walk, ph: w.x / fh * 7, bow, rim: ['rgba(255,240,206,.9)', dir * -.012] });
      g.save(); g.translate(w.x, w.y); g.scale(dir * h, h); g.fillStyle = '#6b3d24'; g.beginPath(); g.moveTo(-.05, -.5); g.lineTo(.11, -.5); g.lineTo(.125, -.16); g.quadraticCurveTo(.03, -.13, -.06, -.17); g.closePath(); g.fill(); g.strokeStyle = 'rgba(240,196,130,.6)'; g.lineWidth = .008; g.stroke(); g.restore(); // the leather apron
      if (arm) { g.strokeStyle = '#8d2430'; g.lineWidth = Math.max(1.4, fh * .015); g.beginPath(); g.moveTo(...arm); const e = [w.x + dir * h * .06, w.y - h * .56]; g.quadraticCurveTo((arm[0] + e[0]) / 2, Math.max(arm[1], e[1]) + fh * .1, ...e); g.stroke(); }
    };
    // the cloth he laid down stays at his place
    const cloth = seg(p, .5, .506); if (cloth > 0) { const x = sx - fh * (wide ? .4 : .34), y = cy - fh * .02; g.save(); g.globalAlpha = cloth; g.translate(x, y); g.scale(1.2, 1.35); g.translate(-x, -y); g.fillStyle = '#24406b'; g.beginPath(); blob(g, [[x - fh * .15, y - fh * .06], [x + fh * .13, y - fh * .075], [x + fh * .17, y + fh * .03], [x - fh * .14, y + fh * .04]]); g.fill(); g.strokeStyle = '#e0c07a'; g.lineWidth = Math.max(1, fh * .009); g.beginPath(); g.moveTo(x - fh * .13, y + fh * .005); g.quadraticCurveTo(x, y - fh * .015, x + fh * .15, y - fh * .005); g.stroke(); g.restore(); }
    // farther first: the farrier by the pier, he on the mule's far side, the mule, then who is nearer
    const farHim = (p > .7035 && p < .74) || (p > .845 && p < .8745), farF = p > .395 && p < .925, bh = M.z < .3;
    let at;
    if (bh) at = drawMule();
    if (farF) farrier(at);
    if (farHim) drawHim();
    if (!bh) at = drawMule();
    if (!farF) farrier(at);
    if (!farHim) drawHim(at);
    // sun in the air of the court
    g.save(); g.globalCompositeOperation = 'lighter'; for (const q of MOTES) glow(g, (q.u + T * .004) % 1 * ox1, by - fh * .9 + q.v * fh * 1.6 + Math.sin(T * .4 + q.ph) * fh * .05, fh * .02 * q.s, '255,240,206', .45 + .3 * Math.sin(T + q.ph)); g.restore();
    g.drawImage(st.iwan, 0, 0, W, H);
    // the words from the seat, cut from the captions
    const say = (a, b) => (reduced ? 0 : seg(p, a, a + .007) * (1 - seg(p, b - .007, b))), en = wide && window.EN?.on, fs = en ? Math.max(15, fh * .084) : Math.max(17, Math.min(28, fh * .14)), lx = en ? (m.tx + m.tw * 1.45) / 2 : W * (wide ? .084 : .5), ly = en ? m.ct - fh * .06 : wide ? m.tt - fh * .2 : m.aTop - fh * .28; // the longer English is set on the seat's dark canopy, off the men
    label(g, 'ألجمه أنت', lx, ly, fs, say(.486, .516), '255,232,180'); label(g, 'أسرجه أنت', lx, ly, fs, say(.602, .626), '255,232,180'); label(g, 'ترى أن تركبه؟', lx, ly, fs, say(.69, .712), '255,232,180');
    st.pat = st.pat || g.createPattern(grainTile(), 'repeat');
    g.globalCompositeOperation = 'overlay'; g.globalAlpha = .06; g.fillStyle = st.pat; g.fillRect(0, -oy, W, Hc); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  },
};
})();
