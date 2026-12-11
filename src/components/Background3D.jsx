import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * Fixed full-screen Three.js scene: a living "neural network" made of nodes, edges
 * and travelling signal pulses, with a wireframe core. It sits on the right of the hero,
 * drifts and fades as you scroll, and leans toward the pointer.
 */

const PALETTE = ['#4f46e5', '#7c3aed', '#0ea5a4', '#ff6b4a']
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (t) => t * t * (3 - 2 * t)

const POINT_VERT = /* glsl */ `
  attribute float aSize;
  attribute vec3 aColor;
  uniform float uScale;
  varying vec3 vColor;
  void main() {
    vColor = aColor;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uScale / -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`
const POINT_FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.18, d);
    gl_FragColor = vec4(vColor, core * uOpacity);
  }
`

export default function Background3D() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return // no WebGL: the page still works, just without the 3D layer
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100)
    camera.position.z = 9

    const small = window.innerWidth < 800
    const COUNT = small ? 80 : 180
    const R = 3.2
    const THRESH = small ? 1.5 : 1.2
    const net = new THREE.Group()
    scene.add(net)

    // ── nodes ──
    const pos = new Float32Array(COUNT * 3)
    const col = new Float32Array(COUNT * 3)
    const size = new Float32Array(COUNT)
    const tmp = new THREE.Color()
    for (let i = 0; i < COUNT; i++) {
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      const r = R * Math.cbrt(Math.random())
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      pos[i * 3 + 2] = r * Math.cos(ph)
      tmp.set(PALETTE[Math.floor(Math.random() * PALETTE.length)])
      col.set([tmp.r, tmp.g, tmp.b], i * 3)
      size[i] = 0.09 + Math.random() * 0.12
    }
    const nodeGeo = new THREE.BufferGeometry()
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(col, 3))
    nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    const makePointMat = () =>
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uScale: { value: 500 }, uOpacity: { value: 1 } },
        vertexShader: POINT_VERT,
        fragmentShader: POINT_FRAG,
      })
    const nodeMat = makePointMat()
    net.add(new THREE.Points(nodeGeo, nodeMat))

    // ── edges ──
    const edges = []
    const adj = Array.from({ length: COUNT }, () => [])
    const v1 = new THREE.Vector3()
    const v2 = new THREE.Vector3()
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        v1.fromArray(pos, i * 3)
        v2.fromArray(pos, j * 3)
        if (v1.distanceTo(v2) < THRESH && edges.length < 520) {
          edges.push([i, j])
          adj[i].push(j)
          adj[j].push(i)
        }
      }
    }
    const linePos = new Float32Array(edges.length * 6)
    const lineCol = new Float32Array(edges.length * 6)
    edges.forEach(([a, b], k) => {
      linePos.set([pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]], k * 6)
      lineCol.set([col[a * 3], col[a * 3 + 1], col[a * 3 + 2], col[b * 3], col[b * 3 + 1], col[b * 3 + 2]], k * 6)
    })
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3))
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineCol, 3))
    const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.3, depthWrite: false })
    net.add(new THREE.LineSegments(lineGeo, lineMat))

    // ── travelling signal pulses ──
    const PULSES = small ? 10 : 22
    const pulseGeo = new THREE.BufferGeometry()
    const pulsePos = new Float32Array(PULSES * 3)
    const pulseCol = new Float32Array(PULSES * 3)
    const pulseSize = new Float32Array(PULSES).fill(0.2)
    tmp.set('#ff6b4a')
    for (let i = 0; i < PULSES; i++) pulseCol.set([tmp.r, tmp.g, tmp.b], i * 3)
    pulseGeo.setAttribute('position', new THREE.BufferAttribute(pulsePos, 3))
    pulseGeo.setAttribute('aColor', new THREE.BufferAttribute(pulseCol, 3))
    pulseGeo.setAttribute('aSize', new THREE.BufferAttribute(pulseSize, 1))
    const pulseMat = makePointMat()
    net.add(new THREE.Points(pulseGeo, pulseMat))
    const connected = adj.map((n, i) => (n.length ? i : -1)).filter((i) => i >= 0)
    const pulses = Array.from({ length: PULSES }, () => {
      const from = connected[Math.floor(Math.random() * connected.length)] ?? 0
      return { from, to: adj[from][Math.floor(Math.random() * adj[from].length)] ?? from, t: Math.random(), speed: 0.35 + Math.random() * 0.5 }
    })

    // ── wireframe core ──
    const coreOuterMat = new THREE.MeshBasicMaterial({ color: '#4f46e5', wireframe: true, transparent: true, opacity: 0.32 })
    const coreOuter = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 1), coreOuterMat)
    const coreInnerMat = new THREE.MeshBasicMaterial({ color: '#ff6b4a', wireframe: true, transparent: true, opacity: 0.55 })
    const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.58, 0), coreInnerMat)
    net.add(coreOuter, coreInner)

    // ── sizing ──
    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const s = renderer.domElement.height / (2 * Math.tan((camera.fov * Math.PI) / 360))
      nodeMat.uniforms.uScale.value = s
      pulseMat.uniforms.uScale.value = s
    }
    resize()
    window.addEventListener('resize', resize)

    // ── input ──
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
    const onPointer = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    if (!reduceMotion) window.addEventListener('pointermove', onPointer, { passive: true })

    // ── loop ──
    const clock = new THREE.Clock()
    let raf = 0
    let time = 0
    const frame = () => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(clock.getDelta(), 0.05)
      if (!reduceMotion) time += dt

      const w = window.innerWidth
      const wide = w > 1000
      const scrollY = window.scrollY
      const e = smooth(clamp(scrollY / (window.innerHeight * 0.9), 0, 1))

      mouse.sx = lerp(mouse.sx, mouse.x, 0.04)
      mouse.sy = lerp(mouse.sy, mouse.y, 0.04)

      const heroX = wide ? 2.7 : 0
      const heroY = wide ? 0 : 1.6
      const sideX = wide ? 6.2 : 0
      net.position.x = lerp(heroX, sideX, e)
      net.position.y = lerp(heroY, 0, e)
      const sc = wide ? 1 : 0.8
      net.scale.setScalar(sc * lerp(1, 0.9, e))

      net.rotation.y = time * 0.08 + scrollY * 0.0012 + mouse.sx * 0.35
      net.rotation.x = Math.sin(time * 0.1) * 0.15 + scrollY * 0.0004 + mouse.sy * 0.2
      coreOuter.rotation.y = time * 0.25
      coreOuter.rotation.x = time * 0.15
      coreInner.rotation.y = -time * 0.45
      coreInner.rotation.z = time * 0.3

      const fade = lerp(wide ? 1 : 0.5, wide ? 0.24 : 0.16, e)
      nodeMat.uniforms.uOpacity.value = fade
      pulseMat.uniforms.uOpacity.value = fade
      lineMat.opacity = lerp(wide ? 0.32 : 0.14, 0.1, e)
      coreOuterMat.opacity = 0.32 * fade
      coreInnerMat.opacity = 0.55 * fade

      if (!reduceMotion) {
        for (let i = 0; i < PULSES; i++) {
          const p = pulses[i]
          p.t += dt * p.speed
          if (p.t >= 1) {
            p.t = 0
            p.from = p.to
            const n = adj[p.from]
            p.to = n.length ? n[Math.floor(Math.random() * n.length)] : p.from
          }
          pulsePos[i * 3] = lerp(pos[p.from * 3], pos[p.to * 3], p.t)
          pulsePos[i * 3 + 1] = lerp(pos[p.from * 3 + 1], pos[p.to * 3 + 1], p.t)
          pulsePos[i * 3 + 2] = lerp(pos[p.from * 3 + 2], pos[p.to * 3 + 2], p.t)
        }
        pulseGeo.attributes.position.needsUpdate = true
      }

      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onPointer)
      ;[nodeGeo, lineGeo, pulseGeo, coreOuter.geometry, coreInner.geometry].forEach((g) => g.dispose())
      ;[nodeMat, lineMat, pulseMat, coreOuterMat, coreInnerMat].forEach((m) => m.dispose())
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="bg3d" aria-hidden="true" />
}
