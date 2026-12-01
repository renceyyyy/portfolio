import { Link } from 'react-router-dom'
import { projects } from '../data/projects.js'
import Skills from '../components/Skills/Skills.jsx'
import CursorMascot from '../components/CursorMascot/CursorMascot.jsx'
import './Home.css'

const HERO_WORDS = 'Laurence James S. Balon'.split(' ')

const CONTACT_DETAILS = [
  {
    label: 'Email',
    value: 'laurence2314balon@gmail.com',
    href: 'mailto:laurence2314balon@gmail.com',
  },
  {
    label: 'GitHub',
    value: '@renceyyyy',
    href: 'https://github.com/renceyyyy',
  },
  {
    label: 'Phone',
    value: '0950 466 0991',
    href: 'tel:09504660991',
  },
  {
    label: 'Location',
    value: 'Blk 21 Lot 6, Emerald St., Juana 1, Binan, Laguna',
  },
  {
    label: 'LinkedIn',
    value: 'Laurence James Balon',
    href: 'https://www.linkedin.com/in/laurence-james-balon-655218276/',
  },
  {
    label: 'Facebook',
    value: 'laurence.balon.31',
    href: 'https://www.facebook.com/laurence.balon.31',
  },
]

export default function Home() {
  const selected = projects.slice(0, 3)

  return (
    <div className="home">
      <div className="container">
        {/* Hero */}
        <section className="hero">
          <div className="hero__content">
            <div className="hero__top" data-reveal>
              <span className="hero__avatar">
                <span className="hero__avatar-fallback" aria-hidden="true">
                  LB
                </span>
                <img
                  src="/picture.webp"
                  alt="Portrait of Laurence James Balon"
                  decoding="async"
                  fetchPriority="high"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
              </span>
              <span className="status">
                <span className="status__dot" aria-hidden="true" />
                Open to collaboration
              </span>
            </div>

            <h1 className="hero__title" data-reveal style={{ '--delay': 1 }}>
              {HERO_WORDS.map((word, index) => (
                <span className="hero__word" key={`${word}-${index}`} data-stagger>
                  {word}
                  {index < HERO_WORDS.length - 1 ? '\u00a0' : ''}
                </span>
              ))}
            </h1>

            <p className="hero__lede" data-reveal style={{ '--delay': 2 }}>
              Full-stack developer and IT student based in Laguna, Philippines. I build calm,
              considered web experiences — dashboards, systems, and interfaces that get out of the
              way.
            </p>

            <div className="hero__actions" data-reveal style={{ '--delay': 3 }}>
              <Link to="/contact" className="btn btn--primary">
                Get in touch
              </Link>
              <Link to="/projects" className="btn btn--ghost">
                View projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="hero__mascot" data-reveal style={{ '--delay': 2 }}>
            <CursorMascot inline size="clamp(112px, 15vw, 168px)" deadZone={100} />
          </div>
        </section>

        {/* About */}
        <section className="block" data-reveal>
          <h2 className="eyebrow block__label">About</h2>
          <div className="block__body">
            <p>
              Hi, I&apos;m Laurence — welcome to my personal site. I care about the small details
              that make software feel calm, quick, and dependable, and I&apos;m happiest when
              I&apos;m solving a technical problem or learning a new tool.
            </p>
            <p>
              As a student I&apos;ve built systems with Laravel, PHP, MySQL, and React — from a
              sales and POS module to a barangay management platform. I&apos;m looking for
              opportunities to learn from experienced teams and ship work that matters.
            </p>
            <Link to="/resume" className="more-link">
              View full résumé <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* Toolkit */}
        <section className="block" data-reveal>
          <h2 className="eyebrow block__label">TechStack</h2>
          <div className="block__body">
            <Skills />
          </div>
        </section>

        {/* Selected work */}
        <section className="block" data-reveal>
          <h2 className="eyebrow block__label">Selected work</h2>
          <div className="block__body">
            <div className="work-list">
              {selected.map((project) => (
                <Link to="/projects" key={project.id} className="work">
                  <span className="work__thumb" aria-hidden="true">
                    {project.image && (
                      <img src={project.image} alt="" loading="lazy" decoding="async" />
                    )}
                  </span>
                  <span className="work__main">
                    <span className="work__title">{project.title}</span>
                    <span className="work__desc">{project.description}</span>
                  </span>
                  <span className="work__arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              ))}
            </div>
            <Link to="/projects" className="more-link">
              All projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        {/* Contact details */}
        <section className="block" data-reveal>
          <h2 className="eyebrow block__label">Contact</h2>
          <div className="block__body">
            <div className="link-list">
              {CONTACT_DETAILS.map((detail) => {
                const content = (
                  <>
                    <span className="link-row__label">{detail.label}</span>
                    <span className="link-row__value">
                      {detail.value}
                      {detail.href && <span aria-hidden="true">↗</span>}
                    </span>
                  </>
                )

                if (!detail.href) {
                  return (
                    <div key={detail.label} className="link-row link-row--static" data-stagger>
                      {content}
                    </div>
                  )
                }

                const isExternal = !detail.href.startsWith('mailto:') && !detail.href.startsWith('tel:')

                return (
                  <a
                    key={detail.label}
                    className="link-row"
                    data-stagger
                    href={detail.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                  >
                    {content}
                  </a>
                )
              })}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
