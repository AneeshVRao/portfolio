import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Mail, Pause, Play } from 'lucide-react'
import { site } from '../data/site'
import FadeUp from './ui/FadeUp'
import { GithubIcon, LinkedinIcon } from './ui/icons'

export default function ContactFooter() {
  const [showPhone, setShowPhone] = useState(false)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const { footer, email } = site

  return (
    <section id="contact" aria-label="Contact" style={{ width: '100%' }}>
      {/* Marquee Banner */}
      <div className="marquee-banner">
        <div className={`marquee-track ${paused ? 'is-paused' : ''}`}>
          {[...Array(2)].map((_, i) => (
            <span key={i} className="marquee-text" aria-hidden="true">
              {footer.marquee.repeat(10)}
            </span>
          ))}
        </div>
        {!reduceMotion && (
          <button
            type="button"
            className="marquee-pause"
            onClick={() => setPaused(!paused)}
            aria-label={paused ? footer.marqueePlay : footer.marqueePause}
          >
            {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
          </button>
        )}
      </div>

      {/* Footer Body */}
      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">
            {/* Column 1: Contact Details */}
            <FadeUp>
              <div className="footer-col__title">{footer.emailTitle}</div>
              <div className="footer-col__value" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <a href={email.href}>{email.address}</a>
              </div>

              <div className="footer-col__title">{footer.phoneTitle}</div>
              <div className="footer-col__value">
                {showPhone ? (
                  <a href="tel:+919611476544">+91 9611476544</a>
                ) : (
                  <button 
                    onClick={() => setShowPhone(true)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-on-dark)',
                      fontFamily: 'var(--font-display)',
                      fontSize: '20px',
                      fontWeight: 700,
                      cursor: 'pointer',
                      padding: 0,
                      textAlign: 'left'
                    }}
                    aria-label="Reveal phone number"
                  >
                    Reveal Phone Number
                  </button>
                )}
              </div>
            </FadeUp>

            {/* Column 2: Empty or monogram logo */}
            <div className="footer-logo" aria-hidden="true">
              AVR
            </div>

            {/* Column 3: CTA */}
            <FadeUp delay={0.1}>
              <h3 className="footer-col__headline">{footer.headline}</h3>
              <a className="project-btn project-btn--primary" href={email.href}>{email.cta}</a>
            </FadeUp>
          </div>

          {/* Bottom Copyright and Social Links */}
          <div className="footer-bottom">
            <div>
              © {new Date().getFullYear()} {footer.copyright}
            </div>
            <div className="footer-socials">
              <a 
                href={footer.social.linkedin.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-link"
                aria-label={footer.social.linkedin.label}
              >
                <LinkedinIcon size={16} />
              </a>
              <a 
                href={footer.social.github.href} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="footer-social-link"
                aria-label={footer.social.github.label}
              >
                <GithubIcon size={16} />
              </a>
              <a 
                href={email.href}
                className="footer-social-link"
                aria-label={footer.social.email}
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
