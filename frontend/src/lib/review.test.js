import { describe, it, expect } from 'vitest'
import { shouldAskReview } from './review.js'

describe('shouldAskReview', () => {
  it('waits for a second finished workout', () => {
    expect(shouldAskReview({ workouts: [] })).toBe(false)
    expect(shouldAskReview({ workouts: [{}] })).toBe(false)
    expect(shouldAskReview({ workouts: [{}, {}] })).toBe(true)
  })
  it('asks only once per install', () => {
    expect(shouldAskReview({ workouts: [{}, {}, {}], reviewAsked: true })).toBe(false)
  })
  it('copes with a profile that has no workouts list yet', () => {
    expect(shouldAskReview({})).toBe(false)
  })
})
