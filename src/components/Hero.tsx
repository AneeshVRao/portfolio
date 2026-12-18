import { Fragment, useState, useEffect } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import heroPhoto from '../assets/images/hero-photo.webp'
import { hero } from '../data/hero'
import { site } from '../data/site'

const roles = hero.roles.map((label, i) => ({ num: String(i + 1).padStart(2, '0'), label, active: i === 0 }))

const phrase = hero.greeting

export default function Hero() {
  const reduceMotion = useReducedMotion()
  // reduced motion: greeting is final at once, no typewriter
  const [typedText, setTypedText] = useState(() => (reduceMotion ? phrase : ''))
  const [startTyping, setStartTyping] = useState(false)
  const [showCursor, setShowCursor] = useState(!reduceMotion)

  const { scrollY } = useScroll()
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 768px)').matches : false
  )

  useEffect(() => {
    const media = window.matchMedia('(max-width: 768px)')
    const listener = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [])

  const photoY = useTransform(scrollY, [0, 1000], ['-50%', '-30%'])

  const renderRoles = (isMobileView: boolean) => (
    <div className="hero-roles">
      {roles.map((r, index) => (
        <motion.div 
          key={r.num}
          className={`role-line ${r.active ? 'active' : ''}`}
          initial={isMobileView ? { opacity: 0, y: 10 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: (isMobileView ? 0.6 : 0.6) + index * 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="role-num" aria-hidden="true">{r.num}</span>
          <span>{r.label}</span>
        </motion.div>
      ))}
    </div>
  )

  useEffect(() => {
    // Delay start of typing until after page load curtain slides up
    if (reduceMotion) return
    const t = window.setTimeout(() => setStartTyping(true), 1800)
    return () => window.clearTimeout(t)
  }, [reduceMotion])

  useEffect(() => {
    if (!startTyping) return

    if (typedText.length === phrase.length) {
      // Hide cursor ~2s after typing finishes (REFINE OC-8: no endless blink)
      const cursorTimer = window.setTimeout(() => setShowCursor(false), 2000)
      return () => window.clearTimeout(cursorTimer)
    }

    const timer = window.setTimeout(() => {
      setTypedText(phrase.substring(0, typedText.length + 1))
    }, 100)

    return () => window.clearTimeout(timer)
  }, [startTyping, typedText])

  return (
    <section id="hero" className="hero" aria-label="Introduction">
      {/* Blended Background Photo — cinematic scale-in with parallax scroll */}
      <motion.img
        style={isMobile ? { y: '-50%' } : { y: photoY }}
        className="hero-photo"
        src={heroPhoto}
        alt="Aneesh Venkatesha Rao"
        initial={isMobile ? { opacity: 0, scale: 1.1, x: '-50%' } : { opacity: 0, scale: 1.35, x: '-50%' }}
        animate={isMobile ? { opacity: 0.75, scale: 1.15, x: '-50%' } : { opacity: 0.9, scale: 1.2, x: '-50%' }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        fetchPriority="high"
        loading="eager"
        width={800}
        height={1000}
      />

      {/* Cinematic Film Grain Overlay */}
      <div className="hero-overlay-grain" />

      {/* Gradient Color Overlay */}
      <motion.div
        className="hero-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

      {/* Background Watermark — staggered slide-in */}
      <div className="hero-watermark" aria-hidden="true">
        <motion.span
          className="hero-watermark-row"
          initial={{ opacity: 0, x: -120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {hero.watermark[0]}
        </motion.span>
        <motion.span
          className="hero-watermark-row"
          initial={{ opacity: 0, x: 120 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {hero.watermark[1]}
        </motion.span>
      </div>

      {/* Glass Greeting Bubble Card & Location Wrapper */}
      <motion.div 
        className="hero-greeting-wrapper"
        initial={isMobile ? { opacity: 0, y: 20 } : { opacity: 0, x: 50 }}
        animate={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-greeting">
          <h1 className="hero-greeting__title">
            {/* the greeting is in the DOM once; the typewriter only reveals letters, so readers and crawlers get it once */}
            {[...phrase].map((ch, i) => (
              <Fragment key={i}>
                {i === typedText.length && showCursor && <span className="typewriter-cursor" aria-hidden="true" />}
                <span className={i < typedText.length ? undefined : 'is-untyped'}>{ch}</span>
              </Fragment>
            ))}
            {typedText.length === phrase.length && showCursor && <span className="typewriter-cursor" aria-hidden="true" />}
          </h1>
          <p className="hero-greeting__bio">{hero.bio}</p>
          <p className="hero-greeting__availability">{hero.availability}</p>
          <div className="hero-greeting__actions">
            <a className="project-btn project-btn--primary" href={`${import.meta.env.BASE_URL}${hero.ctas.resume.href}`} target="_blank" rel="noopener noreferrer">
              {hero.ctas.resume.label}<span className="sr-only">{site.pdfNewTab}</span>
            </a>
            <a className="project-btn project-btn--ghost" href={hero.ctas.email.href}>
              {hero.ctas.email.label}
            </a>
          </div>
        </div>

        {/* Mobile-only Role Badges inside flex flow */}
        {isMobile && renderRoles(true)}

        {/* Location pulse bar moved below the greeting card */}
        <div className="hero-location-bar">
          <span className="location-pulse"></span>
          <span className="location-text"><span className="sr-only">Location: </span>{hero.location}</span>
        </div>
      </motion.div>

      {/* Desktop-only Role Badges */}
      {!isMobile && renderRoles(false)}
    </section>
  )
}
