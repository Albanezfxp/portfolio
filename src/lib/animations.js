import { gsap, ScrollTrigger, useGSAP, MEDIA } from './gsap'

// Movimento do site: apenas fade suave com um leve deslocamento.
export const FADE = { duration: 0.9, ease: 'power2.out' }

/** Revela, uma única vez, cada `[data-fade]` dentro de `root` quando entra na tela. */
export function useFadeIn(root) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA.motion, () => {
        const items = root.current.querySelectorAll('[data-fade]')
        // opacity (e não autoAlpha) para os links continuarem acessíveis pelo teclado
        gsap.set(items, { opacity: 0, y: 12 })
        ScrollTrigger.batch(items, {
          // clamp: o que está no fim da página também dispara
          start: 'clamp(top 90%)',
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { ...FADE, opacity: 1, y: 0, stagger: 0.07, clearProps: 'transform,opacity' }),
        })
      })
    },
    { scope: root },
  )
}
