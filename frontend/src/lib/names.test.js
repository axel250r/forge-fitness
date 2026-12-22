import { describe, it, expect } from 'vitest'
import { setLang, nameFor, matchesSearch } from './i18n.js'
import { EXDB, EXIDX } from './exercises.js'
import ES from '../names/es.js'

describe('Spanish exercise names', () => {
  it('covers every exercise and nothing else', () => {
    expect(EXDB.filter(e => !ES[e.id]).map(e => e.id)).toEqual([])
    expect(Object.keys(ES).filter(id => !EXIDX[id])).toEqual([])
  })
  it('shows Spanish in Spanish, English otherwise, and leaves custom names alone', async () => {
    await setLang('es')
    expect(nameFor(EXIDX['0043'])).toBe('Sentadilla con barra')
    expect(nameFor({ id: 'c1', n: 'mi ejercicio' })).toBe('mi ejercicio')
    await setLang('de')
    expect(nameFor(EXIDX['0043'])).toBe('barbell full squat')
  })
  it('finds an exercise by Spanish words in any order, without accents, or by its English name', async () => {
    await setLang('es')
    const e = EXIDX['0060']
    expect(matchesSearch(e, 'barra frances')).toBe(true)
    expect(matchesSearch(e, 'skull crusher')).toBe(true)
    expect(matchesSearch(e, 'sentadilla')).toBe(false)
    expect(matchesSearch(e, '')).toBe(true)
  })
})
