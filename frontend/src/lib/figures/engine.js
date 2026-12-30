// Draws the exercise figures: a mannequin with fixed bone lengths, posed by joint angles or by
// where a hand/foot has to be, as an SVG string. Pure, so the tests can check every frame.
// Scene units: y grows upwards, the floor is y = 0. Angles in degrees, 0 = right, 90 = up.
// Side view (`tf` -1 faces right / belly down, 1 = belly up with the head on the right) and
// front view (`v: 'f'`, seen from the front, or from behind with `back`).
export const L = { torso: 60, sh: 52, thigh: 50, shin: 48, ua: 33, fa: 31 }
const R = Math.PI / 180
export const go = (p, a, l) => [p[0] + Math.cos(a * R) * l, p[1] + Math.sin(a * R) * l]
const f = v => (Math.round(v * 10) / 10).toString()
const P = p => f(p[0]) + ' ' + f(p[1])

// ---- body shapes: [position along the bone, front width, back width]
const MAN = {
  thigh: [[-.12, 5, 7], [.02, 9.5, 11], [.25, 10.8, 10.4], [.5, 9.8, 8.8], [.78, 7, 6.4], [.95, 6.4, 5.4], [1.08, 4.4, 3.6]],
  shin: [[-.08, 4, 4], [.04, 6, 5.4], [.16, 5.2, 7], [.32, 4.7, 8.2], [.55, 3.9, 6.2], [.8, 3.1, 3.6], [1, 3.3, 3.4], [1.07, 2, 2.2]],
  torso: [[-.2, 3, 5], [-.08, 7, 11], [.06, 8.8, 12.4], [.22, 8.2, 9.6], [.4, 8.2, 8], [.6, 10.2, 9.8], [.78, 12.4, 11.8], [.92, 11, 11.6], [1.03, 6, 8.6], [1.1, 2.5, 5]],
  ua: [[-.18, 3.5, 3.5], [-.04, 7, 7], [.14, 7.6, 7.4], [.42, 6.4, 6.4], [.72, 5, 5.2], [.95, 4.3, 4.6], [1.08, 3, 3]],
  fa: [[-.08, 3, 3.4], [.06, 4.6, 4.8], [.26, 5.4, 4.6], [.6, 3.9, 3.5], [.92, 2.7, 2.6], [1.05, 2, 2]],
  shorts: [[-.13, 6, 8], [.02, 10.4, 12], [.25, 11.7, 11.3], [.45, 11, 10], [.52, 10.7, 9.7]],
  brief: [[-.21, 3.5, 5.5], [-.08, 7.6, 11.8], [.06, 9.4, 13.2], [.13, 9.2, 12.2]],
  ftorso: [[-.18, 7, 7], [-.06, 15, 15], [.08, 15.6, 15.6], [.3, 13.4, 13.4], [.5, 14.6, 14.6], [.72, 19, 19], [.86, 20.5, 20.5], [.95, 15, 15], [1.03, 6.5, 6.5], [1.14, 5.4, 5.4]],
  fbrief: [[-.19, 7.4, 7.4], [-.06, 15.8, 15.8], [.06, 16.4, 16.4], [.12, 15.6, 15.6]]
}
const WOMAN = {
  thigh: [[-.12, 5, 8], [.02, 9.6, 11.6], [.25, 10.4, 10.6], [.5, 9, 8.4], [.78, 6.3, 5.8], [.95, 5.6, 4.8], [1.08, 3.8, 3.2]],
  shin: [[-.08, 3.6, 3.6], [.04, 5.3, 4.8], [.16, 4.6, 6.2], [.32, 4.1, 7.2], [.55, 3.4, 5.3], [.8, 2.6, 3.1], [1, 2.8, 3], [1.07, 1.8, 2]],
  torso: [[-.2, 3, 6], [-.08, 7, 12], [.06, 8.4, 12.8], [.22, 7.2, 8.8], [.4, 6.8, 6.6], [.56, 8.4, 8], [.7, 12.4, 9.4], [.8, 11.6, 9.9], [.93, 7.6, 9.2], [1.03, 4.4, 6.6], [1.1, 2.2, 4.2]],
  ua: [[-.18, 3, 3], [-.04, 5.8, 5.8], [.14, 6.2, 6], [.42, 5.1, 5.2], [.72, 4.1, 4.4], [.95, 3.6, 3.8], [1.08, 2.6, 2.6]],
  fa: [[-.08, 2.6, 2.8], [.06, 3.8, 4], [.26, 4.4, 3.9], [.6, 3.2, 2.9], [.92, 2.2, 2.2], [1.05, 1.7, 1.7]],
  shorts: [[-.13, 6, 9], [.02, 10.3, 12.4], [.22, 11.2, 11.4], [.36, 10.6, 10.4], [.42, 10.2, 9.9]],
  brief: [[-.21, 3.5, 6.5], [-.08, 7.6, 12.8], [.06, 9, 13.6], [.17, 8.3, 10.8]],
  top: [[.5, 8.2, 7.8], [.58, 9.6, 8.7], [.7, 13, 10], [.8, 12.2, 10.5], [.9, 9.2, 10], [.96, 6.4, 8.6]],
  ftorso: [[-.18, 7, 7], [-.06, 16, 16], [.08, 16, 16], [.32, 11, 11], [.5, 12.4, 12.4], [.7, 16, 16], [.86, 17, 17], [.95, 12.4, 12.4], [1.03, 5.2, 5.2], [1.14, 4.4, 4.4]],
  fbrief: [[-.19, 7.4, 7.4], [-.06, 16.6, 16.6], [.08, 16.8, 16.8], [.18, 14.4, 14.4]],
  ftop: [[.48, 12.8, 12.8], [.7, 16.6, 16.6], [.82, 16.6, 16.6], [.9, 11.6, 11.6]]
}
// Closed smooth curve through the points.
function smooth(p) {
  const n = p.length
  let d = 'M' + P(p[0])
  for (let i = 0; i < n; i++) {
    const a = p[(i - 1 + n) % n], b = p[i], c = p[(i + 1) % n], e = p[(i + 2) % n]
    d += `C${P([b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6])} ${P([c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6])} ${P(c)}`
  }
  return d + 'Z'
}
const cache = {}
const outline = (W, k, l) => cache[W + k + f(l)] ||= smooth([...(W ? WOMAN : MAN)[k].map(q => [q[0] * l, q[1]]), ...(W ? WOMAN : MAN)[k].slice().reverse().map(q => [q[0] * l, -q[2]])])

