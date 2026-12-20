import { useEffect, useState, Fragment } from 'react'
import { prefersReducedMotion } from '../../lib/motion'

export function Kicker({ children, className = '', style }) {
  return <div className={`mono ${className}`} style={style}>{children}</div>
}

/** Mono label / value table, like a credits block. */
export function MetaTable({ rows, className = '' }) {
  return (
    <dl className={`meta mono-sm ${className}`}>
      {rows.map(([k, v]) => (
        <Fragment key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </Fragment>
      ))}
    </dl>
  )
}

/** Headline that cycles through lines with a vertical slot animation. */
export function SwapHeadline({ lines, label, interval = 3200, className = '', style }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (prefersReducedMotion() || lines.length < 2) return undefined
    const id = setInterval(() => setI((n) => (n + 1) % lines.length), interval)
    return () => clearInterval(id)
  }, [lines.length, interval])

  return (
    <h1 className={className} style={{ position: 'relative', ...style }}>
      <span className="sr-only">{label}</span>
      <span aria-hidden style={{ display: 'grid', overflow: 'hidden', paddingBottom: '0.08em' }}>
        {lines.map((line, n) => (
          <span
            key={n}
            style={{
              gridArea: '1 / 1',
              transform: `translateY(${n === i ? 0 : n === (i - 1 + lines.length) % lines.length ? -110 : 110}%)`,
              opacity: n === i ? 1 : 0,
              transition: 'transform .9s var(--ease), opacity .6s var(--ease)',
              textWrap: 'balance',
            }}
          >
            {line.node}
          </span>
        ))}
      </span>
    </h1>
  )
}

/** Endless horizontal band. Items are repeated to fill the width. */
export function Marquee({ items, className = '', style, separator, speed = 38 }) {
  const row = (hidden) => (
    <div className="marquee__track" style={{ animationDuration: `${speed}s` }} aria-hidden={hidden || undefined}>
      {items.map((item, n) => (
        <span key={n} style={{ display: 'inline-flex', alignItems: 'center' }}>
          <span style={{ padding: '0 0.45em' }}>{item}</span>
          {separator && separator(n)}
        </span>
      ))}
    </div>
  )
  return (
    <div className={`marquee ${className}`} style={style}>
      {row(false)}
      {row(true)}
    </div>
  )
}

/** Tiny coloured pixel squares used as separators. */
export function PixelDot({ color = 'var(--violet)', size = 0.32 }) {
  return (
    <span aria-hidden style={{ display: 'inline-grid', gridTemplateColumns: 'repeat(2, 1fr)', width: `${size}em`, height: `${size}em`, margin: '0 0.45em' }}>
      <span style={{ background: color }} /><span />
      <span /><span style={{ background: color }} />
    </span>
  )
}

/**
 * Headline that cycles through lines. Each line types in letter by letter,
 * rising out of a mask, and leaves the same way. Fires a 'vs:glitch' window
 * event on every change so pixel sprites can scatter in time with it.
 */
export function TypeHeadline({ lines, label, interval = 3400, className = '', style }) {
  const [i, setI] = useState(0)
  const [phase, setPhase] = useState('in') // 'in' | 'out'
  const reduced = typeof window !== 'undefined' && prefersReducedMotion()

  useEffect(() => {
    if (reduced || lines.length < 2) return undefined
    const outT = setTimeout(() => {
      setPhase('out')
      window.dispatchEvent(new Event('vs:glitch'))
    }, interval)
    const nextT = setTimeout(() => {
      setI((n) => (n + 1) % lines.length)
      setPhase('in')
    }, interval + 520)
    return () => { clearTimeout(outT); clearTimeout(nextT) }
  }, [i, interval, lines.length, reduced])

  const text = lines[reduced ? 1 % lines.length : i]
  let idx = 0
  const delay = () => `${(phase === 'in' ? idx++ : idx++ * 0.5) * 0.028}s`
  return (
    <h1 className={className} style={{ position: 'relative', ...style }}>
      <span className="sr-only">{label}</span>
      <span aria-hidden key={`${i}-${phase}`} style={{ display: 'inline-block', padding: '0.06em 0 0.12em' }}>
        {text.split(' ').map((word, w) => (
          <span key={w}>
            <span style={{ display: 'inline-block', overflow: 'hidden', whiteSpace: 'nowrap', verticalAlign: 'bottom', paddingBottom: '0.1em', marginBottom: '-0.1em' }}>
              {[...word].map((ch, n) => (
                <span key={n} className={phase === 'in' ? 'type-in' : 'type-out'} style={{ display: 'inline-block', animationDelay: delay() }}>{ch}</span>
              ))}
            </span>
            {' '}
          </span>
        ))}
      </span>
    </h1>
  )
}
