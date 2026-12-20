import { useEffect, useId, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../../lib/motion'

/* Flat geometric shapes used around the site: thick rings, arcs, pixel sprites
   and thin technical marks. All are decorative (aria-hidden). */

export function Ring({ size = 320, thickness = 0.22, color = 'var(--lime)', dotted = false, className = '', style }) {
  const r = 50 - (thickness * 100) / 2
  const id = `dots${useId().replace(/:/g, '')}`
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ width: size, height: size, ...style }} aria-hidden>
      {dotted && (
        <defs>
          <pattern id={id} width="2.2" height="2.2" patternUnits="userSpaceOnUse">
            <rect width="2.2" height="2.2" fill={color} />
            <circle cx="1.1" cy="1.1" r=".45" fill="rgba(255,255,255,.28)" />
          </pattern>
        </defs>
      )}
      <circle cx="50" cy="50" r={r} fill="none" stroke={dotted ? `url(#${id})` : color} strokeWidth={thickness * 100} />
    </svg>
  )
}

/** A partial ring. `sweep` is the visible portion in degrees. */
export function Arc({ size = 320, thickness = 0.22, sweep = 180, rotate = 0, color = 'var(--orange)', className = '', style }) {
  const r = 50 - (thickness * 100) / 2
  const c = 2 * Math.PI * r
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ width: size, height: size, transform: `rotate(${rotate}deg)`, ...style }} aria-hidden>
      <circle
        cx="50" cy="50" r={r} fill="none" stroke={color} strokeWidth={thickness * 100}
        strokeDasharray={`${(sweep / 360) * c} ${c}`}
      />
    </svg>
  )
}

/* Pixel sprites: '#' = filled cell. Original drawings for the Verse Sanctum. */
export const SPRITES = {
  // A starburst cross
  cross: [
    '#.....#',
    '.#...#.',
    '..###..',
    '..###..',
    '..###..',
    '.#...#.',
    '#.....#',
  ],
  // Sudarshana chakra (wheel)
  chakra: [
    '...###...',
    '.#..#..#.',
    '..#.#.#..',
    '#..###..#',
    '#########',
    '#..###..#',
    '..#.#.#..',
    '.#..#..#.',
    '...###...',
  ],
  // A drawn bow with arrow
  bow: [
    '##.......',
    '.##......',
    '..#....#.',
    '..#...##.',
    '..#######',
    '..#...##.',
    '..#....#.',
    '.##......',
    '##.......',
  ],
  // An oil lamp (diya)
  diya: [
    '....#....',
    '...###...',
    '....#....',
    '.........',
    '#.......#',
    '##.....##',
    '.#######.',
    '..#####..',
  ],
  // Upward arrow
  up: [
    '..#..',
    '.###.',
    '#.#.#',
    '..#..',
    '..#..',
  ],
  // Three-step stair
  steps: [
    '....##',
    '....##',
    '..##..',
    '..##..',
    '##....',
    '##....',
  ],
}

export function Pixel({ sprite = 'cross', cell = 14, color = 'var(--violet)', hop = false, scatter = false, delay = 0, className = '', style }) {
  const ref = useRef(null)
  const rows = Array.isArray(sprite) ? sprite : SPRITES[sprite]
  const w = rows[0].length
  const h = rows.length

  // On 'vs:glitch', the cells fly apart and snap back into place.
  useEffect(() => {
    if (!scatter || prefersReducedMotion()) return undefined
    const onGlitch = () => {
      const cells = ref.current?.querySelectorAll('rect')
      if (!cells) return
      gsap.killTweensOf(cells)
      gsap.timeline()
        .to(cells, {
          x: () => gsap.utils.random(-2.2, 2.2, 1), y: () => gsap.utils.random(-2.2, 2.2, 1),
          duration: 0.28, ease: 'steps(3)', stagger: { each: 0.012, from: 'random' },
        })
        .to(cells, { x: 0, y: 0, duration: 0.36, ease: 'steps(4)', stagger: { each: 0.01, from: 'random' } }, '+=0.12')
    }
    window.addEventListener('vs:glitch', onGlitch)
    return () => window.removeEventListener('vs:glitch', onGlitch)
  }, [scatter])

  return (
    <svg
      ref={ref}
      viewBox={`0 0 ${w} ${h}`} width={w * cell} height={h * cell} shapeRendering="crispEdges"
      className={className}
      style={{ overflow: 'visible', animation: hop ? `pixel-hop 2.4s ${delay}s steps(2, jump-none) infinite` : undefined, ...style }}
      aria-hidden
    >
      {rows.map((row, y) =>
        [...row].map((ch, x) => (ch === '#' ? <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={color} /> : null)),
      )}
    </svg>
  )
}

export function Crosshair({ size = 30, className = '', style }) {
  return (
    <svg viewBox="0 0 30 30" className={className} style={{ width: size, height: size, ...style }} aria-hidden>
      <circle cx="15" cy="15" r="8" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M15 0v30M0 15h30" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

export function PlusMark({ size = 22, className = '', style }) {
  return (
    <svg viewBox="0 0 22 22" className={className} style={{ width: size, height: size, ...style }} aria-hidden>
      <path d="M11 0v22M0 11h22" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

/** Thin circle with a dotted outline (like a compass ring). */
export function DottedCircle({ size = 240, count = 64, dot = 0.9, className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ width: size, height: size, ...style }} aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 2
        return <circle key={i} cx={50 + Math.cos(a) * 48} cy={50 + Math.sin(a) * 48} r={dot} fill="currentColor" />
      })}
    </svg>
  )
}

/** A small grid of dots. */
export function DotGrid({ cols = 6, rows = 5, gap = 14, r = 1.6, className = '', style }) {
  return (
    <svg width={cols * gap} height={rows * gap} className={className} style={style} aria-hidden>
      {Array.from({ length: cols * rows }, (_, i) => (
        <circle key={i} cx={(i % cols) * gap + gap / 2} cy={Math.floor(i / cols) * gap + gap / 2} r={r} fill="currentColor" />
      ))}
    </svg>
  )
}

/** Large thin circle outline. */
export function LineCircle({ size = 600, className = '', style }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={{ width: size, height: size, overflow: 'visible', ...style }} aria-hidden>
      <circle cx="50" cy="50" r="49.5" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" opacity=".55" />
    </svg>
  )
}
