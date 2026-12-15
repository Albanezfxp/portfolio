import { useRef } from 'react'
import { useFadeIn } from '../../lib/animations'
import { experience, education } from '../../data/experience'
import ExperienceRow from './ExperienceRow'
import styles from './Experience.module.css'

export default function Experience() {
  const root = useRef(null)

  useFadeIn(root)

  return (
    <section id="exp" ref={root} className={styles.experience}>
      <header className={styles.head} data-fade>
        <h2 className={styles.heading}>
          Experiência
        </h2>
        <span className={styles.sub}>2024 — Atual</span>
      </header>
      <ol className={styles.list}>
        {experience.map((item) => (
          <ExperienceRow key={item.title} item={item} />
        ))}
      </ol>
      {education.map((item) => (
        <div key={item.title} className={styles.education} data-fade>
          <span className={styles.period}>{item.period}</span>
          <span className={styles.educationText}>
            {item.title} · {item.place} · formação
          </span>
        </div>
      ))}
    </section>
  )
}
