import { useId } from 'react'

// Full-bleed SVG noise/grain texture. Drop inside any `relative` container.
// Renders feTurbulence onto a <rect> (a bare <filter> paints nothing), desaturated
// to grayscale. Opacity + blend mode are theme-aware and live in globals.css
// (.noise-fx) so the look is easy to fine-tune in one place.
export default function NoiseOverlay({ baseFrequency = 0.85, className = '' }) {
  // useId() returns ":r0:" — strip colons so it's valid inside url(#...)
  const fid = `noise-${useId().replace(/:/g, '')}`

  return (
    <figure
      aria-hidden="true"
      className={`noise-fx pointer-events-none absolute inset-0 z-10 overflow-hidden ${className}`}
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id={fid}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency={baseFrequency}
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${fid})`} />
      </svg>
    </figure>
  )
}
