import { Link } from 'react-router-dom'
import { RevealText, Reveal, Parallax } from './Reveal'
import { MetaTable } from './Bits'
import { PixelReveal, DotBall, Sparkles } from './Effects'

/**
 * Two-column feature block: description, label, metadata and link on one
 * side; an art panel on the other. `flip` swaps the sides.
 */
export default function WorkBlock({ description, title, category, tags, meta, to, cta, art, flip = false, dim = false, cursor = 'Explore', ball = 'var(--lime)', seed = 1 }) {
  const Title = to ? Link : 'span'
  return (
    <article className="wrap" style={{ position: 'relative', padding: 'clamp(56px, 9vw, 130px) var(--edge)' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))',
          gap: 'clamp(36px, 6vw, 110px)',
          alignItems: 'center',
          opacity: dim ? 0.72 : 1,
        }}
      >
        <div style={{ order: flip ? 2 : 1, maxWidth: 520 }}>
          <RevealText text={description} className="lede" />
          <Reveal style={{ marginTop: 'clamp(28px, 4vw, 48px)' }}>
            <Title {...(to ? { to } : {})} className="mono" style={{ display: 'inline-block', paddingBottom: 6, borderBottom: '1px solid currentColor' }}>
              {title}
            </Title>
            <div className="mono-sm" style={{ marginTop: 22 }}>
              <span className="sq" style={{ marginRight: 8 }} />{category}
              {tags && <div className="muted" style={{ marginTop: 4, paddingLeft: 17 }}>{tags}</div>}
            </div>
            {meta && <div style={{ marginTop: 22 }}><MetaTable rows={meta} /></div>}
            {to && cta && (
              <Link to={to} className="btn" style={{ marginTop: 32 }}>
                <span>{cta}</span><span aria-hidden>↗</span>
              </Link>
            )}
          </Reveal>
        </div>
        <Parallax speed={0.12} style={{ order: flip ? 1 : 2, position: 'relative' }}>
          <Sparkles count={22} seed={seed} style={{ inset: '-12% -8%' }} />
          <DotBall size={86} color={ball} density={12} style={{ position: 'absolute', [flip ? 'right' : 'left']: -38, bottom: '8%', zIndex: 2 }} />
          <PixelReveal>
            {to
              ? <Link to={to} tabIndex={-1} aria-hidden data-cursor={cursor} style={{ display: 'block' }}>{art}</Link>
              : <div data-cursor={cursor}>{art}</div>}
          </PixelReveal>
        </Parallax>
      </div>
    </article>
  )
}
