import { Link, useParams } from 'react-router-dom'
import { getProject } from '../data/projects'
import Reveal from '../components/Reveal'
import Gallery from '../components/Gallery'
import VideoSection from '../components/VideoSection'
import { ArrowLeftIcon } from '../components/icons'
import './ProjectPage.css'

export default function ProjectPage() {
  const { slug } = useParams()
  const project = getProject(slug)

  if (!project) {
    return (
      <main className="container project-missing">
        <h1>Project not found</h1>
        <p>The project you’re looking for doesn’t exist.</p>
        <Link to="/" className="btn btn-secondary">
          <ArrowLeftIcon /> Back to portfolio
        </Link>
      </main>
    )
  }

  return (
    <main className="project">
      <div className="container">
        <Link to="/" state={{ scrollTo: 'projects' }} className="project__back">
          <ArrowLeftIcon /> Back to portfolio
        </Link>

        {/* Hero */}
        <header className="project__hero">
          <span className="eyebrow">Project</span>
          <h1 className="project__title">{project.title}</h1>
          {project.award && <p className="project__award">★ {project.award}</p>}
          <p className="project__tagline">{project.tagline}</p>
          <div className="tag-row project__tags">
            {project.technologies.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
        </header>

        {/* Overview / Challenge / Solution */}
        <div className="project__sections">
          <Reveal as="section" className="project__block">
            <h2 className="project__heading">Overview</h2>
            <p className="project__text">{project.overview}</p>
          </Reveal>

          <Reveal as="section" className="project__block">
            <h2 className="project__heading">Challenge</h2>
            <p className="project__text">{project.challenge}</p>
          </Reveal>

          <Reveal as="section" className="project__block">
            <h2 className="project__heading">Solution</h2>
            <p className="project__text">{project.solution}</p>
          </Reveal>
        </div>

        {/* Gallery */}
        <Reveal as="section" className="project__media-block">
          <h2 className="project__heading">Gallery</h2>
          <Gallery items={project.gallery} />
        </Reveal>

        {/* Video */}
        <Reveal as="section" className="project__media-block">
          <h2 className="project__heading">Video</h2>
          <VideoSection src={project.video?.src} type={project.video?.type} />
        </Reveal>

        {/* Key learnings */}
        <Reveal as="section" className="project__block">
          <h2 className="project__heading">Key learnings</h2>
          <ul className="project__learnings">
            {project.learnings.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </Reveal>

        <div className="project__footer-nav">
          <Link to="/" state={{ scrollTo: 'projects' }} className="btn btn-secondary">
            <ArrowLeftIcon /> Back to portfolio
          </Link>
        </div>
      </div>
    </main>
  )
}
