import SmoothScroll from './components/SmoothScroll/SmoothScroll'
import Hero from './components/Hero/Hero'
import StickyNav from './components/Nav/StickyNav'
import Stack from './components/Stack/Stack'
import About from './components/About/About'
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Certifications from './components/Certifications/Certifications'
import Contact from './components/Contact/Contact'

export default function App() {
  return (
    <SmoothScroll>
      <StickyNav />
      <main>
        <Hero />
        <Stack />
        <About />
        <Experience />
        <Projects />
        <Certifications />
        <Contact />
      </main>
    </SmoothScroll>
  )
}
