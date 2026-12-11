import { useEffect, useState } from 'react'
import { profile, links } from '../data/content'
import { onReady } from '../lib/ready'
import { Arrow, Download, Github, Linkedin } from './icons'

const marquee = ['Java', 'Spring Boot', 'Kafka', 'React', 'Flutter', 'Python', 'LangChain', 'LangGraph', 'RAG', 'MCP', 'Kubernetes', 'FastAPI', 'AI agents', 'Firebase', 'PostgreSQL']
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/{}[]=+*#'

/** Cycles through words with a "decode" scramble: random glyphs resolve into each letter. */
function ScrambleWords({ words, hold = 2600 }) {
  const [text, setText] = useState(words[0])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let timer = 0
    let idx = 0
    let current = words[0]

    const scramble = (from, to) =>
      new Promise((resolve) => {
        const len = Math.max(from.length, to.length)
        const queue = Array.from({ length: len }, (_, k) => {
          const start = Math.floor(Math.random() * 10)
          return { from: from[k] || '', to: to[k] || '', start, end: start + 10 + Math.floor(Math.random() * 14) }
        })
        let frame = 0
        const step = () => {
          let out = ''
          let done = 0
          for (const q of queue) {
            if (frame >= q.end) {
              out += q.to
              done++
            } else if (frame >= q.start) {
              out += q.to === ' ' ? ' ' : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            } else out += q.from
          }
          setText(out)
          if (done === len) resolve()
          else {
            frame++
            raf = requestAnimationFrame(step)
          }
        }
        step()
      })

    const cycle = async () => {
      idx = (idx + 1) % words.length
      await scramble(current, words[idx])
      current = words[idx]
      timer = setTimeout(cycle, hold)
    }
    const off = onReady(() => {
      timer = setTimeout(cycle, 1800)
    })

    return () => {
      off()
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [words, hold])

  return (
    <span className="hero__roleword" aria-label={words.join(', ')}>
      <span aria-hidden="true">{text}</span>
    </span>
  )
}

export default function Hero() {
  const base = import.meta.env.BASE_URL
  const resumeHref = /^https?:/.test(links.resume) ? links.resume : `${base}${links.resume}`
  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill pill--live" style={{ '--k': 0 }}>
            <i /> {profile.openTo}
          </p>
          <p className="hero__hello" style={{ '--k': 1 }}>
            Hi, I am
          </p>
          <h1 className="hero__name" aria-label={profile.name}>
            {profile.name.split(' ').map((word, w) => (
              <span className="word" key={w} aria-hidden="true">
                {[...word].map((ch, c) => (
                  <span key={c} style={{ '--i': w * 6 + c }}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="hero__role" style={{ '--k': 2 }}>
            <ScrambleWords words={profile.roleWords} />
          </p>
          <p className="hero__tag" style={{ '--k': 3 }}>
            {profile.tagline}
          </p>
          <div className="hero__cta" style={{ '--k': 4 }}>
            <a className="btn btn--primary" href={resumeHref} download>
              <Download /> Resume
            </a>
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">
              <Github /> GitHub
            </a>
            <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
              <Linkedin /> LinkedIn
            </a>
          </div>
        </div>
        <a href="#about" className="hero__scroll" aria-label="Scroll to about">
          <span className="hero__mouse">
            <i />
          </span>
          Scroll <Arrow style={{ transform: 'rotate(90deg)' }} width={16} height={16} />
        </a>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
