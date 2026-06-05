import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import Reveal from './Reveal'
import ProjectVisual from './ProjectVisual'
import { ArrowIcon } from './icons'
import './FeaturedProjects.css'

export default function FeaturedProjects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal className="featured__head">
          <span className="eyebrow">Featured Projects</span>
          <h2 className="section-title">Selected work</h2>
        </Reveal>

        <div className="featured__grid">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <article className="pcard">
                <Link to={`/projects/${p.slug}`} className="pcard__media" aria-label={p.title}>
                  <ProjectVisual src={p.cardImage} alt={p.title} mono="JL" label={p.title} />
                </Link>

                <div className="pcard__body">
                  {p.award && <span className="pcard__award">★ {p.award}</span>}
                  <h3 className="pcard__title">{p.title}</h3>
                  <p className="pcard__desc">{p.cardDescription}</p>

                  <div className="tag-row pcard__tags">
                    {p.technologies.map((t) => (
                      <span key={t} className="tag">{t}</span>
                    ))}
                  </div>

                  <Link to={`/projects/${p.slug}`} className="pcard__link">
                    View Project <ArrowIcon />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
