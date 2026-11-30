import { useState, useEffect } from 'react'
import { certificates } from '../data/certificates.js'
import './Certificates.css'

export default function Certificates() {
  const [lightbox, setLightbox] = useState(null) // { src, title }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="page container">
      <header className="page-head" data-reveal>
        <p className="eyebrow" data-stagger>
          Learning
        </p>
        <h1 data-stagger>Certificates</h1>
        <p data-stagger>
          Courses and certifications I&apos;ve completed along the way — a record of the things
          I&apos;ve been studying in networking, security, and software.
        </p>
      </header>

      <div className="certs-grid">
        {certificates.map((cert, index) => (
          <article
            key={cert.id}
            className="cert"
            data-reveal
            style={{ '--delay': index }}
          >
            <button
              type="button"
              className="cert__media"
              onClick={() => cert.image && setLightbox({ src: cert.image, title: cert.title })}
              aria-label={`View ${cert.title}`}
              disabled={!cert.image}
            >
              {cert.image ? (
                <img src={cert.image} alt="" loading="lazy" decoding="async" />
              ) : (
                <span className="cert__placeholder">No image yet</span>
              )}
            </button>

            <div className="cert__body">
              <h2 className="cert__title">{cert.title}</h2>
              {cert.date && <p className="cert__meta">{cert.date}</p>}
            </div>
          </article>
        ))}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close">
              ×
            </button>
            <img
              key={lightbox.src}
              className="lightbox__img"
              src={lightbox.src}
              alt={lightbox.title}
            />
            <div className="lightbox__bar">
              <span className="lightbox__counter">{lightbox.title}</span>
              <span className="lightbox__hint">Esc to close</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