const DARK = '#0d0d0f'
const at = (p, a, s, x) => `<g transform="translate(${P(p)}) rotate(${f(a)}) scale(1 ${s})">${x}</g>`
// Parts are drawn twice, dark halo first and fills after, so the joints blend into one silhouette.
const limb = parts => parts.map(q => at(q.p, q.a, q.s, `<path d="${q.d}" fill="${DARK}" stroke="${DARK}" stroke-width="2.6" stroke-linejoin="round"/>`)).join('') +
  parts.map(q => at(q.p, q.a, q.s, `<path d="${q.d}" fill="url(#fg-${q.f})"/>` + (q.x || ''))).join('')
const li = (d, w = .7, o = .22) => `<path d="${d}" fill="none" stroke="#15151a" stroke-opacity="${o}" stroke-width="${w}" stroke-linecap="round"/>`
const mu = (pts, fib = []) => `<path d="${smooth(pts)}" fill="url(#fg-u)" stroke="#2f6a05" stroke-width=".7"/>` + fib.map(d => li(d, .7, .38)).join('')

// ---- muscles, each on the bone that carries it
const MUS = {
  torso: {
    abs: mu([[4, 7.6], [16, 7.4], [28, 8.2], [36, 10], [37, 5], [26, 2.6], [14, 2.2], [5, 3]], ['M12 2.6V7.2', 'M20.5 2.8V7.4', 'M29 3.4V8']),
    spine: mu([[6, -10.6], [16, -9], [28, -8], [38, -9], [37, -5], [26, -3.6], [14, -4], [6, -5]], ['M8 -8Q22 -5.4 36 -6.6']),
    lats: mu([[14, -7.6], [24, -7.8], [36, -10], [46, -11], [50, -6], [46, -.5], [36, 1], [24, -2.4]], ['M18 -7Q34 -5 48 -5', 'M22 -4.8Q34 -2.4 46 -2', 'M22 -7.4Q36 -8 48 -8.4']),
    back: mu([[32, -9], [42, -10.8], [52, -11.6], [57, -9.4], [54, -4], [46, -1], [37, -2.6]], ['M35 -7Q46 -6 55 -7', 'M39 -4Q46 -3 52 -4.6']),
    traps: mu([[48, -10.6], [56, -10.8], [63, -7], [65, -3.4], [59, -2.6], [52, -5]], ['M51 -8.4Q58 -7 63 -4.6']),
    pecs: mu([[31, 7.8], [37, 9.8], [45, 12], [53, 11], [55, 6], [50, .6], [40, -.4], [32, 2.6]], ['M34 7.4Q43 8 53 7', 'M34 4.4Q43 4.4 52 3.6', 'M36 1.6Q43 1.4 49 1.6']),
    serratus: mu([[33, 8], [40, 8.6], [47, 6], [46, 1], [38, 1], [33, 4]], ['M36 7L38 2', 'M40.5 7L42 2'])
  },
  thigh: {
    quads: mu([[4, 5], [14, 10], [26, 9.6], [38, 7], [46, 5.6], [44, 2], [32, .4], [16, -.4]], ['M8 5Q26 8.4 44 5', 'M8 2.5Q26 4.6 42 3.4']),
    hamstrings: mu([[7, -9.6], [18, -9.8], [30, -7.6], [42, -5.2], [45, -2.6], [34, -1.6], [20, -1.8], [8, -4]], ['M10 -7Q26 -6 42 -3.8', 'M12 -4.4Q26 -4 38 -2.8']),
    abductors: mu([[-5, 6], [4, 10.6], [16, 10], [24, 7.6], [14, 5], [2, 4]], ['M-1 6.6Q8 8 19 7.6']),
    adductors: mu([[4, -5], [14, -9.6], [28, -7.6], [38, -5], [30, -2.4], [14, -1.6]], ['M8 -5.4Q20 -6.4 33 -4.6'])
  },
  shin: { calves: mu([[2, -4.6], [10, -7.2], [17, -7.6], [26, -5.8], [32, -3.6], [26, -1.4], [14, -.8], [4, -1.4]], ['M5 -4Q16 -4.6 29 -3.6']) },
  ua: {
    biceps: mu([[6, 4], [13, 6.8], [21, 6], [29, 3.8], [28, 1.2], [18, .6], [8, 1]], ['M9 3.6Q18 4 27 2.6']),
    triceps: mu([[4, -4.6], [12, -6.8], [21, -5.8], [29, -3.8], [28, -1.4], [18, -.8], [7, -1.2]], ['M8 -4Q18 -3.8 27 -2.6']),
    delts: mu([[-5, 3], [-3, 6.4], [5, 6.8], [13, 3.8], [16, 0], [13, -3.8], [5, -6.8], [-3, -6.4], [-5, -3]], ['M-2 3Q6 2.4 13 .6', 'M-2 -3Q6 -2.4 13 -.6'])
  },
  fa: { forearms: mu([[1, 3.4], [8, 4.8], [18, 3.4], [25, 1.6], [24, -1.6], [16, -2.8], [7, -4], [1, -3]], ['M3 1.6Q13 2 23 .4', 'M3 -1.2Q12 -1.2 21 -.9']) },
  glutes: mu([[-10, -4], [-7, -10.5], [1, -12], [9, -9.4], [11, -4], [5, 1], [-4, 1.4]], ['M-7 -8Q1 -7 8 -4.4', 'M-8 -4.4Q0 -4 6 -1.6'])
}
const both = (pts, fib) => mu(pts, fib) + `<g transform="scale(1 -1)">${mu(pts, fib)}</g>`
const FMUS = { // front view, along the spine; both halves
  abs: both([[4, .6], [4, 5], [14, 6.4], [28, 6.6], [34, 5], [34, .6]], ['M12 1V6', 'M20 1V6.4', 'M28 1V6.4']),
  pecs: both([[36, 1], [35, 8], [39, 14.6], [47, 15.4], [51, 9], [51, 1]], ['M39 3Q42 10 46 13', 'M44 2Q46 8 48.5 11.500']),
  traps: both([[34, .5], [46, 4], [52, 13], [56, 10], [62, 5], [66, .5]], ['M44 2Q50 6 53 10']),
  back: both([[30, .8], [36, 9], [46, 14], [51, 11], [51, .8]], ['M36 3Q42 8 46 11']),
  lats: both([[14, 1.6], [24, 8], [36, 14.4], [45, 15.4], [40, 6], [28, 1.4]], ['M20 3Q32 9 42 13']),
  spine: both([[2, .8], [2, 5], [16, 4.6], [30, 3.6], [30, .8]], ['M4 3Q16 3 28 2']),
  glutes: both([[-9, 1], [-7, 9], [2, 12.6], [9, 9], [8, 1.4]], ['M-5 3Q2 6 6 6']),
  obliques: both([[5, 8], [5, 13], [18, 11.6], [30, 11.8], [30, 8], [16, 7.6]], ['M8 12L14 8.4', 'M16 11L22 8.4']),
  serratus: both([[28, 8], [30, 13], [40, 16], [42, 11], [34, 7.6]], ['M32 12L35 9', 'M37 14L39 11'])
}
// exercise target → [bone, muscle] for each view
const TARGET = {
  abs: ['torso', 'abs'], pectorals: ['torso', 'pecs'], lats: ['torso', 'lats'], 'upper back': ['torso', 'back'], traps: ['torso', 'traps'], 'levator scapulae': ['torso', 'traps'],
  spine: ['torso', 'spine'], obliques: ['torso', 'obliques'], 'serratus anterior': ['torso', 'serratus'], glutes: ['glutes'], quads: ['thigh', 'quads'], hamstrings: ['thigh', 'hamstrings'],
  adductors: ['thigh', 'adductors'], abductors: ['thigh', 'abductors'], calves: ['shin', 'calves'], biceps: ['ua', 'biceps'], triceps: ['ua', 'triceps'], delts: ['ua', 'delts'], forearms: ['fa', 'forearms']
}

