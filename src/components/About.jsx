import Reveal from './Reveal'
import './About.css'

const facts = [
  {
    title: 'TE4 — Software Development & AI',
    body: 'Completed the Swedish fourth technical year with a focus on software development and applied AI.',
  },
  {
    title: 'Full project lifecycle',
    body: 'Comfortable taking a project from idea and planning through to a working, tested system.',
  },
  {
    title: 'Frontend & backend',
    body: 'Build responsive interfaces with React, and APIs and services with Python and Flask.',
  },
  {
    title: 'Computer vision',
    body: 'Hands-on experience with object detection and real-time vision pipelines using YOLO and OpenCV.',
  },
]

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <Reveal className="about__intro">
          <span className="eyebrow">About</span>
          <h2 className="section-title">
            A junior developer who likes building things that actually run.
          </h2>
          <p className="section-lead">
           I enjoy building applications that combine intuitive user experiences with intelligent systems. My projects range from React-based web applications to AI-powered computer vision solutions using YOLOv8 and OpenCV. I also use AI-assisted development as part of my workflow, combined with testing and problem solving to turn ideas into reliable, real-world applications.
          </p>
        </Reveal>

        <div className="about__grid">
          {facts.map((f, i) => (
            <Reveal key={f.title} className="about__card" delay={i * 70}>
              <h3 className="about__card-title">{f.title}</h3>
              <p className="about__card-body">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
