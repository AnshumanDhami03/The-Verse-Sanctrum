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
