import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../../lib/motion'

/** Fades and lifts its children in once they scroll into view. */
export function Reveal({ as: Tag = 'div', children, y = 40, delay = 0, stagger = 0, className = '', style, ...rest }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const targets = stagger ? ref.current.children : ref.current
    gsap.from(targets, {
      y, opacity: 0, duration: 1.1, ease: 'expo.out', delay, stagger,
      scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
    })
  }, { scope: ref })
  return <Tag ref={ref} className={className} style={style} {...rest}>{children}</Tag>
}

/**
 * Text whose words brighten from faint to full as it scrolls through the
 * viewport. Pass a plain string; `accent` words (exact match) get a colour.
 */
export function RevealText({ as: Tag = 'p', text, className = '', style, accent = {} }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    const words = ref.current.querySelectorAll('.rw')
    gsap.fromTo(words, { opacity: 0.16 }, {
      opacity: 1, ease: 'none', stagger: 0.08,
      scrollTrigger: { trigger: ref.current, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 },
    })
  }, { scope: ref, dependencies: [text] })

  const lines = text.split('\n')
  return (
    <Tag ref={ref} className={className} style={style}>
      {lines.map((line, li) => (
        <span key={li}>
          {line.split(' ').map((word, wi) => (
            <span key={wi} className="rw" style={accent[word.replace(/[.,;:!?"]/g, '')] ? { color: accent[word.replace(/[.,;:!?"]/g, '')] } : undefined}>
              {word}{wi < line.split(' ').length - 1 ? ' ' : ''}
            </span>
          ))}
          {li < lines.length - 1 && <br />}
        </span>
      ))}
    </Tag>
  )
}

/** Moves its child on scroll at a different speed (parallax). */
export function Parallax({ speed = 0.2, children, className = '', style }) {
  const ref = useRef(null)
  useGSAP(() => {
    if (prefersReducedMotion()) return
    gsap.fromTo(ref.current, { yPercent: speed * -50 }, {
      yPercent: speed * 50, ease: 'none',
      scrollTrigger: { trigger: ref.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  }, { scope: ref })
  return <div ref={ref} className={className} style={style}>{children}</div>
}
