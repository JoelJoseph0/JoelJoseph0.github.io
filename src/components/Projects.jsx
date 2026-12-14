import { useEffect, useRef, useState } from 'react'
import { projects, projectsIntro } from '../data/content'
import SectionHead from './SectionHead'
import { ArrowUpRight } from './icons'

/* Small illustrative diagrams, drawn in SVG, one per project. */

function StackVisual() {
  const boxes = [
    { x: 8, y: 14, w: 74, label: 'Web UI' },
    { x: 118, y: 14, w: 84, label: 'Spring Boot' },
    { x: 238, y: 14, w: 74, label: 'Kafka' },
    { x: 118, y: 92, w: 84, label: 'LLM + RAG' },
    { x: 238, y: 92, w: 74, label: 'Kubernetes' },
  ]
  return (
    <svg viewBox="0 0 320 140" role="img" aria-label="Diagram: front ends call Spring Boot services that talk over Kafka to an LLM and RAG service, all on Kubernetes">
      <g className="viz__flow" fill="none" strokeWidth="2">
        <path d="M82 32h36" />
        <path d="M202 32h36" />
        <path d="M160 50v42" />
        <path d="M275 50v42" />
        <path d="M202 110h36" />
      </g>
      {boxes.map((b) => (
        <g key={b.label}>
          <rect x={b.x} y={b.y} width={b.w} height="36" rx="10" className="viz__box" />
          <text x={b.x + b.w / 2} y={b.y + 22} textAnchor="middle" className="viz__txt">
            {b.label}
          </text>
        </g>
      ))}
      <text x="8" y="132" className="viz__cap">learner → services → events → AI</text>
    </svg>
  )
}

function EmbeddingsVisual() {
  const clusters = [
    { cx: 70, cy: 50, c: 'var(--indigo)', pts: [[0, 0], [14, 8], [-10, 14], [8, -14], [-16, -6], [20, -4]] },
    { cx: 200, cy: 40, c: 'var(--coral)', pts: [[0, 0], [12, 12], [-14, 10], [10, -12], [-8, -14], [22, 4]] },
    { cx: 150, cy: 105, c: 'var(--teal)', pts: [[0, 0], [16, 6], [-14, 8], [6, -14], [-18, -8]] },
  ]
  return (
    <svg viewBox="0 0 320 140" role="img" aria-label="Diagram: embeddings plotted in clusters with a query point connected to its nearest neighbours">
      {clusters.map((cl, i) =>
        cl.pts.map(([dx, dy], j) => (
          <circle key={`${i}-${j}`} cx={cl.cx + dx} cy={cl.cy + dy} r="5" fill={cl.c} opacity=".85" className="viz__dot" style={{ animationDelay: `${(i * 6 + j) * 90}ms` }} />
        )),
      )}
      <g className="viz__flow" strokeWidth="1.6" fill="none">
        <path d="M262 98 L222 54" />
        <path d="M262 98 L212 52" />
        <path d="M262 98 L218 44" />
      </g>
      <circle cx="262" cy="98" r="9" fill="none" stroke="var(--ink)" strokeWidth="2" />
      <circle cx="262" cy="98" r="3.5" fill="var(--ink)" />
      <text x="276" y="124" className="viz__cap" textAnchor="end">query · top-3 similar</text>
    </svg>
  )
}

function ScannerVisual() {
  const nodes = [[40, 70], [95, 36], [95, 104], [160, 70], [225, 36], [225, 104], [285, 70]]
  const edges = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6]]
  const bad = new Set([2, 5])
  return (
    <svg viewBox="0 0 320 140" role="img" aria-label="Diagram: a dependency graph of code modules with two flagged as vulnerable">
      <g stroke="var(--line-strong)" strokeWidth="1.6">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={i}>
          {bad.has(i) && <circle cx={x} cy={y} r="16" className="viz__alert" />}
          <circle cx={x} cy={y} r="9" fill={bad.has(i) ? 'var(--coral)' : 'var(--indigo)'} />
        </g>
      ))}
      <text x="8" y="132" className="viz__cap">agents scan → findings flagged</text>
    </svg>
  )
}

