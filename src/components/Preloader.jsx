import { useEffect, useState } from 'react'
import { markReady } from '../lib/ready'

const KEY = 'jj-intro-seen'
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2)

function shouldSkip() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** Intro curtain: monogram draws, a counter runs, the curtain lifts, then the page animates in. */
export default function Preloader() {
  const [skip] = useState(shouldSkip)
  const [phase, setPhase] = useState(skip ? 'done' : 'load')
  const [n, setN] = useState(0)

  useEffect(() => {
    if (skip) {
      markReady()
      return
    }
    let raf = 0
    let finished = false
    const timers = []
    const t0 = performance.now()
    let fontsDone = false
    const fonts = document.fonts?.ready ?? Promise.resolve()
    fonts.then(() => (fontsDone = true))

    const finish = () => {
      if (finished) return
      finished = true
      cancelAnimationFrame(raf)
      setN(100)
      setPhase('lift')
      timers.push(setTimeout(markReady, 350))
      timers.push(setTimeout(() => setPhase('done'), 1300))
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* private mode: just replay next time */
      }
    }

    const tick = (now) => {
      const v = Math.min((now - t0) / 1500, fontsDone ? 1 : 0.9)
      setN(Math.round(ease(v) * 100))
      if (v >= 1) finish()
      else raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    timers.push(setTimeout(finish, 5000)) // failsafe

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [skip])

  if (phase === 'done') return null

  return (
    <div className={`pre pre--${phase}`} aria-hidden="true">
      <div className="pre__center">
        <svg className="pre__mark" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="preGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c7bff" />
              <stop offset="1" stopColor="#ff7a59" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="54" className="pre__ring" />
          <text x="60" y="73" textAnchor="middle" className="pre__jj">
            JJ
          </text>
        </svg>
        <p className="pre__name">Joel Joseph</p>
        <div className="pre__bar">
          <i style={{ transform: `scaleX(${n / 100})` }} />
        </div>
        <p className="pre__count">{String(n).padStart(3, '0')}</p>
      </div>
    </div>
  )
}