const SHOE = 'M-7 -5.8L14 -5.8Q19.5 -5.8 18.5 -2.6Q14 .8 7 3.6L3.5 6L-3.8 5.6Q-8.2 1 -7 -5.8Z'
const FSHOE = 'M-4 -5.4Q3 -7.4 9 -6.600Q12 -4 12 0Q12 4 9 6.600Q3 7.400 -4 5.400Z'
const HEAD = [
  'M3 -6C8 -7.5 10 -7.5 13 -9.4C19 -13 28 -11 31 -4.5C33 1 31.5 6 28 8C26 9 24.5 8.8 23.5 9L20 11.8Q18.8 11.8 19 9.8L17.3 10L16.7 9.3L15.5 9.6Q12.5 10.2 11.5 8.4C10.5 6.4 10 5 8 5L2 6.5Z',
  'M3 -4.6C8 -5.8 10 -6 13 -8.6C19 -12.3 27.5 -10.6 30.5 -4.3C32.3 1 31 5.8 27.6 7.6C25.8 8.6 24.5 8.2 23.5 8.4L20.3 10.9Q19.2 10.9 19.3 9.1L17.9 9.5L17.1 8.7L16 9Q13.2 9.2 12.4 7.4C11.5 5.6 10 3.9 8 3.9L2 5Z']
const HAIR = [
  'M14.5 -9.8C20 -13.4 29 -11.2 31.5 -4.5C33.3 1 32 5.5 29 7.7C27.8 5 27.5 1.5 24.5 -.5C22 -2 20 -2.6 18.5 -2.2L17.5 -5.5Z',
  'M10.5 -8.6C15 -13.8 28.5 -13.2 32 -4.8C33.9 1 32.3 5.8 28.7 8.2C27.6 5 26 2 23 .6C20.5 -.6 18.5 -.8 16.5 -.4C14.5 -2.5 12.500 -4.8 10.5 -8.6Z']
const FHEAD = 'M8 -4C10 -8 15 -9.6 21 -9.6C28 -9.600 33 -6 33 0C33 6 28 9.6 21 9.600C15 9.6 10 8 8 4Z'
const FHAIR = 'M20 -9.900C29 -10.800 34.500 -6 34.500 0C34.500 6 29 10.800 20 9.900C24 7.500 27 4 26.500 0C27 -4 24 -7.500 20 -9.900Z'
const HAND = 'M-2 -2.6Q3 -3.8 7 -3Q10 -2 9.5 .4Q8 2.6 4 2.8L-2 2.6Z'
const FIST = 'M-2 -3Q2 -4.8 5.5 -3.4Q7.5 0 5.5 3.6Q2 4.6 -2 3Z'

export const DEFS = [['n', '#a3a3ae', '#dcdce2 .3', '#fafafc .62', '#bdbdc7'], ['r', '#5f5f69', '#94949f .6', '#6c6c76'], ['c', '#26262b', '#4a4a52 .6', '#2c2c31'], ['u', '#4fa50f', '#8df235 .55', '#62c017'], ['s', '#7d7d87', '#b9b9c2 .5', '#74747d']]
  .map(([id, ...st]) => `<linearGradient id="fg-${id}" x1="0" y1="0" x2="0" y2="1">${st.map((s, i) => { const [c, o] = s.split(' '); return `<stop offset="${o ?? (i ? 1 : 0)}" stop-color="${c}"/>` }).join('')}</linearGradient>`).join('')

