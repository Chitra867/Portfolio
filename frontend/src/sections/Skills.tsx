import { skillGroups } from '../data/skills'
import './Skills.css'

export default function Skills() {
  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-content">
        <p className="eyebrow">SKILLS & TOOLS</p>

        <h2 id="skills-heading">Tools behind the work.</h2>

        <p className="skills-intro">
          Technologies I use and continue to learn across web, mobile,
          and backend development.
        </p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.id}>
              <h3>{group.title}</h3>

              <ul className="skills-list">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}