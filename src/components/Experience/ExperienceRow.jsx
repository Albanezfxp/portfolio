import styles from './Experience.module.css'

export default function ExperienceRow({ item }) {
  return (
    <li className={styles.row} data-fade>
      <span className={styles.period}>
        {item.period}
      </span>
      <div className={styles.content}>
        <div className={styles.titleRow}>
          <h3 className={styles.title}>{item.title}</h3>
          <span className={styles.place}>{item.place}</span>
        </div>
        <ul className={styles.bullets}>
          {item.bullets.map((b) => (
            <li key={b}>— {b}</li>
          ))}
        </ul>
        {item.tags?.length > 0 && (
          <ul className={styles.tags}>
            {item.tags.map((t) => (
              <li key={t} className={styles.tag}>
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}
