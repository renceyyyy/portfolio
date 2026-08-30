import { skills } from '../../data/skills.js'
import './SkillsMarquee.css'

export default function SkillsMarquee() {
  // Duplicate for seamless loop
  const loopSkills = [...skills, ...skills]

  return (
    <div className="skills-marquee" aria-label="Skills">
      <div className="skills-marquee__track">
        {loopSkills.map((s, i) => (
          <span key={`${s}-${i}`}>{s}</span>
        ))}
      </div>
    </div>
  )
}
