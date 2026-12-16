import { useRef, useState, useSyncExternalStore } from 'react'

const COMPACT = '(max-width: 767px)'

const subscribe = (onChange) => {
  const media = window.matchMedia(COMPACT)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
const isCompact = () => window.matchMedia(COMPACT).matches

// um vídeo tocando por vez, em toda a página
let current = null

/**
 * Controla o vídeo de um card: toca ao passar o mouse (desktop) ou ao tocar no
 * botão de play (celular). O arquivo só é baixado no primeiro play.
 */
export function useCardVideo(video) {
  const compact = useSyncExternalStore(subscribe, isCompact, () => false)
  const source = video ? video[compact ? 'mobile' : 'desktop'] : null
  const media = useRef(null)
  const player = useRef(null)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    const el = player.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (current && current !== el) current.pause()
    current = el
    if (el.currentTime < source.start) el.currentTime = source.start
    // play() é rejeitado se o vídeo for pausado antes de carregar
    el.play().catch(() => {})
  }

  const stop = () => player.current?.pause()

  const replay = () => {
    player.current.currentTime = source.start
    play()
  }

  return {
    source,
    compact,
    media,
    playing,
    play,
    stop,
    // eventos do <video>
    videoProps: {
      ref: player,
      onPlaying: () => setPlaying(true),
      onPause: () => setPlaying(false),
      onEnded: replay,
    },
  }
}
