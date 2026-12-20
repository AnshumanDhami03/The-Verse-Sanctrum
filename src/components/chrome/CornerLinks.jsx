import { Link } from 'react-router-dom'

/** Fixed bottom-corner links: poems index on the left, sound on the right. */
export default function CornerLinks({ sound, onSound, left }) {
  return (
    <div
      style={{
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 60,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '0 var(--edge) 16px', pointerEvents: 'none',
      }}
    >
      <Link to={left?.to || '/mahabharata/poems'} className="chip mono-sm" style={{ pointerEvents: 'auto' }}>
        {left?.label || 'All poems'} <span aria-hidden>↗</span>
      </Link>
      <button type="button" className="chip mono-sm" onClick={onSound} style={{ pointerEvents: 'auto' }} aria-pressed={sound}>
        <SoundBars on={sound} /> Sound {sound ? 'off' : 'on'}
      </button>
    </div>
  )
}

function SoundBars({ on }) {
  return (
    <span aria-hidden style={{ display: 'inline-flex', gap: 2, alignItems: 'flex-end', height: 10 }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 2, height: on ? 10 : 3, background: 'currentColor',
            transformOrigin: 'bottom',
            animation: on ? `sound-bar .9s ${i * 0.15}s ease-in-out infinite alternate` : 'none',
            transition: 'height .3s',
          }}
        />
      ))}
    </span>
  )
}
