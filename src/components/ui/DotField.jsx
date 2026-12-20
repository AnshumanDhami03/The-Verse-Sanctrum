import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../../lib/motion'


const VERT = `
attribute vec3 a_p; // u (0..1), v (-1..1), row index
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform float u_force, u_hole;
uniform float u_phase, u_width, u_amp, u_freq, u_twist, u_tilt, u_offset, u_maxR, u_start, u_end, u_rows, u_dpr;
varying float v_alpha;
varying float v_size;
const float TAU = 6.28318530718;
const float PI = 3.14159265359;
void main() {
  float u = a_p.x; float v = a_p.y; float j = a_p.z;
  float w = u_res.x; float h = u_res.y;
  float tiltPx = u_tilt * min(h, w * 0.6);
  float ampPx = u_amp * min(h, w * 0.6);
  float halfW = u_width * min(h, w * 0.45);
  float x0 = (u_start + (u_end - u_start) * u) * w;
  float yc = h * u_offset + tiltPx * (u - 0.5) + sin(u * TAU * u_freq + u_phase) * ampPx;
  float dy = tiltPx + cos(u * TAU * u_freq + u_phase) * ampPx * TAU * u_freq;
  float dx = (u_end - u_start) * w;
  float len = max(length(vec2(dx, dy)), 1.0);
  vec2 n = vec2(-dy, dx) / len;
  float a = u * PI * u_twist + u_phase * 0.7;
  float spread = cos(a);
  float facing = abs(sin(a + 0.6));
  float taper = sin(PI * clamp(u, 0.0, 1.0));
  vec2 pos = vec2(x0, yc) + n * (v * halfW * spread * taper);
  // Cursor: push dots outward so a round clearing opens under the pointer.
  vec2 dm = pos - u_mouse;
  float dist = length(dm);
  float fall = exp(-(dist * dist) / (3.0 * u_hole * u_hole));
  if (u_force > 0.0 && dist > 0.001) pos += dm / dist * u_hole * u_force * fall;
  float rowGap = (2.0 * halfW * abs(spread) * taper) / (u_rows - 1.0);
  float skip = rowGap < 1.6 ? ceil(1.6 / max(rowGap, 0.05)) : 1.0;
  float rCap = max(0.5, rowGap * skip * 0.42);
  float r = u_maxR * (0.35 + 0.65 * facing) * (1.0 - abs(v) * 0.35) * (0.4 + 0.6 * taper);
  float rr = min(r, rCap);
  if (mod(j, skip) > 0.5 || rr < 0.35) rr = 0.0;
  v_alpha = 0.25 + 0.75 * min(1.0, abs(spread) * 1.6) * (0.3 + 0.7 * taper);
  v_size = rr * 2.0 * u_dpr + 1.0;
  gl_PointSize = rr > 0.0 ? v_size : 0.0;
  gl_Position = vec4(pos / u_res * 2.0 - 1.0, 0.0, 1.0) * vec4(1.0, -1.0, 1.0, 1.0);
}`

const FRAG = `
precision mediump float;
uniform vec3 u_color;
varying float v_alpha;
varying float v_size;
void main() {
  float d = length(gl_PointCoord - 0.5) * v_size;
  float edge = 0.5 * v_size - 0.5;
  float a = v_alpha * clamp(edge - d + 0.5, 0.0, 1.0);
  if (a <= 0.0) discard;
  gl_FragColor = vec4(u_color * a, a);
}`

function toRGB(value) {
  const el = document.createElement('span')
  el.style.color = value
  el.style.display = 'none'
  document.body.appendChild(el)
  const m = getComputedStyle(el).color.match(/[\d.]+/g) || ['0', '0', '0']
  el.remove()
  return m.slice(0, 3).map((x) => Number(x) / 255)
}

function makeGL(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' })
  if (!gl) return null
  const sh = (type, src) => {
    const o = gl.createShader(type)
    gl.shaderSource(o, src)
    gl.compileShader(o)
    return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null
  }
  const vs = sh(gl.VERTEX_SHADER, VERT)
  const fs = sh(gl.FRAGMENT_SHADER, FRAG)
  if (!vs || !fs) return null
  const prog = gl.createProgram()
  gl.attachShader(prog, vs)
  gl.attachShader(prog, fs)
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const loc = {}
  ;['u_res', 'u_phase', 'u_width', 'u_amp', 'u_freq', 'u_twist', 'u_tilt', 'u_offset', 'u_maxR', 'u_start', 'u_end', 'u_rows', 'u_dpr', 'u_color', 'u_mouse', 'u_force', 'u_hole']
    .forEach((k) => { loc[k] = gl.getUniformLocation(prog, k) })
  const buf = gl.createBuffer()
  const aP = gl.getAttribLocation(prog, 'a_p')
  return { gl, loc, buf, aP, count: 0, key: '' }
}

