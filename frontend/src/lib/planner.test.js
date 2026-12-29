import { describe, it, expect } from 'vitest'
import { buildPlan } from './planner.js'
import { STARTER_PLANS } from './starter.js'
import { EXIDX, isHomeFriendly, youtubeVideo } from './exercises.js'

const all = []
for (const place of ['gym', 'home']) for (const style of ['machines', 'free']) for (const goal of ['muscle', 'strength', 'fit'])
  for (const days of [2, 3, 4, 5]) for (const minutes of [30, 45, 60]) all.push({ place, style, goal, days, minutes })

describe('planner', () => {
  it('gives every combination a complete week of real exercises with a video', () => {
    for (const a of all) {
      const plan = buildPlan(a), tag = JSON.stringify(a)
      expect(plan.days.length, tag).toBe(a.days)
      for (const d of plan.days) {
        expect(d.ex.length, tag).toBeGreaterThanOrEqual(4)
        expect(new Set(d.ex.map(e => e.id)).size, tag + ' repeats').toBe(d.ex.length)
        for (const e of d.ex) { expect(EXIDX[e.id], e.id).toBeTruthy(); expect(youtubeVideo({ id: e.id }), e.id).toBeTruthy() }
      }
    }
  })
  it('only asks for home equipment at home, and no barbell when machines are chosen', () => {
    for (const a of all) for (const d of buildPlan(a).days) for (const e of d.ex) {
      if (a.place === 'home') expect(isHomeFriendly(e.id), e.id).toBe(true)
      else if (a.style === 'machines') expect(EXIDX[e.id].eq).not.toBe('barbell')
    }
  })
  it('trains push, pull and legs every week, however short the session', () => {
    for (const a of all) {
      const bp = new Set(buildPlan(a).days.flatMap(d => d.ex.map(e => EXIDX[e.id].bp)))
      for (const need of ['chest', 'back', 'upper legs']) expect(bp.has(need), need + JSON.stringify(a)).toBe(true)
    }
  })
  it('builds routines whose ids match the week', () => {
    const { routines, week } = buildPlan({ days: 4 }).build(n => 'x' + n)
    expect(Object.values(week).sort()).toEqual(routines.map(r => r.id).sort())
    expect(routines[0].name).toBe('xUpper Body A')
  })
})

describe('first workout', () => {
  it('does not put a barbell in a beginner’s hands', () => {
    for (const key of ['fullBody', 'home']) {
      const ex = STARTER_PLANS[key].build().routines[0].ex
      expect(ex.length).toBe(6)
      for (const e of ex) expect(EXIDX[e.id].eq).not.toBe('barbell')
    }
  })
})

describe('planner translations', () => {
  it('exist in every language', async () => {
    const { readdirSync } = await import('node:fs')
    const dir = new URL('../locales/', import.meta.url)
    for (const f of readdirSync(dir)) {
      const { default: d } = await import(/* @vite-ignore */ new URL(f, dir).href)
      for (const k of ['A plan made for you', 'Your goal, your days, your equipment', 'Build muscle', 'Get stronger', 'Get fit', 'Where do you train?', 'Equipment', 'Machines', 'Free weights', 'Days per week', 'Time per session', 'Your week', 'Unlock this plan', 'Use this plan', 'Your plan is ready', '{0} min', 'Logging workouts and every exercise with video don’t need Premium.', '{0}/month · plans made for you']) expect(d[k], f + ': ' + k).toBeTruthy()
    }
  })
})

describe('basicsFirst', () => {
  it('leads with the staples, keeps everything and puts your own exercises on top', async () => {
    const { basicsFirst, EXDB } = await import('./exercises.js')
    const mine = { id: 'c1', n: 'mine', custom: true }
    const out = basicsFirst([...EXDB, mine])
    expect(out.length).toBe(EXDB.length + 1)
    expect(out[0]).toBe(mine)
    expect(out.slice(1, 4).map(e => e.id)).toEqual(['0043', '0025', '0032'])
  })
})
