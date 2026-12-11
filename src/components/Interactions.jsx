import { useEffect, useRef } from 'react'

/**
 * Pointer-driven polish (mouse devices only):
 *  - custom cursor: a dot plus a trailing ring that grows over links, fills with a label
 *    over draggable things, and steps aside over text fields
 *  - magnetic buttons that lean toward the pointer
 *  - a soft spotlight that follows the pointer inside cards
 */
export default function Interactions() {
  const cursorRef = useRef(null)
  const dotRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine) return

    const root = document.documentElement
    const cursor = cursorRef.current
    const dot = dotRef.current
    const label = labelRef.current
    const m = { x: -100, y: -100, rx: -100, ry: -100 }
    let magnet = null
    let raf = 0

    if (!reduce) root.classList.add('has-cursor')

    const resetMagnet = () => {
      if (!magnet) return
      magnet.style.setProperty('--mx', '0px')
      magnet.style.setProperty('--my', '0px')
      magnet = null
    }

    const onMove = (e) => {
      m.x = e.clientX
      m.y = e.clientY
      cursor.classList.add('is-visible')

      const t = e.target instanceof Element ? e.target : null
      if (!t) return

      // magnetic pull
      if (!reduce) {
        const mag = t.closest('.btn, .nav__logo')
        if (mag !== magnet) resetMagnet()
        if (mag) {
          const r = mag.getBoundingClientRect()
          mag.style.setProperty('--mx', `${((e.clientX - (r.left + r.width / 2)) * 0.28).toFixed(1)}px`)
          mag.style.setProperty('--my', `${((e.clientY - (r.top + r.height / 2)) * 0.34).toFixed(1)}px`)
          magnet = mag
        }
      }

      // card spotlight
      const card = t.closest('.card')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--cx', `${e.clientX - r.left}px`)
        card.style.setProperty('--cy', `${e.clientY - r.top}px`)
      }
    }

    const onOver = (e) => {
      const t = e.target instanceof Element ? e.target : null
      if (!t) return
      const text = t.closest('input, textarea')
      const tagged = t.closest('[data-cursor]')
      const link = t.closest('a, button, [role="button"], label, summary')
      cursor.classList.toggle('is-text', !!text)
      cursor.classList.toggle('has-label', !!tagged && !text)
      cursor.classList.toggle('is-hover', !!link && !tagged && !text)
      label.textContent = tagged ? tagged.dataset.cursor : ''
    }

    const onDown = () => cursor.classList.add('is-down')
    const onUp = () => cursor.classList.remove('is-down')
    const onLeave = () => {
      cursor.classList.remove('is-visible')
      resetMagnet()
    }

    const loop = () => {
      raf = requestAnimationFrame(loop)
      m.rx += (m.x - m.rx) * 0.18
      m.ry += (m.y - m.ry) * 0.18
      cursor.style.transform = `translate3d(${m.rx.toFixed(1)}px,${m.ry.toFixed(1)}px,0)`
      dot.style.transform = `translate3d(${m.x}px,${m.y}px,0)`
    }
    if (!reduce) loop()

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      root.classList.remove('has-cursor')
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={cursorRef} aria-hidden="true">
        <div className="cursor__ring">
          <span ref={labelRef} />
        </div>
      </div>
      <div className="cursor__dot" ref={dotRef} aria-hidden="true" />
    </>
  )
}
