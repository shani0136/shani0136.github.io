import { ExternalLink, ArrowUpRight, Monitor } from 'lucide-react'
import { GithubIcon } from './Icons'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  onViewDetails: (project: Project) => void
}

export default function ProjectCard({ project, onViewDetails }: ProjectCardProps) {
  return (
    <article className="group flex flex-col rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden shadow-xs hover:shadow-md hover:border-[var(--border-strong)] transition-all duration-200">
      {/* Clean neutral screenshot / preview slot */}
      <div className="relative h-44 bg-[var(--bg-subtle)] border-b border-[var(--border-subtle)] overflow-hidden">
        {project.screenshotUrl ? (
          <img
            src={project.screenshotUrl}
            alt={`${project.title} preview`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col justify-between p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--border-strong)]" />
              </div>
              <span className="font-mono text-[11px] text-[var(--text-muted)] px-2 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                Project {project.number}
              </span>
            </div>

            <div className="flex flex-col items-center justify-center text-center my-auto">
              <div className="w-10 h-10 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-secondary)] mb-2">
                <Monitor className="w-5 h-5" />
              </div>
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {project.title}
              </p>
              <p className="text-[11px] text-[var(--text-muted)]">
                Screenshot placeholder · Live demo available
              </p>
            </div>

            <div className="h-1.5 w-24 mx-auto rounded-full bg-[var(--border-subtle)]" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent-secondary)]">
            {project.type}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[var(--text-primary)] tracking-tight">
          {project.title}
        </h3>

        {project.role && (
          <p className="mt-1 text-xs font-medium text-[var(--accent-primary)]">
            Role: {project.role}
          </p>
        )}

        <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent-secondary)] transition-colors cursor-pointer"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </article>
  )
}
