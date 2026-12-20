import { Link } from 'react-router-dom'
import { poems } from '../data/poems'
import Hero from '../components/ui/Hero'
import { TypeHeadline } from '../components/ui/Bits'
import { Reveal, RevealText, Parallax } from '../components/ui/Reveal'
import WorkBlock from '../components/ui/WorkBlock'
import ArtPanel from '../components/ui/ArtPanel'
import { Ring, Arc, Pixel, Crosshair, DottedCircle, PlusMark } from '../components/ui/Shapes'
import DotField from '../components/ui/DotField'
import Footer from '../components/chrome/Footer'
import { useLenis, scrollToTarget } from '../hooks/useSmoothScroll'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function Home() {
  useDocumentTitle('The Verse Sanctum · Epics in Verse')
  const lenis = useLenis()
  const complete = poems.filter((p) => p.status === 'complete').length

  return (
    <>
      <Hero
        layout="home"
        kicker={<>Epics in verse<br />& ottava rima</>}
        headline={
          <TypeHeadline
            className="h-hero"
            label="The Verse Sanctum"
            lines={['Scroll to begin ↓', 'The Verse Sanctum', 'Epics, retold in verse.']}
          />
        }
      >
        <button type="button" className="btn" onClick={() => scrollToTarget(lenis, '#library', { offset: -40 })}>
          Enter the library
        </button>
      </Hero>

      {/* About */}
      <section className="section" style={{ textAlign: 'center', overflow: 'hidden' }}>
        <Parallax speed={0.5} style={{ position: 'absolute', right: '-4vw', top: '6%' }}>
          <Ring size="min(26vw, 300px)" thickness={0.32} color="var(--violet)" dotted />
        </Parallax>
        <Parallax speed={0.3} style={{ position: 'absolute', left: '-6vw', top: 0 }}>
          <Arc size="min(22vw, 260px)" thickness={0.3} sweep={120} rotate={20} color="var(--orange)" />
        </Parallax>
        <Crosshair size={64} style={{ position: 'absolute', right: '17vw', top: '52%', opacity: 0.8 }} />
        <Pixel sprite="steps" cell={13} color="var(--lime)" hop style={{ position: 'absolute', right: '4vw', bottom: '8%' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '-16%', height: '62%' }}>
          <DotField amp={0.16} twist={0.75} tilt={-0.08} offset={0.55} freq={1.3} />
        </div>

        <div className="wrap" style={{ position: 'relative', maxWidth: 1000 }}>
          <Reveal><div className="mono">About the sanctum</div></Reveal>
          <RevealText
            className="statement"
            style={{ marginTop: 26 }}
            text={'A sanctum for long poems. Ancient epics, retold in ottava rima, one eight-line stanza at a time.'}
          />
        </div>
      </section>

      {/* Library */}
      <section id="library" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap' }}>
          <Reveal>
            <div className="mono muted">The library</div>
            <h2 className="h-section" style={{ marginTop: 14 }}>Three volumes.<br />One under the pen.</h2>
          </Reveal>
          <Reveal className="mono-sm muted" style={{ maxWidth: 300 }}>
            Eight-line stanzas in iambic pentameter, rhyming ab ab ab cc.
          </Reveal>
        </div>

        <WorkBlock
          description={'Forty poems spanning the whole saga of the Bharata dynasty, from the cosmic churning to the final ascent.'}
          title="The Mahābhārata"
          category="Volume I"
          tags={`In progress · ${complete} of 40 written`}
          meta={[
            ['Form', 'Ottava rima'],
            ['Parts', 'Seven'],
            ['Progress', `${Math.round((complete / 40) * 100)}%`],
          ]}
          to="/mahabharata"
          cta="Enter the tale"
          cursor="Enter the tale"
          art={<ArtPanel variant="mahabharata" />}
        />

        <WorkBlock
          flip
          description={'The exile, the abduction, the bridge of stones, the bowed ocean, the return. A tale awaiting its first stanza.'}
          title="The Rāmāyaṇa"
          category="Volume II"
          tags="Awaited · not yet begun"
          meta={[['Form', 'Ottava rima'], ['Status', 'Awaited']]}
          cursor="Awaited"
          ball="var(--violet)"
          seed={2}
          art={<ArtPanel variant="ramayana" />}
        />

        <WorkBlock
          description={'The third volume is not yet spoken for. Perhaps the Bhāgavata, perhaps the Kumārasambhava, perhaps something farther still.'}
          title="An epic yet to choose"
          category="Volume III"
          tags="Open · to be decided"
          meta={[['Form', 'Ottava rima'], ['Status', 'Unchosen']]}
          cursor="Yet to choose"
          ball="var(--orange)"
          seed={3}
          art={<ArtPanel variant="unknown" />}
        />

        <div className="wrap" style={{ paddingBottom: 'clamp(40px, 6vw, 90px)' }}>
          <Reveal>
            <Link to="/mahabharata/poems" className="all-card" data-cursor="All poems">
              <span>Read all poems <span aria-hidden>↗</span></span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Vow */}
      <section className="section" style={{ textAlign: 'center', overflow: 'hidden' }}>
        <Pixel sprite="cross" cell={12} color="var(--ink)" style={{ position: 'absolute', left: '6vw', top: '6%' }} />
        <DottedCircle size="min(28vw, 300px)" count={46} style={{ position: 'absolute', left: '-6vw', top: '30%', color: 'var(--ink)' }} />
        <Parallax speed={0.4} style={{ position: 'absolute', right: '-10vw', top: '14%' }}>
          <Arc size="min(40vw, 420px)" thickness={0.3} sweep={190} rotate={95} color="var(--violet)" />
        </Parallax>
        <PlusMark size={22} style={{ position: 'absolute', left: '42vw', bottom: '14%' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '-12%', height: '60%' }}>
          <DotField amp={0.14} twist={0.75} tilt={0.18} offset={0.6} freq={0.8} speed={0.18} />
        </div>

        <div className="wrap" style={{ position: 'relative', maxWidth: 1000 }}>
          <Reveal stagger={0.1}>
            <div className="mono">The vow of the epic</div>
            <h2 className="h-section" style={{ marginTop: 22 }}>
              What is found here may be found elsewhere. What is not here exists nowhere.
            </h2>
            <p style={{ marginTop: 24, fontSize: 18, lineHeight: 1.6, maxWidth: 620, marginInline: 'auto' }}>
              The Mahābhārata&apos;s own claim about itself, and the reason to tell it again, in full, in verse.
            </p>
            <div className="mono-sm muted" style={{ marginTop: 18, textTransform: 'none' }}>yad ihāsti tad anyatra · yan nehāsti na kutracit</div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  )
}
