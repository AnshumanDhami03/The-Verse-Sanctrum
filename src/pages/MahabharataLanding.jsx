import { Link } from 'react-router-dom'
import { poems } from '../data/poems'
import Hero from '../components/ui/Hero'
import { Reveal, RevealText, Parallax } from '../components/ui/Reveal'
import WorkBlock from '../components/ui/WorkBlock'
import ArtPanel from '../components/ui/ArtPanel'
import { Ring, Pixel, Crosshair, PlusMark, DotGrid } from '../components/ui/Shapes'
import DotField from '../components/ui/DotField'
import Footer from '../components/chrome/Footer'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const PARTS = [
  { num: 'I', title: 'The Foundations', desc: 'Origins, ancestry, and the seeds of the great conflict that will cleave the house of Bharata in two.', poems: '1–8' },
  { num: 'II', title: 'The Birth of Rivals', desc: 'Dhṛtarāṣṭra, Pāṇḍu, and the two broods of princes whose rivalry will consume an age.', poems: '9–14' },
  { num: 'III', title: 'Education & Exile', desc: 'Training at the feet of Droṇa, the lacquer-house, the early flights into the forest.', poems: '15–20' },
  { num: 'IV', title: 'Marriage, Glory, Downfall', desc: 'The winning of Draupadī, the city of Indraprastha, the fateful cast of the dice.', poems: '21–26' },
  { num: 'V', title: 'The Years of Exile', desc: 'Thirteen years in the forest, the teachings received, the incognito year at Virāṭa’s court.', poems: '27–30' },
  { num: 'VI', title: 'The Great War', desc: 'Preparations, the Gītā on the field, the eighteen-day conflagration of Kurukṣetra.', poems: '31–37' },
  { num: 'VII', title: 'Aftermath & Ascension', desc: 'The mourning of mothers, the lament of widows, the last long walk toward heaven.', poems: '38–40' },
]
const FILLS = [['var(--lime)', '#171717'], ['var(--violet)', '#f2f1ed'], ['var(--orange)', '#171717']]

function partStatus(num) {
  const inPart = poems.filter((p) => p.part === num)
  const done = inPart.filter((p) => p.status === 'complete').length
  if (done === 0) return 'Awaited'
  if (done === inPart.length) return 'Complete'
  return `${done} of ${inPart.length} written`
}