// ---- pose maths
const lerp = (a, b, k) => typeof a === 'number' ? a + (b - a) * k : a.map((v, i) => lerp(v, b[i], k))
const pair = s => Array.isArray(s) && typeof s[0] === 'object' ? s : [s, s]
// Two bones reaching a point. `v` picks the only side the joint can really bend to.
function reach(o, to, l1, l2, v) {
  const dx = to[0] - o[0], dy = to[1] - o[1]
  const d = Math.max(Math.abs(l1 - l2) + .01, Math.min(Math.hypot(dx, dy), l1 + l2 - .01)), t = Math.atan2(dy, dx)
  const A = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))) * v
  const j = go(o, (t - A) / R, l1)
  return [(t - A) / R, Math.atan2(o[1] + Math.sin(t) * d - j[1], o[0] + Math.cos(t) * d - j[0]) / R]
}
const isAng = Array.isArray
const armGoal = (s, o, t, v) => s.h ? s.h : s.w ? [o[0] + s.w[0], o[1] + s.w[1]] : (q => go(q, t - 90 * v, s.c[1]))(go(o, t, s.c[0]))

function solve(m, a, b, k) {
  const v = m.v === 'f' ? 1 : -(m.tf ?? -1), F = m.v === 'f'
  // `bob`: how much the hips and the travelling feet rise halfway (`alt` moves have two poses)
  const up = 4 * k * (1 - k), [hb, fb] = m.bob || [0, 0]
  const p = go(lerp(a.p, b.p, k), 90, hb * up), t = lerp(a.t, b.t, k), ts = lerp(a.ts ?? 1, b.ts ?? 1, k), sy = lerp(a.sy ?? 0, b.sy ?? 0, k), nod = lerp(a.nod ?? 0, b.nod ?? 0, k)
  const J = { p, t, nod, ts, sy, v, F, arms: [], legs: [], hd: lerp(a.hd ?? [0, 0], b.hd ?? [0, 0], k) }
  const shOf = (q, qt, qts, side) => { const c = go(q, qt, L.sh * qts); return F ? go(c, qt - 90, side * (m.w ? 17 : 19)) : c }
  const mirror = (s, i) => F && i && s ? (isAng(s) ? s.map(x => 180 - x) : { ...s, ...(s.f && { f: [2 * p[0] - s.f[0], s.f[1]] }), ...(s.h && { h: [2 * p[0] - s.h[0], s.h[1]] }), ...(s.w && { w: [-s.w[0], s.w[1]] }) }) : s
  const kf = m.alt ? 1 - k : k
  for (let i = 0; i < 2; i++) {
    const kk = i ? kf : k, side = i ? -1 : 1
    const pr = s => { const q = pair(s); return q === s ? s[i] : mirror(s, i) }
    let sa = pr(i && m.one ? m.k[0].r : a.r), sb = pr(i && m.one ? m.k[0].r : b.r)
    // one pose by angles and the other by target: turn the angles into the target they reach
    if (isAng(sa) !== isAng(sb)) { const w = q => isAng(q) ? { w: go(go([0, 0], q[0], L.ua), q[1], L.fa) } : q; sa = w(sa); sb = w(sb) }
    const sh = go(shOf(p, t, ts, side), t, sy), sc = lerp(a.as ?? [1, 1], b.as ?? [1, 1], kk)
    let u, w
    if (isAng(sa)) { // [upper arm, forearm] angles, plus how much of each is seen when it points at us
      const q = lerp(sa, sb, kk); [u, w] = q
      if (q.length > 2) { sc[0] *= q[2]; sc[1] *= q[3] }
    }
    else {
      const g = lerp(armGoal(sa, shOf(a.p, a.t, a.ts ?? 1, side), a.t, v), armGoal(sb, shOf(b.p, b.t, b.ts ?? 1, side), b.t, v), kk)
      const q = lerp(sa.s ?? 1, sb.s ?? 1, kk); sc[0] *= q
      ;[u, w] = reach(sh, g, L.ua * sc[0], L.fa * sc[1], (F ? (sa.e ?? 1) * side : v))
    }
    const el = go(sh, u, L.ua * sc[0]), ha = go(el, w, L.fa * sc[1])
    J.arms.push({ sh, u, w, el, ha, sc, hr: a.ha === undefined ? w : lerp(a.ha, b.ha, kk) })
    const la = pr(a.l), lb = pr(b.l), hip = F ? go(p, t - 90, side * 8) : p, ls = lerp(a.ls ?? [1, 1], b.ls ?? [1, 1], kk)
    let th, si
    const plant = (s, h) => isAng(s) ? { f: go(go(h, s[0], L.thigh), s[1], L.shin) } : s, mix = isAng(la) !== isAng(lb)
    if (isAng(la) && !mix) [th, si] = lerp(la, lb, kk)
    else [th, si] = reach(hip, go(lerp((mix ? plant(la, a.p) : la).f, (mix ? plant(lb, b.p) : lb).f, kk), 90, fb * up), L.thigh * ls[0], L.shin * ls[1], F ? -side : -v)
    const kn = go(hip, th, L.thigh * ls[0]), an = go(kn, si, L.shin * ls[1])
    const foot = (q, s, z) => { const x = q.ft === undefined ? undefined : Array.isArray(q.ft) ? q.ft[i] : q.ft; return x !== undefined ? x : isAng(s) ? (z[1] ?? s[1]) + 90 * v : v > 0 ? 0 : 180 }
    J.legs.push({ hip, th, si, kn, an, ls, ft: F ? si : isAng(la) || isAng(lb) || a.ft !== undefined ? lerp(foot(a, la, isAng(la) ? la : []), foot(b, lb, isAng(lb) ? lb : []), kk) : foot(a, la, []) })
  }
  J.sh = J.arms[0].sh; J.neck = go(p, t, L.torso * ts)
  return J
}
// k runs 0→1 over the whole list of poses.
export function poseAt(m, k) {
  if (m.still) k = 1 - (1 - k) * .04 // a hold: the final position, just breathing
  const K = m.k, n = K.length - 1
  const seg = x => { const y = Math.min(n - 1e-9, Math.max(0, x * n)); return [Math.floor(y), y - Math.floor(y)] }
  const [i, q] = seg(k)
  return solve(m, K[i], K[i + 1], q)
}

