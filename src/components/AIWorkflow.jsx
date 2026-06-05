import Reveal from './Reveal'
import './AIWorkflow.css'

const steps = [
  { n: '01', title: 'Requirement planning', body: 'Define the scope and break a project into clear, buildable parts.' },
  { n: '02', title: 'Structured prompting', body: 'Use specific, well-scoped prompts to move implementation forward.' },
  { n: '03', title: 'Testing', body: 'Check that each piece behaves as expected before building on it.' },
  { n: '04', title: 'Debugging', body: 'Test functionality, investigate issues and verify behaviour through manual review.' },
  { n: '05', title: 'Iteration', body: 'Refine the implementation in small, reviewable steps.' },
  { n: '06', title: 'Manual verification', body: 'Read, run and validate the result rather than trusting it blindly.' },
]

export default function AIWorkflow() {
  return (
    <section className="section" id="workflow">
      <div className="container">
        <Reveal className="aiw__head">
          <span className="eyebrow">AI-Assisted Development</span>
          <h2 className="section-title">How I work with AI tools</h2>
          <p className="section-lead">
            I use AI-assisted development tools such as Claude Code as part of my
            development workflow. Projects are developed through structured planning,
            implementation, testing and continuous iteration — combining AI assistance
            with manual validation and problem solving. The thinking, decisions and
            verification stay with me.
          </p>
        </Reveal>

        <div className="aiw__grid">
          {steps.map((s, i) => (
            <Reveal key={s.n} className="aiw__step" delay={i * 60}>
              <span className="aiw__num">{s.n}</span>
              <h3 className="aiw__step-title">{s.title}</h3>
              <p className="aiw__step-body">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
