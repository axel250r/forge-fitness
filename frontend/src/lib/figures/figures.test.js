import { describe, it, expect } from 'vitest'
import { EXDB } from '../exercises-data.js'
import { EXTRA_EXERCISES } from '../extra-exercises.js'
import { buildPlan } from '../planner.js'
import { figureFor } from './map.js'
import { figureSVG, frameOf, pathOf, poseAt } from './engine.js'
import starterSource from '../starter.js?raw'

const drawn = [...EXDB, ...EXTRA_EXERCISES].filter(figureFor)
const byId = Object.fromEntries(EXDB.map(e => [e.id, e]))
const norm = a => ((a + 180) % 360 + 360) % 360 - 180

describe('exercise figures', () => {
  it('cover every exercise our plans can hand out', () => {
    const ids = new Set(starterSource.match(/'\d{4}'/g).map(s => s.slice(1, -1)).filter(i => byId[i]))
    for (const place of ['gym', 'home']) for (const style of ['machines', 'free']) for (const days of [2, 3, 4, 5])
      buildPlan({ place, style, days, minutes: 60 }).days.forEach(d => d.ex.forEach(e => ids.add(e.id)))
    expect(ids.size).toBeGreaterThan(30)
    expect([...ids].filter(i => !figureFor(byId[i])).map(i => byId[i].n)).toEqual([])
  })
  it('stay at 750+ exercises', () => expect(drawn.length).toBeGreaterThan(750))
  it('draw cleanly for both bodies through the whole movement', () => {
    const seen = new Set()
    for (const ex of drawn) {
      const { spec, m } = figureFor(ex), key = spec + m.imp + m.tg + m.one + m.alt
      if (seen.has(key)) continue
      seen.add(key)
      const fr = frameOf(m)
      for (const W of [0, 1]) for (const k of [0, .4, 1]) expect(figureSVG(m, k, W, fr), ex.n).not.toMatch(/NaN|undefined|Infinity/)
    }
  })
  // Side view: an elbow only closes forwards and a knee only backwards, at every moment.
  it('never bend an elbow or a knee the wrong way', () => {
    const bad = new Set()
    for (const ex of drawn) {
      const { m, spec } = figureFor(ex)
      if (m.v === 'f') continue
      for (let k = 0; k <= 1; k += .1) {
        const J = poseAt(m, k)
        for (const a of J.arms) if (norm(a.w - a.u) * J.v < -8) bad.add(spec + ' elbow ' + Math.round(norm(a.w - a.u) * J.v))
        for (const l of J.legs) if (norm(l.th - l.si) * J.v < -8) bad.add(spec + ' knee ' + Math.round(norm(l.th - l.si) * J.v))
      }
    }
    expect([...bad]).toEqual([])
  })
  it('keep feet, hands, knees and elbows above the floor', () => {
    const bad = new Set()
    for (const ex of drawn) {
      const { m, spec } = figureFor(ex)
      if (m.nofloor) continue
      for (let k = 0; k <= 1; k += .1) {
        const J = poseAt(m, k)
        for (const p of [...J.arms.flatMap(a => [a.ha, a.el]), ...J.legs.flatMap(l => [l.an, l.kn])]) if (p[1] < -3) bad.add(spec + ' ' + Math.round(p[1]))
      }
    }
    expect([...bad]).toEqual([])
  })
  it('draw the route inside the picture, ending where the movement ends', () => {
    let n = 0
    for (const ex of drawn) {
      const { m } = figureFor(ex), q = pathOf(m), fr = frameOf(m)
      if (!q) continue
      n++
      for (const line of q) for (const p of line) {
        expect(p[0], ex.n).toBeGreaterThan(fr.x); expect(p[0], ex.n).toBeLessThan(fr.x + fr.w)
        expect(p[1], ex.n).toBeGreaterThan(-8); expect(p[1], ex.n).toBeLessThan(fr.top + 1)
      }
      expect(figureSVG(m, .5, 0, fr, q, -1), ex.n).not.toMatch(/NaN|undefined|Infinity/)
    }
    expect(n).toBeGreaterThan(700)
  })
})
