import { useRef } from 'react'
import { useFadeIn } from '../../lib/animations'
import { contactLinks, profile } from '../../data/profile'
import styles from './Contact.module.css'

export default function Contact() {
  const root = useRef(null)
  const email = contactLinks.find((link) => link.label === 'Email')
  const other = contactLinks.filter((link) => link.label !== 'Email')

  useFadeIn(root)

  return (
    <section id="contato" ref={root} className={styles.contact}>
      <div className={styles.top} data-fade>
        <div>
          <p className={styles.eyebrow}>
            Vamos construir algo
          </p>
          <a className={styles.email} href={email.href}>
            {email.value}
          </a>
        </div>
        <ul className={styles.links}>
          {other.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                {...(link.download && { download: link.download })}
              >
                {link.label === 'GitHub' ? `GitHub / ${link.value}` : link.label === 'Currículo' ? 'Currículo PDF' : link.label}{' '}
                {link.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <footer className={styles.bottom} data-fade>
        <span>
          {profile.name.toUpperCase()} — {profile.role.toUpperCase()}
        </span>
        <span>
          {profile.locationShort.toUpperCase()} · {profile.year}
        </span>
      </footer>
    </section>
  )
}
