// "A plan made for you": turns a few answers (place, equipment style, goal, days, time) into a
// full week. Pure and offline: movement slots per day, one exercise per slot for each setting,
// ordered by importance so a shorter session drops the accessories and never the big lifts.
import { uid } from './format.js'

const POOL = {
  machines: {
    squat: '0739', hinge: '0599', quad: '0585', glute: '1459', calf: '0605',
    hpush: '0577', vpush: '0603', chest: '0596', hpull: '1350', vpull: '2330',
    delt: '0334', biceps: '0294', triceps: '0201', core: '0274'
  },
  free: {
    squat: '0043', hinge: '0085', quad: '0410', glute: '0739', calf: '1372',
    hpush: '0025', vpush: '0426', chest: '0314', hpull: '0027', vpull: '2330',
    delt: '0334', biceps: '0031', triceps: '0201', core: '0472'
  },
  home: {
    squat: '1760', hinge: '1459', quad: '0410', glute: '3561', calf: '0417',
    hpush: '0662', vpush: '0426', chest: null, hpull: '0293', vpull: '0292',
    delt: '0334', biceps: '0294', triceps: '0430', core: '0276'
  }
}
const BIG = new Set(['squat', 'hinge', 'hpush', 'vpush', 'hpull', 'vpull'])
// Bodyweight moves have no load to add, so low "strength" reps make no sense for them.
const BODYWEIGHT = new Set(['0662', '3561', '0274', '0276', '0472'])

const DAY = {
  fullA: ['Full Body', 'A', ['squat', 'hpush', 'hpull', 'hinge', 'vpush', 'core', 'biceps', 'calf']],
  fullB: ['Full Body', 'B', ['hinge', 'vpull', 'vpush', 'quad', 'hpush', 'triceps', 'delt', 'core']],
  fullC: ['Full Body', 'C', ['squat', 'vpull', 'hpush', 'glute', 'delt', 'biceps', 'triceps', 'core']],
  upperA: ['Upper Body', 'A', ['hpush', 'hpull', 'vpush', 'vpull', 'biceps', 'triceps', 'delt', 'chest']],
  lowerA: ['Lower Body', 'A', ['squat', 'hinge', 'quad', 'calf', 'core', 'glute']],
  upperB: ['Upper Body', 'B', ['vpull', 'vpush', 'hpull', 'chest', 'hpush', 'delt', 'triceps', 'biceps']],
  lowerB: ['Lower Body', 'B', ['hinge', 'squat', 'glute', 'quad', 'core', 'calf']]
}
// Weekday (0 = Sunday) → session, spread so the same muscles never land on consecutive days
// until five days a week makes that impossible.
const WEEK = {
  2: [[1, 'fullA'], [4, 'fullB']],
  3: [[1, 'fullA'], [3, 'fullB'], [5, 'fullC']],
  4: [[1, 'upperA'], [2, 'lowerA'], [4, 'upperB'], [5, 'lowerB']],
  5: [[1, 'upperA'], [2, 'lowerA'], [4, 'upperB'], [5, 'lowerB'], [6, 'fullC']]
}
const COUNT = { 30: 4, 45: 6, 60: 8 }
// goal → [sets, reps] for the big lifts and for the accessories
const DOSE = {
  muscle: { big: [3, 10], small: [3, 12] },
  strength: { big: [4, 5], small: [3, 10] },
  fit: { big: [3, 12], small: [2, 15] }
}

export const PLANNER_DEFAULTS = { place: 'gym', style: 'machines', goal: 'muscle', days: 3, minutes: 45 }

export function buildPlan(answers = {}) {
  const a = { ...PLANNER_DEFAULTS, ...answers }
  const pool = POOL[a.place === 'home' ? 'home' : a.style] || POOL.machines
  const dose = DOSE[a.goal] || DOSE.muscle
  const days = (WEEK[a.days] || WEEK[3]).map(([weekday, key]) => {
    const [name, letter, slots] = DAY[key]
    const ex = slots.filter(s => pool[s]).slice(0, COUNT[a.minutes] || COUNT[45]).map(s => {
      const [sets, reps] = BIG.has(s) ? dose.big : dose.small
      return { id: pool[s], sets, reps: BODYWEIGHT.has(pool[s]) ? Math.max(reps, 10) : reps, weight: 0 }
    })
    return { weekday, name, letter, ex }
  })
  return {
    days,
    // `label` translates the base name; the letter is appended untranslated.
    build(label = n => n) {
      const routines = days.map(d => ({ id: uid(), name: label(d.name) + ' ' + d.letter, emoji: d.name === 'Lower Body' ? 'legs' : 'barbell', ex: d.ex.map(e => ({ ...e })) }))
      return { routines, week: Object.fromEntries(days.map((d, i) => [d.weekday, routines[i].id])) }
    }
  }
}