/**
 * A twisting 3D ribbon of halftone dots, drawn on a 2D canvas.
 *
 * The ribbon follows a wavy centre line across the canvas. Across its width
 * it twists like a strip of paper, so the dot rows bunch up and spread out
 * and the dots grow where the surface faces the viewer. It drifts slowly and
 * reacts to scroll. Under a fine pointer the dots part around the cursor,
 * opening a round clearing. Pauses off-screen; static for reduced motion.
 */
export default function DotField({
  className = '',
  style,
  cols = 170,          // dots along the ribbon
  rows = 22,           // dots across the ribbon
  width = 0.42,        // ribbon half-width, as a fraction of canvas height
  amp = 0.22,          // centre-line wave height, fraction of height
  freq = 1.1,          // centre-line waves across the length
  twist = 1.3,         // twists along the length
  tilt = -0.2,         // overall slope of the ribbon
  offset = 0.5,        // vertical centre (0..1)
  maxR = 2.4,          // largest dot radius in px
  speed = 0.22,
  scrollFactor = 0.0011,
  start = -0.05,       // where the ribbon starts and ends horizontally (0..1)
  end = 1.05,
  color,               // defaults to the theme ink
}) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    const glx = makeGL(canvas)
    const ctx = glx ? null : canvas.getContext('2d')
    let rgb = [0, 0, 0]
    const reduced = prefersReducedMotion()
    let w = 0, h = 0
    let raf = 0
    let visible = true
    let fill = color || '#1b1b1b'
    // Pointer, in canvas pixels, eased toward the real position.
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const m = { x: -9999, y: -9999, tx: -9999, ty: -9999, f: 0, tf: 0 }
    const onPointer = (e) => {
      const r = canvas.getBoundingClientRect()
      const x = e.clientX - r.left
      const y = e.clientY - r.top
      const inside = x > -40 && y > -40 && x < r.width + 40 && y < r.height + 40
      m.tx = x
      m.ty = y
      if (inside && m.tf === 0) { m.x = x; m.y = y }
      m.tf = inside ? 1 : 0
    }
    const onOut = () => { m.tf = 0 }
    const holeR = () => Math.max(34, Math.min(72, Math.min(w, h) * 0.16))
    const easeMouse = () => {
      m.x += (m.tx - m.x) * 0.18
      m.y += (m.ty - m.y) * 0.18
      m.f += (m.tf - m.f) * 0.1
      if (m.f < 0.002 && m.tf === 0) m.f = 0
    }

    const readColor = () => {
      if (!color) fill = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim() || '#1b1b1b'
      if (glx) rgb = toRGB(fill)
    }
    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = rect.width
      h = rect.height
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (glx) {
        glx.dpr = dpr
        glx.gl.viewport(0, 0, canvas.width, canvas.height)
      }
    }

    // GPU path: geometry is a fixed grid of (u, v, row); the shader bends it.
    const drawGL = (t) => {
      const { gl, loc } = glx
      const small = w < 700
      const nc = small ? Math.round(cols * 0.6) : cols
      const nr = small ? Math.max(8, Math.round(rows * 0.75)) : rows
      const key = `${nc}x${nr}`
      if (glx.key !== key) {
        const data = new Float32Array(nc * nr * 3)
        let k = 0
        for (let i = 0; i < nc; i++) {
          for (let j = 0; j < nr; j++) {
            data[k++] = i / (nc - 1)
            data[k++] = (j / (nr - 1)) * 2 - 1
            data[k++] = j
          }
        }
        gl.bindBuffer(gl.ARRAY_BUFFER, glx.buf)
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
        gl.enableVertexAttribArray(glx.aP)
        gl.vertexAttribPointer(glx.aP, 3, gl.FLOAT, false, 0, 0)
        glx.count = nc * nr
        glx.key = key
      }
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform2f(loc.u_res, w, h)
      gl.uniform1f(loc.u_phase, t * speed + window.scrollY * scrollFactor)
      gl.uniform1f(loc.u_width, width)
      gl.uniform1f(loc.u_amp, amp)
      gl.uniform1f(loc.u_freq, freq)
      gl.uniform1f(loc.u_twist, twist)
      gl.uniform1f(loc.u_tilt, tilt)
      gl.uniform1f(loc.u_offset, offset)
      gl.uniform1f(loc.u_maxR, maxR)
      gl.uniform1f(loc.u_start, start)
      gl.uniform1f(loc.u_end, end)
      gl.uniform1f(loc.u_rows, nr)
      gl.uniform1f(loc.u_dpr, glx.dpr || 1)
      gl.uniform3f(loc.u_color, rgb[0], rgb[1], rgb[2])
      gl.uniform2f(loc.u_mouse, m.x, m.y)
      gl.uniform1f(loc.u_force, m.f)
      gl.uniform1f(loc.u_hole, holeR())
      gl.drawArrays(gl.POINTS, 0, glx.count)
    }

    const draw = (t) => {
      if (glx) { drawGL(t); return }
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = fill
      const small = w < 700
      const nc = small ? Math.round(cols * 0.6) : cols
      const nr = small ? Math.max(8, Math.round(rows * 0.75)) : rows
      const phase = t * speed + window.scrollY * scrollFactor
      const halfW = width * Math.min(h, w * 0.45)
      const tiltPx = tilt * Math.min(h, w * 0.6)
      const ampPx = amp * Math.min(h, w * 0.6)
      const tau = Math.PI * 2
      const hole = holeR()

      for (let i = 0; i < nc; i++) {
        const u = i / (nc - 1)
        const x0 = (start + (end - start) * u) * w
        // centre line and its slope (for the normal)
        const yc = h * offset + tiltPx * (u - 0.5) + Math.sin(u * tau * freq + phase) * ampPx
        const dy = tiltPx + Math.cos(u * tau * freq + phase) * ampPx * tau * freq
        const dx = (end - start) * w
        const len = Math.hypot(dx, dy) || 1
        const nx = -dy / len
        const ny = dx / len
        // twist angle along the ribbon; cos = how wide it looks, sin = facing
        const a = u * Math.PI * twist + phase * 0.7
        const spread = Math.cos(a)
        const facing = Math.abs(Math.sin(a + 0.6))
        // taper the ends so the ribbon fades in and out
        const taper = Math.sin(Math.PI * Math.min(1, Math.max(0, u)))
        // When the strip turns edge-on, rows crowd together: thin them out
        // and shrink the dots so they never smear into streaks.
        const rowGap = (2 * halfW * Math.abs(spread) * taper) / (nr - 1)
        const skip = rowGap < 1.6 ? Math.ceil(1.6 / Math.max(rowGap, 0.05)) : 1
        const rCap = Math.max(0.5, rowGap * skip * 0.42)
        ctx.globalAlpha = 0.25 + 0.75 * Math.min(1, Math.abs(spread) * 1.6) * (0.3 + 0.7 * taper)
        ctx.beginPath()
        for (let j = 0; j < nr; j += skip) {
          const v = (j / (nr - 1)) * 2 - 1
          const off = v * halfW * spread * taper
          let x = x0 + nx * off
          let y = yc + ny * off
          if (m.f > 0) {
            const ex = x - m.x
            const ey = y - m.y
            const d = Math.hypot(ex, ey)
            if (d > 0.001) {
              const push = hole * m.f * Math.exp(-(d * d) / (3 * hole * hole))
              x += (ex / d) * push
              y += (ey / d) * push
            }
          }
          if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue
          const edge = 1 - Math.abs(v) * 0.35
          const r = maxR * (0.35 + 0.65 * facing) * edge * (0.4 + 0.6 * taper)
          const rr = Math.min(r, rCap)
          if (rr < 0.35) continue
          ctx.moveTo(x + rr, y)
          ctx.arc(x, y, rr, 0, tau)
        }
        ctx.fill()
      }
    }

    const loop = (ms) => {
      if (visible) { easeMouse(); draw(ms / 1000) }
      raf = requestAnimationFrame(loop)
    }

    readColor()
    resize()
    if (reduced) draw(0)
    else raf = requestAnimationFrame(loop)

    const ro = new ResizeObserver(() => { resize(); if (reduced) draw(0) })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { rootMargin: '120px' })
    io.observe(canvas)
    if (fine && !reduced) {
      window.addEventListener('pointermove', onPointer, { passive: true })
      document.addEventListener('pointerleave', onOut)
    }
    const mo = new MutationObserver(() => { readColor(); if (reduced) draw(0) })
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mo.disconnect()
      window.removeEventListener('pointermove', onPointer)
      document.removeEventListener('pointerleave', onOut)
      glx?.gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }, [cols, rows, width, amp, freq, twist, tilt, offset, maxR, speed, scrollFactor, start, end, color])

  return <canvas ref={ref} className={className} style={{ width: '100%', height: '100%', ...style }} aria-hidden />
}
