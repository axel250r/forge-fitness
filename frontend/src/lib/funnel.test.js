import { describe, it, expect } from 'vitest'
import { funnelPayload, STEPS } from './funnel.js'

describe('funnelPayload', () => {
  it('sends only the step, version, language and the allowed extras', () => {
    const p = funnelPayload({ lang: 'es', funnel: { open: 1 }, workouts: [{ secret: 1 }] }, 'tap', { plan: 'yearly', trial: true, name: 'x' })
    expect(Object.keys(p).sort()).toEqual(['fresh', 'l', 'plan', 's', 'trial', 'v'])
    expect(p).toMatchObject({ s: 'tap', l: 'es', plan: 'yearly', trial: true, fresh: true })
  })

  it('sends each step once per install', () => {
    expect(funnelPayload({ funnel: { workout: 1 } }, 'workout')).toBeNull()
    expect(funnelPayload({ funnel: { workout: 1 } }, 'paywall', { src: 'workout' })).toMatchObject({ s: 'paywall', src: 'workout' })
  })

  it('sends nothing once the person turns it off', () => {
    for (const s of STEPS) expect(funnelPayload({ statsOff: true }, s)).toBeNull()
  })

  it('marks whether the install was counted as new, so updates are told apart', () => {
    expect(funnelPayload({}, 'open').fresh).toBe(true)
    expect(funnelPayload({}, 'paywall').fresh).toBe(false)
  })

  it('tells starting a workout apart from logging a set and finishing', () => {
    const S = { funnel: { open: 1, start: 1 } }
    expect(funnelPayload(S, 'start')).toBeNull()
    expect(funnelPayload(S, 'set')).toMatchObject({ s: 'set', fresh: true })
    expect(STEPS.indexOf('start')).toBeLessThan(STEPS.indexOf('set'))
    expect(STEPS.indexOf('set')).toBeLessThan(STEPS.indexOf('workout'))
  })

  it('ignores unknown steps', () => {
    expect(funnelPayload({}, 'nope')).toBeNull()
  })
})
