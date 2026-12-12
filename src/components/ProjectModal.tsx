import { useEffect } from 'react'
import {
  X,
  ExternalLink,
  ArrowLeft,
  Compass,
  Cpu,
  Layers,
  Wrench,
} from 'lucide-react'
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
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  if (!project) return null

  const { deepDive } = project

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-7 py-5 border-b border-[var(--border-subtle)] bg-[var(--bg-page)] flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <span className="font-mono text-xs font-bold text-[var(--border-strong)]">
                {project.number}
              </span>
              {project.category && (
                <span className="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.12em] bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)]">
                  {project.category}
                </span>
              )}
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                &middot; Technical Deep Dive
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]"
            >
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-[var(--text-muted)]">
              {project.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project deep dive"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-5 sm:p-7 space-y-6 overflow-y-auto">
          {/* 1. Project Overview / Development Context */}
          <section>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)] mb-2">
              <Compass className="w-3.5 h-3.5" />
              <h4>Project Overview &amp; Development Context</h4>
            </div>
            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.65]">
              {deepDive.overview}
            </p>
          </section>

          {/* 2. Engineering Architecture & Implementation */}
          <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/80 p-4 sm:p-5">
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)] mb-2">
              <Layers className="w-3.5 h-3.5" />
              <h4>Engineering Architecture &amp; Implementation</h4>
            </div>
            <p className="text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.65]">
              {deepDive.architecture}
            </p>
          </section>

          {/* 3. Core Technical Implementations */}
          <section>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)] mb-3">
              <Cpu className="w-3.5 h-3.5" />
              <h4>Core Technical Implementations</h4>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {deepDive.implementations.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/60 p-4"
                >
                  <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] mb-1.5">
                    {item.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Technology Stack & Roles */}
          <section>
            <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)] mb-3">
              <Wrench className="w-3.5 h-3.5" />
              <h4>Technology Stack &amp; Roles</h4>
            </div>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {deepDive.techRoles.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/60 px-3.5 py-2.5"
                >
                  <p className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                    {tech.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)] leading-snug">
                    {tech.role}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-7 py-4 border-t border-[var(--border-subtle)] bg-[var(--bg-page)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold bg-[var(--accent-secondary)] text-white hover:opacity-90 transition-opacity shadow-xs"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Source Code</span>
            </a>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Projects</span>
          </button>
        </div>
      </div>
    </div>
  )
}
