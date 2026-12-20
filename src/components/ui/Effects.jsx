import { useMemo, useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

/**
 * Reveals its child through a grid of page-coloured cells that blink away in
 * random order as it scrolls into view, like pixels dissolving.
 */
export function PixelReveal({ children, cols = 14, rows = 9, className = '', style }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const cells = ref.current.querySelectorAll('[data-cell]')
    gsap.set(cells, { opacity: 1 })
    gsap.to(cells, {
      opacity: 0, duration: 0.01, ease: 'none',
      stagger: { amount: 0.9, from: 'random' },
      scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      onComplete: () => gsap.set(ref.current.querySelector('[data-grid]'), { display: 'none' }),
    })
  }, { scope: ref })

  return (
    <div ref={ref} className={className} style={{ position: 'relative', ...style }}>
      {children}
      <div
        data-grid aria-hidden
        style={{ position: 'absolute', inset: -1, display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gridTemplateRows: `repeat(${rows}, 1fr)`, pointerEvents: 'none' }}
      >
        {Array.from({ length: cols * rows }, (_, i) => (
          <span key={i} data-cell style={{ background: 'var(--paper)', opacity: prefersReducedMotion() ? 0 : 1 }} />
        ))}
      </div>
    </div>
  )
}

/** A sphere drawn in halftone: dots shrink toward its edge. Gently pulses. */
export function DotBall({ size = 90, color = 'var(--ink)', density = 13, className = '', style }) {
  const dots = useMemo(() => {
    const out = []
    const step = 100 / density
    for (let y = step / 2; y < 100; y += step) {
      for (let x = step / 2; x < 100; x += step) {
        const d = Math.hypot(x - 50, y - 50) / 50
        if (d < 1) out.push([x, y, (step / 2) * 0.9 * (1 - d * d) ** 0.7])
      }
    }
    return out
  }, [density])
  return (
    <svg viewBox="0 0 100 100" className={`dot-ball ${className}`} style={{ width: size, height: size, ...style }} aria-hidden>
      {dots.map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={color} />)}
    </svg>
  )
}

const SPARK_COLORS = ['var(--ink)', 'var(--ink)', 'var(--ink)', 'var(--orange)', 'var(--lime)', 'var(--violet)', '#f7a8b8']

/** A loose scatter of small drifting dots. */
export function Sparkles({ count = 26, seed = 1, className = '', style }) {
  const dots = useMemo(() => {
    let s = seed * 9301 + 49297
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280 }
    return Array.from({ length: count }, () => ({
      left: rnd() * 100, top: rnd() * 100, size: 2 + rnd() * 4,
      color: SPARK_COLORS[Math.floor(rnd() * SPARK_COLORS.length)],
      dur: 6 + rnd() * 8, delay: -rnd() * 10, dx: (rnd() - 0.5) * 40, dy: -10 - rnd() * 40,
    }))
  }, [count, seed])
  return (
    <div className={className} style={{ position: 'absolute', pointerEvents: 'none', ...style }} aria-hidden>
      {dots.map((d, i) => (
        <span
          key={i}
          className="spark"
          style={{
            left: `${d.left}%`, top: `${d.top}%`, width: d.size, height: d.size, background: d.color,
            animationDuration: `${d.dur}s`, animationDelay: `${d.delay}s`, '--dx': `${d.dx}px`, '--dy': `${d.dy}px`,
          }}
        />
      ))}
    </div>
  )
}
