import { Pixel } from './Shapes'

const frame = {
  position: 'relative',
  width: '100%',
  aspectRatio: '16 / 11',
  overflow: 'hidden',
  isolation: 'isolate',
}

/** Original artwork panels standing in for project images. */
export default function ArtPanel({ variant = 'mahabharata', stanza, className = '' }) {
  if (variant === 'mahabharata' || variant === 'ramayana') {
    return (
      <div className={className} style={{ ...frame, background: '#000' }} aria-hidden>
        <img
          src={`/images/${variant}.webp`}
          alt=""
          width={1600}
          height={1100}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    )
  }

  if (variant === 'unknown') {
    return (
      <div className={className} style={{ ...frame, background: 'var(--orange)' }} aria-hidden>
        <div className="display" style={{ position: 'absolute', right: '8%', bottom: '4%', fontSize: 'clamp(90px, 14vw, 220px)', lineHeight: 1, color: '#1b1b1b' }}>?</div>
        <Pixel sprite="diya" cell={10} color="#1b1b1b" hop style={{ position: 'absolute', left: '8%', bottom: '12%' }} />
      </div>
    )
  }

  // 'canto': an opening stanza set on lime
  return (
    <div className={className} style={{ position: 'relative', overflow: 'hidden', background: 'var(--lime)', color: '#171717', padding: 'clamp(22px, 3.4vw, 44px)', paddingBottom: 'clamp(90px, 9vw, 120px)' }} aria-hidden>
      <div className="mono-sm" style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>Canto I</span><span>Ottava rima</span>
      </div>
      <div style={{ marginTop: 'clamp(28px, 4vw, 56px)', fontSize: 'clamp(15px, 1.35vw, 19px)', lineHeight: 1.6, letterSpacing: '-0.01em' }}>
        {(stanza || '').split('\n').slice(0, 8).map((l, i) => <div key={i}>{l}</div>)}
      </div>
      <Pixel sprite="cross" cell={10} color="var(--violet)" hop style={{ position: 'absolute', right: 'clamp(22px, 3.4vw, 44px)', bottom: 'clamp(22px, 3vw, 36px)' }} />
    </div>
  )
}
