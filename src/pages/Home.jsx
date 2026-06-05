import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Hero from '../components/Hero'
import About from '../components/About'
import FeaturedProjects from '../components/FeaturedProjects'
import Skills from '../components/Skills'
import AIWorkflow from '../components/AIWorkflow'
import Contact from '../components/Contact'

export default function Home() {
  const location = useLocation()

  // If we arrived here from a nav click on a project page, scroll to the target.
  useEffect(() => {
    const target = location.state?.scrollTo
    if (target) {
      requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [location.state])

  return (
    <main>
      <Hero />
      <About />
      <FeaturedProjects />
      <Skills />
      <AIWorkflow />
      <Contact />
    </main>
  )
}
