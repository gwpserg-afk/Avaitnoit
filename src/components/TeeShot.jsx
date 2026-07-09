import { useId } from 'react'

// On-brand SVG "studio shot" of the tee. Reads as product photography:
// warm dark studio backdrop, vignette, fabric shading, seams, film grain.
// variant: 'front' | 'back' | 'fold' | 'detail' | 'editorial'
export default function TeeShot({ variant = 'front', className = '', label }) {
  const uid = useId().replace(/:/g, '')
  const g = (s) => `${uid}-${s}`

  const TEE =
    'M132 100 L112 96 L60 116 L48 156 L92 168 L100 150 L96 310 ' +
    'Q160 322 224 310 L220 150 L228 168 L272 156 L260 116 L208 96 ' +
    'L188 100 Q160 124 132 100 Z'

  const Tee = ({ back = false }) => (
    <g>
      {/* drop shadow on the backdrop */}
      <path d={TEE} fill="#000" opacity="0.45" transform="translate(6 10)" filter={`url(#${g('soft')})`} />
      {/* body */}
      <path d={TEE} fill={`url(#${g('fabric')})`} />
      {/* vertical centre fold shadow */}
      <path
        d="M160 124 L160 314"
        stroke="#000"
        strokeOpacity="0.28"
        strokeWidth="22"
        filter={`url(#${g('soft')})`}
      />
      {/* sheen sweep */}
      <path d={TEE} fill={`url(#${g('sheen')})`} />
      {/* collar */}
      {back ? (
        <path d="M132 100 Q160 116 188 100" fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="7" />
      ) : (
        <path d="M132 100 Q160 126 188 100" fill="none" stroke="#000" strokeOpacity="0.55" strokeWidth="6" />
      )}
      <path d={back ? 'M129 99 Q160 113 191 99' : 'M129 99 Q160 121 191 99'} fill="none" stroke="#2b2b2b" strokeWidth="2.5" />
      {/* sleeve + hem seams */}
      <path d="M92 168 L100 150 M228 168 L220 150" stroke="#000" strokeOpacity="0.4" strokeWidth="2" fill="none" />
      <path d="M100 300 Q160 312 220 300" stroke="#000" strokeOpacity="0.3" strokeWidth="2.5" fill="none" />
      {/* woven label on the back */}
      {back && <rect x="150" y="116" width="20" height="9" rx="1.5" fill="#c8b89a" opacity="0.85" />}
    </g>
  )

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <svg viewBox="0 0 320 360" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <defs>
          <radialGradient id={g('studio')} cx="50%" cy="36%" r="78%">
            <stop offset="0%" stopColor="#2a241d" />
            <stop offset="62%" stopColor="#15120e" />
            <stop offset="100%" stopColor="#0a0807" />
          </radialGradient>
          <linearGradient id={g('fabric')} x1="0" y1="0" x2="0.2" y2="1">
            <stop offset="0%" stopColor="#202020" />
            <stop offset="55%" stopColor="#131313" />
            <stop offset="100%" stopColor="#0b0b0b" />
          </linearGradient>
          <linearGradient id={g('sheen')} x1="0" y1="0" x2="1" y2="0.3">
            <stop offset="0%" stopColor="#fff" stopOpacity="0" />
            <stop offset="42%" stopColor="#fff" stopOpacity="0.07" />
            <stop offset="60%" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <filter id={g('soft')} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id={g('grain')}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.08" />
            </feComponentTransfer>
          </filter>
        </defs>

        <rect width="320" height="360" fill={`url(#${g('studio')})`} />

        {variant === 'front' && <Tee />}
        {variant === 'back' && <Tee back />}
        {variant === 'detail' && (
          <g transform="translate(-150 -70) scale(2)">
            <Tee />
          </g>
        )}
        {variant === 'fold' && (
          <g>
            <rect x="86" y="120" width="148" height="150" rx="4" fill="#000" opacity="0.4" transform="translate(5 8)" filter={`url(#${g('soft')})`} />
            <rect x="86" y="120" width="148" height="150" rx="4" fill={`url(#${g('fabric')})`} />
            <path d="M86 196 L234 196" stroke="#000" strokeOpacity="0.3" strokeWidth="3" />
            <path d="M86 196 L234 196" stroke="#2b2b2b" strokeOpacity="0.6" strokeWidth="1" transform="translate(0 2)" />
            <rect x="140" y="120" width="40" height="20" rx="2" fill="#0b0b0b" />
            <rect x="86" y="120" width="148" height="150" rx="4" fill={`url(#${g('sheen')})`} />
          </g>
        )}
        {variant === 'editorial' && (
          <g opacity="0.9">
            <path d="M-20 250 Q120 120 180 250 T380 230 L380 380 L-20 380 Z" fill={`url(#${g('fabric')})`} />
            <path d="M-20 300 Q140 200 240 320 T380 300" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="26" filter={`url(#${g('soft')})`} />
            <path d="M40 120 Q160 60 280 120" fill="none" stroke="#c8b89a" strokeOpacity="0.18" strokeWidth="2" />
          </g>
        )}

        {/* film grain + vignette */}
        <rect width="320" height="360" filter={`url(#${g('grain')})`} opacity="0.6" />
        <rect width="320" height="360" fill="url(#none)" />
      </svg>

      {label && (
        <span className="absolute left-4 top-4 font-mono text-[10px] tracking-[0.2em] text-[#c8b89a]/70">
          {label}
        </span>
      )}
    </div>
  )
}