// ---- equipment
const bar = (a, b, w) => `<path d="M${P(a)}L${P(b)}" stroke="${DARK}" stroke-width="${w + 2}"/><path d="M${P(a)}L${P(b)}" stroke="#80808a" stroke-width="${w}"/><path d="M${P(a)}L${P(b)}" stroke="#b4b4bd" stroke-width="${f(w * .35)}"/>`
const pad = (a, b, w = 9) => [[w + 2.4, DARK], [w, '#3d3d44'], [w * .3, '#5b5b64']].map(([z, c]) => `<path d="M${P(a)}L${P(b)}" stroke="${c}" stroke-width="${f(z)}" stroke-linecap="round"/>`).join('')
const disc = (c, r) => `<g transform="translate(${P(c)})"><circle r="${r}" fill="#2b2b30" stroke="${DARK}" stroke-width="2"/><circle r="${f(r * .8)}" fill="none" stroke="#55555e" stroke-width="1.8"/><circle r="${f(r * .42)}" fill="#3a3a41"/><circle r="3.4" fill="url(#fg-s)"/></g>`
const wire = (a, b, w = 1.3, c = '#c9c9d1') => `<path d="M${P(a)}L${P(b)}" stroke="${c}" stroke-width="${w}"/>`
const ball = (c, r, x = '') => `<g transform="translate(${P(c)})"><circle r="${r}" fill="#43434b" stroke="${DARK}" stroke-width="2"/><path d="M${f(-r * .6)} ${f(r * .5)}Q0 ${f(r * .95)} ${f(r * .6)} ${f(r * .5)}" stroke="#6d6d77" stroke-width="2" fill="none" stroke-linecap="round"/>${x}</g>`
const bell = (c, a) => `<g transform="translate(${P(c)}) rotate(${f(a)})"><path d="M-9 0H9" stroke="${DARK}" stroke-width="5"/><path d="M-9 0H9" stroke="#9a9aa4" stroke-width="2.6"/>${[-1, 1].map(s => `<rect x="${s < 0 ? -15 : 7}" y="-6.5" width="8" height="13" rx="2" fill="#4a4a52" stroke="${DARK}" stroke-width="1.4"/><path d="M${s < 0 ? -12.500 : 9.500} -4V4" stroke="#73737d" stroke-width="1.4"/>`).join('')}</g>`
const bellEnd = c => `<g transform="translate(${P(c)})"><path d="M-3.6 -7.4H3.600L7.400 -3.600V3.600L3.600 7.400H-3.600L-7.400 3.600V-3.600Z" fill="#4a4a52" stroke="${DARK}" stroke-width="1.500"/><circle r="3" fill="url(#fg-s)"/></g>`
const kettle = c => `<g transform="translate(${P(c)})"><path d="M-5 -8Q-6 1.500 0 1.500Q6 1.500 5 -8" fill="none" stroke="${DARK}" stroke-width="5.4"/><path d="M-5 -8Q-6 1.500 0 1.500Q6 1.500 5 -8" fill="none" stroke="#8a8a94" stroke-width="3"/><circle cy="-15" r="9.600" fill="#3f3f46" stroke="${DARK}" stroke-width="1.600"/><path d="M-5 -11Q0 -8 5 -11" stroke="#6d6d77" stroke-width="1.600" fill="none"/></g>`

// Fixed or joint-bound pieces: [kind, ...args]; a point may be the name of a joint.
function supports(m, J, layer, ext) {
  const pt = q => typeof q === 'string' ? ({ hand: J.arms[0].ha, elbow: J.arms[0].el, knee: J.legs[0].kn, ankle: J.legs[0].an, ankleF: J.legs[1].an, handF: J.arms[1].ha, kneeF: J.legs[1].kn, hip: J.p, sh: J.sh, neck: J.neck })[q] : q
  return (m.sup || []).filter(s => (s.at || 'bg') === layer).map(s => {
    const [kind, a, b, c] = s.s, p = pt(a), q = pt(b), add = (...z) => z.forEach(o => ext && ext(o))
    if (kind === 'bench') { add([a, c - 6], [b, c]); return bar([a + 8, 0], [a + 8, c - 6], 4) + bar([b - 8, 0], [b - 8, c - 6], 4) + pad([a + 3, c - 5], [b - 3, c - 5], 8) }
    if (kind === 'pad') { add(p, q); return pad(p, q, c) }
    if (kind === 'bar') { add(p, q); return bar(p, q, c || 4) }
    if (kind === 'wire') { add(p); return wire(p, q) }
    if (kind === 'strap') return wire(p, q, 2.6, '#e0a13a')
    if (kind === 'bell') { add(p); return bellEnd([p[0] + b[0], p[1] + b[1]]) }
    if (kind === 'box') { add([a, 0], [b, c]); return `<rect x="${a}" y="0" width="${b - a}" height="${c}" rx="3" fill="#36363c" stroke="${DARK}" stroke-width="2"/><path d="M${a + 3} ${c - 3}H${b - 3}" stroke="#5b5b64" stroke-width="3" stroke-linecap="round"/>` }
    if (kind === 'wall') { add([a, 60]); return `<rect x="${a}" y="0" width="9" height="${b || 190}" fill="#36363c" stroke="${DARK}" stroke-width="1.500"/>` }
    if (kind === 'rod') { add(p); return `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${b || 3.6}" fill="url(#fg-s)" stroke="${DARK}" stroke-width="1.400"/>` }
    if (kind === 'roller') { add(p); return `<circle cx="${f(p[0] + (c?.[0] || 0))}" cy="${f(p[1] + (c?.[1] || 0))}" r="${b}" fill="#3d3d44" stroke="${DARK}" stroke-width="1.600"/><circle cx="${f(p[0] + (c?.[0] || 0))}" cy="${f(p[1] + (c?.[1] || 0))}" r="${f(b * .35)}" fill="#7d7d87"/>` }
    if (kind === 'disc') { add(p); return disc(p, b) }
    if (kind === 'skip') { const y = 250 - (J.p[1] - 102) * 26, h = J.arms[0].ha; return `<path d="M${P(h)}C${f(h[0] + 60)} ${f(y)} ${f(h[0] - 100)} ${f(y)} ${P(h)}" fill="none" stroke="#c9c9d1" stroke-width="1.600"/>` }
    if (kind === 'ball') { const z = c ? [p[0] + c[0], b] : p; add([z[0] - b, z[1]], [z[0] + b, z[1]]); return ball(z, b) }
    return ''
  }).join('')
}

