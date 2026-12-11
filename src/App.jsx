import { useEffect } from 'react'
import Background3D from './components/Background3D'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { Certifications, Education } from './components/Credentials'
import Contact, { Footer } from './components/Contact'
import Preloader from './components/Preloader'
import Interactions from './components/Interactions'
import { initScrollFx } from './lib/scrollFx'

export default function App() {
  // Scroll-reveal: any element with .reveal fades up when it enters the viewport
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  // Smooth scrolling, parallax, marquee and timeline effects
  useEffect(() => initScrollFx(), [])

  return (
    <>
      <Preloader />
      <Interactions />
      <Background3D />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
