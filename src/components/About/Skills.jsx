import { useRef } from 'react'
import { useFadeIn } from '../../lib/animations'
import { skills } from '../../data/skills'
import TechIcon from '../TechIcon'
import styles from './About.module.css'

export default function Skills() {
  const root = useRef(null)

  useFadeIn(root)

  return (
    <div ref={root} className={styles.skills}>
      {skills.map((skill) => (
        <div key={skill.group} className={styles.skillCard} data-fade>
          <h3 className={styles.group}>{skill.group}</h3>
          <ul className={styles.items}>
            {skill.items.map((item) => (
              <li key={item} className={styles.item}>
                <TechIcon name={item} size={14} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
