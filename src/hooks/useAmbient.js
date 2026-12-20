import { useCallback, useEffect, useRef, useState } from 'react'

const SRC = '/music/flute.mp3'
const TARGET_VOLUME = 0.25

/** Optional ambient flute loop. Off by default; fades in and out. */
export function useAmbient() {
  const audioRef = useRef(null)
  const fadeRef = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => () => {
    clearInterval(fadeRef.current)
    audioRef.current?.pause()
  }, [])

  const fadeTo = (audio, target, done) => {
    clearInterval(fadeRef.current)
    fadeRef.current = setInterval(() => {
      const step = 0.02 * Math.sign(target - audio.volume)
      const next = audio.volume + step
      if ((step > 0 && next >= target) || (step < 0 && next <= target) || step === 0) {
        audio.volume = target
        clearInterval(fadeRef.current)
        done?.()
      } else {
        audio.volume = Math.min(1, Math.max(0, next))
      }
    }, 40)
  }

  const toggle = useCallback(() => {
    if (!audioRef.current) {
      const a = new Audio(SRC)
      a.loop = true
      a.volume = 0
      audioRef.current = a
    }
    const audio = audioRef.current
    if (on) {
      fadeTo(audio, 0, () => audio.pause())
      setOn(false)
    } else {
      audio.play().then(() => fadeTo(audio, TARGET_VOLUME)).catch(() => setOn(false))
      setOn(true)
    }
  }, [on])

  return { on, toggle }
}
