import { useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { awards, certifications, certificationsSection, type Certification } from '../data/certifications'
import { Award, Cloud, Cpu, Terminal, BookOpen, Trophy, Medal } from 'lucide-react'
import { GoogleIcon, IbmIcon, MetaIcon } from './ui/icons'
import { site } from '../data/site'
import MarqueeToggle from './ui/MarqueeToggle'
import FadeUp from './ui/FadeUp'
import SectionEyebrow from './ui/SectionEyebrow'

// Issuer marks: brand colours come from tokens (they don't invert in dark mode)
const getIssuerIcon = (issuer: string) => {
  const i = issuer.toLowerCase()
  if (i.includes('google')) return <GoogleIcon />
  if (i.includes('meta')) return <MetaIcon />
  if (i.includes('aws') || i.includes('amazon')) return <Cloud size={18} className="cert-icon cert-icon--aws" aria-hidden="true" />
  if (i.includes('nvidia')) return <Cpu size={18} className="cert-icon cert-icon--nvidia" aria-hidden="true" />
  if (i.includes('deeplearning')) return <Terminal size={18} className="cert-icon cert-icon--deeplearning" aria-hidden="true" />
  if (i.includes('freecodecamp')) return <BookOpen size={18} className="cert-icon" aria-hidden="true" />
  if (i.includes('ibm')) return <IbmIcon />
  if (i.includes('hackathon')) return <Trophy size={18} className="cert-icon cert-icon--gold" aria-hidden="true" />
  if (['sof', 'olympiad', 'silverzone', 'nstse'].some(k => i.includes(k))) return <Medal size={18} className="cert-icon cert-icon--silver" aria-hidden="true" />
  return <Award size={18} className="cert-icon cert-icon--accent" aria-hidden="true" />
}

function CertCard({ c, award = false }: { c: Certification; award?: boolean }) {
  return (
    <div className="certifications-card">
      <div className="cert-card__image-container">
        <img 
          src={`${import.meta.env.BASE_URL}images/certifications/${c.image}`} 
          alt={c.title} 
          className="cert-card__image"
          loading="lazy"
          decoding="async"
          width={220}
          height={110}
        />
      </div>
      <div className="cert-card__body">
        <div className="cert-card__meta">
          {getIssuerIcon(c.issuer)}
          <span className="cert-card__issuer">{c.issuer} · {c.date}</span>
        </div>
        <h3 className="cert-card__title" title={c.title}>{c.title}</h3>
        {c.skills && c.skills.length > 0 && (
          <div className="cert-card__skills">
            {c.skills.slice(0, 2).map(s => (
              <span key={s} className="cert-card__skill-tag">{s}</span>
            ))}
          </div>
        )}
        {award ? (
          <span className="cert-card__badge">{certificationsSection.awardBadge}</span>
        ) : c.url && (
          <a
            href={c.url}
            target="_blank"
            rel="noopener noreferrer"
            className="cert-card__link-btn"
            aria-label={`${certificationsSection.verify}: ${c.title}${site.newTab}`}
          >
            {certificationsSection.verify}
          </a>
        )}
      </div>
    </div>
  )
}

// Awards lead the carousel (SIH, then Olympiad), then the 13 course certificates.
const cards = [...awards, ...certifications]
const awardIds = new Set(awards.map(a => a.id))

export default function Certifications() {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const toggle = () => setPaused(p => !p)

  return (
    <section id="certifications" className="certifications" aria-label="Certifications">
      <div className="container">
        <FadeUp>
          <SectionEyebrow>{certificationsSection.eyebrow}</SectionEyebrow>
          <h2 className="section-heading">{certificationsSection.heading}</h2>
          <p className="section-sub">{certificationsSection.sub}</p>
        </FadeUp>
      </div>

      <div className="certifications-marquee">
        {!reduceMotion && (
          <MarqueeToggle paused={paused} onToggle={toggle} pauseLabel={certificationsSection.pause} playLabel={certificationsSection.play} />
        )}
        {/* copy 1 is the real list; copies 2 and 3 only make the loop seamless */}
        <div className={`certifications-track ${paused ? 'is-paused' : ''}`} onClick={reduceMotion ? undefined : e => { if (!(e.target as Element).closest('a')) toggle() }}>
          {cards.map(c => <CertCard key={c.id} c={c} award={awardIds.has(c.id)} />)}
          <div className="certifications-clones" aria-hidden="true" inert>
            {[1, 2].flatMap(n => cards.map(c => <CertCard key={`${c.id}-${n}`} c={c} award={awardIds.has(c.id)} />))}
          </div>
        </div>
      </div>
    </section>
  )
}
