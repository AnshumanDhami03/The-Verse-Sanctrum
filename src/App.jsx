import { useCallback, useEffect, useRef, useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'

import Home from './pages/Home'
import MahabharataLanding from './pages/MahabharataLanding'
import PoemsIndex from './pages/PoemsIndex'
import PoemReader from './pages/PoemReader'
import NotFound from './pages/NotFound'

import TopBar from './components/chrome/TopBar'
import MenuOverlay from './components/chrome/MenuOverlay'
import CornerLinks from './components/chrome/CornerLinks'
import Opener from './components/chrome/Opener'
import CursorLabel from './components/chrome/CursorLabel'

import { SmoothScrollProvider, useLenis, scrollToTarget } from './hooks/useSmoothScroll'
import { useTheme } from './hooks/useTheme'
import { useAmbient } from './hooks/useAmbient'
import { ScrollTrigger, prefersReducedMotion } from './lib/motion'

const ease = [0.7, 0, 0.3, 1]
const firstRender = { current: true }

/** Each page fades out, then a panel wipes away to reveal the next one. */
function Page({ children }) {
  const skipCurtain = useRef(firstRender.current)
  useEffect(() => { firstRender.current = false }, [])
  return (
    <motion.main
      style={{ overflowX: 'clip', position: 'relative' }}
      initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.4, ease }}
    >
      {children}
      {!skipCurtain.current && !prefersReducedMotion() && (
        <motion.div
          aria-hidden
          initial={{ scaleY: 1 }} animate={{ scaleY: 0 }}
          transition={{ duration: 0.75, ease, delay: 0.05 }}
          style={{ position: 'fixed', inset: 0, zIndex: 65, background: 'var(--night)', transformOrigin: 'top', pointerEvents: 'none' }}
        />
      )}
    </motion.main>
  )
}

function Shell() {
  const location = useLocation()
  const lenis = useLenis()
  const { theme, toggle: toggleTheme } = useTheme()
  const { on: soundOn, toggle: toggleSound } = useAmbient()
  const [menuOpen, setMenuOpen] = useState(false)
  const [opening, setOpening] = useState(() => {
    try { return !sessionStorage.getItem('vs-opened') && !prefersReducedMotion() } catch { return false }
  })

  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const finishOpening = useCallback(() => {
    try { sessionStorage.setItem('vs-opened', '1') } catch { /* ignore */ }
    setOpening(false)
  }, [])

  // Pause smooth scroll while an overlay is up.
  useEffect(() => {
    if (!lenis) return
    if (menuOpen || opening) lenis.stop()
    else lenis.start()
  }, [lenis, menuOpen, opening])

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen || opening ? 'hidden' : ''
  }, [menuOpen, opening])

  useEffect(() => { setMenuOpen(false) }, [location.pathname, location.hash])

  // Same-page hash links (e.g. /mahabharata#parts while already there).
  useEffect(() => {
    if (!location.hash) return
    const t = setTimeout(() => {
      const el = document.querySelector(location.hash)
      if (el) scrollToTarget(lenis, el, { offset: -70 })
    }, 120)
    return () => clearTimeout(t)
  }, [location.hash, location.key, lenis])

  const onExitComplete = () => {
    if (!location.hash) scrollToTarget(lenis, 0, { immediate: true })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }

  const isReader = location.pathname.startsWith('/mahabharata/poem/')

  return (
    <>
      {opening && <Opener onDone={finishOpening} />}
      <CursorLabel />
      <TopBar
        menuOpen={menuOpen} onMenu={() => setMenuOpen((o) => !o)}
        theme={theme} onTheme={toggleTheme} autoHide={isReader}
      />
      <MenuOverlay open={menuOpen} onClose={closeMenu} />
      <CornerLinks sound={soundOn} onSound={toggleSound} left={isReader ? { to: '/mahabharata/poems', label: 'Index' } : undefined} />

      <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Page><Home /></Page>} />
          <Route path="/mahabharata" element={<Page><MahabharataLanding /></Page>} />
          <Route path="/mahabharata/poems" element={<Page><PoemsIndex /></Page>} />
          <Route path="/mahabharata/poem/:poemId" element={<Page><PoemReader /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <Router>
      <SmoothScrollProvider>
        <Shell />
      </SmoothScrollProvider>
    </Router>
  )
}
