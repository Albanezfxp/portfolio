import { useRef } from 'react'
import { useFadeIn } from '../../lib/animations'
import { about } from '../../data/profile'
import { aboutExtra } from '../../data/about'
import Skills from './Skills'
import styles from './About.module.css'

export default function About() {
  const root = useRef(null)

  useFadeIn(root)

  return (
    <section id="sobre" ref={root} className={styles.about}>
      <header className={styles.head} data-fade>
        <h2 className={styles.heading}>
          Sobre
        </h2>
        <span className={styles.sub}>Gabriel Albanez — Full Stack</span>
      </header>
      <div className={styles.row}>
        <p className={styles.headline} data-fade>
          {about}
        </p>
        <div className={styles.extra}>
          {aboutExtra.map((paragraph) => (
            <p key={paragraph} data-fade>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      <Skills />
    </section>
  )
}