// Where the load rests when it is not in the hands.
const loadOn = (m, J) => m.hold === 'back' ? go(go(J.p, J.t, L.torso - 4), J.t + 90 * J.v, 11) : m.hold === 'hip' ? go(go(J.p, J.t, 4), J.t - 90 * J.v, 14) : m.hold === 'knee' ? go(J.legs[0].kn, 90, 11) : m.hold === 'zercher' ? go(J.arms[0].el, 60, 7) : m.hold === 'front' || m.hold === 'ahead' ? go(go(J.p, J.t, L.sh + 2), J.t - 90 * J.v, 14) : null
// The implement in the hands. Returns [behind the near arm, in front of it].
function implement(m, J) {
  const [n, r] = J.arms, tip = a => go(a.ha, a.hr, 3.5), H = tip(n), E = J.F, two = !m.one
  const on = loadOn(m, J)
  const c = on || (m.leg ? J.legs[0].an : H), far = tip(r)
  const line = (w, col) => { const g = x => wire(m.an, x, w, col); return E && !m.leg ? [m.an, [2 * J.p[0] - m.an[0], m.an[1]]].map((q, i) => i && !two ? '' : wire(m.x ? q : q, tip(J.arms[i]), w, col)).join('') : g(c) }
  switch (m.imp) {
    case 'bb': case 'ez': case 'smith': {
      if (E) { const bk = m.hold === 'back', y = bk ? J.neck[1] - 3 : c[1], turn = m.turn ? (J.t - 90) * 3 : 0, a = J.p[0] + turn; const w = (m.imp === 'ez' ? 40 : 56) - Math.abs(turn) * .6, d = bar([a - w, y], [a + w, y], 2.6) + [-1, 1].map(s => `<rect x="${a + s * w - 4}" y="${f(y - 14)}" width="8" height="28" rx="2.500" fill="#3a3a41" stroke="${DARK}" stroke-width="1.500"/>`).join(''); return bk ? [d, ''] : ['', d] }
      const rail = m.imp === 'smith' ? bar([c[0], 0], [c[0], 200], 3) : ''
      const face = `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="3.400" fill="url(#fg-s)" stroke="${DARK}" stroke-width="1.200"/>`
      return [rail + disc(c, m.pr || (m.imp === 'ez' ? 11 : 15)), face]
    }
    case 'db': { if (on) return [bellEnd(on), '']; const d = a => m.ng ? bell(tip(a), E ? (m.ga ?? 90) : (m.ga ?? a.hr + 90)) : bellEnd(tip(a)); return [two && !m.both ? '' : '', d(n), two && !m.both ? d(r) : ''] }
    case 'kb': return ['', on ? kettle([on[0], on[1] + 8]) : kettle(H), two && !m.both ? kettle(far) : '']
    case 'cable': return [m.an ? line(1.3) : '', `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="3" fill="url(#fg-s)" stroke="${DARK}"/>`]
    case 'band': return [m.an ? line(2.6, '#e0a13a') : '', '']
    case 'ball': return [ball(go(c, n.hr, 7), 9), '']
    case 'plate': return [disc(on || go(c, n.hr, 5), 11), '']
    case 'rope': case 'grip': return ['', `<circle cx="${f(H[0])}" cy="${f(H[1])}" r="3" fill="url(#fg-s)" stroke="${DARK}"/>`]
    case 'wheel': return [disc([c[0], 9], 9), '']
    default: return ['', '']
  }
}
// The 45° leg press sled, pushed along its rail by the feet.
const sled = J => {
  const an = J.legs[0].an, c = go(an, 45, 8), w = go(c, 45, 15)
  return bar(go(c, -45, 27), go(go(c, -45, 27), 45, 24), 5) + bar(c, w, 5) + disc(w, 20) + bar(go(c, 135, 28), go(c, -45, 29), 6)
}
const tower = (m, J) => {
  if (m.press) return sled(J)
  if (m.imp !== 'cable' || !m.an) return ''
  const one = (x, s) => bar([x + s * 7, 0], [x + s * 7, Math.max(m.an[1] + 8, 150)], 5) + `<circle cx="${f(x)}" cy="${m.an[1]}" r="5" fill="url(#fg-s)" stroke="${DARK}"/>`
  const s = m.an[0] < J.p[0] ? -1 : 1
  return one(m.an[0], s) + (J.F && !m.one && !m.leg && !m.mid ? one(2 * J.p[0] - m.an[0], -s) : '')
}

