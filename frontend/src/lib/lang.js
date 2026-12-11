import { LANGS } from './i18n.js'

// The phone's language, if the app has it, else English. The WebView reports the device
// locale (e.g. "es-CL") in navigator.languages.
export function deviceLang(langs = (typeof navigator !== 'undefined' && (navigator.languages?.length ? navigator.languages : [navigator.language])) || []) {
  for (const l of langs) {
    const code = String(l || '').slice(0, 2).toLowerCase()
    if (LANGS[code]) return code
  }
  return 'en'
}
// Only ever replaces the untouched default: a language someone picked in Settings (langAuto
// false), or any non-English one already saved, is left alone.
export const withDeviceLang = S => {
  if (S.langAuto !== false && (!S.lang || S.lang === 'en')) S.lang = deviceLang()
  return S
}
