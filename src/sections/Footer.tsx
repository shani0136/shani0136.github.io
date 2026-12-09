import { ArrowUp, Mail, Phone } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/profile'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]">
      <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 py-8 flex flex-col md:flex-row items-center justify-between gap-5">
        {/* Left: Brand + Academic Copyright */}
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--accent-primary)] text-white text-xs font-mono font-bold shrink-0">
            {profile.initials}
          </span>
          <div>
            <p className="text-xs font-bold tracking-wider uppercase text-[var(--text-primary)]">
              {profile.fullName}
            </p>
            <p className="text-xs font-mono text-[var(--text-muted)]">
              B.Sc. IT &bull; University of Mumbai &bull; &copy; {year}
            </p>
          </div>
        </div>

        {/* Center: Back to top pill */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-xs font-mono font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] transition-colors shadow-xs cursor-pointer"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

        {/* Right: Minimal Icon Links */}
        <div className="flex items-center gap-4">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s+/g, '')}`}
            aria-label="Phone"
            className="text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
          >
            <Phone className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
