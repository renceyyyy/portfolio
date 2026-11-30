import { skills as defaultSkills } from '../../data/skills.js'
import './Skills.css'

export default function Skills({ items }) {
  const list = items ?? defaultSkills

  return (
    <ul className="skills" aria-label="Tools and technologies">
      {list.map((item) => (
        <li key={item} data-stagger>
          {item}
        </li>
      ))}
    </ul>
  )
}
