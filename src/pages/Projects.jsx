import { useState, useEffect } from 'react'
import { projects } from '../data/projects.js'
import './Projects.css'

export default function Projects() {
  const [lightbox, setLightbox] = useState(null) // { images, index, title }

  const openLightbox = (project, index = 0) => {
    const images = project.images?.length ? project.images : project.image ? [project.image] : []
    if (!images.length) return
    setLightbox({ images, index, title: project.title, dir: 0 })
  }

  const closeLightbox = () => setLightbox(null)

  const prev = () =>
    setLightbox((lb) => ({
      ...lb,
      dir: -1,
      index: (lb.index - 1 + lb.images.length) % lb.images.length,
    }))

  const next = () =>
    setLightbox((lb) => ({
      ...lb,
      dir: 1,
      index: (lb.index + 1) % lb.images.length,
    }))

  useEffect(() => {
    const onKey = (e) => {
      if (!lightbox) return
      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <section className="page container">
      <header className="page-head" data-reveal>
        <p className="eyebrow" data-stagger>
          Work
        </p>
        <h1 data-stagger>Projects</h1>
        <p data-stagger>
          A selection of systems and sites I&apos;ve built while learning Laravel, PHP, and modern
          web development. Open any screenshot for a closer look.
        </p>
      </header>

      <div className="project-list">
        {projects.map((project, index) => {
          const images = project.images?.length ? project.images : project.image ? [project.image] : []
          const hasLive = Boolean(project.links?.live)
          const hasCode = Boolean(project.links?.github)

          return (
            <article
              key={project.id}
              className="project"
              data-reveal
              style={{ '--delay': index }}
            >
              <button
                type="button"
                className="project__media"
                onClick={() => openLightbox(project, 0)}
                aria-label={`View ${project.title} screenshots`}
                disabled={!images.length}
              >
                {project.image ? (
                  <img src={project.image} alt="" loading="lazy" decoding="async" />
                ) : (
                  <span className="project__placeholder">{project.title}</span>
                )}
                {images.length > 0 && (
                  <span className="project__hint">
                    {images.length > 1 ? `${images.length} images` : 'View'}
                  </span>
                )}
              </button>

              <div className="project__body">
                <div className="project__head">
                  <span className="project__index">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="project__title">{project.title}</h2>
                </div>

                <p className="project__desc">{project.description}</p>

                <ul className="project__tags">
                  {project.tags.map((tag) => (
                    <li key={tag} data-stagger>
                      {tag}
                    </li>
                  ))}
                </ul>

                {(hasLive || hasCode) && (
                  <div className="project__links">
                    {hasLive && (
                      <a
                        className="text-link"
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site <span aria-hidden="true">↗</span>
                      </a>
                    )}
                    {hasCode && (
                      <a
                        className="text-link"
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Source <span aria-hidden="true">↗</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true">
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox__close" onClick={closeLightbox} aria-label="Close">
              ×
            </button>
            <img
              key={`${lightbox.images[lightbox.index]}-${lightbox.index}`}
              className="lightbox__img"
              src={lightbox.images[lightbox.index]}
              alt={`${lightbox.title} ${lightbox.index + 1}`}
              style={{ '--slide-dir': lightbox.dir }}
            />
            <div className="lightbox__bar">
              <button className="lightbox__nav" onClick={prev} aria-label="Previous image">
                ‹
              </button>
              <span className="lightbox__counter">
                {lightbox.index + 1} / {lightbox.images.length} — {lightbox.title}
              </span>
              <button className="lightbox__nav" onClick={next} aria-label="Next image">
                ›
              </button>
              <span className="lightbox__hint">← → navigate · Esc close</span>
            </div>
            <div className="lightbox__thumbs">
              {lightbox.images.map((src, i) => (
                <button
                  key={src + i}
                  className={`lightbox__thumb ${i === lightbox.index ? 'lightbox__thumb--active' : ''}`}
                  onClick={() => setLightbox((lb) => ({ ...lb, index: i }))}
                  aria-label={`Image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
