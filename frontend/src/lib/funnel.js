// Anonymous usage counts for the store build — how many installs reach each step on the way to
// Premium, so we can see where people drop off. Each step is sent at most once per install and
// carries no identifier, no workout data and nothing typed by the person: only the step name,
// the app version, the app language and (for the paywall) where it was opened from. People can
// turn it off in Settings. Nothing is sent in web/demo builds or when no endpoint is configured.
import { MOBILE } from './mobile.js'

const URL = import.meta.env.VITE_FUNNEL_URL || ''
export const FUNNEL_ON = MOBILE && !!URL
export const APP_VERSION = import.meta.env.VITE_APP_VERSION || ''

// The steps, in funnel order. `open` is only counted for a brand-new install (see boot), so
// existing users updating the app don't look like new arrivals.
export const STEPS = ['open', 'start', 'set', 'workout', 'paywall', 'tap', 'bought']

// What a step would send, or null when it must not be sent (already sent, turned off, unknown).
export function funnelPayload(S, step, extra = {}) {
  if (!STEPS.includes(step) || S.statsOff || S.funnel?.[step]) return null
  const p = { s: step, v: APP_VERSION, l: S.lang || '', fresh: step === 'open' || !!S.funnel?.open }
  for (const k of ['src', 'plan', 'trial']) if (extra[k] != null) p[k] = extra[k]
  return p
}

// Google runs every release on its own robot phones (Firebase Test Lab), which open the app and
// tap around as if they were new users. The Android shell knows when it's on one of them.
let robot = null
export function isTestLab() {
  if (!robot) {
    robot = Promise.race([
      import('@capacitor/core').then(({ registerPlugin }) => registerPlugin('Device').isTestLab()).then(r => !!r?.value),
      new Promise(res => setTimeout(() => res(false), 2000)),
    ]).catch(() => false)   // can't tell: count it, a real person must never go missing
  }
  return robot
}

// Fire-and-forget. `update` marks the step as sent first, so a flaky network never resends it.
export function track(getS, update, step, extra) {
  if (!FUNNEL_ON) return
  const p = funnelPayload(getS(), step, extra)
  if (!p) return
  update(s => { s.funnel = { ...(s.funnel || {}), [step]: 1 } })
  isTestLab().then(is => {
    if (is) return
    // text/plain keeps this a "simple" request (no CORS preflight), which Apps Script needs.
    return fetch(URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(p) })
  }).catch(() => { /* never let counting break the app */ })
}
