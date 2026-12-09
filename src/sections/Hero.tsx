import { ArrowDown, Mail, FileText, ArrowUpRight } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../data/profile'

const coreTechStrip = [
  'React',
  'TypeScript',
  'JavaScript',
  'Python',
  'Java',
  'Firebase',
  'Cloudflare Workers',
  'Google Gemini API',
]

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <section
      id="home"
      style={{ backgroundImage: 'var(--hero-wash)' }}
      className="min-h-[calc(100svh-6rem)] flex items-center py-12 sm:py-16 border-b border-[var(--border-subtle)]"
    >
      <div className="w-full max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-5xl">
          <motion.div {...fadeUp(0)} className="mb-7">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)] shadow-xs">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
              <span>Open for Software Engineering / OJT / Internship Roles &bull; Mumbai / Remote</span>
            </span>
          </motion.div>

          <motion.p
            {...fadeUp(0.04)}
            className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[var(--text-muted)] mb-4"
          >
            {profile.fullName}
          </motion.p>

          <motion.h1
            {...fadeUp(0.08)}
            className="text-4xl sm:text-5xl lg:text-[4rem] xl:text-[4.5rem] font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.06]"
          >
            Building Full-Stack Web Applications &amp;{' '}
            <span className="text-[var(--accent-secondary)]">
              Digital Solutions.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.14)}
            className="mt-6 text-base sm:text-lg lg:text-xl text-[var(--text-secondary)] leading-[1.65] max-w-3xl"
          >
            {profile.heroIntro}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            {...fadeUp(0.2)}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-[var(--accent-secondary)] text-white hover:opacity-90 transition-opacity shadow-xs"
            >
              <span>View Projects</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors shadow-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Contact</span>
            </a>

            <div className="flex items-center gap-3.5 pl-1 text-sm sm:text-base font-medium text-[var(--text-secondary)]">
              <a
                href={profile.resumePath}
                download="Shani_Sharma_Resume.pdf"
                className="inline-flex items-center gap-1.5 hover:text-[var(--accent-secondary)] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Resume (.PDF)</span>
              </a>
              <span className="text-[var(--border-strong)]">&middot;</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-secondary)] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Quick Core Tech Pill Strip */}
          <motion.div
            {...fadeUp(0.26)}
            className="mt-9 pt-6 border-t border-[var(--border-subtle)] flex flex-wrap items-center gap-2.5"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)] mr-2">
              Core Tech
            </span>
            {coreTechStrip.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-lg font-mono text-xs font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
