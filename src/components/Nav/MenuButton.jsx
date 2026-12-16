import { useEffect } from 'react'
import styles from './MenuButton.module.css'

/** Botão hambúrguer (só no celular). Fecha o menu com Esc. */
export default function MenuButton({ open, onToggle, onClose, controls }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <button
      type="button"
      className={styles.button}
      aria-expanded={open}
      aria-controls={controls}
      aria-label={open ? 'Fechar menu' : 'Abrir menu'}
      onClick={onToggle}
    >
      <span className={styles.bars} data-open={open ? '' : undefined} aria-hidden="true" />
    </button>
  )
}
