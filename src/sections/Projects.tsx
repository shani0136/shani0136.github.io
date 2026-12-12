import { useState } from 'react'
import { ExternalLink, ArrowUpRight, CheckCircle2, Lock, Monitor } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import ProjectModal from '../components/ProjectModal'
import { GithubIcon } from '../components/Icons'
import { projects, type Project } from '../data/projects'

function ProjectBrowserPreview({ project }: { project: Project }) {
  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] overflow-hidden shadow-xs">
      <div className="px-4 py-2.5 border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-muted)] truncate max-w-[240px] sm:max-w-sm">
          <Lock className="w-3 h-3 shrink-0 text-emerald-500" />
          <span className="truncate">{project.domainLabel}</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="hidden sm:inline">Live</span>
        </span>
      </div>

      {project.screenshotUrl ? (
        <div className="w-full overflow-hidden bg-[var(--bg-surface)]">
          <img
            src={project.screenshotUrl}
            alt={`${project.title} live application screenshot`}
            loading="lazy"
            className="w-full h-auto block object-contain"
          />
        </div>
      ) : (
        <div className="aspect-[16/10] w-full flex flex-col items-center justify-center p-6 text-center bg-[var(--bg-surface)]">
          <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--accent-secondary)] mb-3">
            <Monitor className="w-6 h-6" />
          </div>
          <p className="text-base font-bold text-[var(--text-primary)]">{project.title}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{project.subtitle}</p>
        </div>
      )}
    </div>
  )
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const scrollToProject = (id: string) => {
    document.getElementById(`project-${id}`)?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <AnimatedSection>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)] mb-2">
                02 &middot; Featured Software Stories
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[var(--text-primary)]">
                Featured Projects
              </h2>
              <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl leading-relaxed">
                Practical web applications built individually and in teams using React,
                TypeScript, Firebase, Cloudflare Workers, and the Google Gemini API.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {projects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => scrollToProject(project.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono font-semibold border bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-colors cursor-pointer"
                >
                  <span className="opacity-70">{project.number}</span>
                  <span>{project.title}</span>
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <div className="space-y-7 lg:space-y-8">
          {projects.map((project, idx) => (
            <AnimatedSection key={project.id} delay={idx * 0.05}>
              <article
                id={`project-${project.id}`}
                className="group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-7 lg:p-8 shadow-xs hover:border-[var(--border-strong)] transition-colors"
              >
                <div className="grid lg:grid-cols-12 gap-7 lg:gap-9 items-start">
                  {/* Left Column */}
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="font-mono text-xl sm:text-2xl font-bold text-[var(--border-strong)]">
                        {project.number}
                      </span>
                      {project.category && (
                        <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-semibold uppercase tracking-[0.12em] bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)]">
                          {project.category}
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl sm:text-[1.75rem] font-extrabold tracking-tight leading-tight text-[var(--text-primary)]">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3.5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.65]">
                      {project.description}
                    </p>

                    <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]/80 p-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2.5">
                        Key Architectural Highlights
                      </p>
                      <ul className="space-y-2">
                        {project.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[var(--text-secondary)]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-4">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center h-7 px-2.5 rounded-md text-xs font-mono font-medium bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Separate Preview Card */}
                  <div className="lg:col-span-7">
                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 sm:p-5 shadow-xs flex flex-col gap-4">
                      {/* Preview Card Header */}
                      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
                            {project.title}
                          </p>
                          {project.category && (
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-secondary)]">
                              {project.category}
                            </p>
                          )}
                        </div>
                        <span className="font-mono text-sm font-bold text-[var(--border-strong)] shrink-0">
                          {project.number}
                        </span>
                      </div>

                      <ProjectBrowserPreview project={project} />

                      {/* Action Row: Live Demo & Source Code left, Deep Dive extreme right */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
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
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] transition-colors cursor-pointer"
                        >
                          <span>Deep Dive</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Project Navigation Indicators */}
                      <div className="flex items-center justify-center gap-2 pt-1">
                        {projects.map((navProj) => {
                          const isCurrent = navProj.id === project.id
                          return (
                            <button
                              key={navProj.id}
                              type="button"
                              onClick={() => scrollToProject(navProj.id)}
                              aria-label={`Jump to ${navProj.number} ${navProj.title}`}
                              aria-current={isCurrent ? 'true' : undefined}
                              className={`h-2 rounded-full transition-all cursor-pointer ${
                                isCurrent
                                  ? 'w-6 bg-[var(--accent-secondary)]'
                                  : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--accent-secondary)]/60'
                              }`}
                            />
                          )
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
