// Infinite horizontal marquee. Pauses on hover (see globals.css).
export default function Marquee({
  children,
  duration = 30,
  className = '',
  separator = '',
}) {
  return (
    <div className={`marquee-wrap overflow-hidden ${className}`}>
      <div className="marquee" style={{ '--marquee-duration': `${duration}s` }}>
        {/* duplicated track for a seamless loop */}
        <span className="flex items-center whitespace-nowrap">{children}</span>
        <span className="flex items-center whitespace-nowrap" aria-hidden="true">
          {children}
        </span>
      </div>
    </div>
  )
}
