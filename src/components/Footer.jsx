import { site } from '../data/site'
import { GitHubIcon, LinkedInIcon, MailIcon } from './icons'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__name">{site.name}</span>
        <div className="footer__links">
          <a href={`mailto:${site.email}`} aria-label="Email" className="footer__icon">
            <MailIcon />
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="footer__icon">
            <GitHubIcon />
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="footer__icon">
            <LinkedInIcon />
          </a>
        </div>
        <span className="footer__meta">© {year} · Built with React</span>
      </div>
    </footer>
  )
}
