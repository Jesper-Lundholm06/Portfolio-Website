import { site } from '../data/site'
import { GitHubIcon, LinkedInIcon } from './icons'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__content">
          <span className="eyebrow hero__eyebrow">Junior Software Developer</span>

          <h1 className="hero__title">
            Jesper Lundholm
          </h1>

          <p className="hero__role">{site.title}</p>

          <p className="hero__intro">
            I recently completed the Swedish fourth technical year (TE4) with a focus
            on software development and AI. I enjoy building real-world applications —
            from frontend interfaces to computer-vision systems — and taking projects
            from an initial idea to a working system.
          </p>

          <div className="hero__actions">
            <a href={site.github} target="_blank" rel="noreferrer" className="btn btn-primary">
              <GitHubIcon /> GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="btn btn-secondary">
              <LinkedInIcon /> LinkedIn
            </a>
          </div>
        </div>

        <div className="hero__photo" aria-hidden="true">
          <div className="hero__photo-placeholder">
            {site.photo ? (
              <img src={site.photo} alt={site.name} />
            ) : (
              <>
                <span className="hero__photo-mark">JL</span>
                <span className="hero__photo-hint">Profile photo</span>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
