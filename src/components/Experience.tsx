import { Briefcase, GraduationCap, Rocket, School } from 'lucide-react'
import { experienceData, experienceSection } from '../data/experience'
import FadeUp from './ui/FadeUp'
import SectionEyebrow from './ui/SectionEyebrow'

const ICONS = { 'graduation-cap': GraduationCap, briefcase: Briefcase, school: School, rocket: Rocket }

export default function Experience() {
  return (
    <section id="experience" aria-label="Education and experience" style={{ background: 'var(--bg-light)', padding: '80px 0', overflow: 'hidden' }}>
      <div className="container">
        <FadeUp>
          <SectionEyebrow>{experienceSection.eyebrow}</SectionEyebrow>
          <h2 className="section-heading">{experienceSection.heading}</h2>
          <p className="section-sub">{experienceSection.sub}</p>
        </FadeUp>

        <div className="timeline-container">
          {/* Vertical Spine */}
          <div className="timeline-spine"></div>

          <div className="timeline-list">
            {experienceData.map((item, index) => {
              const isLeft = index % 2 === 0
              const Icon = item.icon ? ICONS[item.icon] : null
              return (
                <div 
                  key={item.id} 
                  className={`timeline-row ${isLeft ? 'timeline-row--left' : 'timeline-row--right'}`}
                >
                  {/* Spine Dot Marker */}
                  <div className="timeline-dot">
                    <span className="timeline-dot-inner">
                      {Icon && <Icon size={18} aria-hidden="true" />}
                    </span>
                  </div>

                  {/* Spacer for structural balance */}
                  <div className="timeline-spacer"></div>

                  {/* Card Content wrapper */}
                  <div className="timeline-card-wrapper">
                    <FadeUp delay={index * 0.15}>
                      <div className={`timeline-card ${item.accent ? 'timeline-card--accent' : ''}`}>
                        <div className="timeline-card__header">
                          <span className="timeline-card__period">{item.period}</span>
                          <span className="timeline-card__badge" style={{
                            background: item.type === 'education' ? 'var(--icon-teal-bg)' : 'var(--accent-light)',
                            color: item.type === 'education' ? 'var(--icon-teal-text)' : 'var(--accent-text)'
                          }}>
                            {item.type === 'education' ? experienceSection.badges.education : experienceSection.badges.work}
                          </span>
                        </div>
                        <h3 className="timeline-card__title">{item.title}</h3>
                        <h4 className="timeline-card__subtitle">{item.subtitle}</h4>
                        {item.description && <p className="timeline-card__desc">{item.description}</p>}
                        
                        {item.highlights && item.highlights.length > 0 && (
                          <ul className="timeline-card__highlights">
                            {item.highlights.map((highlight, hIdx) => (
                              <li key={hIdx}>{highlight}</li>
                            ))}
                          </ul>
                        )}

                        {item.links && item.links.length > 0 && (
                          <div className="timeline-card__links">
                            {item.links.map(link => (
                              <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="project-btn project-btn--ghost">
                                {link.label} ↗<span className="sr-only">{experienceSection.newTab}</span>
                              </a>
                            ))}
                          </div>
                        )}

                        {item.tags && item.tags.length > 0 && (
                          <div className="timeline-card__tags">
                            {item.tags.map(tag => (
                              <span key={tag} className="timeline-card__tag">{tag}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    </FadeUp>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
