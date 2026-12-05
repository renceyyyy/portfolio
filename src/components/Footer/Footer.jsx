import { Link } from 'react-router-dom'
import { CONTACT_EMAIL } from '../../lib/contactApi.js'
import './Footer.css'

const FOOTER_LINKS = [
  { label: 'Projects', to: '/projects' },
  { label: 'Résumé', to: '/resume' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'Play', to: '/play' },
  { label: 'Contact', to: '/contact' },
]

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/renceyyyy' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/laurence-james-balon-655218276/' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__cta" data-reveal>
            <h2>
              Do you have
              <br />
              any questions?
            </h2>
            <p>Feel free to send me an email</p>
            <a className="site-footer__button" href={`mailto:${CONTACT_EMAIL}`}>
              Send me an email
            </a>
          </div>

          <div className="site-footer__meta" data-reveal>
            <div className="site-footer__block">
              <span className="site-footer__label">Contact</span>
              <a className="site-footer__value" href="tel:+639504660991">
                0950 466 0991
              </a>
            </div>

            <div className="site-footer__block">
              <span className="site-footer__label">Opening hours</span>
              <span className="site-footer__value">Mon–Sat, 8am–6pm</span>
            </div>

            <nav className="site-footer__nav" aria-label="Footer">
              {FOOTER_LINKS.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© {new Date().getFullYear()} Laurence James S. Balon</span>
          <nav className="site-footer__legal" aria-label="Social">
            {SOCIALS.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                {social.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <svg viewBox="0 0 1000 120" preserveAspectRatio="none" focusable="false">
            <defs>
              <linearGradient id="footer-wordmark-fade" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="currentColor" stopOpacity="0.7" />
                <stop offset="0.45" stopColor="currentColor" stopOpacity="0.45" />
                <stop offset="0.78" stopColor="currentColor" stopOpacity="0.18" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0" />
              </linearGradient>
            </defs>
            <text
              x="0"
              y="112"
              textLength="570"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-wordmark-fade)"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
              fontSize="140"
              fontWeight="500"
            >
              LAURENCE
            </text>
            <rect x="582" y="102" width="26" height="10" fill="#ff2e74" />
            <text
              x="618"
              y="112"
              textLength="382"
              lengthAdjust="spacingAndGlyphs"
              fill="url(#footer-wordmark-fade)"
              fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
              fontSize="140"
              fontWeight="500"
            >
              BALON
            </text>
          </svg>
        </div>
      </div>
    </footer>
  )
}
