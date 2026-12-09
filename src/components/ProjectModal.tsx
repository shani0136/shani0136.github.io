import { useEffect } from 'react'
import { X, ExternalLink, CheckCircle2 } from 'lucide-react'
import { GithubIcon } from './Icons'
import type { Project } from '../data/projects'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent-secondary)] mb-2">
              {project.type}
            </span>
            <h3 id="project-modal-title" className="text-xl font-bold text-[var(--text-primary)]">
              {project.title}
            </h3>
            {project.role && (
              <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
                Role: {project.role}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3">
            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent-secondary)] mb-1">
              Problem It Solves
            </h4>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {project.problemSolved}
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3">
            <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[var(--accent-secondary)] mb-1">
              My Contribution
            </h4>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {project.contribution}
            </p>
          </div>
        </div>

        <div className="mb-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
            Key Features
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mb-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-2">
            Technologies Used
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border-subtle)]">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent-secondary)] text-white hover:opacity-90 transition-opacity"
          >
            <span>Open Live Demo</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border border-[var(--border-strong)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>View Repository</span>
          </a>
        </div>
      </div>
    </div>
  )
}
