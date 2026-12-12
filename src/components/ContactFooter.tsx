import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { site } from '../data/site'
import FadeUp from './ui/FadeUp'
import { GithubIcon, LinkedinIcon } from './ui/icons'
import MarqueeToggle from './ui/MarqueeToggle'

export default function ContactFooter() {
  const [showPhone, setShowPhone] = useState(false)
  const [paused, setPaused] = useState(false)
  const toggle = () => setPaused(p => !p)
  const reduceMotion = useReducedMotion()
  const { footer, email } = site

  return (
    <section id="contact" aria-label="Contact" style={{ width: '100%' }}>
      {/* Marquee Banner */}
      <div className="marquee-banner">
        <div className={`marquee-track ${paused ? 'is-paused' : ''}`} onClick={reduceMotion ? undefined : toggle}>
          {[...Array(2)].map((_, i) => (
            <span key={i} className="marquee-text" aria-hidden="true">
              {footer.marquee.repeat(10)}
            </span>
          ))}
        </div>
        {!reduceMotion && (
          <MarqueeToggle paused={paused} onToggle={toggle} pauseLabel={footer.marqueePause} playLabel={footer.marqueePlay} />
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
                  <a href={site.phone.href}>{site.phone.display}</a>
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
                  >
                    {site.phone.reveal}
                  </button>
                )}
              </div>
            </FadeUp>

            {/* Column 2: Empty or monogram logo */}
            <div className="footer-logo" aria-hidden="true">
              {site.monogram}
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
