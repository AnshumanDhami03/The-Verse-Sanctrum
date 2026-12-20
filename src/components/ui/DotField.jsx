import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/motion'

/**
 * A halftone ribbon of dots that waves slowly and drifts with scroll.
 * Drawn on a 2D canvas; pauses when off-screen; static for reduced motion.
 */
export default function DotField({
  className = '',
  style,
  spacing = 15,
  maxR = 2.6,
  amp = 0.22,       // wave height, as a fraction of canvas height
  freq = 1.4,       // waves across the width
  band = 0.2,       // ribbon thickness, as a fraction of height
  tilt = -0.15,     // slope of the ribbon across the canvas
  offset = 0.5,     // vertical centre of the ribbon (0..1)
  speed = 0.25,
  scrollFactor = 0.0012,
  color,            // defaults to the theme ink
}) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduced = prefersReducedMotion()
    let w = 0, h = 0, dpr = 1
    let raf = 0
    let visible = true
    let fill = color || '#1b1b1b'

    const readColor = () => {
      if (!color) fill = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#1b1b1b'
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const isSmall = () => window.innerWidth < 700
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = fill
      const s = isSmall() ? spacing * 1.25 : spacing
      const phase = t * speed + window.scrollY * scrollFactor
      const bandPx = band * h
      for (let x = s / 2; x < w; x += s) {
        const nx = x / w
        const centre = h * (offset + tilt * (nx - 0.5)) + Math.sin(nx * Math.PI * 2 * freq + phase) * amp * h
        const thick = bandPx * (0.65 + 0.35 * Math.sin(nx * Math.PI * 2 * 0.7 - phase * 0.6))
        const y0 = Math.max(s / 2, centre - thick)
        const y1 = Math.min(h, centre + thick)
        for (let y = y0 - ((y0 - s / 2) % s); y < y1; y += s) {
          const d = Math.abs(y - centre) / thick
          if (d >= 1) continue
          const r = maxR * (1 - d) * (0.55 + 0.45 * Math.sin(nx * 9 + phase * 1.3) ** 2)
          if (r < 0.35) continue
          ctx.beginPath()
          ctx.arc(x, y, r, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const loop = (ms) => {
      if (visible) draw(ms / 1000)
      raf = requestAnimationFrame(loop)
    }

    readColor()
    resize()
    if (reduced) draw(0)
    else raf = requestAnimationFrame(loop)

    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(0) })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '100px' })
    io.observe(canvas)
    const mo = new MutationObserver(() => { readColor(); if (reduced) draw(0) })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
    }
  }, [spacing, maxR, amp, freq, band, tilt, offset, speed, scrollFactor, color])

  return <canvas ref={ref} className={className} style={{ width: '100%', height: '100%', ...style }} aria-hidden />
}