export default function MahabharataLanding() {
  useDocumentTitle('The Mahābhārata · The Verse Sanctum')
  const complete = poems.filter((p) => p.status === 'complete').length
  const first = poems.find((p) => p.id === 1)
  const firstStanza = first?.content?.split('---STANZA_BREAK---')[0]?.trim()

  return (
    <>
      <Hero
        layout="epic"
        kicker={<>Volume I<br />An epic in verse</>}
        scrollLabel="Explore"
        headline={<h1 className="h-hero">The Mahābhārata</h1>}
      >
        <p style={{ maxWidth: 560, margin: '0 auto', fontSize: 18, lineHeight: 1.6 }}>
          Forty poems spanning the complete saga of the Bharata dynasty, from cosmic origins to divine ascension.
        </p>
        <dl className="mono-sm" style={{ display: 'flex', justifyContent: 'center', gap: 'clamp(24px, 5vw, 56px)', margin: '34px 0 38px' }}>
          {[['Poems', 40], ['Parts', 'VII'], ['Written', complete]].map(([k, v]) => (
            <div key={k}>
              <dt className="muted">{k}</dt>
              <dd style={{ fontSize: 26, fontFamily: 'var(--sans)', letterSpacing: '-0.02em', marginTop: 4 }}>{v}</dd>
            </div>
          ))}
        </dl>
        <Link to="/mahabharata/poems" className="btn"><span>Begin reading</span><span aria-hidden>↗</span></Link>
      </Hero>

      {/* Invocation */}
      <section className="section" style={{ textAlign: 'center', overflow: 'hidden' }}>
        <Parallax speed={0.4} style={{ position: 'absolute', left: '-8vw', top: '10%' }}>
          <Ring size="min(30vw, 340px)" thickness={0.26} color="var(--orange)" />
        </Parallax>
        <Pixel sprite="diya" cell={12} color="var(--violet)" hop style={{ position: 'absolute', right: '8vw', top: '12%' }} />
        <Crosshair size={46} style={{ position: 'absolute', right: '20vw', bottom: '18%' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: '-14%', height: '58%' }}>
          <DotField amp={0.15} twist={0.75} tilt={0.12} offset={0.55} freq={1} />
        </div>
        <div className="wrap" style={{ position: 'relative', maxWidth: 1000 }}>
          <Reveal><div className="mono">I · Invocation</div></Reveal>
          <RevealText
            as="blockquote"
            className="statement"
            style={{ marginTop: 26 }}
            text={'“What is found here may be found elsewhere. What is not here exists not anywhere.”'}
          />
          <Reveal className="mono-sm muted" style={{ marginTop: 26, textTransform: 'none' }}>
            yad ihāsti tad anyatra · yan nehāsti na kutracit
          </Reveal>
        </div>
      </section>

      {/* Parts */}
      <section id="parts" style={{ position: 'relative', paddingBottom: 'clamp(60px, 8vw, 120px)' }}>
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap', marginBottom: 'clamp(30px, 5vw, 60px)' }}>
          <Reveal>
            <div className="mono muted">II · Architecture</div>
            <h2 className="h-section" style={{ marginTop: 14 }}>The seven parts</h2>
          </Reveal>
          <Reveal className="mono-sm muted" style={{ maxWidth: 320 }}>
            Forty poems in seven movements, from the cosmic churning to the final ascent of the five brothers and their faithful hound.
          </Reveal>
        </div>
        <ol className="wrap" style={{ listStyle: 'none' }}>
          {PARTS.map((p, i) => (
            <Reveal as="li" key={p.num} y={24}>
              <Link to={`/mahabharata/poems?part=${p.num}`} className="part-row" data-cursor={`Part ${p.num}`} style={{ '--fill': FILLS[i % FILLS.length][0], '--on': FILLS[i % FILLS.length][1] }}>
                <span className="mono part-row__num">Part {p.num}</span>
                <span className="part-row__title">{p.title}</span>
                <span className="part-row__desc">{p.desc}</span>
                <span className="mono-sm part-row__meta">Poems {p.poems}<br /><span className="muted">{partStatus(p.num)}</span></span>
                <span className="part-row__arrow" aria-hidden>↗</span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Featured reading */}
      <section style={{ position: 'relative', overflow: 'hidden' }}>
        <DotGrid cols={6} rows={4} gap={14} r={1.6} style={{ position: 'absolute', right: 'var(--edge)', top: 30, color: 'var(--ink)', opacity: 0.6 }} />
        <PlusMark size={22} style={{ position: 'absolute', left: '46vw', top: 60 }} />
        <WorkBlock
          flip
          description={'Canto I opens the tale: Vyāsa composes the epic, Gaṇeśa becomes his scribe, and the story begins its long passage through the mouths of storytellers.'}
          title="Of Ink Divine and Words Eternal"
          category="III · Featured reading"
          tags="Canto I · The Sacred Telling"
          meta={[
            ['Canto', 'I'],
            ['Stanzas', String(first?.stanzaCount || '—')],
            ['Part', 'I · The Foundations'],
          ]}
          to="/mahabharata/poem/1"
          cta="Read Canto I"
          cursor="Read Canto I"
          ball="var(--violet)"
          seed={4}
          art={<ArtPanel variant="canto" stanza={firstStanza} />}
        />
      </section>

      <Footer
        title="The tale is long. Begin at the beginning."
        text={`${complete} of 40 cantos are written so far, with more on the way. Start with the sacred telling and follow the thread.`}
        cta={{ to: '/mahabharata/poem/1', label: 'Read Canto I' }}
      />
    </>
  )
}
