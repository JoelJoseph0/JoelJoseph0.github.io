import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { onReady } from '../lib/ready'
import { getTheme } from '../lib/theme'

/**
 * Full-screen Three.js scene behind the whole page.
 *  - a liquid "AI orb" (noise-displaced sphere with a fresnel + specular shader)
 *  - a neural network whose nodes fly in on load, twinkle, flow with signal pulses,
 *    flee from the cursor and ripple outward when you click
 *  - orbiting rings with satellites
 * It parks on the right of the hero, then drifts and fades as you scroll, shifts palette
 * through the page and reacts to scroll speed.
 */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const smooth = (t) => t * t * (3 - 2 * t)
const easeOutBack = (t) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`

// Shared by node and edge vertex shaders so edges always stay glued to their nodes.
const DISPLACE = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform float uRipple;
uniform vec3 uMouse;
uniform vec3 uRippleO;
float easeOut3(float t){return 1.0-pow(1.0-t,3.0);}
vec3 displace(vec3 p, float seed){
  vec3 dir = normalize(p + 0.0001);
  float k = easeOut3(clamp(uIntro * 1.5 - seed * 0.5, 0.0, 1.0));
  vec3 start = dir * (7.0 + seed * 5.0) + vec3(sin(seed * 40.0), cos(seed * 31.0), 0.0) * 2.5;
  vec3 q = mix(start, p, k);
  q += 0.07 * vec3(sin(uTime * 0.6 + seed * 30.0), cos(uTime * 0.5 + seed * 20.0), sin(uTime * 0.4 + seed * 10.0));
  vec3 dm = q - uMouse;
  float f = smoothstep(1.7, 0.0, length(dm));
  q += normalize(dm + 0.0001) * f * 0.6;
  if (uRipple >= 0.0) {
    vec3 dr = q - uRippleO;
    float w = exp(-pow((length(dr) - uRipple * 4.5) * 2.0, 2.0));
    q += normalize(dr + 0.0001) * w * 0.7 * exp(-uRipple * 0.9);
  }
  return q;
}
`

const NODE_VERT = /* glsl */ `
attribute float aSize;
attribute vec3 aColor;
attribute float aSeed;
uniform float uScale;
varying vec3 vColor;
varying float vNear;
${DISPLACE}
void main() {
  vec3 q = displace(position, aSeed);
  vColor = aColor;
  vNear = smoothstep(2.2, 0.0, distance(q, uMouse));
  vec4 mv = modelViewMatrix * vec4(q, 1.0);
  float twinkle = 1.0 + 0.3 * sin(uTime * 2.0 + aSeed * 60.0);
  gl_PointSize = aSize * twinkle * (1.0 + vNear * 1.1) * uScale / -mv.z;
  gl_Position = projectionMatrix * mv;
}
`
const NODE_FRAG = /* glsl */ `
uniform float uOpacity;
varying vec3 vColor;
varying float vNear;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float core = smoothstep(0.5, 0.15, d);
  vec3 c = mix(vColor, vec3(1.0, 0.42, 0.29), vNear * 0.7);
  gl_FragColor = vec4(c, core * uOpacity);
}
`

const LINE_VERT = /* glsl */ `
attribute vec3 aColor;
attribute float aSeed;
attribute float aT;
attribute float aPhase;
varying vec3 vColor;
varying float vT;
varying float vPhase;
varying float vNear;
${DISPLACE}
void main() {
  vec3 q = displace(position, aSeed);
  vColor = aColor;
  vT = aT;
  vPhase = aPhase;
  vNear = smoothstep(2.2, 0.0, distance(q, uMouse));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.0);
}
`
const LINE_FRAG = /* glsl */ `
uniform float uTime;
uniform float uOpacity;
uniform float uIntro;
varying vec3 vColor;
varying float vT;
varying float vPhase;
varying float vNear;
void main() {
  float p = fract(uTime * 0.22 + vPhase);
  float pulse = smoothstep(0.14, 0.0, abs(vT - p));
  vec3 c = mix(vColor, vec3(1.0, 0.42, 0.29), pulse);
  float a = uOpacity * (0.26 + pulse * 0.9 + vNear * 0.5) * smoothstep(0.55, 1.0, uIntro);
  gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
}
`

const ORB_VERT = /* glsl */ `
uniform float uTime;
uniform float uIntro;
uniform float uAmp;
varying vec3 vPos;
varying float vN;
${NOISE}
void main() {
  float n = snoise(position * 1.25 + vec3(0.0, uTime * 0.32, uTime * 0.18));
  float n2 = snoise(position * 3.1 - vec3(uTime * 0.45)) * 0.3;
  float d = (n * 0.55 + n2) * uAmp;
  vec3 p = position + normal * d;
  p *= smoothstep(0.1, 0.6, uIntro);
  vN = n;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`
