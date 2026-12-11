import { useEffect, useState } from 'react'
import { applyTheme, getTheme, hasSavedTheme } from '../lib/theme'

/** Sun / moon button. The sun's rays spin away while the moon's "bite" slides in. */
export default function ThemeToggle() {
  const [theme, setTheme] = useState(getTheme)

  useEffect(() => {
    const on = (e) => setTheme(e.detail)
    window.addEventListener('themechange', on)
    // follow the system setting until the visitor picks one themselves
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onSystem = (e) => {
      if (!hasSavedTheme()) applyTheme(e.matches ? 'dark' : 'light', false)
    }
    mq.addEventListener('change', onSystem)
    return () => {
      window.removeEventListener('themechange', on)
      mq.removeEventListener('change', onSystem)
    }
  }, [])

  const dark = theme === 'dark'
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    // smooth cross-fade of the whole page where the browser supports it
    document.documentElement.classList.add('theme-fade')
    applyTheme(next)
    setTimeout(() => document.documentElement.classList.remove('theme-fade'), 500)
  }

  return (
    <button
      type="button"
      className={`theme-toggle ${dark ? 'is-dark' : ''}`}
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      title={dark ? 'Light mode' : 'Dark mode'}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <defs>
          <mask id="moon-mask">
            <rect width="24" height="24" fill="#fff" />
            <circle className="theme-toggle__bite" cx="24" cy="2" r="7" fill="#000" />
          </mask>
        </defs>
        <circle className="theme-toggle__core" cx="12" cy="12" r="5" mask="url(#moon-mask)" />
        <g className="theme-toggle__rays">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} x1="12" y1="1.8" x2="12" y2="4.2" transform={`rotate(${a} 12 12)`} />
          ))}
        </g>
      </svg>
    </button>
  )
}
