import { Link } from 'react-router-dom'
import SkillsMarquee from '../components/SkillsMarquee/SkillsMarquee.jsx'
import './Home.css'

export default function Home() {
  const profileSrc = '/picture.jpg'

  return (
    <div className="fb-profile">
      {/* Cover Photo - like Facebook */}
      <div className="fb-cover" role="img" aria-label="Cover photo" />

      {/* Header: Avatar + Name overlapping cover */}
      <div className="fb-header">
        <div className="fb-avatar-wrap">
          <img
            className="fb-avatar"
            src={profileSrc}
            alt="Profile"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
              const ph = e.currentTarget.nextElementSibling
              if (ph) ph.style.display = 'grid'
            }}
          />
          <div className="fb-avatar-placeholder" style={{ display: 'none' }}>
            👤
          </div>
        </div>

        <div className="fb-info">
          <h1>Laurence James Balon</h1>
          <p className="fb-info__subtitle">IT Student • Laguna, Philippines • Available for collaboration</p>
          <div className="fb-meta">
          </div>
          <div className="fb-actions">
            <Link to="/contact" className="fb-btn fb-btn--primary">✉ Contact</Link>
            <Link to="/projects" className="fb-btn fb-btn--secondary">▦ View Projects</Link>
          </div>
        </div>
      </div>



      {/* Content */}
      <div className="fb-content">
        <div className="fb-card">
          <h3>Intro</h3>
          <p style={{ marginTop: 12 }}>
            📍 Laguna, Philippines<br />
            🔗 <a href="https://github.com/renceyyyy" target="_blank" rel="noreferrer" style={{ color: '#0866ff', textDecoration: 'none', fontWeight: 600 }}>github.com/renceyyyy</a><br />
            📘 <a href="https://www.facebook.com/laurence.balon.31" target="_blank" rel="noreferrer" style={{ color: '#0866ff', textDecoration: 'none', fontWeight: 600 }}>facebook.com/laurence.balon.31</a><br />
            💼 <a href="https://www.linkedin.com/in/laurence-james-balon-655218276/" target="_blank" rel="noreferrer" style={{ color: '#0866ff', textDecoration: 'none', fontWeight: 600 }}>linkedin.com/in/laurence-james-balon-655218276</a><br />
            📞 <a href="tel:09504660991" style={{ color: '#0866ff', textDecoration: 'none', fontWeight: 600 }}>09504660991</a><br />
          </p>
        </div>

        <div className="fb-card">
          <h3>About me</h3>
          <p>
            Hi, I&apos;m Laurence — welcome to my personal site. I am passionate about learning new tools, solving technical problems, and improving my understanding of how modern systems and applications work. As a student, I aim to gain hands-on experience, improve my coding abilities, and prepare myself for a future career in the IT industry. I am committed to developing both my technical skills and my ability to work effectively in teams.
          </p>
          <p style={{ marginTop: 12 }}>
            This site is where I share my projects, certificates, and a bit about who I am. Feel free to browse around, and don&apos;t hesitate to reach out through the contact page if you&apos;d like to connect or collaborate.
          </p>
          <SkillsMarquee />
        </div>
      </div>
    </div>
  )
}
