import { useState } from 'react'
import {
  Menu,
  X,
  Home,
  User,
  Layers,
  FolderGit2,
  GraduationCap,
  Mail,
  FileText,
  type LucideIcon,
} from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { GithubIcon, LinkedinIcon } from './Icons'
import type { Theme } from '../hooks/useTheme'
import { profile } from '../data/profile'

export interface NavItem {
  id: string
  label: string
  icon: LucideIcon
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'stack', label: 'Stack', icon: Layers },
  { id: 'timeline', label: 'Timeline', icon: GraduationCap },
  { id: 'contact', label: 'Contact', icon: Mail },
]

interface NavbarProps {
  activeSection: string
  theme: Theme
  onToggleTheme: () => void
}

export default function Navbar({ activeSection, theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMenu = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-40 w-full pt-4 px-4 sm:px-8 lg:px-12 xl:px-16 pointer-events-none">
      <div className="max-w-[1760px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary Navigation"
          className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-sm px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4"
        >
          {/* Left: Brand */}
          <a
            href="#home"
            className="inline-flex items-center gap-3 shrink-0 group"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--accent-primary)] text-white text-sm font-mono font-bold shrink-0">
              {profile.initials}
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-bold tracking-wider uppercase text-[var(--text-primary)] whitespace-nowrap group-hover:text-[var(--accent-secondary)] transition-colors">
                  {profile.fullName}
                </span>
                <span
                  className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"
                  title="Open to internships & projects"
                />
              </div>
              <p className="text-xs text-[var(--text-muted)] truncate hidden sm:block">
                B.Sc. IT &middot; Aspiring Full-Stack Web Developer
              </p>
            </div>
          </a>

          {/* Center: Pill nav group (visible on laptop/desktop lg+) */}
          <div className="hidden lg:flex items-center gap-1 p-1.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </a>
              )
            })}
          </div>

          {/* Right: Social icons, Theme toggle, Resume CTA */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 pr-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Email"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

            <ThemeToggle theme={theme} onToggle={onToggleTheme} />

            <a
              href={profile.resumePath}
              download="Shani_Sharma_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[var(--accent-secondary)] text-white hover:opacity-90 transition-opacity shadow-xs whitespace-nowrap"
            >
              <FileText className="w-4 h-4" />
              <span>Resume (.PDF)</span>
            </a>
          </div>

          {/* Mobile & Tablet controls (<1024px) */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile & Tablet drawer */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-md p-3 space-y-1 lg:hidden">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[var(--accent-secondary)] bg-[var(--accent-soft)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </a>
              )
            })}
            <div className="pt-2.5 mt-2 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <GithubIcon className="w-4 h-4" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Email"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
              <a
                href={profile.resumePath}
                download="Shani_Sharma_Resume.pdf"
                onClick={closeMenu}
                className="inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--accent-secondary)] text-white"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume (.PDF)</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