const ORB_FRAG = /* glsl */ `
uniform vec3 uC1;
uniform vec3 uC2;
uniform vec3 uC3;
uniform float uOpacity;
varying vec3 vPos;
varying float vN;
void main() {
  vec3 nrm = normalize(cross(dFdx(vPos), dFdy(vPos)));
  vec3 v = normalize(-vPos);
  float fres = pow(1.0 - max(dot(nrm, v), 0.0), 2.4);
  vec3 L = normalize(vec3(-0.5, 0.8, 0.7));
  float diff = max(dot(nrm, L), 0.0) * 0.55 + 0.45;
  float t = vN * 0.5 + 0.5;
  vec3 base = mix(uC1, uC2, smoothstep(0.15, 0.7, t));
  base = mix(base, uC3, smoothstep(0.55, 1.0, t + fres * 0.35));
  vec3 h = normalize(L + v);
  float spec = pow(max(dot(nrm, h), 0.0), 56.0) * 0.85;
  vec3 col = base * diff + vec3(spec) + fres * vec3(0.95, 0.9, 1.0) * 0.32;
  gl_FragColor = vec4(col, uOpacity);
  #include <colorspace_fragment>
}
`

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 256
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128)
  grad.addColorStop(0, 'rgba(124,58,237,0.55)')
  grad.addColorStop(0.45, 'rgba(242,85,44,0.16)')
  grad.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = grad
  g.fillRect(0, 0, 256, 256)
  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

const PALETTE = ['#4f46e5', '#7c3aed', '#0ea5a4', '#ff6b4a']
const ORB_A = ['#4f46e5', '#7c3aed', '#ff7a59'].map((c) => new THREE.Color(c))
const ORB_B = ['#0d9488', '#4f46e5', '#a855f7'].map((c) => new THREE.Color(c))

