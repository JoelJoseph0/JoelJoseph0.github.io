import { useEffect, useRef, useState } from 'react'
import { profile, trustedAi } from '../data/content'
import photo from '../assets/joel.jpg'
import SectionHead from './SectionHead'
import { Pin } from './icons'

function CountUp({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? value : 0)
  useEffect(() => {
    if (reduce) return
    const el = ref.current
    let raf
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min((now - start) / 1400, 1)
        setN(value * (1 - Math.pow(1 - t, 3)))
        if (t < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, reduce])
  return (
    <span ref={ref}>
      {n.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function About() {
  const frame = useRef(null)
  const onMove = (e) => {
    const el = frame.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`
  }
  const onLeave = () => (frame.current.style.transform = '')

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHead num="01" label="About" title="Engineer by day, teacher at heart." />
        <div className="about">
          <div className="about__photo reveal reveal--left">
            <div className="about__blob" aria-hidden="true" data-parallax="-0.08" />
            <div className="about__frame" ref={frame} onPointerMove={onMove} onPointerLeave={onLeave}>
              <img src={photo} alt="Portrait of Joel Joseph" width="863" height="1000" />
            </div>
            <span className="float float--a" data-parallax="0.1">
              <Pin width={14} height={14} /> {profile.location}
            </span>
            <span className="float float--b" data-parallax="-0.12">TCS · Associate System Engineer</span>
            <span className="float float--c" data-parallax="0.07">Claude Certified Architect</span>
          </div>

          <div className="about__text reveal reveal--right" style={{ '--d': '120ms' }}>
            <p className="lead">{profile.shortBio}</p>
            {profile.longBio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <div className="stats">
              {profile.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <b>
                    <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} />
                  </b>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
            <h3 className="mini">Beyond the keyboard</h3>
            <div className="interests">
              {profile.interests.map((it) => (
                <div className="interest" key={it.title}>
                  <span aria-hidden="true">{it.icon}</span>
                  <div>
                    <b>{it.title}</b>
                    <p>{it.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="trust reveal">
          <div className="trust__head">
            <h3>{trustedAi.title}</h3>
            <p>{trustedAi.text}</p>
          </div>
          <div className="trust__grid">
            {trustedAi.items.map((it, i) => (
              <div className="trust__item" key={it.name} style={{ '--d': `${i * 70}ms` }}>
                <i aria-hidden="true">{String(i + 1).padStart(2, '0')}</i>
                <b>{it.name}</b>
                <p>{it.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
