import { useCallback, useEffect, useState } from 'react'
import { navLinks, profile } from '../../data/profile'
import Logo from '../Logo/Logo'
import MenuButton from './MenuButton'
import styles from './StickyNav.module.css'

// Ordem da página: stack -> sobre -> exp -> projetos -> certs -> contato
const SECTIONS = {
  stack: '#stack',
  sobre: '#sobre',
  exp: '#exp',
  projetos: '#projetos',
  certs: '#certs',
  contato: '#contato',
}

/** Menu que aparece depois do hero e marca a seção atual. */
export default function StickyNav() {
  const [visible, setVisible] = useState(false)
  const [current, setCurrent] = useState('')
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])
  // a barra some no topo da página: o menu aberto vai junto
  const menuOpen = open && visible

  useEffect(() => {
    const update = () => {
      const top = (id) => document.getElementById(id)?.getBoundingClientRect().top ?? Infinity
      setVisible(top('stack') <= 72)
      const passed = Object.keys(SECTIONS).filter((id) => top(id) <= window.innerHeight * 0.4)
      setCurrent(SECTIONS[passed.at(-1)] ?? '#stack')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <header className={`${styles.bar} ${visible ? styles.visible : ''}`}>
      <a href="#top" className={styles.logo} aria-label={`${profile.name}, início`}>
        <Logo name={profile.name} role="Desenvolvedor Fullstack" />
      </a>
      <MenuButton open={menuOpen} onToggle={() => setOpen(!menuOpen)} onClose={close} controls="sticky-menu" />
      <nav className={styles.scroller} data-open={menuOpen ? '' : undefined} aria-label="Seções (menu fixo)">
        <ul id="sticky-menu" className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link} onClick={close} aria-current={current === link.href ? 'true' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
