import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const COMPACT = '(max-width: 767px)'

const subscribe = (onChange) => {
  const media = window.matchMedia(COMPACT)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}
const isCompact = () => window.matchMedia(COMPACT).matches

// um vídeo tocando por vez, em toda a página
let current = null

const autoplayAllowed = () =>
  window.matchMedia('(hover: none)').matches &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
  !navigator.connection?.saveData

/**
 * Controla o vídeo de um card: toca ao passar o mouse (desktop) ou quando o
 * card entra na tela (toque). O arquivo só é baixado no primeiro play.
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

  useEffect(() => {
    if (!source || !media.current) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.7) {
          if (autoplayAllowed()) play()
        } else {
          stop()
        }
      },
      // desconta a barra fixa do topo
      { rootMargin: '-64px 0px 0px 0px', threshold: [0, 0.7] },
    )
    observer.observe(media.current)
    return () => observer.disconnect()
    // play e stop só leem refs e `source`
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source])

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
