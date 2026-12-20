import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { poems } from '../../data/poems'
import { getLastRead } from '../../hooks/useLastRead'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/mahabharata', label: 'The Mahābhārata' },
  { to: '/mahabharata#parts', label: 'The seven parts' },
  { to: '/mahabharata/poems', label: 'All poems' },
]

const ease = [0.22, 1, 0.36, 1]

export default function MenuOverlay({ open, onClose }) {
  const location = useLocation()
  const panelRef = useRef(null)
  const lastId = open ? getLastRead() : null
  const last = lastId ? poems.find((p) => p.id === lastId && p.status === 'complete') : null

  // Escape closes; Tab stays inside the menu and the top bar.
  useEffect(() => {
    if (!open) return undefined
    const first = panelRef.current?.querySelector('a')
    first?.focus({ preventScroll: true })
    const onKey = (e) => {
      if (e.key === 'Escape') { onClose(); return }
      if (e.key !== 'Tab') return
      const nodes = [...document.querySelectorAll('[data-menu-scope] a, [data-menu-scope] button')]
      if (!nodes.length) return
      const i = nodes.indexOf(document.activeElement)
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); nodes[nodes.length - 1].focus() }
      else if (!e.shiftKey && i === nodes.length - 1) { e.preventDefault(); nodes[0].focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="site-menu" role="dialog" aria-modal="true" aria-label="Site menu"
          data-menu-scope ref={panelRef}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease }}
          style={{
            position: 'fixed', inset: 0, zIndex: 70,
            background: 'rgba(23,23,23,.94)', backdropFilter: 'blur(14px)', WebkitBackdropFilter: 'blur(14px)',
            color: '#f2f1ed', display: 'grid', placeItems: 'center', padding: '90px var(--edge)',
          }}
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <nav style={{ textAlign: 'center' }}>
            <ul style={{ listStyle: 'none' }}>
              {LINKS.map((l, i) => {
                const active = location.pathname + location.hash === l.to || (l.to === location.pathname && !location.hash)
                return (
                  <li key={l.to} style={{ overflow: 'hidden' }}>
                    <motion.div
                      initial={{ y: '105%' }} animate={{ y: 0 }} exit={{ y: '105%' }}
                      transition={{ duration: 0.8, ease, delay: 0.05 + i * 0.06 }}
                    >
                      <Link
                        to={l.to} onClick={onClose}
                        className="menu-link"
                        aria-current={active ? 'page' : undefined}
                        style={{
                          display: 'inline-block', fontSize: 'clamp(40px, 7vw, 92px)', fontWeight: 500,
                          letterSpacing: '-0.04em', lineHeight: 1.08, color: active ? 'var(--lime)' : '#f2f1ed',
                        }}
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  </li>
                )
              })}
            </ul>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mono-sm" style={{ marginTop: 40, display: 'flex', gap: 24, justifyContent: 'center', flexWrap: 'wrap', color: '#8d8a86' }}
            >
              {last ? (
                <Link to={`/mahabharata/poem/${last.id}`} onClick={onClose} className="ulink" style={{ color: '#f2f1ed' }}>
                  Continue reading · {last.number}. {last.title}
                </Link>
              ) : (
                <Link to="/mahabharata/poem/1" onClick={onClose} className="ulink" style={{ color: '#f2f1ed' }}>
                  Begin with Canto I
                </Link>
              )}
              <span>Epics in verse · MMXXV</span>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
