import { describe, it, expect } from 'vitest'
import { backAction } from './back.js'

const at = (path, sheets = [], canGoBack = true) => backAction({ path, sheets, canGoBack })

describe('backAction', () => {
  it('closes the top sheet before anything else, even on Home', () => {
    expect(at('/home', [{ id: 1 }])).toBe('close')
    expect(at('/workout', [{ id: 1, locked: true }, { id: 2 }])).toBe('close')
  })

  it('stays put when the top sheet needs an answer', () => {
    expect(at('/workout', [{ id: 1 }, { id: 2, locked: true }])).toBe('stay')
  })

  it('leaves the app only from Home', () => {
    expect(at('/home')).toBe('exit')
    for (const p of ['/workout', '/plan', '/stats', '/library']) expect(at(p)).toBe('home')
  })

  it('goes back from a detail page, or Home when there is nowhere to go back to', () => {
    expect(at('/plan/r/abc')).toBe('back')
    expect(at('/settings')).toBe('back')
    expect(at('/settings', [], false)).toBe('home')
  })
})
