import { navLinks } from '../../data/profile'
import styles from './Nav.module.css'

export default function Nav() {
  return (
    <header className={styles.nav}>
      <nav className={styles.scroller} aria-label="Seções">
        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href} data-hero-ui>
              <a href={link.href} className={styles.link}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span className={styles.meta} data-hero-ui>
        João Pessoa, BR · 2026
      </span>
    </header>
  )
}
