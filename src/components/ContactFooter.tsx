import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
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
  const phoneLink = useRef<HTMLAnchorElement>(null)
  // the Reveal button is replaced by the number: move focus to it so keyboard users don't land on <body>
  useEffect(() => { if (showPhone) phoneLink.current?.focus() }, [showPhone])

  return (
    <section id="contact" aria-label="Contact">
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
            {/* CTA first in the DOM: it is drawn first on phones, so Tab reaches it first; grid areas put it on the right when wide */}
            <FadeUp delay={0.1} className="footer-cta">
              <h3 className="footer-col__headline">{footer.headline}</h3>
              <div className="footer-cta__actions">
                <a className="pain__checklist-btn footer-cta__btn" href={email.href}>{email.cta}</a>
                <a
                  className="footer-ghost-btn"
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.navCta}<span className="sr-only">{site.pdfNewTab}</span>
                </a>
              </div>
            </FadeUp>

            {/* Contact details: left column on wide screens, after the CTA when stacked */}
            <FadeUp className="footer-contact">
              <div className="footer-col__title">{footer.emailTitle}</div>
              <div className="footer-col__value">
                <a className="footer-col__link" href={email.href}>{email.address}</a>
              </div>

              <div className="footer-col__title">{footer.phoneTitle}</div>
              <div className="footer-col__value">
                {showPhone ? (
                  <a ref={phoneLink} className="footer-col__link" href={site.phone.href}>{site.phone.display}</a>
                ) : (
                  <button type="button" className="footer-ghost-btn" onClick={() => setShowPhone(true)}>
                    {site.phone.reveal}
                  </button>
                )}
              </div>
            </FadeUp>

            {/* Monogram between the columns on desktop */}
            <div className="footer-logo" aria-hidden="true">
              {site.monogram}
            </div>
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
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
