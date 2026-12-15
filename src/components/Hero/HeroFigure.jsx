import hero3d from '../../assets/hero-3d.webp'
import poster from '../../assets/hero-3d-poster.webp'

// Boneco 3D em WebP animado, sem animação GSAP; quem pede menos movimento vê o quadro parado.
// Gerados a partir de hero-3d.gif:
//   ffmpeg -i hero-3d.gif -c:v libwebp_anim -q:v 75 -loop 0 hero-3d.webp
//   ffmpeg -i hero-3d.gif -frames:v 1 -c:v libwebp -q:v 85 hero-3d-poster.webp
export default function HeroFigure({ className }) {
  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={poster} />
      <img
        className={className}
        src={hero3d}
        width="300"
        height="650"
        alt="Gabriel Albanez em 3D"
        decoding="async"
        fetchPriority="high"
        draggable="false"
      />
    </picture>
  )
}
