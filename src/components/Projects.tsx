import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ChevronUp, X, ExternalLink } from 'lucide-react'
import { projects, projectsSection, STATUS_LABELS, type Project } from '../data/projects'
import ProjectCard from './ui/ProjectCard'
import FadeUp from './ui/FadeUp'
import SectionEyebrow from './ui/SectionEyebrow'
import { GithubIcon } from './ui/icons'
import { getImageUrl } from '../utils/images'
import { liveLinkLabel, liveLinkName } from '../utils/links'
import { sharedTags, isOther, visibleProjects } from '../utils/filters'
import { site } from '../data/site'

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

  const { featured, standard, showMore } = visibleProjects(filtered, activeTag === projectsSection.allFilter, isExpanded)

  const reduceMotion = useReducedMotion()
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Native <dialog>: showModal() gives focus trap, inert background and Escape (cancel) for free.
  // Closing runs the exit animation first, then dialog.close() in onExitComplete.
  useEffect(() => {
    const dialog = dialogRef.current
    if (selectedProject && dialog && !dialog.open) dialog.showModal()
  }, [selectedProject])

  return (
    <section id="projects" aria-label="Projects" className="section section--white">
      <div className="container">
        <FadeUp>
          <SectionEyebrow>{projectsSection.eyebrow}</SectionEyebrow>
          <h2 className="section-heading">{projectsSection.heading}</h2>
          <p className="section-sub">{projectsSection.sub}<span className="sr-only"> {projectsSection.hint}.</span></p>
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
              onFocus={(e) => e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest' })}
              aria-pressed={activeTag === tag}
            >
              {tag}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">{projectsSection.resultsLabel(featured.length + standard.length, activeTag)}</p>

        {/* Featured grid — 2 columns; skipped when a filter matches no featured project */}
        {featured.length > 0 && (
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
        )}

        {/* Standard grid — 3 columns; behind "More" on All, shown at once under a filter */}
        {(standard.length > 0 || showMore) && (
          <div className="projects-standard">
            <AnimatePresence initial={false}>
              {standard.length > 0 && (
                <motion.div
                  className="projects-standard__reveal"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="projects-standard-grid">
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
                            {projectsSection.githubCard.cta} <ArrowUpRight size={14} aria-hidden="true" /><span className="sr-only">{site.newTab}</span>
                          </span>
                        </a>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {showMore && (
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
                <X size={18} aria-hidden="true" />
              </button>

               {selectedProject.image && (
                <div className="project-modal__image-wrap">
                  <img
                    src={getImageUrl(selectedProject.image)}
                    alt={selectedProject.imageAlt}
                    width={800}
                    height={450}
                    loading="lazy"
                    decoding="async"
                  />
                  {selectedProject.imageKind === 'illustration' && (
                    <span className="project-tag project-tag--on-image">{projectsSection.illustrationLabel}</span>
                  )}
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
                {selectedProject.role && (
                  <p className="project-modal__role"><span>{projectsSection.roleLabel}</span> {selectedProject.role}</p>
                )}

                <p className="project-modal__desc">{selectedProject.description}</p>

                <div className="project-modal__tags">
                  {selectedProject.tags.map(t => (
                    <span key={t} className="project-tag">{t}</span>
                  ))}
                </div>

                <div className="project-modal__actions">
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--primary"
                      aria-label={liveLinkName(selectedProject.title, selectedProject.liveUrl)}
                    >
                      <ExternalLink size={14} aria-hidden="true" /> {liveLinkLabel(selectedProject.liveUrl)}
                    </a>
                  )}
                  {selectedProject.links?.map(l => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--ghost"
                      aria-label={`${selectedProject.title} ${l.label}${site.newTab}`}
                    >
                      <ArrowUpRight size={14} aria-hidden="true" /> {l.label}
                    </a>
                  ))}
                  {selectedProject.repoUrl && (
                    <a
                      href={selectedProject.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-btn project-btn--ghost"
                      aria-label={`${projectsSection.sourceAria(selectedProject.title)}${site.newTab}`}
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

