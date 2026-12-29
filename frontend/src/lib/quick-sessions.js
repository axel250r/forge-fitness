import QUICK_SESSION_VIDEOS from './quick-sessions.json'

// Curated "Quick Session" follow-along workouts for people short on time — one YouTube video
// is the whole workout, no per-exercise setup or logging. Resolved offline by
// scripts/match-quick-sessions.mjs (a tiny, one-shot YouTube Data API lookup — small enough to
// finish in a single run, unlike the exercise matcher which needs days). All equipment-free or
// close to it (a couple of water bottles cover the one dumbbell session), matching an audience
// training at home with whatever's around.
// `focus` is plain data — the UI translates it.
const SESSIONS = [
  { id: 'full-body-20', focus: 'Full Body', minutes: 20 },
  { id: 'cardio-hiit-20', focus: 'Cardio', minutes: 15 },
  { id: 'mobility-10', focus: 'Mobility', minutes: 10 },
  { id: 'abs-core-15', focus: 'Core', minutes: 15 },
  { id: 'upper-body-25', focus: 'Upper Body', minutes: 15 },
  { id: 'lower-body-20', focus: 'Lower Body', minutes: 20 },
  { id: 'full-body-30', focus: 'Full Body', minutes: 30 },
  { id: 'low-impact-cardio-30', focus: 'Cardio', minutes: 30 },
  { id: 'back-shoulders-20', focus: 'Upper Body', minutes: 20 },
  { id: 'glutes-15', focus: 'Lower Body', minutes: 15 },
  { id: 'chest-triceps-20', focus: 'Upper Body', minutes: 10 },
  { id: 'full-body-beginner-15', focus: 'Full Body', minutes: 15 },
  { id: 'bedtime-stretch-10', focus: 'Mobility', minutes: 10 },
  { id: 'plyo-cardio-20', focus: 'Cardio', minutes: 20 },
  { id: 'pilates-core-20', focus: 'Core', minutes: 20 },
  { id: 'dumbbell-full-body-30', focus: 'Full Body', minutes: 30 },
  { id: 'core-standing-10', focus: 'Core', minutes: 10 },
  { id: 'obliques-15', focus: 'Core', minutes: 15 },
  { id: 'core-beginner-10', focus: 'Core', minutes: 10 },
  { id: 'dance-cardio-25', focus: 'Cardio', minutes: 25 },
  { id: 'kickboxing-cardio-20', focus: 'Cardio', minutes: 20 },
  { id: 'hip-mobility-10', focus: 'Mobility', minutes: 10 },
  { id: 'morning-stretch-10', focus: 'Mobility', minutes: 10 },
  { id: 'arms-15', focus: 'Upper Body', minutes: 15 },
  { id: 'shoulders-10', focus: 'Upper Body', minutes: 10 },
  { id: 'legs-burn-20', focus: 'Lower Body', minutes: 20 },
  { id: 'inner-thigh-15', focus: 'Lower Body', minutes: 15 },
  { id: 'full-body-hiit-25', focus: 'Full Body', minutes: 25 },
  { id: 'full-body-tabata-15', focus: 'Full Body', minutes: 15 },
  { id: 'full-body-warmup-10', focus: 'Full Body', minutes: 10 },
  { id: 'full-body-athletic-20', focus: 'Full Body', minutes: 20 },
  { id: 'full-body-express-10', focus: 'Full Body', minutes: 10 },
  { id: 'cardio-boxing-15', focus: 'Cardio', minutes: 15 },
  { id: 'cardio-walk-20', focus: 'Cardio', minutes: 20 },
  { id: 'cardio-tabata-15', focus: 'Cardio', minutes: 15 },
  { id: 'cardio-beginner-15', focus: 'Cardio', minutes: 15 },
  { id: 'cardio-fatburn-30', focus: 'Cardio', minutes: 30 },
  { id: 'shoulder-mobility-10', focus: 'Mobility', minutes: 10 },
  { id: 'ankle-mobility-10', focus: 'Mobility', minutes: 10 },
  { id: 'full-body-stretch-15', focus: 'Mobility', minutes: 15 },
  { id: 'yoga-flow-20', focus: 'Mobility', minutes: 20 },
  { id: 'core-tabata-15', focus: 'Core', minutes: 15 },
  { id: 'lower-abs-10', focus: 'Core', minutes: 10 },
  { id: 'plank-workout-10', focus: 'Core', minutes: 10 },
  { id: 'core-flat-stomach-15', focus: 'Core', minutes: 15 },
  { id: 'back-workout-15', focus: 'Upper Body', minutes: 15 },
  { id: 'chest-workout-15', focus: 'Upper Body', minutes: 15 },
  { id: 'push-workout-20', focus: 'Upper Body', minutes: 20 },
  { id: 'glutes-activation-10', focus: 'Lower Body', minutes: 10 },
  { id: 'quads-15', focus: 'Lower Body', minutes: 15 },
  { id: 'calves-10', focus: 'Lower Body', minutes: 10 },
  { id: 'lower-body-burn-25', focus: 'Lower Body', minutes: 25 },
  // Specialized sessions: the same follow-along format for VigorUp's own library sections
  // (lib/extra-exercises.js). They get their own screen so they don't get lost among the
  // short workouts.
  { id: 'iso-full-15', focus: 'Isometric', minutes: 15 },
  { id: 'iso-no-repeat-15', focus: 'Isometric', minutes: 15 },
  { id: 'iso-core-10', focus: 'Isometric', minutes: 10 },
  { id: 'iso-wall-sit-10', focus: 'Isometric', minutes: 10 },
  { id: 'pf-beginner-10', focus: 'Pelvic floor', minutes: 10 },
  { id: 'pf-release-10', focus: 'Pelvic floor', minutes: 10 },
  { id: 'pf-deep-core-10', focus: 'Pelvic floor', minutes: 10 },
  { id: 'pf-abs-10', focus: 'Pelvic floor', minutes: 10 },
  { id: 'prenatal-all-15', focus: 'Pregnancy', minutes: 15 },
  { id: 'prenatal-yoga-15', focus: 'Pregnancy', minutes: 15 },
  { id: 'prenatal-pilates-10', focus: 'Pregnancy', minutes: 10 },
  { id: 'prenatal-stretch-15', focus: 'Pregnancy', minutes: 15 },
  { id: 'prenatal-full-30', focus: 'Pregnancy', minutes: 30 },
  { id: 'prenatal-sciatica-30', focus: 'Pregnancy', minutes: 30 },
]

