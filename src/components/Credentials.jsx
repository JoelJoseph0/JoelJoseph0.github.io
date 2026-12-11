import { certifications, training, education, links } from '../data/content'
import SectionHead from './SectionHead'
import { ArrowUpRight, Award } from './icons'

function CertCard({ c, i }) {
  return (
    <article className={`cert card reveal ${c.featured ? 'cert--feat' : ''}`} style={{ '--d': `${i * 90}ms` }}>
      <div className={`cert__badge cert__badge--${c.color}`} aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <polygon points="50,4 91,27 91,73 50,96 9,73 9,27" />
        </svg>
        <span>{c.badge}</span>
      </div>
      <div className="cert__body">
        <p className="cert__issuer">{c.issuer}</p>
        <h3>{c.name}</h3>
        <p className="cert__status">{c.status}</p>
        {c.blurb && <p className="cert__blurb">{c.blurb}</p>}
        {c.skills.length > 0 && (
          <div className="chips">
            {c.skills.map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionHead
          num="05"
          label="Certifications"
          title="Certifications and training."
          intro="Professional credentials in AI architecture and applied GenAI across Anthropic, Microsoft and Google Cloud, plus hands-on courses in Flutter and AWS."
        />
        <div className="certs">
          {certifications.map((c, i) => (
            <CertCard c={c} i={i} key={c.name} />
          ))}
        </div>
        <h3 className="mini certs__sub reveal">Courses and training</h3>
        <div className="certs certs--small">
          {training.map((c, i) => (
            <CertCard c={c} i={i} key={c.name} />
          ))}
        </div>
        <p className="certs__link reveal">
          <a className="btn" href={links.credly} target="_blank" rel="noreferrer">
            <Award /> View all on Credly <ArrowUpRight width={16} height={16} />
          </a>
        </p>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section id="education" className="section section--tight">
      <div className="container">
        <SectionHead num="06" label="Education" title="Always still learning." />
        <div className="edu">
          {education.map((e, i) => (
            <div className="edu__item card reveal" key={e.degree} style={{ '--d': `${i * 100}ms` }}>
              <span className="edu__period">{e.period}</span>
              <h3>{e.degree}</h3>
              <p>{e.school}</p>
              {e.note && <small>{e.note}</small>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
