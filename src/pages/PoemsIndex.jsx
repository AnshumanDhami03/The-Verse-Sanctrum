import { useMemo, useState } from 'react'
import { Link, useSearchParams, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { poems } from '../data/poems'
import { Reveal } from '../components/ui/Reveal'
import { Ring, Pixel, Crosshair, PlusMark, Arc } from '../components/ui/Shapes'
import DotField from '../components/ui/DotField'
import Footer from '../components/chrome/Footer'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const PARTS_LIST = ['all', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
const CARD_COLORS = [
  ['var(--lime)', '#171717'],
  ['var(--violet)', '#f2f1ed'],
  ['var(--orange)', '#171717'],
  ['#1b1b1b', '#f2f1ed'],
]

export default function PoemsIndex() {
  useDocumentTitle('Poems · The Mahābhārata · The Verse Sanctum')
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedPart = searchParams.get('part') || 'all'
  const [search, setSearch] = useState('')
  const [view, setView] = useState('grid')
  const navigate = useNavigate()

  const setPart = (part) => {
    const p = new URLSearchParams(searchParams)
    if (part === 'all') p.delete('part')
    else p.set('part', part)
    setSearchParams(p, { replace: true })
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return poems.filter((p) => {
      const matchPart = selectedPart === 'all' || p.part === selectedPart
      const matchSearch = !q || p.title.toLowerCase().includes(q) || (p.subtitle || '').toLowerCase().includes(q) || p.number.toLowerCase() === q
      return matchPart && matchSearch
    })
  }, [selectedPart, search])

  const completeTotal = poems.filter((p) => p.status === 'complete').length
  const completeShown = filtered.filter((p) => p.status === 'complete').length
  const partCount = (part) => (part === 'all' ? poems.length : poems.filter((p) => p.part === part).length)

  return (
    <>
      {/* Header */}
      <header style={{ position: 'relative', overflow: 'hidden', padding: 'clamp(130px, 16vw, 210px) 0 clamp(50px, 6vw, 80px)' }}>
        <Ring size="min(34vw, 380px)" thickness={0.26} color="var(--lime)" style={{ position: 'absolute', right: '-8vw', top: '-12vh' }} />
        <Arc size="min(20vw, 220px)" thickness={0.3} sweep={180} rotate={-90} color="var(--violet)" style={{ position: 'absolute', right: '18vw', bottom: '-6vh' }} />
        <Pixel sprite="bow" cell={10} color="var(--orange)" hop style={{ position: 'absolute', right: '8vw', bottom: '18%' }} />
        <Crosshair size={30} style={{ position: 'absolute', right: '32vw', top: '20%' }} />
        <PlusMark size={20} style={{ position: 'absolute', left: '48vw', top: '30%' }} />
        <div style={{ position: 'absolute', left: '45vw', right: '-4vw', bottom: '-6%', height: '42%' }}>
          <DotField amp={0.16} twist={0.75} tilt={-0.18} offset={0.6} freq={1} />
        </div>

        <div className="wrap" style={{ position: 'relative' }}>
          <Reveal stagger={0.07}>
            <nav className="mono-sm muted" aria-label="Breadcrumb" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Link className="ulink" to="/">Verse Sanctum</Link><span>/</span>
              <Link className="ulink" to="/mahabharata">Mahābhārata</Link><span>/</span>
              <span style={{ color: 'var(--ink)' }}>Poems</span>
            </nav>
            <h1 className="h-hero" style={{ marginTop: 26 }}>Poems</h1>
            <p style={{ marginTop: 24, maxWidth: 600, fontSize: 18, lineHeight: 1.6 }}>
              Forty poems retelling the complete Mahābhārata in ottava rima, the eight-line stanza of Ariosto and Tasso.
              {' '}{completeTotal} are written. {40 - completeTotal} wait their turn.
            </p>
          </Reveal>
        </div>
      </header>

      {/* Controls */}
      <div style={{ position: 'sticky', top: 62, zIndex: 40, background: 'var(--paper)', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap', padding: '14px var(--edge)' }}>
          <div role="group" aria-label="Filter by part" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PARTS_LIST.map((p) => (
              <button key={p} type="button" className="pill" aria-pressed={selectedPart === p} onClick={() => setPart(p)}>
                {p === 'all' ? 'All' : `Part ${p}`} <span style={{ opacity: 0.55, marginLeft: 4 }}>{partCount(p)}</span>
              </button>
            ))}
          </div>
          <div style={{ flex: 1 }} />
          <label className="sr-only" htmlFor="poem-search">Search poems</label>
          <input id="poem-search" className="search" type="search" placeholder="Search poems" value={search} onChange={(e) => setSearch(e.target.value)} />
          <div role="group" aria-label="View" style={{ display: 'flex', gap: 6 }}>
            {['grid', 'list'].map((v) => (
              <button key={v} type="button" className="pill" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <section className="wrap" style={{ padding: 'clamp(36px, 5vw, 64px) var(--edge) clamp(100px, 12vw, 160px)', minHeight: '70vh' }}>
        <div className="mono-sm muted" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 28 }} aria-live="polite">
          <span>Showing {filtered.length} poems</span>
          <span>{completeShown} written</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${view}-${selectedPart}-${search}`}
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {filtered.length === 0 && (
              <p className="lede" style={{ padding: '60px 0' }}>No poems match “{search}”.</p>
            )}

            {view === 'grid' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 260px), 1fr))', gap: 'clamp(18px, 2vw, 28px)', rowGap: 'clamp(36px, 4vw, 56px)' }}>
                {filtered.map((poem) => {
                  const ready = poem.status === 'complete'
                  const [bg, fg] = CARD_COLORS[(poem.id - 1) % CARD_COLORS.length]
                  const Card = ready ? Link : 'div'
                  return (
                    <Card
                      key={poem.id}
                      {...(ready ? { to: `/mahabharata/poem/${poem.id}` } : { 'aria-disabled': true })}
                      className={`poem-card ${ready ? '' : 'poem-card--soon'}`}
                      data-cursor={ready ? 'Read' : 'Coming soon'}
                    >
                      <div className="poem-card__art" style={ready ? { background: bg, color: fg } : undefined}>
                        <span className="mono-sm" style={{ position: 'absolute', left: 14, top: 12 }}>Part {poem.part}</span>
                        <span className="mono-sm" style={{ position: 'absolute', right: 14, top: 12 }}>{ready ? `${poem.stanzaCount} st.` : 'Soon'}</span>
                        <span className="poem-card__num">{poem.number}</span>
                      </div>
                      <div style={{ marginTop: 16 }}>
                        <div style={{ fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{poem.title}</div>
                        <div className="muted" style={{ marginTop: 6, fontSize: 15, lineHeight: 1.45 }}>{ready ? poem.subtitle : 'Still being written'}</div>
                        <div className="mono-sm" style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span aria-hidden style={{ width: 8, height: 8, background: ready ? 'var(--orange)' : 'var(--line)', display: 'inline-block' }} />
                          {ready ? <>Read <span aria-hidden>↗</span></> : 'Coming soon'}
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            ) : (
              <table className="poem-table">
                <thead className="mono-sm">
                  <tr><th>No.</th><th>Title</th><th className="hide-sm">Part</th><th className="hide-sm">Stanzas</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {filtered.map((poem) => {
                    const ready = poem.status === 'complete'
                    const go = () => navigate(`/mahabharata/poem/${poem.id}`)
                    return (
                      <tr key={poem.id} className={ready ? 'is-link' : ''} onClick={ready ? go : undefined}>
                        <td className="mono-sm">{poem.number}</td>
                        <td style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.015em' }}>
                          {ready ? <Link to={`/mahabharata/poem/${poem.id}`}>{poem.title}</Link> : <span className="muted">{poem.title}</span>}
                        </td>
                        <td className="mono-sm hide-sm">{poem.part}</td>
                        <td className="mono-sm hide-sm">{ready ? poem.stanzaCount : '—'}</td>
                        <td className="mono-sm">{ready ? <>Read <span aria-hidden>↗</span></> : <span className="muted">Soon</span>}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </motion.div>
        </AnimatePresence>
      </section>

      <Footer />
    </>
  )
}
