import { Pixel, Ring, DotGrid } from './Shapes'
import DotField from './DotField'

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

/** Original artwork panels standing in for project images. */
export default function ArtPanel({ variant = 'mahabharata', stanza, className = '' }) {
  if (variant === 'mahabharata') {
    return (
      <div className={className} style={{ ...frame, background: '#0f1126' }} aria-hidden>
        <div style={{ position: 'absolute', right: '-6%', top: '-10%', width: '46%', height: '60%' }}>
          <DotField color="#d0ff00" cols={60} rows={12} maxR={3.2} amp={0.12} twist={0.75} tilt={0.5} offset={0.35} freq={0.8} speed={0.18} />
        </div>
        <div style={{ position: 'absolute', left: '7%', bottom: '9%', right: '7%' }}>
          <div className="display" style={{ fontSize: 'clamp(30px, 5.2vw, 76px)', lineHeight: 0.9 }}>
            <div><Tinted word="MAHĀ" /></div>
            <div><Tinted word="BHĀRATA" offset={1} /></div>
          </div>
        </div>
        <Pixel sprite="chakra" cell={7} color="#f2f1ed" hop style={{ position: 'absolute', left: '7%', top: '10%' }} />
      </div>
    )
  }

  if (variant === 'ramayana') {
    return (
      <div className={className} style={{ ...frame, background: '#1b1b1b', outline: '1px solid var(--line)', outlineOffset: -1 }} aria-hidden>
        <Ring size="62%" thickness={0.16} color="var(--violet)" dotted style={{ position: 'absolute', right: '-14%', bottom: '-30%' }} />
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
        <DotGrid cols={14} rows={9} gap={22} r={2} style={{ position: 'absolute', inset: '8% auto auto 8%', color: '#1b1b1b', opacity: 0.5 }} />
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
