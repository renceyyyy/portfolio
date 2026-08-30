import { useState, useEffect } from 'react'
import { projects } from '../data/projects.js'
import './Projects.css'

export default function Projects() {
  const [lightbox, setLightbox] = useState(null) // { images, index, title }
  const openLightbox = (project, index = 0) => {
    const images = project.images?.length ? project.images : (project.image ? [project.image] : [])
    if (!images.length) return
    setLightbox({ images, index, title: project.title })
  }
  const closeLightbox = () => setLightbox(null)
  const prev = () => setLightbox((lb) => ({ ...lb, index: (lb.index - 1 + lb.images.length) % lb.images.length }))
  const next = () => setLightbox((lb) => ({ ...lb, index: (lb.index + 1) % lb.images.length }))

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
    <section className="projects-page">
      <div className="projects-header">
        <h1>Projects</h1>
        <p>
          A selection of things I&apos;ve built while learning Laravel, PHP, and modern web development — click any card for a closer look.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((p) => {
          const hasImages = p.images?.length || p.image
          return (
            <article key={p.id} className="project-card">
              <button
                type="button"
                className="project-card__media"
                onClick={() => openLightbox(p, 0)}
                aria-label={`View ${p.title} screenshots`}
                style={{ cursor: hasImages ? 'zoom-in' : 'default' }}
              >
                {p.image ? (
                  <img src={p.image} alt={p.title} loading="lazy" />
                ) : (
                  <div className="project-card__placeholder">{p.title} — add image</div>
                )}
                {p.images?.length > 1 && <span className="project-card__count">{p.images.length} images • click to view</span>}
              </button>

              <div className="project-card__body">
                <h3 className="project-card__title">{p.title}</h3>
                <p className="project-card__desc">{p.description}</p>

                <div className="project-card__tags">
                  {p.tags.map((t) => (
                    <span key={t} className="project-card__tag">{t}</span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={p.links.live || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn-project btn-project--live ${!p.links.live ? 'btn-project--disabled' : ''}`}
                  >
                    View Live
                  </a>
                  <a
                    href={p.links.github || '#'}
                    target="_blank"
                    rel="noreferrer"
                    className={`btn-project btn-project--code ${!p.links.github ? 'btn-project--disabled' : ''}`}
                  >
                    Code
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={closeLightbox} role="dialog" aria-modal="true">
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox__close" onClick={closeLightbox} aria-label="Close">×</button>
            <img className="lightbox__img" src={lightbox.images[lightbox.index]} alt={`${lightbox.title} ${lightbox.index + 1}`} />
            <div className="lightbox__bar">
              <button className="lightbox__nav" onClick={prev} aria-label="Previous">‹</button>
              <span className="lightbox__counter">{lightbox.index + 1} / {lightbox.images.length} — {lightbox.title}</span>
              <button className="lightbox__nav" onClick={next} aria-label="Next">›</button>
            </div>
            <div className="lightbox__thumbs">
              {lightbox.images.map((src, i) => (
                <button key={src + i} className={`lightbox__thumb ${i === lightbox.index ? 'lightbox__thumb--active' : ''}`} onClick={() => setLightbox((lb) => ({ ...lb, index: i }))}>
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
