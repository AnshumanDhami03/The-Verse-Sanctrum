import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/motion'
import { Ring, Arc, Pixel, Crosshair, PlusMark, DotGrid } from '../ui/Shapes'

/** First-visit opener: shapes pop in, the line rises, then the panel wipes up. */
export default function Opener({ onDone }) {
  const ref = useRef(null)

  useGSAP(() => {
    const q = gsap.utils.selector(ref)
    const tl = gsap.timeline({ onComplete: onDone })
    tl.from(q('[data-shape]'), { scale: 0, rotate: -40, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.06 })
      .from(q('[data-word]'), { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.07 }, 0.15)
      .to(q('[data-word]'), { yPercent: -110, duration: 0.5, ease: 'expo.in', stagger: 0.04 }, '+=0.45')
      .to(ref.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.15')

    const skip = () => tl.progress(1)
    ref.current.addEventListener('click', skip)
  }, { scope: ref })

  const words = ['Opening', 'the', 'sanctum']
  return (
    <div
      ref={ref}
      role="status" aria-label="Loading The Verse Sanctum"
      style={{ position: 'fixed', inset: 0, zIndex: 200, background: '#1b1b1b', color: '#f2f1ed', overflow: 'hidden', cursor: 'pointer' }}
    >
      <div data-shape style={{ position: 'absolute', right: '-8vmin', top: '-18vmin' }}><Ring size="52vmin" thickness={0.24} color="var(--lime)" /></div>
      <div data-shape style={{ position: 'absolute', right: '-6vmin', bottom: '-20vmin' }}><Ring size="46vmin" thickness={0.3} color="var(--violet)" /></div>
      <div data-shape style={{ position: 'absolute', left: '-14vmin', bottom: '-22vmin' }}><Arc size="50vmin" thickness={0.24} sweep={190} rotate={-100} color="var(--orange)" /></div>
      <div data-shape style={{ position: 'absolute', left: '11vw', top: '14vh' }}><Pixel sprite="cross" cell={16} color="var(--violet)" /></div>
      <div data-shape style={{ position: 'absolute', right: '18vw', bottom: '22vh' }}><Pixel sprite="steps" cell={9} color="var(--lime)" /></div>
      <div data-shape style={{ position: 'absolute', left: '5vw', top: '38vh' }}><DotGrid cols={4} rows={5} gap={13} r={1.6} /></div>
      <div data-shape style={{ position: 'absolute', left: '34vw', top: '13vh', opacity: 0.8 }}><Crosshair size={28} /></div>
      <div data-shape style={{ position: 'absolute', left: '66vw', bottom: '14vh', opacity: 0.6 }}><PlusMark size={24} /></div>

      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', padding: '0 var(--edge)' }}>
        <div className="display" style={{ fontSize: 'clamp(34px, 6vw, 86px)', lineHeight: 1.02, textAlign: 'center' }}>
          {words.map((w) => (
            <span key={w} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', margin: '0 .14em' }}>
              <span data-word style={{ display: 'inline-block' }}>{w}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
