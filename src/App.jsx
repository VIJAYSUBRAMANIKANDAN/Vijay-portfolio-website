import { MotionConfig } from 'framer-motion'
import SmoothScroll from './components/SmoothScroll'
import ScrollProgress from './components/ScrollProgress'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalSkills from './components/TechnicalSkills'
import Services from './components/Services'
import Projects from './components/Projects'
import ContentCreator from './components/ContentCreator'
import Internships from './components/Internships'
import Education from './components/Education'
import Leadership from './components/Leadership'
import Certificates from './components/Certificates'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <ScrollProgress />
        <Preloader />
        <Navbar />
        <Hero />
        <About />
        <TechnicalSkills />
        <Services />
        <Projects />
        <ContentCreator />
        <Internships />
        <Leadership />
        <Education />
        <Certificates />
        <SoftSkills />
        <Contact />
        <Footer />
      </SmoothScroll>
    </MotionConfig>
  )
}

export default App
