import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, useScroll, useSpring } from 'framer-motion'
import { poems } from '../data/poems'
import { Reveal } from '../components/ui/Reveal'
import { MetaTable } from '../components/ui/Bits'
import { Ring, Arc, Pixel, Crosshair, PlusMark, DotGrid } from '../components/ui/Shapes'
import { saveLastRead } from '../hooks/useLastRead'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import NotFound from './NotFound'

function Poem({ content }) {
  const sections = content.split('---SECTION_BREAK---')
  return sections.map((section, sIdx) => (
    <div key={sIdx}>
      {section.split('---STANZA_BREAK---').map((stanza, stIdx) => {
        const lines = stanza.trim().split('\n').filter((l) => l.trim())
        if (!lines.length) return null
        return (
          <div key={stIdx} className="stanza">
            {lines.map((line, lIdx) => <span key={lIdx} className="stanza-line">{line.trim()}</span>)}
          </div>
        )
      })}
      {sIdx < sections.length - 1 && (
        <div aria-hidden style={{ display: 'flex', justifyContent: 'center', gap: 10, margin: '3.2em 0' }}>
          {['var(--violet)', 'var(--lime)', 'var(--orange)'].map((c) => <span key={c} style={{ width: 9, height: 9, background: c }} />)}
        </div>
      )}
    </div>
  ))
}

export default function PoemReader() {
  const { poemId } = useParams()
  const poem = poems.find((p) => p.id === parseInt(poemId, 10))
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const ready = poem?.status === 'complete'

  useDocumentTitle(poem ? `${poem.number}. ${poem.title} · The Verse Sanctum` : 'Poem not found · The Verse Sanctum')
  useEffect(() => { if (ready) saveLastRead(poem.id) }, [ready, poem])

  if (!poem) return <NotFound message="That poem isn’t in the sanctum." />

  const prev = poems.find((p) => p.id === poem.id - 1 && p.status === 'complete')
  const next = poems.find((p) => p.id === poem.id + 1 && p.status === 'complete')

  return (
    <>
      <motion.div
        aria-hidden
        style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, background: 'var(--violet)', transformOrigin: '0 50%', scaleX: progress, zIndex: 85 }}
      />

      {/* Header */}
      <header style={{ position: 'relative', overflow: 'hidden', textAlign: 'center', padding: 'clamp(140px, 18vw, 220px) 0 clamp(60px, 8vw, 100px)' }}>
        <Ring size="min(30vw, 320px)" thickness={0.28} color="var(--lime)" style={{ position: 'absolute', left: '-9vw', top: '-8vh' }} />
        <Arc size="min(26vw, 280px)" thickness={0.3} sweep={180} rotate={-180} color="var(--violet)" style={{ position: 'absolute', right: '-7vw', bottom: '-4vh' }} />
        <Pixel sprite="cross" cell={10} color="var(--orange)" style={{ position: 'absolute', right: '12vw', top: '22%' }} />
        <Crosshair size={28} style={{ position: 'absolute', left: '20vw', bottom: '22%' }} />
        <PlusMark size={20} style={{ position: 'absolute', right: '28vw', bottom: '16%' }} />
        <DotGrid cols={4} rows={3} gap={13} r={1.5} style={{ position: 'absolute', left: '8vw', top: '46%', color: 'var(--ink)', opacity: 0.6 }} />

        <div className="wrap" style={{ position: 'relative', maxWidth: 900 }}>
          <Reveal stagger={0.08}>
            <div className="mono">Canto {poem.number} · Part {poem.part}</div>
            <h1 className="h-hero" style={{ marginTop: 22, fontSize: 'clamp(40px, 5.6vw, 88px)' }}>{poem.title}</h1>
            {ready && poem.subtitle && <p className="lede" style={{ marginTop: 18 }}>{poem.subtitle}</p>}
            {ready && poem.fullSubtitle && <div className="mono-sm muted" style={{ marginTop: 16 }}>{poem.fullSubtitle}</div>}
          </Reveal>
        </div>
      </header>

      <article className="wrap" style={{ maxWidth: 760, paddingBottom: 'clamp(80px, 10vw, 140px)' }}>
        {ready ? (
          <>
            <div style={{ borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)', padding: '22px 0', marginBottom: 'clamp(40px, 6vw, 70px)' }}>
              <MetaTable rows={[['Stanzas', String(poem.stanzaCount || '—')], ['Form', 'Ottava rima'], ['Part', poem.part]]} />
            </div>
            {poem.summary && <p className="muted" style={{ fontSize: 17, lineHeight: 1.6, marginBottom: 'clamp(40px, 6vw, 64px)' }}>{poem.summary}</p>}
            <div className="verse"><Poem content={poem.content} /></div>

            <div style={{ textAlign: 'center', marginTop: 80, paddingTop: 50, borderTop: '1px solid var(--line)' }}>
              <Pixel sprite="diya" cell={9} color="var(--orange)" hop style={{ margin: '0 auto' }} />
              <div className="mono" style={{ marginTop: 18 }}>Canto complete</div>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0 20px' }}>
            <p className="lede">This canto is still being written.</p>
            <p className="muted" style={{ marginTop: 14 }}>It will appear here when it is ready.</p>
            <Link to="/mahabharata/poems" className="btn" style={{ marginTop: 32 }}><span>Back to all poems</span><span aria-hidden>↗</span></Link>
          </div>
        )}
      </article>

      {/* Previous / next */}
      {ready && (
        <nav aria-label="More cantos" style={{ borderTop: '1px solid var(--line)', padding: 'clamp(40px, 6vw, 80px) 0 clamp(90px, 10vw, 130px)' }}>
          <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: 16 }}>
            {prev ? (
              <Link to={`/mahabharata/poem/${prev.id}`} className="np-block">
                <div className="mono-sm muted">← Previous · {prev.number}</div>
                <div style={{ marginTop: 18, fontSize: 'clamp(22px, 2.2vw, 32px)', fontWeight: 500, letterSpacing: '-0.025em' }}>{prev.title}</div>
              </Link>
            ) : (
              <Link to="/mahabharata" className="np-block">
                <div className="mono-sm muted">← The epic</div>
                <div style={{ marginTop: 18, fontSize: 'clamp(22px, 2.2vw, 32px)', fontWeight: 500, letterSpacing: '-0.025em' }}>The Mahābhārata</div>
              </Link>
            )}
            {next ? (
              <Link to={`/mahabharata/poem/${next.id}`} className="np-block" style={{ textAlign: 'right' }}>
                <div className="mono-sm muted">Next · {next.number} →</div>
                <div style={{ marginTop: 18, fontSize: 'clamp(22px, 2.2vw, 32px)', fontWeight: 500, letterSpacing: '-0.025em' }}>{next.title}</div>
              </Link>
            ) : (
              <Link to="/mahabharata/poems" className="np-block" style={{ textAlign: 'right' }}>
                <div className="mono-sm muted">All poems →</div>
                <div style={{ marginTop: 18, fontSize: 'clamp(22px, 2.2vw, 32px)', fontWeight: 500, letterSpacing: '-0.025em' }}>More cantos are on the way</div>
              </Link>
            )}
          </div>
        </nav>
      )}
    </>
  )
}
