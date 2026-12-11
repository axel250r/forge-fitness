import { describe, it, expect } from 'vitest'
import { deviceLang, withDeviceLang } from './lang.js'

describe('first-run language (deviceLang / withDeviceLang)', () => {
  it('picks the phone language when the app has it', () => {
    expect(deviceLang(['es-CL', 'en-US'])).toBe('es')
    expect(deviceLang(['pt-BR'])).toBe('pt')
    expect(deviceLang(['ja-JP', 'de-DE'])).toBe('de')
  })
  it('falls back to English for unsupported or missing locales', () => {
    expect(deviceLang(['ja-JP'])).toBe('en')
    expect(deviceLang([])).toBe('en')
    expect(deviceLang([undefined])).toBe('en')
  })
  it('replaces only the untouched English default', () => {
    expect(withDeviceLang({ lang: 'en', langAuto: true }).lang).toBe(deviceLang())
    expect(withDeviceLang({ lang: 'fr', langAuto: true }).lang).toBe('fr')
    expect(withDeviceLang({ lang: 'en', langAuto: false }).lang).toBe('en')
  })
})
