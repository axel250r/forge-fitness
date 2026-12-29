import { describe, it, expect } from 'vitest'
import { youtubeEmbedUrl, youtubeWatchUrl, youtubeVideo, EXIDX } from './exercises.js'
import { STARTER_PLANS } from './starter.js'

describe('exercise videos', () => {
  it('plays inside the app, in the reader’s language', () => {
    expect(youtubeEmbedUrl(EXIDX['0739'], 'es')).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?.*hl=es/)
  })
  it('links out when the owner blocks embedding, and searches when there is no video', () => {
    expect(youtubeVideo(EXIDX['1271']).link).toBe(1)
    expect(youtubeEmbedUrl(EXIDX['1271'])).toBe(null)
    expect(youtubeWatchUrl(EXIDX['1271'])).toContain('watch?v=')
    expect(youtubeEmbedUrl(EXIDX['0525'])).toBeFalsy()
    expect(youtubeWatchUrl(EXIDX['0525'])).toContain('search_query=')
  })
  it('has an embeddable video for every exercise in the starter plans', () => {
    const ids = [...new Set(Object.values(STARTER_PLANS).flatMap(p => p.build().routines.flatMap(r => r.ex.map(e => e.id))))]
    expect(ids.length).toBeGreaterThan(5)
    expect(ids.filter(id => !youtubeEmbedUrl({ id }))).toEqual([])
  })
})
