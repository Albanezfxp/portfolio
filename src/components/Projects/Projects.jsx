import { useRef } from 'react'
import { useFadeIn } from '../../lib/animations'
import { projects } from '../../data/projects'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

const FILTERS = ['Todos', 'Back-end', 'Front-end']

export default function Projects() {
  const root = useRef(null)

  useFadeIn(root)

  return (
    <section id="projetos" ref={root} className={styles.projects}>
      <header className={styles.head} data-fade>
        <h2 className={styles.heading}>
          Coleção de projetos
        </h2>
        <ul className={styles.filters}>
          {FILTERS.map((filter) => (
            <li key={filter} className={`${styles.filter} ${filter === 'Todos' ? styles.filterActive : ''}`}>
              {filter.toUpperCase()}
            </li>
          ))}
        </ul>
      </header>

      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
