import { useState } from 'react'
import { imgSrc, gifSrc, YOUTUBE_MEDIA, youtubeThumbUrl, youtubeWatchUrl, youtubeEmbedUrl, youtubeVideo } from '../lib/exercises.js'
import { useStore } from '../store/useStore.js'
import { t, nameFor, getLang } from '../lib/i18n.js'
import Icon from './Icon.jsx'
import Figure, { FigureThumb, hasFigure } from './Figure.jsx'

// Big autoplaying animation; tap toggles to the still frame. `compact` shrinks it (superset cards).
// Custom exercises have no media — the animation stays blank by design (issue #11).
// `minimizable` (workout view) adds a persistent minimize/expand control so the animation stops
// eating the screen; the chosen size is saved to settings and carries across exercises and
// future workouts (issue #12).
//
// YouTube builds: our own animated figure comes first, with the video one tap away; exercises
// without a figure show the video card. A tap plays the video right here. Sending people to the YouTube app dropped a
// beginner out of the workout, in front of a feed. `onPlay` hands the tap to the caller instead
// (the workout opens the detail sheet, with the written steps under the player).
export default function Media({ ex, id, compact, minimizable, onPlay, autoPlay }) {
  const [playing, setPlaying] = useState(true)
  const gifSize = useStore(s => s.S.gifSize)
  const update = useStore(s => s.update)
  if (YOUTUBE_MEDIA) {
    const thumb = youtubeThumbUrl(ex)
    // A dead thumbnail (offline, or the video's gone) falls back to the plain search-link
    // card instead of the browser's broken-image icon.
    const [thumbFailed, setThumbFailed] = useState(false)
    const showThumb = thumb && !thumbFailed
    const [open, setOpen] = useState(!!autoPlay)
    const embed = youtubeEmbedUrl(ex, getLang())
    if (embed && open) return <>
      <div className={'ytframe' + (youtubeVideo(ex).tall ? ' tall' : '')} id={id}>
        <iframe src={embed} title={nameFor(ex)} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      </div>
      <a className="ytout" href={youtubeWatchUrl(ex)} target="_blank" rel="noopener noreferrer">{t('Watch demo on YouTube')}</a>
    </>
    // No vetted video: the button would only leave the app for a search, so the figure stands alone.
    if (hasFigure(ex)) return <Figure ex={ex} id={id} compact={compact} onVideo={embed ? () => onPlay ? onPlay() : setOpen(true) : undefined} />
    return (
      <a
        className={'exmedia ytlink' + (compact ? ' compact' : '') + (showThumb ? ' has-thumb' : '')}
        id={id}
        href={youtubeWatchUrl(ex)}
        target="_blank"
        rel="noopener noreferrer"
        onClick={embed ? e => { e.preventDefault(); onPlay ? onPlay() : setOpen(true) } : undefined}
      >
        {showThumb && <img decoding="async" src={thumb} alt="" onError={() => setThumbFailed(true)} />}
        <span className="ytplay"><Icon name="play" />{!showThumb && t('Watch demo on YouTube')}</span>
      </a>
    )
  }
  if (!ex.gif) return null
  const mini = minimizable && gifSize === 'mini'
  const toggleSize = e => { e.stopPropagation(); update(s => { s.gifSize = mini ? 'full' : 'mini' }) }
  return (
    <div className={'exmedia' + (compact ? ' compact' : '') + (mini ? ' mini' : '')} id={id} onClick={() => setPlaying(p => !p)}>
      <img decoding="async" src={playing ? gifSrc(ex) : imgSrc(ex)} alt={nameFor(ex)} />
      {minimizable && (
        <button className="giftoggle" onClick={toggleSize}>
          <Icon name={mini ? 'expand' : 'minimize'} />{mini ? t('Expand') : t('Minimize')}
        </button>
      )}
      {!mini && (
        <span className="gifhint">
          <Icon name={playing ? 'pause' : 'play'} />{playing ? t('tap to pause') : t('tap to play')}
        </span>
      )}
    </div>
  )
}

export function Thumb({ ex }) {
  const [failed, setFailed] = useState(false)
  if (YOUTUBE_MEDIA) {
    if (hasFigure(ex)) return <FigureThumb ex={ex} />
    const thumb = youtubeThumbUrl(ex)
    if (thumb && !failed) return <img className="thumb" loading="lazy" decoding="async" src={thumb} alt="" onError={() => setFailed(true)} />
    return <div className="thumb thumb-x"><Icon name="dumbbell" /></div>
  }
  if (!ex.img || failed) return <div className="thumb thumb-x"><Icon name="dumbbell" /></div>
  return <img className="thumb" loading="lazy" decoding="async" src={imgSrc(ex)} alt="" onError={() => setFailed(true)} />
}
