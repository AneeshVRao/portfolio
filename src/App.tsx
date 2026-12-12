import { useState, useEffect } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import PageCurtain from './components/PageCurtain'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import TechnicalToolkit from './components/TechnicalToolkit'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import FAQ from './components/FAQ'
import ContactFooter from './components/ContactFooter'
import { site } from './data/site'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | undefined
    let handleLoadTimeoutId: ReturnType<typeof setTimeout> | undefined

    // Hide curtain after load event, or fallback to a timeout of 1.4s
    const handleLoad = () => {
      handleLoadTimeoutId = setTimeout(() => setIsLoading(false), 500)
    }

    if (document.readyState === 'complete') {
      timeoutId = setTimeout(() => setIsLoading(false), 1200)
    } else {
      window.addEventListener('load', handleLoad)
      // Fallback timeout
      timeoutId = setTimeout(() => setIsLoading(false), 1500)
    }

    return () => {
      window.removeEventListener('load', handleLoad)
      if (timeoutId) clearTimeout(timeoutId)
      if (handleLoadTimeoutId) clearTimeout(handleLoadTimeoutId)
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">{site.skipLink}</a>
      <AnimatePresence mode="wait">
        {isLoading && <PageCurtain />}
      </AnimatePresence>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <TechnicalToolkit />
        <Experience />
        <Projects />
        <Certifications />
        <FAQ />
      </main>
      <ContactFooter />
    </MotionConfig>
  )
}

export default App