export default function Background3D() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' })
    } catch {
      return // no WebGL: the page still works without the 3D layer
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100)
    camera.position.z = 9

    const small = window.innerWidth < 800
    const COUNT = small ? 80 : 170
    const net = new THREE.Group()
    scene.add(net)

    // shared uniform objects (same references in every material)
    const shared = {
      uTime: { value: 0 },
      uIntro: { value: reduceMotion ? 1 : 0 },
      uRipple: { value: -1 },
      uMouse: { value: new THREE.Vector3(999, 999, 999) },
      uRippleO: { value: new THREE.Vector3() },
    }

    // ── nodes (a shell around the orb) ──
    const pos = new Float32Array(COUNT * 3)
    const col = new Float32Array(COUNT * 3)
    const size = new Float32Array(COUNT)
    const seed = new Float32Array(COUNT)
    const tmp = new THREE.Color()
    for (let i = 0; i < COUNT; i++) {
      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      const r = 1.75 + 1.65 * Math.cbrt(Math.random())
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th)
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th)
      pos[i * 3 + 2] = r * Math.cos(ph)
      tmp.set(PALETTE[Math.floor(Math.random() * PALETTE.length)])
      col.set([tmp.r, tmp.g, tmp.b], i * 3)
      size[i] = 0.1 + Math.random() * 0.13
      seed[i] = Math.random()
    }
    const nodeGeo = new THREE.BufferGeometry()
    nodeGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(col, 3))
    nodeGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    nodeGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    const nodeMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...shared, uScale: { value: 500 }, uOpacity: { value: 1 } },
      vertexShader: NODE_VERT,
      fragmentShader: NODE_FRAG,
    })
    net.add(new THREE.Points(nodeGeo, nodeMat))

    // ── edges ──
    const THRESH = small ? 1.55 : 1.25
    const edges = []
    const v1 = new THREE.Vector3()
    const v2 = new THREE.Vector3()
    for (let i = 0; i < COUNT; i++) {
      for (let j = i + 1; j < COUNT; j++) {
        v1.fromArray(pos, i * 3)
        v2.fromArray(pos, j * 3)
        if (v1.distanceTo(v2) < THRESH && edges.length < 560) edges.push([i, j])
      }
    }
    const E = edges.length
    const lPos = new Float32Array(E * 6)
    const lCol = new Float32Array(E * 6)
    const lSeed = new Float32Array(E * 2)
    const lT = new Float32Array(E * 2)
    const lPhase = new Float32Array(E * 2)
    edges.forEach(([a, b], k) => {
      lPos.set([pos[a * 3], pos[a * 3 + 1], pos[a * 3 + 2], pos[b * 3], pos[b * 3 + 1], pos[b * 3 + 2]], k * 6)
      lCol.set([col[a * 3], col[a * 3 + 1], col[a * 3 + 2], col[b * 3], col[b * 3 + 1], col[b * 3 + 2]], k * 6)
      lSeed[k * 2] = seed[a]
      lSeed[k * 2 + 1] = seed[b]
      lT[k * 2] = 0
      lT[k * 2 + 1] = 1
      const ph = Math.random()
      lPhase[k * 2] = ph
      lPhase[k * 2 + 1] = ph
    })
    const lineGeo = new THREE.BufferGeometry()
    lineGeo.setAttribute('position', new THREE.BufferAttribute(lPos, 3))
    lineGeo.setAttribute('aColor', new THREE.BufferAttribute(lCol, 3))
    lineGeo.setAttribute('aSeed', new THREE.BufferAttribute(lSeed, 1))
    lineGeo.setAttribute('aT', new THREE.BufferAttribute(lT, 1))
    lineGeo.setAttribute('aPhase', new THREE.BufferAttribute(lPhase, 1))
    const lineMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { ...shared, uOpacity: { value: 1 } },
      vertexShader: LINE_VERT,
      fragmentShader: LINE_FRAG,
    })
    net.add(new THREE.LineSegments(lineGeo, lineMat))

    // ── orb ──
    const orbMat = new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uTime: shared.uTime,
        uIntro: shared.uIntro,
        uAmp: { value: 0.22 },
        uOpacity: { value: 1 },
        uC1: { value: ORB_A[0].clone() },
        uC2: { value: ORB_A[1].clone() },
        uC3: { value: ORB_A[2].clone() },
      },
      vertexShader: ORB_VERT,
      fragmentShader: ORB_FRAG,
    })
    const seg = small ? 56 : 112
    const orb = new THREE.Mesh(new THREE.SphereGeometry(1.3, seg, seg), orbMat)
    net.add(orb)

    // soft halo behind the orb
    const glowTex = glowTexture()
    const glowMat = new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.6 })
    const glow = new THREE.Sprite(glowMat)
    glow.scale.setScalar(8)
    glow.renderOrder = -1
    net.add(glow)

    // ── orbit rings + satellites ──
    const ringMat = new THREE.MeshBasicMaterial({ color: '#15171c', transparent: true, opacity: 0.22 })
    const satMat = new THREE.MeshBasicMaterial({ color: '#ff6b4a' })
    const ringGeos = []
    const rings = [
      { r: 2.05, tilt: [1.2, 0.2, 0], speed: 0.35 },
      { r: 2.45, tilt: [0.5, 0.9, 0.4], speed: -0.25 },
      { r: 2.85, tilt: [1.0, -0.6, 0.8], speed: 0.18 },
    ].map((cfg) => {
      const pivot = new THREE.Group()
      pivot.rotation.set(...cfg.tilt)
      const spin = new THREE.Group()
      const g = new THREE.TorusGeometry(cfg.r, 0.006, 6, 200)
      ringGeos.push(g)
      spin.add(new THREE.Mesh(g, ringMat))
      const sg = new THREE.SphereGeometry(0.06, 16, 16)
      ringGeos.push(sg)
      const sat = new THREE.Mesh(sg, satMat)
      sat.position.set(cfg.r, 0, 0)
      spin.add(sat)
      pivot.add(spin)
      net.add(pivot)
      return { pivot, spin, speed: cfg.speed }
    })

    // ── sizing ──
    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      nodeMat.uniforms.uScale.value = renderer.domElement.height / (2 * Math.tan((camera.fov * Math.PI) / 360))
    }
    resize()
    window.addEventListener('resize', resize)

    // ── theme: rings and halo switch colour; blending stays normal so it works on both backgrounds ──
    let dark = getTheme() === 'dark'
    const onTheme = (e) => {
      dark = e.detail === 'dark'
      ringMat.color.set(dark ? '#e6e8f2' : '#15171c')
    }
    ringMat.color.set(dark ? '#e6e8f2' : '#15171c')
    window.addEventListener('themechange', onTheme)

    // ── input ──
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, fx: 0, fy: 0, active: false }
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = (e.clientY / window.innerHeight) * 2 - 1
      mouse.active = true
    }
    const onLeave = () => {
      mouse.active = false
    }
    let rippleStart = -1
    let wantRipple = false
    const onDown = () => {
      wantRipple = true
    }
    if (!reduceMotion) {
      window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointerdown', onDown, { passive: true })
      document.addEventListener('pointerleave', onLeave)
    }

    // ── intro starts when the preloader lifts ──
    let introStart = -1
    const offReady = onReady(() => {
      introStart = performance.now()
    })

    // ── loop ──
    const clock = new THREE.Clock()
    const worldMouse = new THREE.Vector3()
    const ndc = new THREE.Vector3()
    let raf = 0
    let time = 0
    let lastY = window.scrollY
    let scrollVel = 0
    const tmpC = new THREE.Color()

    const frame = () => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(clock.getDelta(), 0.05)
      if (!reduceMotion) time += dt
      shared.uTime.value = time

      if (!reduceMotion) {
        shared.uIntro.value = introStart < 0 ? 0 : clamp((performance.now() - introStart) / 3600, 0, 1)
      }
      const intro = shared.uIntro.value

      const w = window.innerWidth
      const wide = w > 1000
      const y = window.scrollY
      const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      const page = clamp(y / maxY, 0, 1)
      const e = smooth(clamp(y / (window.innerHeight * 0.9), 0, 1))

      scrollVel = lerp(scrollVel, (y - lastY) / Math.max(dt, 0.001), 0.08)
      lastY = y
      const vAbs = clamp(Math.abs(scrollVel) / 2600, 0, 1)

      // pointer smoothing (slow for parallax, fast for the repel field)
      mouse.sx = lerp(mouse.sx, mouse.x, 0.04)
      mouse.sy = lerp(mouse.sy, mouse.y, 0.04)
      mouse.fx = lerp(mouse.fx, mouse.x, 0.2)
      mouse.fy = lerp(mouse.fy, mouse.y, 0.2)

      // placement: right of the hero, then drifting to the page edge
      const heroX = wide ? 2.7 : 0
      const heroY = wide ? 0 : 1.7
      const sideX = wide ? 6.2 : 0
      net.position.x = lerp(heroX, sideX, e)
      net.position.y = lerp(heroY, 0, e)
      net.scale.setScalar((wide ? 1 : 0.78) * lerp(1, 0.9, e))
      camera.position.z = 9 + e * 0.8

      net.rotation.y = time * 0.08 + y * 0.0012 + mouse.sx * 0.35
      net.rotation.x = Math.sin(time * 0.1) * 0.15 + y * 0.0004 + mouse.sy * 0.2
      net.updateMatrixWorld()

      // pointer → network local space (for the repel field)
      if (mouse.active && !reduceMotion && e < 0.98) {
        ndc.set(mouse.fx, -mouse.fy, 0.5).unproject(camera)
        ndc.sub(camera.position).normalize()
        worldMouse.copy(camera.position).add(ndc.multiplyScalar(-camera.position.z / ndc.z))
        net.worldToLocal(worldMouse)
        shared.uMouse.value.copy(worldMouse)
      } else {
        shared.uMouse.value.set(999, 999, 999)
      }

      // click ripple
      if (wantRipple && !reduceMotion && intro > 0.8 && e < 0.9) {
        rippleStart = time
        shared.uRippleO.value.copy(shared.uMouse.value)
      }
      wantRipple = false
      if (rippleStart >= 0) {
        const t = time - rippleStart
        if (t > 3.2) {
          rippleStart = -1
          shared.uRipple.value = -1
        } else {
          shared.uRipple.value = t
        }
      }

      // orb: breathes harder with scroll speed, palette drifts through the page
      orb.rotation.y = time * 0.15 + scrollVel * 0.0002
      orb.rotation.x = time * 0.07
      orbMat.uniforms.uAmp.value = 0.2 + vAbs * 0.32
      const shift = 0.5 - 0.5 * Math.cos(page * Math.PI * 2)
      for (let k = 0; k < 3; k++) {
        tmpC.copy(ORB_A[k]).lerp(ORB_B[k], shift)
        orbMat.uniforms['uC' + (k + 1)].value.copy(tmpC)
      }

      // rings spin up when you scroll fast
      const ringIntro = easeOutBack(clamp((intro - 0.25) / 0.6, 0, 1))
      rings.forEach((r, i) => {
        r.spin.rotation.z += dt * r.speed * (1 + vAbs * 5)
        r.pivot.scale.setScalar(Math.max(0.0001, ringIntro))
        r.pivot.rotation.y += dt * 0.05 * (i + 1)
      })

      const fade = lerp(wide ? 1 : 0.5, wide ? 0.26 : 0.16, e)
      nodeMat.uniforms.uOpacity.value = fade
      lineMat.uniforms.uOpacity.value = lerp(wide ? 1 : 0.5, 0.35, e)
      orbMat.uniforms.uOpacity.value = lerp(wide ? 1 : 0.6, wide ? 0.34 : 0.2, e)
      ringMat.opacity = (dark ? 0.3 : 0.22) * fade
      glowMat.opacity = (dark ? 0.85 : 0.6) * fade * smooth(clamp(intro * 2, 0, 1))

      renderer.render(scene, camera)
    }
    frame()

    return () => {
      cancelAnimationFrame(raf)
      offReady()
      window.removeEventListener('resize', resize)
      window.removeEventListener('themechange', onTheme)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
      ;[nodeGeo, lineGeo, orb.geometry, ...ringGeos].forEach((g) => g.dispose())
      ;[nodeMat, lineMat, orbMat, glowMat, ringMat, satMat].forEach((m) => m.dispose())
      glowTex.dispose()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} className="bg3d" aria-hidden="true" />
}
