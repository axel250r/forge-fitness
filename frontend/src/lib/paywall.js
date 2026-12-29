// What VigorUp Premium sells in the paid build (VITE_MEDIA_MODE=youtube): the plans we make
// (lib/planner.js, and all but two of lib/starter.js). Self-host and the original APK gate nothing.
//
// Exercises, their demos and the follow-along sessions are deliberately NOT gated. The videos
// are other people's, embedded from YouTube, and YouTube's developer policies (III.F.3) don't
// allow charging to watch them. Logging your own workout with any exercise is also what every
// competitor gives away. Don't put a lock back on either.
import { YOUTUBE_MEDIA } from './exercises.js'
import { useStore } from '../store/useStore.js'

// Components need their own `useStore(s => s.premium)` to re-render when a purchase flips this.
const locked = () => YOUTUBE_MEDIA && !useStore.getState().premium

// One complete plan for the gym and one for home stay open.
export const FREE_STARTER_PLANS = new Set(['fullBody', 'home'])
export const isStarterPlanLocked = key => locked() && !FREE_STARTER_PLANS.has(key)
export const isPlannerLocked = () => locked()