// ---- the figure itself
export function drawFigure(m, k, W = 0) {
  m = { ...m, w: W }
  const J = poseAt(m, k), v = J.v, tg = TARGET[m.tg] || [], [bone, muscle] = tg
  const slim = x => x && (W ? `<g transform="scale(1 .88)">${x}</g>` : x)
  const on = b => bone === b ? slim(MUS[b][muscle]) || '' : ''
  const O = (q, l) => outline(W, q, l)
  const imp = implement(m, J)
  const leg = (i, c) => {
    const g = J.legs[i], near = c === 'n', s = J.F && i ? -v : v, l1 = L.thigh * g.ls[0], l2 = L.shin * g.ls[1]
    const shoe = J.F ? { p: g.an, a: J.legs[i].ls[1] < .75 ? -90 : g.ft, s, d: FSHOE, f: 'c' } : { p: g.an, a: g.ft, s: v, d: SHOE, f: 'c', x: `<path d="M-7 -5.6H16.5" stroke="${near ? '#e9e9ee' : '#8a8a93'}" stroke-width="1.8" stroke-linecap="round"/>` }
    const fit = x => x && `<g transform="scale(${f(g.ls[0])} 1)">${x}</g>`
    return limb([{ p: g.kn, a: g.si, s, d: O('shin', l2), f: c, x: near ? li('M6 -3.5Q16 -5 25 -2.5') + (J.F && !m.back ? '' : on('shin')) : '' }, { p: g.hip, a: g.th, s, d: O('thigh', l1), f: c }]) + limb([shoe]) +
      at(g.hip, g.th, s, `<path d="${O('shorts', l1)}" fill="url(#fg-c)"/>` + (near && (!J.F || muscle !== 'hamstrings' || m.back) ? fit(on('thigh')) : ''))
  }
  const arm = (i, c) => {
    const g = J.arms[i], near = c === 'n', s = J.F && i ? -v : v, l1 = L.ua * g.sc[0], l2 = L.fa * g.sc[1]
    const fit = (x, q) => x && `<g transform="scale(${f(q)} 1)">${x}</g>`
    return limb([{ p: g.ha, a: g.hr, s, d: m.imp && !['wheel', 'plate', 'none'].includes(m.imp) || m.fist ? FIST : HAND, f: c }, { p: g.el, a: g.w, s, d: O('fa', l2), f: c, x: near ? fit(on('fa'), g.sc[1]) : '' }, { p: g.sh, a: g.u, s, d: O('ua', l1), f: c, x: near ? li('M15 1Q22 2.5 28 .8') + fit(on('ua'), g.sc[0]) : '' }])
  }
  let o = supports(m, J, 'bg') + tower(m, J)
  if (J.F) {
    const l = L.torso * J.ts, hc = [J.neck[0] + J.hd[0], J.neck[1] + J.hd[1]]
    const bun = W ? `<circle cx="${m.back ? 24 : 35}" cy="0" r="6" fill="#34343a" stroke="${DARK}"/>` : ''
    const face = m.back ? `<path d="${FHEAD}" fill="#34343a"/>${bun}` : `<path d="${FHAIR}" fill="#34343a"/>` + ['M20.5 -4V-3', 'M20.5 3V4', 'M13 -2Q12.400 0 13 2'].map(d => li(d, 1.300, .6)).join('')
    const head = limb([{ p: hc, a: J.t, s: 1, d: FHEAD, f: 'n', x: (m.back ? '' : bun) + face }])
    const body = limb([{ p: J.p, a: J.t, s: 1, d: O('ftorso', l), f: 'n', x: m.back ? li('M4 0H50') : li('M10 0H34') + (W ? '' : li('M38 -13Q35 -6 38 0Q35 6 38 13')) }]) +
      at(J.p, J.t, 1, (W ? `<path d="${O('ftop', l)}" fill="url(#fg-c)"/>` : '') + `<path d="${O('fbrief', l)}" fill="url(#fg-c)"/>` + (J.ts > .7 || muscle ? `<g transform="scale(${f(J.ts)} ${W ? .86 : 1})">${(m.back ? ['traps', 'back', 'lats', 'spine'] : ['abs', 'pecs', 'serratus', 'traps', 'obliques']).includes(muscle) ? FMUS[m.obl && muscle === 'abs' ? 'obliques' : muscle] : tg[0] === 'glutes' && m.back ? FMUS.glutes : ''}</g>` : ''))
    o += leg(1, 'n') + leg(0, 'n') + imp[0]
    o += m.ahead ? arm(1, 'n') + arm(0, 'n') + body + head : (J.ts < .7 ? body + head : head + body) + supports(m, J, 'mid') + arm(1, 'n') + arm(0, 'n')
    o += imp[1] + (imp[2] || '')
  } else {
    const dep = x => `<g transform="translate(3 1)">${x}</g>`
    o += dep((imp[2] || '') + arm(1, 'r') + leg(1, 'r')) + supports(m, J, 'mid')
    o += limb([{ p: J.neck, a: J.t + J.nod, s: -v, d: HEAD[W], f: 'n', x: `${W ? `<circle cx="35" cy="-5.5" r="6" fill="#34343a" stroke="${DARK}"/>` : ''}<path d="${HAIR[W]}" fill="#34343a"/>` + li('M19 -2.5Q21 -1 19.5 1Q17.5 1 17.3 -1', .9, .5) + li('M23.5 5.5L23.3 7.5', 1.2, .75) },
      { p: J.p, a: J.t, s: -v, d: O('torso', L.torso), f: 'n', x: (W ? `<path d="${O('top', L.torso)}" fill="url(#fg-c)"/>` : li('M38 10Q42 4 48 4')) + li('M12 3Q21 1 30 2.5') }])
    o += at(J.p, J.t, -v, `<path d="${O('brief', L.torso)}" fill="url(#fg-c)"/>` + on('torso')) + leg(0, 'n')
    if (tg[0] === 'glutes') { let d = J.legs[0].th + 180 - J.t; d = ((d + 180) % 360 + 360) % 360 - 180; o += at(J.p, J.t + d / 2, -v, slim(MUS.glutes)) }
    o += imp[0] + arm(0, 'n') + imp[1]
  }
  return o + supports(m, J, 'fg')
}
// Everything the movement touches, so the picture is framed once and nothing gets cut.
// `only`: just that moment, tightly, for the thumbnails.
export function frameOf(m, only) {
  let x0 = 1e9, x1 = -1e9, y1 = 0
  const ext = (q, r = 0) => { x0 = Math.min(x0, q[0] - r); x1 = Math.max(x1, q[0] + r); y1 = Math.max(y1, q[1] + r) }
  for (let i = 0; i <= (only === undefined ? 12 : 0); i++) {
    const J = poseAt(m, only ?? i / 12)
    ext(J.p, 14); ext(go([J.neck[0] + J.hd[0], J.neck[1] + J.hd[1]], J.t, 22), 15)
    J.arms.forEach(a => ext(a.ha, m.imp === 'bb' || m.imp === 'smith' ? 16 : m.imp ? 13 : 9)); J.legs.forEach(l => { ext(l.kn, 8); ext(go(l.an, J.F ? -90 : l.ft, 8), 11) })
    if (m.press) ext(go(J.legs[0].an, 45, 23), 22)
    supports(m, J, 'bg', ext); supports(m, J, 'mid', ext); supports(m, J, 'fg', ext)
    if (m.imp === 'bb' && J.F) { ext([J.p[0] - 62, 0]); ext([J.p[0] + 62, 0]) }
    if (m.an) { ext(m.an, 9); if (J.F && !m.one && !m.leg) ext([2 * J.p[0] - m.an[0], m.an[1]], 9) }
  }
  if (only !== undefined) { const z = Math.max(x1 - x0 + 4, y1 + 12, 120); return { x: (x0 + x1 - z) / 2, w: z, h: z, top: (z + y1) / 2 } }
  const w = Math.max(x1 - x0 + 16, 150, (y1 + 12) * .8), h = Math.max(y1 + 12, w / 1.75), cx = (x0 + x1) / 2
  return { x: cx - w / 2, w, h, top: h - 6 }
}
// The route of the exercise: the line followed by the load, or without one by the part of the
// body that matters (`m.tr`, see map.js) or travels the most. Null for holds and for movements too short to draw.
const N = 24, MIN = 12
export function pathOf(m, W = 0) {
  if (m.still || m.tr === 'no') return null
  m = { ...m, w: W }
  const J = Array.from({ length: N + 1 }, (_, i) => poseAt(m, i / N)), run = q => q.reduce((a, p, i) => i ? a + Math.hypot(p[0] - q[i - 1][0], p[1] - q[i - 1][1]) : 0, 0)
  const tip = i => J.map(j => go(j.arms[i].ha, j.arms[i].hr, 3.5)), two = m.v === 'f' && !m.one
  const bar = m.v === 'f' && ['bb', 'ez', 'smith'].includes(m.imp), held = m.leg ? J.map(j => j.legs[0].an) : m.hold ? J.map(j => loadOn(m, j) || go(j.arms[0].ha, j.arms[0].hr, 3.5)) : tip(0)
  let q = m.imp && !(bar && m.hold) && !(m.leg && m.tr) ? [bar ? held.map((p, i) => [J[i].p[0], p[1]]) : held] : []
  if (!q.length || run(q[0]) < MIN) {
    const body = m.tr ? J.map(j => m.tr === 'sh' ? j.sh : j.p) : [tip(0), J.map(j => j.legs[0].an), J.map(j => j.legs[1].an), J.map(j => j.sh), J.map(j => j.p)].sort((a, b) => run(b) - run(a))[0]
    q = [body]
  }
  if (run(q[0]) < MIN) return null
  if (two && !bar && !m.leg) { const far = tip(1); if (q[0].every((p, i) => p[0] === tip(0)[i][0]) && run(far) >= MIN) q.push(far) }
  return q
}
// Dashed up to where it goes, solid where it has been, an arrow at the end it is heading to.
function route(paths, k, dir) {
  return paths.map(q => {
    const i = Math.min(N - 1, Math.floor(k * N)), now = lerp(q[i], q[i + 1], k * N - i), d = z => z.length > 1 ? 'M' + z.map(P).join('L') : ''
    const pre = d([...q.slice(0, i + 1), now]), post = d([now, ...q.slice(i + 1)]), end = dir > 0 ? q[N] : q[0], from = dir > 0 ? q[0] : q[N]
    let b = end; for (let j = 1; j <= N; j++) { b = q[dir > 0 ? N - j : j]; if (Math.hypot(end[0] - b[0], end[1] - b[1]) > 6) break }
    const a = Math.atan2(end[1] - b[1], end[0] - b[0]) / R, gone = dir > 0 ? pre : post, left = dir > 0 ? post : pre
    const ln = (z, w, c, x = '') => `<path d="${z}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`
    return ln(d(q), 3.6, DARK, 'stroke-opacity=".55"') + ln(left, 1.7, '#fff', 'stroke-dasharray="1.500 4.200"') + ln(gone, 1.7, '#fff') +
      `<circle cx="${f(from[0])}" cy="${f(from[1])}" r="2.6" fill="#fff" stroke="${DARK}"/>` +
      `<path d="M4.500 0L-4 5L-2 0L-4 -5Z" transform="translate(${P(end)}) rotate(${f(a)})" fill="#fff" stroke="${DARK}" stroke-width="1.200" stroke-linejoin="round"/>`
  }).join('')
}
export function figureSVG(m, k, W = 0, fr = frameOf(m), paths, dir = 1) {
  const floor = m.nofloor ? '' : `<ellipse cx="${f(fr.x + fr.w / 2)}" cy="0" rx="${f(fr.w * .46)}" ry="2.4" fill="#000" opacity=".45"/><path d="M${f(fr.x + 6)} 0H${f(fr.x + fr.w - 6)}" stroke="#3f3f45" stroke-width="1.500"/>`
  return `<g transform="translate(${f(-fr.x)} ${f(fr.top)}) scale(1 -1)">${floor}${drawFigure(m, k, W)}${paths ? route(paths, k, dir) : ''}</g>`
}
