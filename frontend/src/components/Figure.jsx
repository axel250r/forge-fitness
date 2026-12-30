import { useEffect, useMemo, useRef, useState } from 'react'
import { useStore } from '../store/useStore.js'
import { figureFor } from '../lib/figures/map.js'
import { DEFS, figureSVG, frameOf, pathOf } from '../lib/figures/engine.js'
import { nameFor, t } from '../lib/i18n.js'
import Icon from './Icon.jsx'

export const hasFigure = ex => !!figureFor(ex)
const useBody = () => useStore(s => s.S.body === 'female' ? 1 : 0)
const CYCLIC = /^(run|jack|climber|jumprope|highknees|marchwall|bike|ropes|bicycle|flutter|skater|boxing|walk|carry|lungejump|wallmarch|ski$|ski@)/

// The gradients every figure points to. Mounted once, for the whole app.
export const FigureDefs = () => <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}><defs dangerouslySetInnerHTML={{ __html: DEFS }} /></svg>

// The animated mannequin. Tap to pause; `onVideo` adds the button to the real-life video.
export default function Figure({ ex, id, compact, onVideo }) {
  const { spec, m } = figureFor(ex)
  const W = useBody(), update = useStore(s => s.update)
  const [play, setPlay] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const g = useRef(null), at = useRef(0)
  const fr = useMemo(() => frameOf(m), [m])
  // Repetitions show their route; steps and jumps that loop do not need it.
  const route = useMemo(() => CYCLIC.test(spec) ? null : pathOf(m, W), [m, spec, W])
  const first = useMemo(() => figureSVG(m, 0, W, fr, route), [m, W, fr, route])
  useEffect(() => {
    const ms = CYCLIC.test(spec) ? 1500 : 2700 + 700 * (m.k.length - 1)
    let raf, prev = 0
    const draw = () => {
      const c = at.current / ms % 1, x = CYCLIC.test(spec) ? (c < .5 ? c * 2 : 2 - c * 2) : c < .1 ? 0 : c < .45 ? (c - .1) / .35 : c < .6 ? 1 : c < .95 ? 1 - (c - .6) / .35 : 0
      if (g.current) g.current.innerHTML = figureSVG(m, x * x * (3 - 2 * x), W, fr, route, c < .53 || c > .97 ? 1 : -1)
    }
    draw()
    if (!play) return
    const tick = now => {
      if (now - prev > 30) { at.current += prev ? Math.min(now - prev, 100) : 0; prev = now; draw() } // ~30 fps is plenty
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [m, spec, W, fr, route, play])
  return (
    <div className={'exfig' + (compact ? ' compact' : '')} id={id} onClick={() => setPlay(p => !p)}>
      <svg viewBox={`0 0 ${fr.w} ${fr.h}`} role="img" aria-label={nameFor(ex)}><g ref={g} dangerouslySetInnerHTML={{ __html: first }} /></svg>
      {!compact && <button className="figbtn l" aria-label={t('Your figure')} onClick={e => { e.stopPropagation(); update(s => { s.body = W ? 'male' : 'female' }) }}>{W ? '♀︎' : '♂︎'}</button>}
      {onVideo && <button className="figbtn r" onClick={e => { e.stopPropagation(); onVideo() }}><Icon name="play" />{!compact && t('Watch video')}</button>}
      {!play && <span className="figpause"><Icon name="play" /></span>}
    </div>
  )
}

// Lists show one still: the most telling moment, which for lifts from the floor is the start.
const stills = new Map()
export function FigureThumb({ ex }) {
  const W = useBody(), key = ex.id + W
  if (!stills.has(key)) {
    const { spec, m } = figureFor(ex)
    const k = /^(deadlift|rackpull|clean|snatch|hangclean|highpull|swing|pullthrough|goodmorningseat|burpee|thruster|jump)/.test(spec) ? .02 : .98, fr = frameOf(m, k)
    stills.set(key, [`0 0 ${fr.w} ${fr.h}`, figureSVG(m, k, W, fr)])
  }
  const [vb, html] = stills.get(key)
  return <svg className="thumb figthumb" viewBox={vb} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
}
