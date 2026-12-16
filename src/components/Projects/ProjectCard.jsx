import { useState } from 'react'
import styles from './ProjectCard.module.css'
import { useCardVideo } from './useCardVideo'

const initials = (title) =>
  title
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function ProjectCard({ project }) {
  const { title, description, stack, url, cover, video } = project
  const [failed, setFailed] = useState(!cover)
  const { source, compact, media, playing, play, stop, videoProps } = useCardVideo(video)

  return (
    <div
      className={styles.card}
      data-fade
      data-link={url ? '' : undefined}
      // no layout mobile o vídeo só toca pelo botão de play, mesmo com mouse
      onPointerEnter={(event) => !compact && event.pointerType === 'mouse' && play()}
      onPointerLeave={(event) => !compact && event.pointerType === 'mouse' && stop()}
    >
      <div className={styles.media} ref={media} data-tall={compact && source && playing ? '' : undefined}>
        {failed ? (
          <div className={styles.placeholder} aria-hidden="true">
            <span className={styles.initials}>{initials(title)}</span>
          </div>
        ) : (
          <img
            className={styles.cover}
            src={cover}
            alt={`Capa do projeto ${title}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        )}

        {source && (
          <>
            <video
              {...videoProps}
              key={source.src}
              className={styles.video}
              data-playing={playing ? '' : undefined}
              src={source.src}
              preload="none"
              muted
              playsInline
              aria-hidden="true"
            />
            <button
              type="button"
              className={styles.playButton}
              onClick={playing ? stop : play}
              aria-label={`${playing ? 'Pausar' : 'Ver'} vídeo do projeto ${title}`}
            >
              {playing ? '❚❚' : '▶'}
            </button>
          </>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>
            {url ? (
              <a className={styles.link} href={url} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          <span className={styles.status} data-online={url ? '' : undefined}>
            {url ? 'ONLINE' : 'EM OBRA'}
          </span>
        </div>
        <p className={styles.description}>{description}</p>
        <p className={styles.stack}>{stack.join(' · ')}</p>
      </div>
    </div>
  )
}
