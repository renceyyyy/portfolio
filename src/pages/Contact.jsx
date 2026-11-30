import { useState } from 'react'
import Toast from '../components/Toast/Toast.jsx'
import { useToasts } from '../hooks/useToasts.js'
import { CONTACT_EMAIL, sendMessage } from '../lib/contactApi.js'
import './Contact.css'

const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/renceyyyy' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/laurence-james-balon-655218276/' },
  { label: 'Facebook', href: 'https://www.facebook.com/laurence.balon.31' },
]

const IDLE_NOTE = 'Usually replies within a day'

export default function Contact() {
  // idle | sending | sent | mailto | error
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')
  const { toasts, push, dismiss } = useToasts()

  const isSending = status === 'sending'

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget

    const values = Object.fromEntries(
      [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()])
    )

    if (!values.name || !values.email || !values.subject || !values.message) {
      setStatus('error')
      setError('Please fill in every field before sending.')
      push('Please fill in every field before sending.', 'error')
      return
    }

    setStatus('sending')
    setError('')

    try {
      const result = await sendMessage(values)
      form.reset()
      const sent = result.mode === 'mailto'
      setStatus(sent ? 'mailto' : 'sent')
      push(sent ? 'Opening your email app…' : 'Message sent — thanks!')
    } catch (err) {
      const message =
        err?.name === 'AbortError'
          ? 'The request timed out — please try again.'
          : `Couldn’t send right now. Email me directly at ${CONTACT_EMAIL}.`
      setStatus('error')
      setError(message)
      push(message, 'error')
    }
  }

  const clearStatus = () => {
    if (status === 'idle' || status === 'sending') return
    setStatus('idle')
    setError('')
  }

  const note =
    status === 'sending'
      ? 'Sending…'
      : status === 'sent'
        ? 'Message sent — thanks, I’ll get back to you soon.'
        : status === 'mailto'
          ? 'Your email app should have opened with the message ready to send.'
          : status === 'error'
            ? error
            : IDLE_NOTE

  return (
    <section className="page container">
      <header className="page-head" data-reveal>
        <p className="eyebrow" data-stagger>
          Contact
        </p>
        <h1 data-stagger>Let&apos;s build something</h1>
        <p data-stagger>
          Have a project in mind, a role to fill, or just want to say hello? Send a note and
          I&apos;ll get back to you as soon as I can.
        </p>
      </header>

      <div className="contact-grid">
        <form className="form" data-reveal onSubmit={onSubmit} onInput={clearStatus}>
          <div className="form__row">
            <div className="field" data-stagger>
              <label htmlFor="name">Name</label>
              <input id="name" name="name" placeholder="Your name" required autoComplete="name" />
            </div>
            <div className="field" data-stagger>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="field" data-stagger>
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" placeholder="What is this about?" required />
          </div>

          <div className="field" data-stagger>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              placeholder="Tell me a little about it…"
              required
            />
          </div>

          <div className="form__footer" data-stagger>
            <button
              type="submit"
              className="btn btn--primary"
              disabled={isSending}
              aria-busy={isSending}
            >
              {isSending ? 'Sending…' : 'Send message'}
            </button>
            <span
              className={`form__note ${
                status === 'error'
                  ? 'form__note--error'
                  : status === 'sent' || status === 'mailto'
                    ? 'form__note--ok'
                    : ''
              }`}
              role={status === 'error' ? 'alert' : 'status'}
              aria-live={status === 'error' ? 'assertive' : 'polite'}
            >
              {note}
            </span>
          </div>
        </form>

        <aside className="aside" data-reveal>
          <div className="aside__block" data-stagger>
            <p className="eyebrow">Direct</p>
            <div className="aside__list">
              <a className="aside__link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              <a className="aside__link" href="tel:09504660991">
                0950 466 0991
              </a>
            </div>
          </div>

          <div className="aside__block" data-stagger>
            <p className="eyebrow">Based in</p>
            <div className="aside__list">
              <span className="aside__text">Binan, Laguna</span>
              <span className="aside__muted">Philippines · Mon–Sat, 8am–6pm</span>
            </div>
          </div>

          <div className="aside__block" data-stagger>
            <p className="eyebrow">Elsewhere</p>
            <div className="aside__list">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  className="aside__link aside__link--row"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <Toast toasts={toasts} onDismiss={dismiss} />
    </section>
  )
}
