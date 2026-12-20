import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/motion'

/**
 * A small label that follows the pointer over anything marked with
 * data-cursor="Label", like "• Read the epic". Fine pointers only.
 */
export default function CursorLabel() {
  const ref = useRef(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    const el = ref.current
    const xTo = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3' })
    let current = ''
    const onMove = (e) => {
      xTo(e.clientX + 14)
      yTo(e.clientY + 14)
      const target = e.target instanceof Element ? e.target.closest('[data-cursor]') : null
      const next = target ? target.getAttribute('data-cursor') : ''
      if (next !== current) {
        current = next
        setLabel(next)
      }
    }
    const onLeave = () => { current = ''; setLabel('') }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden
      className="mono-sm"
      style={{
        position: 'fixed', left: 0, top: 0, zIndex: 95, pointerEvents: 'none',
        display: 'flex', alignItems: 'center', gap: 10,
        opacity: label ? 1 : 0, transform: 'translate(-100px, -100px)',
        transition: 'opacity .25s var(--ease)',
      }}
    >
      <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--violet)', transform: `scale(${label ? 1 : 0})`, transition: 'transform .35s var(--ease)' }} />
      <span style={{ background: 'var(--chip)', color: 'var(--ink)', padding: '5px 8px', backdropFilter: 'blur(8px)' }}>{label}</span>
    </div>
  )
}
