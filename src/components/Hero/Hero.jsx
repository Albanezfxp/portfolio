import { useRef, useState } from 'react'
import { gsap, useGSAP, MEDIA } from '../../lib/gsap'
import { FADE } from '../../lib/animations'
import { heroTagline, heroStats, heroFooter } from '../../data/profile'
import { mainSkills } from '../../data/skills'
import { projects } from '../../data/projects'
import Nav from '../Nav/Nav'
import HeroFigure from './HeroFigure'
import styles from './Hero.module.css'

const chips = mainSkills.slice(0, 5)
const live = projects.filter((p) => p.url).slice(0, 2)

/** Hero da direção "Arctic OS": réplica 1:1 do artefato 02 · Arctic OS. */
export default function Hero() {
  const root = useRef(null)
  const [toastOpen, setToastOpen] = useState(true)

  const { contextSafe } = useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const mm = gsap.matchMedia()

      // Entrada ao carregar: fade suave em sequência.
      mm.add(MEDIA.motion, () => {
        gsap.from(q('[data-glow]'), { ...FADE, autoAlpha: 0, duration: 1.4 })
        gsap.from(q('[data-hero-ui]'), { ...FADE, opacity: 0, y: 12, stagger: 0.09, delay: 0.1 })
        // A notificação chega depois que a tela assentou.
        gsap.from(q('[data-toast]'), { ...FADE, x: 48, autoAlpha: 0, delay: 1.4, ease: 'power3.out' })
      })

      // Brilho segue o mouse
      mm.add(MEDIA.pointer, () => {
        const glowX = gsap.quickTo(q('[data-glow-move]'), 'x', { duration: 1.8, ease: 'power3' })
        const glowY = gsap.quickTo(q('[data-glow-move]'), 'y', { duration: 1.8, ease: 'power3' })
        const onMove = (e) => {
          glowX(((e.clientX / window.innerWidth) * 2 - 1) * 60)
          glowY(((e.clientY / window.innerHeight) * 2 - 1) * 40)
        }
        window.addEventListener('mousemove', onMove)
        return () => window.removeEventListener('mousemove', onMove)
      })
    },
    { scope: root },
  )

  const closeToast = contextSafe((event) => {
    const instant = !window.matchMedia(MEDIA.motion).matches
    gsap.to(event.currentTarget.closest('[data-toast]'), {
      x: 48,
      autoAlpha: 0,
      duration: instant ? 0 : 0.35,
      ease: 'power2.in',
      onComplete: () => setToastOpen(false),
    })
  })

  return (
    <section id="top" ref={root} className={styles.hero}>
      <div className={styles.navLayer}>
        <Nav />
      </div>

      <div className={styles.glowAnchor}>
        <div className={styles.glowMove} data-glow-move>
          <div className={styles.glow} data-glow />
        </div>
      </div>

      <div className={styles.ghostText} aria-hidden="true">
        FULL
        <br />
        STACK
      </div>

      <div className={styles.figure}>
        <HeroFigure className={styles.figureSvg} />
      </div>

      <div className={styles.textBlock}>
        <h1 className={styles.title} data-hero-ui>
          Gabriel
          <br />
          Albanez
        </h1>
        <p className={styles.tagline} data-hero-ui>
          {heroTagline}
        </p>
        <ul className={styles.chips} data-hero-ui>
          {chips.map((chip) => (
            <li key={chip} className={styles.chip}>
              {chip}
            </li>
          ))}
        </ul>
      </div>

      {toastOpen && (
        <aside className={styles.hud} data-toast aria-label="Notificação: projetos em produção">
          <div className={styles.hudHead}>
            <p className={styles.hudLabel}>
              <span className={styles.hudDot} aria-hidden="true" />
              Em produção agora
            </p>
            <button type="button" className={styles.hudClose} onClick={closeToast} aria-label="Fechar notificação">
              ×
            </button>
          </div>
          <a href="#projetos" className={styles.hudBody}>
            <span className={styles.hudThumbs}>
              {live.map((p) => (
                <img key={p.id} src={p.cover} alt="" className={styles.hudThumb} decoding="async" />
              ))}
            </span>
            <span className={styles.hudCaption}>
              <span>{live.map((p) => p.title).join(' / ')}</span>
              <span className={styles.hudLive}>Live</span>
            </span>
          </a>
        </aside>
      )}

      <div className={styles.bottomLeft} data-hero-ui>
        <a href="#projetos" className={styles.arrow} aria-label="Ir para projetos">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M5 19L19 5M9 5h10v10" />
          </svg>
        </a>
        <div className={styles.stats}>
          {heroStats.map((stat) => {
            const [, value, label] = stat.match(/^(\S+)\s+(.*)$/)
            return (
              <span key={stat} className={styles.stat}>
                <span className={styles.statValue}>{value}</span> <span className={styles.statLabel}>{label}</span>
              </span>
            )
          })}
        </div>
      </div>

      <div className={styles.bottomRight} data-hero-ui>
        {heroFooter.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </div>
    </section>
  )
}
