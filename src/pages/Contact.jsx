import './Contact.css'

export default function Contact() {
  const onSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    alert(`Thanks ${data.get('name')}! Message received.`)
    e.currentTarget.reset()
  }

  return (
    <section className="contact-page">
      <div className="contact-header">
        <h1>Contact</h1>
        <p>Have a project in mind, a job opportunity, or simply want to connect? Feel free to reach out through any of the contact methods below. I&apos;d love to hear from you.</p>
      </div>

      <div className="contact-layout">
        {/* Form - modern */}
        <div className="contact-card">
          <h3>Send a message</h3>
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input id="name" className="input" name="name" placeholder="Laurence James Balon" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input id="email" className="input" name="email" type="email" placeholder="you@example.com" required />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input id="subject" className="input" name="subject" placeholder="Project inquiry" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" className="textarea" name="message" placeholder="Tell me about your project..." required />
            </div>

            <button type="submit" className="btn-send">Send Message →</button>
          </form>
        </div>

        {/* Info - aligned to other sections card style */}
        <div className="contact-info">
          <div className="contact-card">
            <h3>Contact info</h3>
            <ul className="info-list">
              <li className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <a href="tel:09504660991">09504660991</a><br />
                  <span>Mon–Sat 8:00 AM – 6:00 PM</span>
                </div>
              </li>
              <li className="info-item">
                <span className="info-icon">✉</span>
                <div>
                  <a href="mailto:nizerref@gmail.com">laurence2314balon@gmail.com</a><br />
                  <span>Email for quotes & inquiries</span>
                </div>
              </li>
              <li className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <span>Binan<br />Laguna, Philippines</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-card">
            <h3>Connect</h3>
            <p style={{ fontSize: 14, color: 'var(--text)', margin: '0 0 12px' }}>Find me on these platforms:</p>
            <div className="contact-social">
              <a href="https://github.com/renceyyyy" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.facebook.com/laurence.balon.31" target="_blank" rel="noreferrer">Facebook</a>
              <a href="https://www.linkedin.com/in/laurence-james-balon-655218276/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
