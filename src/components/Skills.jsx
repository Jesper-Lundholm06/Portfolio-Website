import Reveal from './Reveal'
import './Skills.css'

const groups = [
  { label: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { label: 'Backend', items: ['Python', 'Flask', 'REST APIs'] },
  { label: 'AI & Computer Vision', items: ['YOLOv8', 'OpenCV', 'Computer Vision'] },
  { label: 'Tools', items: ['Git', 'GitHub', 'Firebase', 'Claude Code'] },
]

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <Reveal className="skills__head">
          <span className="eyebrow">Technical Skills</span>
          <h2 className="section-title">Tools I work with</h2>
        </Reveal>

        <div className="skills__grid">
          {groups.map((g, i) => (
            <Reveal key={g.label} className="skills__group" delay={i * 70}>
              <span className="skills__group-label">{g.label}</span>
              <div className="tag-row">
                {g.items.map((item) => (
                  <span key={item} className="tag skills__badge">{item}</span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
