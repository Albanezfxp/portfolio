import { useCallback, useState } from 'react'
import { navLinks } from '../../data/profile'
import MenuButton from './MenuButton'
import styles from './Nav.module.css'

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  return (
    <header className={styles.nav}>
      <nav className={styles.scroller} data-open={open ? '' : undefined} aria-label="Seções">
        <ul id="hero-menu" className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href} data-hero-ui>
              <a href={link.href} className={styles.link} onClick={close}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <span className={styles.meta} data-hero-ui>
        João Pessoa, BR · 2026
      </span>
      <MenuButton open={open} onToggle={() => setOpen((o) => !o)} onClose={close} controls="hero-menu" />
    </header>
  )
}
