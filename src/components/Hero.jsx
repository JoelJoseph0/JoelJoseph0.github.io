import { useEffect, useState } from 'react'
import { profile, links } from '../data/content'
import { Arrow, Download, Github, Linkedin } from './icons'

const marquee = ['Java', 'Spring Boot', 'Kafka', 'React', 'Python', 'LangChain', 'LangGraph', 'RAG', 'MCP', 'Kubernetes', 'FastAPI', 'AI agents', 'Three.js', 'PostgreSQL']

export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % profile.roleWords.length), 2600)
    return () => clearInterval(t)
  }, [])

  const base = import.meta.env.BASE_URL
  const resumeHref = /^https?:/.test(links.resume) ? links.resume : `${base}${links.resume}`

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill pill--live">
            <i /> {profile.openTo}
          </p>
          <p className="hero__hello">Hi, I am</p>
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
          <p className="hero__role">
            <span key={i} className="hero__roleword">
              {profile.roleWords[i]}
            </span>
          </p>
          <p className="hero__tag">{profile.tagline}</p>
          <div className="hero__cta">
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
          <a href="#about" className="hero__scroll" aria-label="Scroll to about">
            <span /> Scroll <Arrow style={{ transform: 'rotate(90deg)' }} width={16} height={16} />
          </a>
        </div>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((m, k) => (
            <span key={k}>{m}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
