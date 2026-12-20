const KEY = 'vs-last-read'

export function saveLastRead(poemId) {
  try { localStorage.setItem(KEY, String(poemId)) } catch { /* ignore */ }
}

export function getLastRead() {
  try {
    const v = parseInt(localStorage.getItem(KEY), 10)
    return Number.isFinite(v) ? v : null
  } catch {
    return null
  }
}
