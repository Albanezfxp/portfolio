import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useFadeIn, FADE } from '../../lib/animations'
import { certifications } from '../../data/certifications'
import styles from './Certifications.module.css'

const LIMIT = 6

export default function Certifications() {
  const root = useRef(null)
  const [expanded, setExpanded] = useState(false)

  const visible = expanded ? certifications : certifications.slice(0, LIMIT)
  const rest = certifications.length - LIMIT

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [visible.length])

  const toggle = () => {
    if (expanded) root.current.scrollIntoView()
    setExpanded(!expanded)
  }

  useFadeIn(root)

  // Ao expandir, as novas certificações entram em cascata.
  useEffect(() => {
    if (!expanded) return
    const added = Array.from(root.current.querySelectorAll('[data-fade]:not(header)')).slice(LIMIT)
    gsap.from(added, { ...FADE, opacity: 0, y: 12, stagger: 0.05 })
  }, [expanded])

  return (
    <section id="certs" ref={root} className={styles.section}>
      <header className={styles.head} data-fade>
        <h2 className={styles.heading}>
          Certificações{' '}
          <span className={styles.count}>({certifications.length})</span>
        </h2>
        <span className={styles.sub}>Udemy · OneBitCode · GitHub</span>
      </header>

      <div className={styles.grid}>
        {visible.map((c) => (
          <div key={c.title} className={styles.card} data-fade>
            <h3 className={styles.title}>{c.title}</h3>
            <span className={styles.date}>{c.date}</span>
          </div>
        ))}
      </div>

      {rest > 0 && (
        <button type="button" className={styles.more} aria-expanded={expanded} onClick={toggle}>
          {expanded ? 'Mostrar menos ←' : `+ ${rest} outras certificações →`}
        </button>
      )}
    </section>
  )
}
