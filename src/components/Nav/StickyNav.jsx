import { useEffect, useRef, useState } from 'react'
import { navLinks, profile } from '../../data/profile'
import Logo from '../Logo/Logo'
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
  const scroller = useRef(null)

  // no celular o menu rola na horizontal: mantém a seção atual à vista
  useEffect(() => {
    const nav = scroller.current
    const active = nav?.querySelector('[aria-current]')
    if (!active) return
    const offset = active.getBoundingClientRect().left - nav.getBoundingClientRect().left
    nav.scrollBy({ left: offset - (nav.clientWidth - active.offsetWidth) / 2, behavior: 'smooth' })
  }, [current])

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
      <nav ref={scroller} className={styles.scroller} aria-label="Seções (menu fixo)">
        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link} aria-current={current === link.href ? 'true' : undefined}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
