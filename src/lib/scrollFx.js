import Lenis from 'lenis'

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/**
 * One requestAnimationFrame loop for everything scroll-driven:
 *  - Lenis inertial smooth scrolling (and smooth anchor links)
 *  - --hero-p: how far the hero has scrolled away (drives the hero parallax/fade)
 *  - [data-parallax] elements drift at their own speed
 *  - the tech marquee speeds up and reverses with scroll speed and direction
 *  - --tl-p: how much of the experience timeline line has "drawn"
 * Returns a cleanup function.
 */
export function initScrollFx() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) return () => {}

  const root = document.documentElement
  const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -84 } })

  const marquee = document.querySelector('.marquee__track')
  const parallax = [...document.querySelectorAll('[data-parallax]')]
  const timeline = document.querySelector('.timeline')

  let raf = 0
  let lastT = performance.now()
  let lastY = window.scrollY
  let vel = 0
  let dir = 1
  let marqueeX = 0

  const frame = (t) => {
    raf = requestAnimationFrame(frame)
    lenis.raf(t)
    const dt = Math.min((t - lastT) / 1000, 0.05) || 0.016
    lastT = t
    const y = window.scrollY
    const vh = window.innerHeight

    vel += ((y - lastY) / dt - vel) * 0.1
    lastY = y

    root.style.setProperty('--hero-p', clamp(y / (vh * 0.8), 0, 1).toFixed(3))

    if (marquee) {
      if (Math.abs(vel) > 40) dir = vel > 0 ? 1 : -1
      const speed = 70 + Math.min(Math.abs(vel) * 0.4, 1100)
      const half = marquee.scrollWidth / 2
      marqueeX -= dir * speed * dt
      if (marqueeX <= -half) marqueeX += half
      if (marqueeX > 0) marqueeX -= half
      marquee.style.transform = `translate3d(${marqueeX.toFixed(1)}px,0,0)`
    }

    for (const el of parallax) {
      const r = el.getBoundingClientRect()
      const applied = el._ty || 0
      const center = r.top + r.height / 2 - applied
      if (center < -vh || center > vh * 2) continue
      const speed = parseFloat(el.dataset.parallax) || 0.1
      const ty = (center - vh / 2) * speed
      el._ty = ty
      el.style.translate = `0 ${ty.toFixed(1)}px`
    }

    if (timeline) {
      const r = timeline.getBoundingClientRect()
      timeline.style.setProperty('--tl-p', clamp((vh * 0.68 - r.top) / r.height, 0, 1).toFixed(3))
    }
  }
  raf = requestAnimationFrame(frame)

  return () => {
    cancelAnimationFrame(raf)
    lenis.destroy()
  }
}
