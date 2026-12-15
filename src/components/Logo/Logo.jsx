import styles from './Logo.module.css'

/**
 * Logo na linguagem do hero "Arctic OS": selo circular de 1px (como o botão de seta),
 * iniciais na mesma tipografia pesada do título e o ponto menta de status ("online").
 */
export default function Logo({ name, role }) {
  return (
    <span className={styles.logo}>
      <span className={styles.badge} aria-hidden="true">
        GA
        <span className={styles.dot} />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        <span className={styles.role}>{role}</span>
      </span>
    </span>
  )
}
