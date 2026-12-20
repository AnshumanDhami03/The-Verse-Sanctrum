import { useCallback, useEffect, useState } from 'react'

const KEY = 'vs-theme'

const readTheme = () =>
  (typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme')) || 'light'

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#171717' : '#f2f1ed')
    try { localStorage.setItem(KEY, theme) } catch { /* private mode */ }
  }, [theme])

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), [])
  return { theme, toggle }
}
