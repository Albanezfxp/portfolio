import { useRef } from 'react'
import { useFadeIn } from '../../lib/animations'
import { mainSkills } from '../../data/skills'
import TechIcon from '../TechIcon'
import styles from './Stack.module.css'

export default function Stack() {
  const root = useRef(null)

  useFadeIn(root)

  return (
    <section id="stack" ref={root} className={styles.section}>
      <header className={styles.head} data-fade>
        <h2 className={styles.heading}>
          Stack principal
        </h2>
        <span className={styles.sub}>Back · Front · Dados · DevOps</span>
      </header>
      <div className={styles.grid}>
        {mainSkills.map((name) => (
          <div key={name} className={styles.cell} data-fade>
            <TechIcon name={name} size={44} />
            <span className={styles.name}>{name}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
