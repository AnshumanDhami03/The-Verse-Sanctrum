import { Link } from 'react-router-dom'
import { Ring, Arc, Pixel, PlusMark } from '../ui/Shapes'
import { Marquee, PixelDot } from '../ui/Bits'
import { Reveal } from '../ui/Reveal'
import DotField from '../ui/DotField'
import { Wordmark } from './TopBar'
import { useLenis, scrollToTarget } from '../../hooks/useSmoothScroll'

const NAMES = ['Arjuna', 'Draupadī', 'Karṇa', 'Bhīṣma', 'Krishna', 'Yudhiṣṭhira', 'Duryodhana', 'Kuntī', 'Vyāsa', 'Gāndhārī']
const SEP = ['var(--violet)', 'var(--orange)', '#171717']

export default function Footer({
  title = 'Who hears this tale shall never be afraid.',
  text = 'The sanctum is open. Walk through the first gate to the Mahābhārata, or wait at the door for the epics still to come.',
  cta = { to: '/mahabharata/poems', label: 'Begin reading' },
}) {
  const lenis = useLenis()
  return (
    <footer style={{ position: 'relative', background: 'var(--night)', color: '#f2f1ed', overflow: 'hidden' }}>
      {/* Shapes */}
      <Ring size={420} thickness={0.2} color="var(--lime)" style={{ position: 'absolute', right: -150, top: -170 }} />
      <Arc size={300} thickness={0.24} sweep={200} rotate={70} color="var(--orange)" style={{ position: 'absolute', left: -170, top: '38%' }} />
      <Pixel sprite="steps" cell={11} color="var(--violet)" hop style={{ position: 'absolute', left: 'calc(var(--edge) + 10px)', top: 54 }} />
      <PlusMark size={22} style={{ position: 'absolute', right: '28%', top: 40, color: '#f2f1ed', opacity: 0.7 }} />
      <div style={{ position: 'absolute', right: 0, top: '44%', width: '46%', height: 200, opacity: 0.9 }}>
        <DotField color="#f2f1ed" spacing={16} maxR={2.2} amp={0.18} band={0.35} tilt={0.1} />
      </div>

      <div className="wrap" style={{ position: 'relative', textAlign: 'center', padding: 'clamp(110px, 14vw, 180px) var(--edge) 60px' }}>
        <Reveal stagger={0.08}>
          <h2 className="h-section" style={{ maxWidth: 900, margin: '0 auto', fontSize: 'clamp(36px, 5vw, 76px)' }}>{title}</h2>
          <p style={{ maxWidth: 560, margin: '26px auto 0', color: '#b9b6b1', fontSize: 17, lineHeight: 1.6 }}>{text}</p>
          <div style={{ marginTop: 40 }}>
            <Link to={cta.to} className="btn btn--solid"><span>{cta.label}</span><span aria-hidden>↗</span></Link>
          </div>
        </Reveal>

        <div style={{ marginTop: 'clamp(80px, 10vw, 130px)' }}>
          <Link to="/" aria-label="The Verse Sanctum, home" style={{ display: 'inline-block' }}><Wordmark size={30} /></Link>
          <nav className="mono-sm" style={{ marginTop: 34, display: 'flex', gap: 26, justifyContent: 'center', flexWrap: 'wrap' }} aria-label="Footer">
            <Link className="ulink" to="/">Home</Link>
            <Link className="ulink" to="/mahabharata">Mahābhārata</Link>
            <Link className="ulink" to="/mahabharata#parts">Parts</Link>
            <Link className="ulink" to="/mahabharata/poems">Poems</Link>
          </nav>
        </div>

        <div className="mono-sm" style={{ marginTop: 70, display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: 16 }}>
          <span style={{ textAlign: 'left', color: '#b9b6b1' }}>© Anshuman Dhami · MMXXV</span>
          <button
            type="button" onClick={() => scrollToTarget(lenis, 0)} aria-label="Back to top"
            style={{ width: 46, height: 46, background: 'var(--lime)', color: '#171717', display: 'grid', placeItems: 'center', boxShadow: '5px 5px 0 var(--violet)', transition: 'transform .3s var(--ease), box-shadow .3s var(--ease)' }}
            className="up-btn"
          >
            <Pixel sprite="up" cell={4.4} color="#171717" />
          </button>
          <span style={{ textAlign: 'right', color: '#b9b6b1' }}>Epics in verse</span>
        </div>
      </div>

      <div style={{ background: 'var(--lime)', color: '#171717', padding: 'clamp(14px, 2vw, 24px) 0', position: 'relative' }}>
        <Marquee
          className="display"
          style={{ fontSize: 'clamp(34px, 6vw, 88px)', lineHeight: 1 }}
          items={NAMES}
          separator={(n) => <PixelDot color={SEP[n % SEP.length]} />}
          speed={42}
        />
      </div>
    </footer>
  )
}
