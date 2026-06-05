import { site } from '../data/site'
import Reveal from './Reveal'
import { GitHubIcon, LinkedInIcon, MailIcon, ArrowIcon } from './icons'
import './Contact.css'

export default function Contact() {
  const items = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, Icon: MailIcon, external: false },
    { label: 'GitHub', value: site.github.replace(/^https?:\/\//, ''), href: site.github, Icon: GitHubIcon, external: true },
    { label: 'LinkedIn', value: site.linkedin.replace(/^https?:\/\//, ''), href: site.linkedin, Icon: LinkedInIcon, external: true },
  ]

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <Reveal className="contact__head">
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Get in touch</h2>
          <p className="section-lead">
            Open to junior developer roles and internships. The quickest way to
            reach me is by email, or connect with me on the platforms below.
          </p>
        </Reveal>

        <div className="contact__list">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 70}>
              <a
                className="contact__row"
                href={it.href}
                {...(it.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <span className="contact__icon"><it.Icon /></span>
                <span className="contact__text">
                  <span className="contact__label">{it.label}</span>
                  <span className="contact__value">{it.value}</span>
                </span>
                <ArrowIcon className="contact__arrow" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
