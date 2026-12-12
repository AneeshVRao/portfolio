import { useState, useEffect, useRef } from 'react'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'
import safeStorage from '../utils/storage'
import { site } from '../data/site'

type SectionTheme = 'dark' | 'light' | 'beige'

// Navbar colour per section (hero and footer are dark)
const SECTION_THEMES: Record<string, SectionTheme> = {
  hero: 'dark', about: 'beige', skills: 'light', experience: 'beige',
  projects: 'light', certifications: 'beige', faq: 'light', contact: 'dark',
}
const SECTION_IDS = Object.keys(SECTION_THEMES)
const DESKTOP_QUERY = '(min-width: 1024px)'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState<SectionTheme>('dark')
  const [menuActive, setMenuActive] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const progressRef = useRef<HTMLDivElement>(null)

  const [isDark, setIsDark] = useState(() => {
    const saved = safeStorage.get('theme')
    if (saved) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Only an explicit toggle is remembered; otherwise the OS setting is followed.
  const toggleTheme = () => {
    safeStorage.set('theme', isDark ? 'light' : 'dark')
    setIsDark(!isDark)
  }

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => { if (!safeStorage.get('theme')) setIsDark(e.matches) }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  // Burger menu: Escape closes it, and so does growing to the desktop layout.
  useEffect(() => {
    if (!menuActive) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuActive(false) }
    const media = window.matchMedia(DESKTOP_QUERY)
    const onWide = (e: MediaQueryListEvent) => { if (e.matches) setMenuActive(false) }
    window.addEventListener('keydown', onKey)
    media.addEventListener('change', onWide)
    return () => { window.removeEventListener('keydown', onKey); media.removeEventListener('change', onWide) }
  }, [menuActive])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const { scrollY, innerHeight } = window
      const scrollHeight = document.documentElement.scrollHeight
      setScrolled(scrollY > 40)

      // the section under the navbar line (y = 100) is active; at the very bottom the last one is
      let current = 'hero'
      if (scrollY + innerHeight >= scrollHeight - 2) {
        current = SECTION_IDS[SECTION_IDS.length - 1]
      } else {
        for (const id of SECTION_IDS) {
          const rect = document.getElementById(id)?.getBoundingClientRect()
          if (rect && rect.top <= 100 && rect.bottom > 100) { current = id; break }
        }
      }
      setActiveSection(current)
      setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : SECTION_THEMES[current])

      const total = scrollHeight - innerHeight
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    window.addEventListener('scroll', onScroll, { passive: true })
    update()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [isDark])

  const themeLabel = isDark ? site.themeToggle.toLight : site.themeToggle.toDark

  return (
    <>
      {/* Top viewport scroll progress bar */}
      <div
        ref={progressRef}
        className="navbar-progress-bar"
        aria-hidden="true"
        style={{ opacity: scrolled ? 1 : 0 }}
      />

      <nav 
        className={`navbar ${scrolled || menuActive ? 'navbar--scrolled' : ''} ${scrolled || menuActive ? `navbar--theme-${theme}` : ''}`}
        aria-label="Main Navigation"
      >
        <div className="container" style={{ position: 'relative' }}>
          <motion.a
            href="#hero"
            className="navbar__logo"
            whileHover="hover"
            initial="rest"
          >
            <motion.span
              variants={{ rest: { letterSpacing: '0.05em' }, hover: { letterSpacing: '0.18em' } }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {site.monogram}
            </motion.span>
            <motion.span
              className="navbar__logo-dot"
              variants={{ rest: { scale: 1, opacity: 0.6 }, hover: { scale: 1.5, opacity: 1 } }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              aria-hidden="true"
            />
          </motion.a>

          <div className="navbar__actions" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}>
            {/* Mobile Theme Toggle */}
            <button
              className="theme-toggle theme-toggle--mobile"
              onClick={toggleTheme}
              aria-label={themeLabel}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              className="navbar__burger"
              onClick={() => setMenuActive(!menuActive)}
              aria-label={site.menu}
              aria-expanded={menuActive}
              aria-controls="nav-menu"
              style={{ margin: 0 }}
            >
              <span style={{ transform: menuActive ? 'rotate(45deg) translate(5px, 5px)' : 'none' }}></span>
              <span style={{ opacity: menuActive ? 0 : 1 }}></span>
              <span style={{ transform: menuActive ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }}></span>
            </button>
          </div>

          <div id="nav-menu" className={`navbar__menu ${menuActive ? 'navbar__menu--active' : ''}`}>
            {site.nav.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link ${activeSection === item.id ? 'navbar__link--active' : ''}`}
                aria-current={activeSection === item.id ? 'true' : undefined}
                onClick={() => setMenuActive(false)}
              >
                {item.label}
              </a>
            ))}
            <a 
              href={`${import.meta.env.BASE_URL}resume.pdf`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="navbar__cta"
              onClick={() => setMenuActive(false)}
              style={{ marginBottom: menuActive ? '10px' : '0' }}
            >
              {site.navCta}<span className="sr-only"> (PDF, opens in a new tab)</span>
            </a>

            {/* Desktop Theme Toggle */}
            <button
              className="theme-toggle theme-toggle--desktop"
              onClick={toggleTheme}
              aria-label={themeLabel}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </nav>
    </>
  )
}

