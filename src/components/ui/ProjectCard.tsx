import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { STATUS_LABELS, projectsSection, type Project } from '../../data/projects'
import { site } from '../../data/site'
import { GithubIcon } from './icons'
import { getImageUrl } from '../../utils/images'
import { liveLinkLabel, liveLinkName } from '../../utils/links'

interface Props {
  project: Project
  variant: 'featured' | 'standard'
  onClick?: () => void
}

export default function ProjectCard({ project, variant, onClick }: Props) {
  const status = STATUS_LABELS[project.status]

  return (
    <article className={`project-card project-card--${variant}`}>
      {project.image && (
        <div className="project-card__image-wrap">
          <img 
            src={getImageUrl(project.image)} 
            alt={project.imageAlt} 
            loading="lazy"
            decoding="async"
            width={600}
            height={338}
          />
          {project.imageKind === 'illustration' && (
            <span className="project-tag project-tag--on-image">{projectsSection.illustrationLabel}</span>
          )}
        </div>
      )}
      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="project-status-pill" style={{ color: status.color, background: status.bg }}>
            {status.label}
          </span>
          <span className="project-year">{project.year}</span>
        </div>
        <h3 className="project-card__title">
          {onClick ? (
            <button type="button" className="project-card__open" onClick={onClick}>{project.title}</button>
          ) : project.title}
        </h3>
        <p className="project-card__tagline">{project.tagline}</p>
        <div className="project-card__tags">
          {project.tags.slice(0, 5).map(t => <span key={t} className="project-tag">{t}</span>)}
        </div>
        <div className="project-card__actions">
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn project-btn--primary"
              aria-label={liveLinkName(project.title, project.liveUrl)}
            >
              <ExternalLink size={14} aria-hidden="true" /> {liveLinkLabel(project.liveUrl)}
            </a>
          )}
          {project.links?.map(l => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="project-btn project-btn--ghost"
              aria-label={`${project.title} ${l.label}${site.newTab}`}
            >
              <ArrowUpRight size={14} aria-hidden="true" /> {l.label}
            </a>
          ))}
          {project.repoUrl && (
            <a 
              href={project.repoUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="project-btn project-btn--ghost"
              aria-label={`${projectsSection.sourceAria(project.title)}${site.newTab}`}
            >
              <GithubIcon size={14} /> {projectsSection.sourceCode}
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
