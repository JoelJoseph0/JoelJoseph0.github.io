import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { sphereSkills } from '../data/content'
import { getTheme } from '../lib/theme'

/**
 * Interactive 3D skill sphere. Words sit on a Fibonacci sphere, auto-rotate,
 * can be dragged with inertia, and the one nearest the pointer pops forward.
 */

const COLORS = { indigo: '#4f46e5', teal: '#0d9488', coral: '#ea580c', violet: '#7c3aed' }

function makeLabel(text, color, dark) {
  const dpr = 2
  const font = `600 ${26 * dpr}px "Space Grotesk Variable", "Inter Variable", system-ui, sans-serif`
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  ctx.font = font
  const padX = 22 * dpr
  const h = 52 * dpr
  const w = Math.ceil(ctx.measureText(text).width + padX * 2 + 18 * dpr)
  c.width = w
  c.height = h
  ctx.font = font
  // pill
  ctx.fillStyle = dark ? 'rgba(22,25,34,0.94)' : 'rgba(255,255,255,0.94)'
  ctx.strokeStyle = color
  ctx.lineWidth = 2.5 * dpr
  ctx.beginPath()
  ctx.roundRect(2 * dpr, 2 * dpr, w - 4 * dpr, h - 4 * dpr, (h - 4 * dpr) / 2)
  ctx.fill()
  ctx.stroke()
  // dot + text
  ctx.fillStyle = color
  ctx.beginPath()
  ctx.arc(padX - 2 * dpr, h / 2, 5.5 * dpr, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = dark ? '#eceef5' : '#15171c'
  ctx.textBaseline = 'middle'
  ctx.fillText(text, padX + 12 * dpr, h / 2 + 1 * dpr)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return { tex, aspect: w / h }
}

export default function SkillSphere() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    } catch {
      return
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50)
    camera.position.z = 11

    const group = new THREE.Group()
    scene.add(group)
    const RAD = 2.5

    // faint guide sphere + rings
    const guideMat = new THREE.MeshBasicMaterial({ color: '#4f46e5', wireframe: true, transparent: true, opacity: 0.07 })
    const guide = new THREE.Mesh(new THREE.SphereGeometry(RAD * 0.98, 20, 14), guideMat)
    group.add(guide)

    // glowing wireframe core + equator ring
    const coreMat = new THREE.MeshBasicMaterial({ color: '#7c3aed', wireframe: true, transparent: true, opacity: 0.16 })
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 2), coreMat)
    group.add(core)
    const eqMat = new THREE.MeshBasicMaterial({ color: '#4f46e5', transparent: true, opacity: 0.22 })
    const eq = new THREE.Mesh(new THREE.TorusGeometry(RAD * 0.98, 0.01, 6, 160), eqMat)
    eq.rotation.x = Math.PI / 2
    group.add(eq)

    // word sprites (label textures are redrawn when the theme changes)
    let dark = getTheme() === 'dark'
    const sprites = []
    const N = sphereSkills.length
    const golden = Math.PI * (3 - Math.sqrt(5))
    const disposables = []
    sphereSkills.forEach(([text, colorKey], i) => {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = golden * i
      const { tex, aspect } = makeLabel(text, COLORS[colorKey], dark)
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false })
      const sp = new THREE.Sprite(mat)
      sp.userData.pos = new THREE.Vector3(Math.cos(th) * r * RAD, y * RAD, Math.sin(th) * r * RAD)
      sp.position.set(0, 0, 0)
      sp.userData.base = new THREE.Vector2(aspect * 0.44, 0.44)
      sp.scale.set(sp.userData.base.x, sp.userData.base.y, 1)
      group.add(sp)
      sprites.push(sp)
      disposables.push(mat)
      sp.userData.text = text
      sp.userData.color = COLORS[colorKey]
    })

    const onTheme = (e) => {
      dark = e.detail === 'dark'
      sprites.forEach((sp) => {
        const { tex } = makeLabel(sp.userData.text, sp.userData.color, dark)
        sp.material.map?.dispose()
        sp.material.map = tex
        sp.material.needsUpdate = true
      })
      guideMat.color.set(dark ? '#8b86ff' : '#4f46e5')
      guideMat.opacity = dark ? 0.1 : 0.07
    }
    window.addEventListener('themechange', onTheme)
    if (dark) {
      guideMat.color.set('#8b86ff')
      guideMat.opacity = 0.1
    }

    const resize = () => {
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    // interaction
    const vel = { x: 0, y: reduceMotion ? 0 : 0.0035 }
    const idle = 0.0035
    let dragging = false
    let last = { x: 0, y: 0 }
    const ptr = { x: 9, y: 9, inside: false }
    const onDown = (e) => {
      dragging = true
      last = { x: e.clientX, y: e.clientY }
      canvas.setPointerCapture(e.pointerId)
      canvas.style.cursor = 'grabbing'
    }
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      ptr.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
      ptr.inside = true
      if (dragging) {
        vel.y = (e.clientX - last.x) * 0.006
        vel.x = (e.clientY - last.y) * 0.006
        last = { x: e.clientX, y: e.clientY }
      }
    }
    const onUp = () => {
      dragging = false
      canvas.style.cursor = 'grab'
    }
    const onLeave = () => {
      ptr.inside = false
    }
    canvas.addEventListener('pointerdown', onDown)
    canvas.addEventListener('pointermove', onMove)
    canvas.addEventListener('pointerup', onUp)
    canvas.addEventListener('pointercancel', onUp)
    canvas.addEventListener('pointerleave', onLeave)

    // only render while on screen
    let visible = true
    let introStart = reduceMotion ? 0 : -1 // words fly out of the core the first time the sphere scrolls into view
    const io = new IntersectionObserver(
      ([en]) => {
        visible = en.isIntersecting
        if (visible && introStart < 0) introStart = performance.now()
      },
      { threshold: 0.25 },
    )
    io.observe(wrap)

    const world = new THREE.Vector3()
    const proj = new THREE.Vector3()
    let raf = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      if (!visible) return

      if (!dragging) {
        vel.x *= 0.95
        vel.y = vel.y * 0.95 + idle * (reduceMotion ? 0 : 1) * 0.05
      }
      group.rotation.y += vel.y
      group.rotation.x = Math.max(-1.1, Math.min(1.1, group.rotation.x + vel.x))
      group.updateMatrixWorld()

      core.rotation.y -= 0.004
      core.rotation.x += 0.002

      const now = performance.now()
      let best = -1
      let bestD = 0.16
      sprites.forEach((sp, i) => {
        const p = introStart < 0 ? 0 : Math.min(1, Math.max(0, (now - introStart - i * 35) / 900))
        const back = 1 + 2.70158 * Math.pow(p - 1, 3) + 1.70158 * Math.pow(p - 1, 2) // easeOutBack
        sp.position.copy(sp.userData.pos).multiplyScalar(back)
        sp.getWorldPosition(world)
        const depth = (world.z + RAD) / (2 * RAD) // 0 back … 1 front
        sp.material.opacity = (0.18 + 0.82 * Math.pow(depth, 1.4)) * p
        sp.renderOrder = Math.round(depth * 100)
        if (ptr.inside && depth > 0.45) {
          proj.copy(world).project(camera)
          const d = Math.hypot(proj.x - ptr.x, proj.y - ptr.y)
          if (d < bestD) {
            bestD = d
            best = i
          }
        }
      })
      sprites.forEach((sp, i) => {
        const target = i === best ? 1.35 : 1
        const cur = sp.scale.x / sp.userData.base.x
        const k = cur + (target - cur) * 0.2
        sp.scale.set(sp.userData.base.x * k, sp.userData.base.y * k, 1)
        if (i === best) sp.material.opacity = 1
      })
      if (!dragging) canvas.style.cursor = best >= 0 ? 'pointer' : 'grab'

      renderer.render(scene, camera)
    }
    canvas.style.cursor = 'grab'
    frame()

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      canvas.removeEventListener('pointerdown', onDown)
      canvas.removeEventListener('pointermove', onMove)
      canvas.removeEventListener('pointerup', onUp)
      canvas.removeEventListener('pointercancel', onUp)
      canvas.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('themechange', onTheme)
      sprites.forEach((sp) => sp.material.map?.dispose())
      disposables.forEach((d) => d.dispose())
      guide.geometry.dispose()
      guideMat.dispose()
      core.geometry.dispose()
      coreMat.dispose()
      eq.geometry.dispose()
      eqMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div ref={wrapRef} className="sphere" data-cursor="Drag" role="img" aria-label="Interactive 3D sphere of skills. Drag to rotate.">
      <canvas ref={canvasRef} />
      <span className="sphere__hint">Drag to spin</span>
    </div>
  )
}
