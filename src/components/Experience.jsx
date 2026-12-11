import { experience } from '../data/content'
import SectionHead from './SectionHead'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          num="02"
          label="Experience"
          title="Where I have been building."
          intro="Production Java, React and GenAI work at TCS, and a year of helping other developers get started."
        />
        <ol className="timeline">
          {experience.map((job, i) => (
            <li className="tl reveal" key={job.role} style={{ '--d': `${i * 100}ms` }}>
              <span className={`tl__dot ${job.current ? 'is-live' : ''}`} aria-hidden="true" />
              <div className="card tl__card">
                <div className="tl__top">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="tl__org">
                      {job.org} <span>· {job.place}</span>
                    </p>
                  </div>
                  <span className="tl__period">{job.period}</span>
                </div>
                <ul className="ticks">
                  {job.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="chips">
                  {job.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
