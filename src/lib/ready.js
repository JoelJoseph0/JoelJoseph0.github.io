// Tiny "page is ready" signal. The preloader calls markReady() when its curtain lifts;
// the 3D intro, the hero text and the role scrambler wait for it.
let ready = false
const callbacks = new Set()

export const isReady = () => ready

export function markReady() {
  if (ready) return
  ready = true
  document.documentElement.classList.add('is-ready')
  callbacks.forEach((f) => f())
  callbacks.clear()
}

export function onReady(fn) {
  if (ready) {
    fn()
    return () => {}
  }
  callbacks.add(fn)
  return () => callbacks.delete(fn)
}
