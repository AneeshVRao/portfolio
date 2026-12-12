import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ChevronDown, ChevronUp, X, ExternalLink } from 'lucide-react'
import { projects, projectsSection, STATUS_LABELS, type Project } from '../data/projects'
import ProjectCard from './ui/ProjectCard'
import FadeUp from './ui/FadeUp'
import SectionEyebrow from './ui/SectionEyebrow'
import { GithubIcon } from './ui/icons'
import { getImageUrl } from '../utils/images'
import { liveLinkLabel, liveLinkName } from '../utils/links'
import { sharedTags, isOther } from '../utils/filters'

export default function Projects() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [activeTag, setActiveTag] = useState(projectsSection.allFilter)


  const shared = sharedTags(projects)
  const hasOther = projects.some(p => isOther(p, shared))
  const allTags = [projectsSection.allFilter, ...shared, ...(hasOther ? [projectsSection.otherFilter] : [])]

  const filtered = activeTag === projectsSection.allFilter
    ? projects
    : activeTag === projectsSection.otherFilter
      ? projects.filter(p => isOther(p, shared))
      : projects.filter(p => p.tags.includes(activeTag))

  const featured = filtered.filter(p => p.featured)
  const standard = filtered.filter(p => !p.featured)

  const showMoreButton = filtered.length > 4
  const shouldShowStandard = !showMoreButton || isExpanded

  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Native <dialog>: showModal() gives focus trap, inert background and Escape (cancel) for free.
  // Closing runs the exit animation first, then dialog.close() in onExitComplete.
  useEffect(() => {
    const dialog = dialogRef.current
    if (selectedProject && dialog && !dialog.open) dialog.showModal()
  }, [selectedProject])

  return (
    <section id="projects" aria-label="Projects" style={{ background: 'var(--bg-white)', padding: '80px 0' }}>
      <div className="container">
        <FadeUp>
          <SectionEyebrow>{projectsSection.eyebrow}</SectionEyebrow>
          <h2 className="section-heading">{projectsSection.heading}</h2>
          <p className="section-sub">{projectsSection.sub} <span className="projects-hint">{projectsSection.hint}.</span></p>
        </FadeUp>

        {/* Project Technology Filter Bar */}
        <div className="project-filters" role="group" aria-label={projectsSection.filterLabel}>
          {allTags.map(tag => (
            <button
              key={tag}
              className={`filter-pill ${activeTag === tag ? 'filter-pill--active' : ''}`}
              onClick={() => {
                setActiveTag(tag)
                setIsExpanded(false)
              }}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Featured grid — 2 columns */}
        <div className="projects-featured-grid">
          <AnimatePresence mode="popLayout">
            {featured.map((p) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProjectCard project={p} variant="featured" onClick={() => setSelectedProject(p)} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Standard grid under toggle — 3 columns */}
        {standard.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <AnimatePresence initial={false}>
              {shouldShowStandard && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width: '100%', overflow: 'hidden' }}
                >
                  <div className="projects-standard-grid" style={{ paddingTop: '24px' }}>
                    <AnimatePresence mode="popLayout">
                      {standard.map((p) => (
                        <motion.div
                          key={p.id}
                          layout
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <ProjectCard project={p} variant="standard" onClick={() => setSelectedProject(p)} />
                        </motion.div>
                      ))}
                      
                      {/* GitHub Redirect Card */}
                      <motion.div
                        key="github-redirect"
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <a
                          href={projectsSection.githubCard.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card project-card--standard github-more-card"
                        >
                          <div className="github-icon-circle">
                            <GithubIcon size={28} />
                          </div>
                          <h3 className="project-card__title">{projectsSection.githubCard.title}</h3>
                          <p className="project-card__tagline">{projectsSection.githubCard.body}</p>
                          <span className="project-btn project-btn--ghost">
                            {projectsSection.githubCard.cta}<span className="sr-only"> (opens in a new tab)</span>
                          </span>
                        </a>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {showMoreButton && (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={() => setIsExpanded(!isExpanded)}
                className="projects-more-btn"
                aria-expanded={isExpanded}
              >
                {isExpanded ? (
                  <>
                    {projectsSection.lessButton} <ChevronUp size={16} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    {projectsSection.moreButton} <ChevronDown size={16} aria-hidden="true" />
                  </>
                )}
              </motion.button>
            )}
          </div>
        )}
      </div>

      {/* Project Detail Modal (native dialog; the dialog itself is the full-screen backdrop) */}
      <dialog
        ref={dialogRef}
        className="project-modal"
        aria-labelledby="project-modal-title"
        onCancel={(e) => { e.preventDefault(); setSelectedProject(null) }}
        onClick={(e) => { if (e.target === e.currentTarget) setSelectedProject(null) }}
      >
        <AnimatePresence mode="wait" onExitComplete={() => dialogRef.current?.close()}>
          {selectedProject && (
            <motion.div
              key={selectedProject.id}
              className="project-modal-content"
              initial={reduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { scale: 0.95, opacity: 0, y: 16 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              <button
                className="project-modal__close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label={projectsSection.closeModal}
              >
                <X size={18} />
              </button>

               {selectedProject.image && (
                <div className="project-modal__image-wrap">
                  <img
                    src={getImageUrl(selectedProject.image)}
                    alt={selectedProject.title}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}

              <div className="project-modal__body">
                <div className="project-modal__meta">
                  <span className="project-status-pill" style={{
                    color: STATUS_LABELS[selectedProject.status].color,
                    background: STATUS_LABELS[selectedProject.status].bg
                  }}>
                    {STATUS_LABELS[selectedProject.status].label}
                  </span>
                  <span className="project-year">{selectedProject.year}</span>
                </div>

                <h3 id="project-modal-title" className="project-modal__title">{selectedProject.title}</h3>
                <p className="project-modal__tagline">{selectedProject.tagline}</p>
                
                <p className="project-modal__desc">{selectedProject.description}</p>

                <div className="project-modal__tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                  {selectedProject.tags.map(t => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>

                <div className="project-modal__actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 16px', borderTop: '1px solid var(--border)', paddingTop: '20px' }}>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--primary"
                      aria-label={liveLinkName(selectedProject.title, selectedProject.liveUrl)}
                    >
                      <ExternalLink size={14} /> {liveLinkLabel(selectedProject.liveUrl)}
                    </a>
                  )}
                  {selectedProject.links?.map(l => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--ghost"
                      aria-label={`${selectedProject.title} ${l.label.replace(' ↗', '')} (opens in a new tab)`}
                    >
                      {l.label}
                    </a>
                  ))}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--ghost"
                      aria-label={`View ${selectedProject.title} source code on GitHub (opens in a new tab)`}
                    >
                      <GithubIcon size={14} /> {projectsSection.sourceCode}
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </section>
  )
}

