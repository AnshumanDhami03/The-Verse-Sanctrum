import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const WM_COLORS = ['var(--lime)', 'var(--violet)', 'var(--orange)', 'var(--lime)', 'var(--violet)']

/** "VERSE Sanctum". With `play`, the bold letters take accent colours on hover. */
export function Wordmark({ size = 14, play = false }) {
  return (
    <span className={play ? 'wordmark wordmark--play' : 'wordmark'} style={{ display: 'inline-flex', alignItems: 'baseline', gap: 6, lineHeight: 1 }}>
      <span className="display" style={{ fontSize: size, letterSpacing: '0.01em' }}>
        {[...'Verse'].map((ch, i) => (
          <span key={i} style={{ '--c': WM_COLORS[i], transitionDelay: `${i * 40}ms` }}>{ch}</span>
        ))}
      </span>
      <span style={{ fontSize: size + 1, fontWeight: 400, letterSpacing: '-0.01em' }}>Sanctum</span>
    </span>
  )
}

function ThemeIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
      <circle cx="7" cy="7" r="6" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M7 1a6 6 0 0 1 0 12z" fill="currentColor" />
    </svg>
  )
}

/** Fixed top chrome: wordmark left, theme + menu right. */
export default function TopBar({ menuOpen, onMenu, theme, onTheme, autoHide = false }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    if (!autoHide) { setHidden(false); return undefined }
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 120 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [autoHide])

  const chipStyle = menuOpen ? { background: 'transparent', color: '#f2f1ed' } : undefined

  return (
    <header
      data-menu-scope
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 80,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '16px var(--edge)', pointerEvents: 'none',
        transform: hidden && !menuOpen ? 'translateY(-110%)' : 'none',
        transition: 'transform .5s var(--ease)',
      }}
    >
      <Link to="/" className="chip" style={{ pointerEvents: 'auto', ...chipStyle }} aria-label="The Verse Sanctum, home">
        <Wordmark />
      </Link>
      <div style={{ display: 'flex', gap: 6, pointerEvents: 'auto' }}>
        <button
          type="button" className="chip" onClick={onTheme} style={chipStyle}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          <ThemeIcon />
        </button>
        <button
          type="button" className="chip mono" onClick={onMenu} style={{ minWidth: 72, justifyContent: 'center', ...chipStyle }}
          aria-expanded={menuOpen} aria-controls="site-menu"
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  )
}
