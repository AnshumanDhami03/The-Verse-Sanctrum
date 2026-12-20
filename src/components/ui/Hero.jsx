import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'
import { Ring, Arc, Pixel, Crosshair, PlusMark, DotGrid, DottedCircle, LineCircle } from './Shapes'
import DotField from './DotField'

/* Shape layouts. Each item: [component, props, position style, depth]. */
const LAYOUTS = {
  home: [
    [LineCircle, { size: 'max(80vw, 900px)' }, { left: 'max(-62vw, -700px)', top: '-60vh' }, 0.15],
    [Pixel, { sprite: 'cross', cell: 'clamp', scatter: true }, { left: '5vw', top: '12vh' }, 0.6],
    [Pixel, { sprite: 'steps', cell: 7, color: 'var(--ink)', scatter: true }, { left: '16vw', bottom: '34vh' }, 0.9],
    [Ring, { size: 'min(46vw, 520px)', thickness: 0.27, color: 'var(--lime)' }, { right: '-9vw', top: '-24vh' }, 0.25],
    [Arc, { size: 'min(36vw, 400px)', thickness: 0.27, sweep: 200, rotate: -95, color: 'var(--orange)' }, { left: '-13vw', bottom: '-20vh' }, 0.35],
    [Ring, { size: 'min(28vw, 320px)', thickness: 0.3, color: 'var(--violet)', dotted: true }, { right: '-3vw', bottom: '-16vh' }, 0.45],
    [Crosshair, { size: 30 }, { left: '24vw', top: '13vh' }, 1],
    [PlusMark, { size: 22 }, { left: '41vw', top: '24vh' }, 1.2],
    [PlusMark, { size: 20 }, { right: '30vw', bottom: '14vh' }, 1.1],
    [DotGrid, { cols: 3, rows: 4, gap: 14, r: 1.7 }, { left: '4vw', top: '42vh' }, 0.8],
    [DottedCircle, { size: 'min(22vw, 240px)', count: 54 }, { right: '9vw', bottom: '14vh' }, 0.7],
  ],
  epic: [
    [LineCircle, { size: 'max(80vw, 900px)' }, { right: 'max(-60vw, -680px)', top: '-55vh' }, 0.15],
    [Pixel, { sprite: 'chakra', cell: 'clamp', color: 'var(--violet)', scatter: true }, { right: '8vw', top: '14vh' }, 0.6],
    [Ring, { size: 'min(40vw, 460px)', thickness: 0.3, color: 'var(--violet)', dotted: true }, { left: '-12vw', top: '-18vh' }, 0.3],
    [Arc, { size: 'min(44vw, 500px)', thickness: 0.24, sweep: 170, rotate: 180, color: 'var(--lime)' }, { right: '-12vw', bottom: '-26vh' }, 0.25],
    [Pixel, { sprite: 'steps', cell: 10, color: 'var(--orange)', scatter: true }, { left: '9vw', bottom: '18vh' }, 0.8],
    [Crosshair, { size: 30 }, { right: '30vw', top: '16vh' }, 1],
    [PlusMark, { size: 22 }, { left: '30vw', bottom: '20vh' }, 1.2],
    [DotGrid, { cols: 5, rows: 3, gap: 14, r: 1.7 }, { right: '6vw', top: '48vh' }, 0.8],
    [DottedCircle, { size: 'min(20vw, 220px)', count: 50 }, { left: '6vw', top: '30vh' }, 0.7],
  ],
}

/**
 * Full-height hero with drifting geometric shapes, a halftone dot field, a
 * mono kicker, a headline, and a call to action. Shapes react softly to the
 * pointer and drift apart as you scroll away.
 */
export default function Hero({ layout = 'home', kicker, headline, children, scrollLabel = 'Scroll' }) {
  const ref = useRef(null)

  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    if (prefersReducedMotion()) return

    gsap.from(q('[data-shape]'), { scale: 0, opacity: 0, duration: 1.1, ease: 'back.out(1.5)', stagger: 0.05, delay: 0.1 })
    gsap.from(q('[data-hero-copy] > *'), { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, delay: 0.25 })

    // Scroll: shapes drift outward and copy lifts away.
    q('[data-shape]').forEach((el) => {
      const d = parseFloat(el.dataset.depth || '0.5')
      gsap.to(el, {
        y: () => -window.innerHeight * 0.35 * d, rotate: 25 * d * (Math.random() > 0.5 ? 1 : -1), ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    })
    gsap.to(q('[data-hero-copy]'), {
      yPercent: -30, opacity: 0, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
    })

    // Pointer parallax on an inner wrapper so it doesn't fight the scroll tween.
    const movers = q('[data-mover]').map((el) => ({
      d: parseFloat(el.dataset.depth || '0.5'),
      x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' }),
    }))
    const onMove = (e) => {
      const nx = e.clientX / window.innerWidth - 0.5
      const ny = e.clientY / window.innerHeight - 0.5
      movers.forEach((m) => { m.x(nx * 40 * m.d); m.y(ny * 30 * m.d) })
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, { scope: ref })

  const shapes = LAYOUTS[layout] || LAYOUTS.home
  return (
    <section ref={ref} style={{ position: 'relative', minHeight: '100svh', overflow: 'hidden', display: 'grid', placeItems: 'center' }}>
      {/* Dot ribbons */}
      <div style={{ position: 'absolute', right: '-6vw', top: '-6vh', width: '72vw', height: '52vh' }}>
        <DotField width={0.36} amp={0.16} tilt={0.42} offset={0.5} freq={0.8} twist={1.1} start={0.05} end={1.08} />
      </div>
      <div style={{ position: 'absolute', left: '-8vw', bottom: '-12vh', width: '84vw', height: '60vh' }}>
        <DotField width={0.34} amp={0.2} tilt={-0.38} offset={0.55} freq={0.9} twist={1.4} speed={0.18} start={-0.08} end={0.95} />
      </div>
      <div style={{ position: 'absolute', right: '-4vw', bottom: '-8vh', width: '34vw', height: '40vh' }}>
        <DotField cols={80} rows={14} width={0.3} amp={0.18} tilt={0.9} offset={0.6} freq={0.6} twist={0.9} speed={0.26} start={0.1} end={1.1} />
      </div>

      {shapes.map(([C, props, pos, depth], i) => (
        <div key={i} data-shape data-depth={depth} style={{ position: 'absolute', ...pos, color: 'var(--ink)' }}>
          <div data-mover data-depth={depth}>
            <C {...props} cell={props.cell === 'clamp' ? (typeof window !== 'undefined' && window.innerWidth < 700 ? 11 : 18) : props.cell} />
          </div>
        </div>
      ))}

      <div data-hero-copy style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '120px var(--edge) 110px', maxWidth: 1100 }}>
        {kicker && <div className="mono" style={{ lineHeight: 1.6 }}>{kicker}</div>}
        <div style={{ marginTop: 26 }}>{headline}</div>
        {children && <div style={{ marginTop: 40 }}>{children}</div>}
      </div>

      <div className="mono-sm" style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', zIndex: 2 }}>
        {scrollLabel}
      </div>
    </section>
  )
}
