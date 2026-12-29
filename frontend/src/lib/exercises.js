import { EXDB as UPSTREAM_EXDB } from './exercises-data.js'
import { EXTRA_EXERCISES } from './extra-exercises.js'
import { t } from './i18n.js'
import EXERCISE_VIDEOS from './exercise-videos.json'

// The generated upstream catalogue plus VigorUp's own exercises (lib/extra-exercises.js).
export const EXDB = [...UPSTREAM_EXDB, ...EXTRA_EXERCISES]
export const EXIDX = {}
EXDB.forEach(e => { EXIDX[e.id] = e })
export const BODYPARTS = [...new Set(EXDB.map(e => e.bp))].sort()

// Equipment options present in a given list of exercises, most common first (issue #6).
// Deriving them from the *already filtered* list keeps the chip row short and means
// every body-part × equipment combination on screen has results behind it.
export function equipmentOf(list) {
  const c = {}
  list.forEach(e => { if (e.eq) c[e.eq] = (c[e.eq] || 0) + 1 })
  return Object.keys(c).sort((a, b) => c[b] - c[a] || (a < b ? -1 : 1))
}

// Custom (user-created) exercises live in synced state S.customEx (issue #11) and are
// merged into the id index here so every EXIDX[id] lookup keeps working unchanged.
let customIds = []
export function registerCustom(list) {
  customIds.forEach(id => delete EXIDX[id])
  customIds = (list || []).map(e => e.id)
  ;(list || []).forEach(e => { EXIDX[e.id] = e })
}
// Full searchable catalogue — customs first so your own exercises are easy to find.
export const allExercises = st => [...(st.customEx || []), ...EXDB]

// The lifts most people come looking for. They lead every list, in this order; the catalogue is
// alphabetical in English, so without this it opens on "3/4 sit-up" and "45° side bend".
const BASICS = ['0043', '0025', '0032', '0739', '0577', '2330', '0027', '0426', '0603', '0585', '0599', '0861',
  '0085', '0047', '0289', '0334', '0294', '0031', '0313', '0201', '0596', '0605', '0652', '0662', '1760', '0336', '0251', '0274']
const BASIC_RANK = Object.fromEntries(BASICS.map((id, i) => [id, i]))
const rankOf = e => e.custom ? -1 : BASIC_RANK[e.id] ?? BASICS.length
export const basicsFirst = list => [...list].sort((a, b) => rankOf(a) - rankOf(b))

// Media normally sits next to the app (img/ and gif/, mounted into the web container).
// A build can point them somewhere else — the demo build pulls them off a CDN instead of
// shipping ~140 MB of images into the deployment.
const IMG_BASE = import.meta.env.VITE_IMG_BASE || 'img/'
const GIF_BASE = import.meta.env.VITE_GIF_BASE || 'gif/'
export const imgSrc = ex => IMG_BASE + ex.img
export const gifSrc = ex => GIF_BASE + ex.gif

// Builds bundling their own paid distribution (VITE_MEDIA_MODE=youtube) skip the upstream
// exercise photos/GIFs entirely (their license doesn't cover paid apps) and link out to a
// YouTube search per exercise instead — no image rights to clear, nothing to host.
export const YOUTUBE_MEDIA = import.meta.env.VITE_MEDIA_MODE === 'youtube'
export const youtubeSearchUrl = ex =>
  'https://www.youtube.com/results?search_query=' + encodeURIComponent(ex.q || ex.n + ' exercise form')

// One specific video per exercise, resolved offline by scripts/match-youtube-videos.mjs
// (YouTube Data API, ~90/day free quota) — filled in gradually, so most exercises fall
// back to the plain search link above until their turn comes up.
export const youtubeVideo = ex => EXERCISE_VIDEOS[ex.id]
// Plays inside the app (`link` marks the few whose owner only allows youtube.com, `tall` the
// vertical ones). Null when there is nothing to embed; callers then link out instead.
export const youtubeEmbedUrl = (ex, lang = 'en') => {
  const v = youtubeVideo(ex)
  return v && !v.link ? `https://www.youtube-nocookie.com/embed/${v.videoId}?autoplay=1&playsinline=1&rel=0&cc_load_policy=1&hl=${lang}&cc_lang_pref=${lang}` : null
}
export const youtubeThumbUrl = ex => {
  const v = youtubeVideo(ex)
  return v && `https://img.youtube.com/vi/${v.videoId}/hqdefault.jpg`
}
export const youtubeWatchUrl = ex => {
  const v = youtubeVideo(ex)
  return v ? `https://www.youtube.com/watch?v=${v.videoId}` : youtubeSearchUrl(ex)
}

// Cardio exercises log time + speed instead of weight × reps.
export const isCardio = idOrEx => (typeof idOrEx === 'string' ? EXIDX[idOrEx] : idOrEx)?.bp === 'cardio'

// Static holds (a plank, a wall sit) start a new plan entry in Time mode instead of reps.
export const isHold = idOrEx => !!(typeof idOrEx === 'string' ? EXIDX[idOrEx] : idOrEx)?.hold

// Exercises the dataset already knows carry no external load (issue #32) — a quarter of the
// catalogue. This seeds the `bw` flag on a fresh config so a push-up never asks for a weight
// nobody was going to enter. It is only the default: the flag lives on the config, so a dip
// done with a belt can turn it off and a custom exercise can turn it on.
export const isBodyweightEq = idOrEx =>
  (typeof idOrEx === 'string' ? EXIDX[idOrEx] : idOrEx)?.eq === 'body weight'

// Equipment realistically found in a home setup — bodyweight plus the compact gear people
// actually buy for a spare room (dumbbells, kettlebells, bands, a stability/bosu ball...).
// Everything else (cable towers, barbells + racks, leverage/smith machines, sleds...) needs
// a gym. This only narrows what's shown for "At home" — a dumbbell exercise still shows up
// under Gym too, since a gym has all of that and more.
const HOME_EQUIPMENT = new Set([
  'body weight', 'dumbbell', 'kettlebell', 'band', 'resistance band',
  'stability ball', 'bosu ball', 'medicine ball', 'roller', 'wheel roller'
])
export const isHomeFriendly = idOrEx =>
  HOME_EQUIPMENT.has((typeof idOrEx === 'string' ? EXIDX[idOrEx] : idOrEx)?.eq)

// An id that resolves to nothing — a plan file built against a different exercise dataset,
// a custom exercise deleted on another device before the sync arrived — still has to
// render. A placeholder keeps it visible (and removable) instead of taking the whole view
// down on the first `ex.n`.
export const exOr = id => EXIDX[id] ||
  { id, n: t('Unknown exercise'), bp: '', tg: '', eq: '', sm: [], st: [], missing: true }