// The specialized focuses are the Library sections of the same name (lib/extra-exercises.js
// SECTIONS), in the order they appear there.
export const SPECIAL_FOCUSES = ['Isometric', 'Pelvic floor', 'Pregnancy']

// Merge in the resolved video — and drop anything the script hasn't resolved yet, rather than
// show a card with nowhere to go.
const RESOLVED = SESSIONS
  .map(s => ({ ...s, ...QUICK_SESSION_VIDEOS[s.id] }))
  .filter(s => s.videoId)

// "Short on time" is the regular workouts; the specialized ones live on their own screen.
export const QUICK_SESSIONS = RESOLVED.filter(s => !SPECIAL_FOCUSES.includes(s.focus))
export const SPECIAL_SESSIONS = RESOLVED.filter(s => SPECIAL_FOCUSES.includes(s.focus))

// Filter chips in a fixed, readable order (whole body first, then regions, then style) rather
// than whatever order the list happens to introduce them in; only those that have a session.
const FOCUS_ORDER = ['Full Body', 'Upper Body', 'Lower Body', 'Core', 'Cardio', 'Mobility']
export const QUICK_SESSION_FOCUSES = FOCUS_ORDER.filter(f => QUICK_SESSIONS.some(s => s.focus === f))
export const SPECIAL_SESSION_FOCUSES = SPECIAL_FOCUSES.filter(f => SPECIAL_SESSIONS.some(s => s.focus === f))

export const quickSessionUrl = s => `https://www.youtube.com/watch?v=${s.videoId}`
export const quickSessionThumb = s => `https://img.youtube.com/vi/${s.videoId}/hqdefault.jpg`
