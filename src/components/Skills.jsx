import { skillGroups, studiedOnly } from '../data/content'
import SectionHead from './SectionHead'
import SkillSphere from './SkillSphere'

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHead
          num="04"
          label="Skills"
          title="The toolbox."
          intro="Grab the sphere and spin it for the highlights, or read the full list on the right."
        />
        <div className="skills">
          <div className="skills__sphere reveal">
            <SkillSphere />
          </div>
          <div className="skills__groups">
            {skillGroups.map((g, i) => (
              <div className="sgroup reveal" key={g.name} style={{ '--d': `${i * 50}ms` }}>
                <h3>
                  <i className={`dot dot--${g.color}`} /> {g.name}
                </h3>
                <div className="chips">
                  {g.items.map((s) => (
                    <span className={`chip chip--${g.color}`} key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            <div className="sgroup sgroup--studied reveal">
              <h3>
                <i className="dot dot--muted" /> {studiedOnly.name}
              </h3>
              <div className="chips">
                {studiedOnly.items.map((s) => (
                  <span className="chip chip--ghost" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
