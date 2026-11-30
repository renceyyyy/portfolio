import { Link } from 'react-router-dom'
import Skills from '../components/Skills/Skills.jsx'
import { education, experiences, objective, skillGroups } from '../data/resume.js'
import './Resume.css'

export default function Resume() {
  return (
    <section className="page container resume">
      <header className="page-head" data-reveal>
        <p className="eyebrow" data-stagger>
          Résumé
        </p>
        <h1 data-stagger>Experience &amp; background</h1>
        <div className="resume__contact" data-stagger>
          <span>Laurence James S. Balon</span>
          <span aria-hidden="true">·</span>
          <a href="mailto:laurence2314balon@gmail.com">laurence2314balon@gmail.com</a>
          <span aria-hidden="true">·</span>
          <a href="tel:09504660991">0950 466 0991</a>
          <span aria-hidden="true">·</span>
          <a href="https://github.com/renceyyyy" target="_blank" rel="noreferrer">
            @renceyyyy
          </a>
          <span aria-hidden="true">·</span>
          <span>Blk 21 Lot 6, Emerald St., Juana 1, Binan, Laguna</span>
        </div>
      </header>

      <section className="resume-block" data-reveal>
        <h2 className="eyebrow resume-block__label">Objective</h2>
        <div className="resume-block__body">
          <p>{objective}</p>
        </div>
      </section>

      <section className="resume-block" data-reveal>
        <h2 className="eyebrow resume-block__label">Experience</h2>
        <div className="resume-block__body resume-entries">
          {experiences.map((job, index) => (
            <article
              key={job.id}
              className="entry"
              data-reveal
              style={{ '--delay': index }}
            >
              <div className="entry__meta">
                <span>{job.role}</span>
                <span aria-hidden="true">·</span>
                <span>{job.context}</span>
              </div>

              <h3 className="entry__title">{job.title}</h3>

              <ul className="entry__bullets">
                {job.bullets.map((bullet) => (
                  <li key={bullet} data-stagger>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="entry__tags">
                {job.stack.map((tech) => (
                  <span key={tech} data-stagger>
                    {tech}
                  </span>
                ))}
              </div>

              {job.project && (
                <Link to="/projects" className="more-link entry__more">
                  Related projects <span aria-hidden="true">→</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="resume-block" data-reveal>
        <h2 className="eyebrow resume-block__label">Education</h2>
        <div className="resume-block__body">
          {education.map((item) => (
            <div key={item.school} className="education">
              <p className="education__school">
                {item.school}
                <span>{item.period}</span>
              </p>
              <p className="education__degree">{item.degree}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="resume-block" data-reveal>
        <h2 className="eyebrow resume-block__label">Technical skills</h2>
        <div className="resume-block__body">
          {skillGroups.map((group) => (
            <div key={group.label} className="skill-group">
              <p className="eyebrow skill-group__label">{group.label}</p>
              <Skills items={group.items} />
            </div>
          ))}
        </div>
      </section>

      <section className="resume-block resume-block--last" data-reveal>
        <h2 className="eyebrow resume-block__label">More</h2>
        <div className="resume-block__body resume__more">
          <Link to="/projects" className="text-link">
            Projects <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/certificates" className="text-link">
            Certificates <span aria-hidden="true">↗</span>
          </Link>
          <Link to="/contact" className="text-link">
            Contact <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </section>
  )
}