/* App screenshots in a fanned stack of phone frames */
function PhonesVisual({ screens }) {
  const [c, setC] = useState(0) // index of the centre phone
  const n = screens.length
  const next = () => setC((v) => (v + 1) % n)
  const place = (i) => {
    const d = (i - c + n) % n
    return d === 0 ? 'c' : d === 1 ? 'r' : d === n - 1 ? 'l' : 'h'
  }
  return (
    <div className="phones-wrap">
      <div className="phones" onClick={next} data-cursor="Next">
        {screens.map((s, i) => (
          <figure key={s.src} className="phone" data-pos={place(i)}>
            <img src={s.src} alt={s.alt} loading="lazy" width="548" height="1192" />
          </figure>
        ))}
      </div>
      {n > 3 && (
        <div className="phones__dots" role="group" aria-label="Choose screenshot">
          {screens.map((s, i) => (
            <button key={s.src} type="button" className={i === c ? 'is-on' : ''} aria-label={`Show screenshot ${i + 1} of ${n}`} aria-pressed={i === c} onClick={() => setC(i)} />
          ))}
        </div>
      )}
    </div>
  )
}

/* A wide screen with a phone in front: the same app in both layouts. Cycles by itself while on screen. */
function DevicesVisual({ wide, phones }) {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const ref = useRef(null)
  const w = i % wide.length
  const next = () => setI((v) => v + 1)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer = 0
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(timer)
        if (e.isIntersecting) timer = setInterval(() => setI((v) => v + 1), 3600)
      },
      { threshold: 0.4 },
    )
    io.observe(ref.current)
    return () => {
      io.disconnect()
      clearInterval(timer)
    }
  }, [paused])

  const hover = (value) => (e) => e.pointerType === 'mouse' && setPaused(value)

  return (
    <div className="devices-wrap" ref={ref} onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
      <div className="devices" onClick={next} data-cursor="Next">
        <div className="devices__screen">
          {wide.map((s, k) => (
            <img key={s.src} src={s.src} alt={s.alt} className={k === w ? 'is-on' : ''} aria-hidden={k !== w} loading="lazy" width="1400" height="875" />
          ))}
        </div>
        <div className="devices__phone">
          {phones.map((s, k) => (
            <img key={s.src} src={s.src} alt={s.alt} className={k === i % phones.length ? 'is-on' : ''} aria-hidden={k !== i % phones.length} loading="lazy" width="548" height="1186" />
          ))}
        </div>
      </div>
      <div className="devices__bar">
        <span className="devices__label">{wide[w].label}</span>
        <div className="phones__dots" role="group" aria-label="Choose screenshot">
          {wide.map((s, k) => (
            <button key={s.src} type="button" className={k === w ? 'is-on' : ''} aria-label={`Show ${s.label}`} aria-pressed={k === w} onClick={() => setI(k)} />
          ))}
        </div>
      </div>
    </div>
  )
}

const visuals = { stack: StackVisual, embeddings: EmbeddingsVisual, scanner: ScannerVisual }

function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const Visual = visuals[p.visual]
  const onMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    const tilt = p.wide ? 0.3 : 1 // a full-width card needs a gentler tilt
    el.style.setProperty('--rx', `${(0.5 - y) * 5 * tilt}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * 7 * tilt}deg`)
    el.style.setProperty('--mx', `${x * 100}%`)
    el.style.setProperty('--my', `${y * 100}%`)
  }
  const onLeave = () => {
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
  }
  return (
    <article className={`proj card reveal ${p.wide ? 'proj--wide' : p.devices ? 'proj--media' : ''}`} ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} style={{ '--d': `${i * 100}ms` }}>
      <div className="proj__glow" aria-hidden="true" />
      <div className={`proj__viz ${p.screens ? 'proj__viz--phones' : ''}`} style={p.accent ? { '--viz': p.accent } : undefined}>
        {p.devices ? <DevicesVisual {...p.devices} /> : p.screens ? <PhonesVisual screens={p.screens} /> : <Visual />}
      </div>
      <div className="proj__body">
        <p className="kicker">
          <span>{String(i + 1).padStart(2, '0')}</span> {p.kicker}
        </p>
        <h3 className="proj__title">
          {p.icon && <img className="proj__icon" src={p.icon} alt="" width="44" height="44" />}
          {p.title}
        </h3>
        <p className="proj__sum">{p.summary}</p>
        <ul className="ticks">
          {p.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
        <div className="chips">
          {p.tech.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>
        {p.links.length > 0 && (
          <div className="proj__links">
            {p.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="btn btn--primary">
                {l.label} <ArrowUpRight width={16} height={16} />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead
          num="03"
          label="Projects"
          title="Things I have built."
          intro={projectsIntro}
        />
        <div className="projs">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
