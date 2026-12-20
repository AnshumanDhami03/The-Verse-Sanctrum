import { Pixel, Ring } from './Shapes'

const COLORS = ['var(--lime)', 'var(--violet)', 'var(--orange)', '#f2f1ed']

/** Coloured word: each letter takes the next accent colour. */
function Tinted({ word, offset = 0 }) {
  return [...word].map((ch, i) => (
    <span key={i} style={{ color: COLORS[(i + offset) % COLORS.length] }}>{ch}</span>
  ))
}

const frame = {
  position: 'relative',
  width: '100%',
  aspectRatio: '16 / 11',
  overflow: 'hidden',
  isolation: 'isolate',
}

/** A chariot wheel in thin gold line, the field of Kurukṣetra at dusk. */
function ChariotWheel({ style }) {
  const spokes = Array.from({ length: 16 }, (_, i) => (i * Math.PI) / 8)
  return (
    <svg viewBox="-100 -100 200 200" style={style} fill="none" stroke="#c9a46a" strokeLinecap="round">
      <circle r="96" strokeWidth="1.2" opacity=".55" />
      <circle r="88" strokeWidth="5" opacity=".35" />
      <circle r="80" strokeWidth=".8" opacity=".5" />
      {spokes.map((a, i) => (
        <line key={i} x1={Math.cos(a) * 16} y1={Math.sin(a) * 16} x2={Math.cos(a) * 80} y2={Math.sin(a) * 80} strokeWidth="1.4" opacity=".45" />
      ))}
      <circle r="16" strokeWidth="1.4" opacity=".6" />
      <circle r="7" fill="#c9a46a" stroke="none" opacity=".5" />
    </svg>
  )
}

/** Original artwork panels standing in for project images. */
export default function ArtPanel({ variant = 'mahabharata', stanza, className = '' }) {
  if (variant === 'mahabharata') {
    return (
      <div
        className={className}
        style={{
          ...frame,
          background: 'radial-gradient(110% 90% at 82% 8%, #2a1d12 0%, #15110d 45%, #0c0b0a 100%)',
          color: '#ece6da',
        }}
        aria-hidden
      >
        <ChariotWheel style={{ position: 'absolute', right: '-10%', top: '-24%', width: '58%' }} />
        <div className="mono-sm" style={{ position: 'absolute', left: '7%', top: '9%', opacity: 0.6 }}>Volume I · Kurukṣetra</div>
        <div className="display" style={{ position: 'absolute', left: '7%', bottom: '10%', fontSize: 'clamp(28px, 4.6vw, 68px)', lineHeight: 0.92 }}>
          MAHĀ<br />BHĀRATA
        </div>
      </div>
    )
  }

  if (variant === 'ramayana') {
    return (
      <div className={className} style={{ ...frame, background: '#1b1b1b', outline: '1px solid var(--line)', outlineOffset: -1 }} aria-hidden>
        <Ring size="62%" thickness={0.16} color="var(--violet)" style={{ position: 'absolute', right: '-14%', bottom: '-30%' }} />
        <Pixel sprite="bow" cell={9} color="var(--lime)" hop style={{ position: 'absolute', left: '8%', top: '12%' }} />
        <div className="display" style={{ position: 'absolute', left: '8%', bottom: '10%', fontSize: 'clamp(26px, 4.2vw, 60px)', lineHeight: 0.9, color: 'transparent', WebkitTextStroke: '1.5px #f2f1ed' }}>
          RĀMĀ<br />YAṆA
        </div>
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
