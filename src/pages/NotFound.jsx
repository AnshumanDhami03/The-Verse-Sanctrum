import { Link } from 'react-router-dom'
import { Ring, Arc, Pixel } from '../components/ui/Shapes'
import DotField from '../components/ui/DotField'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export default function NotFound({ message = 'This page wandered into the forest.' }) {
  useDocumentTitle('Not found · The Verse Sanctum')
  return (
    <section style={{ position: 'relative', minHeight: '100svh', display: 'grid', placeItems: 'center', overflow: 'hidden', textAlign: 'center' }}>
      <Ring size="min(40vw, 440px)" thickness={0.26} color="var(--lime)" style={{ position: 'absolute', right: '-10vw', top: '-14vh' }} />
      <Arc size="min(34vw, 380px)" thickness={0.28} sweep={190} rotate={-100} color="var(--orange)" style={{ position: 'absolute', left: '-12vw', bottom: '-18vh' }} />
      <Pixel sprite="cross" cell={16} color="var(--violet)" hop style={{ position: 'absolute', left: '8vw', top: '16vh' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: '6vh', height: '30vh' }}><DotField /></div>
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="mono">Error 404</div>
        <h1 className="h-hero" style={{ marginTop: 22 }}>Lost in the forest</h1>
        <p style={{ marginTop: 18, fontSize: 18 }}>{message}</p>
        <Link to="/" className="btn" style={{ marginTop: 34 }}><span>Return home</span><span aria-hidden>↗</span></Link>
      </div>
    </section>
  )
}
