// Google Play's in-app rating sheet (native ReviewPlugin in the Android shell).
//
// Asked once per install, right after a finished workout — the moment someone has just got
// something out of the app — and never on the first one (that's when Premium is offered, and
// one sheet after a workout is enough). Play itself rate-limits the sheet and never reports
// whether the person rated, so nothing here depends on the outcome.
import { MOBILE } from './mobile.js'

export const shouldAskReview = S => !S.reviewAsked && (S.workouts?.length || 0) >= 2

export function askReview(getS, update) {
  if (!MOBILE || !shouldAskReview(getS())) return
  update(s => { s.reviewAsked = true })
  setTimeout(async () => {
    try {
      const { registerPlugin } = await import('@capacitor/core')
      await registerPlugin('Review').request()
    } catch (e) { /* no Play Store on this device, or not the Android build */ }
  }, 600)
}
