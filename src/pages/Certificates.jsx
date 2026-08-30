import { useState, useEffect } from 'react'
import { certificates } from '../data/certificates.js'
import './Certificates.css'

export default function Certificates() {
  const [lightbox, setLightbox] = useState(null) // { src, title }

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section className="certs-page">
      <div className="certs-header">
        <h1>Certificates</h1>
        <p>
          A collection of my completed courses, certifications, and achievements that showcase my continuous learning and professional growth.
        </p>
      </div>

      <div className="certs-grid">
        {certificates.map((c) => (
          <article key={c.id} className="cert-card">
            <button className="cert-card__media" onClick={() => c.image && setLightbox({ src: c.image, title: c.title })} aria-label={`View ${c.title}`}>
              {c.image ? (
                <img src={c.image} alt={c.title} loading="lazy" />
              ) : (
                <div className="cert-card__placeholder">No image — add to /certificates/</div>
              )}
            </button>

            <div className="cert-card__body">
              <h3 className="cert-card__title">{c.title}</h3>
              <span className="cert-card__meta">{c.date}</span>
              <div className="cert-card__tags">
                {c.tags.map((t) => (
                  <span key={t} className="cert-card__tag">{t}</span>
                ))}
              </div>
              <button className="cert-card__view" onClick={() => c.image && setLightbox({ src: c.image, title: c.title })} disabled={!c.image}>
                {c.image ? 'View Certificate' : 'No image yet'}
              </button>
            </div>
          </article>
        ))}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)} role="dialog" aria-modal="true">
          <div className="lightbox__inner" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 900 }}>
            <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close">×</button>
            <img className="lightbox__img" src={lightbox.src} alt={lightbox.title} style={{ maxHeight: '80vh' }} />
            <div className="lightbox__bar" style={{ justifyContent: 'center' }}>
              <span className="lightbox__counter">{lightbox.title}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
