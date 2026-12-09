import { useState } from 'react'
import {
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
  FileText,
  Eye,
  Download,
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { GithubIcon, LinkedinIcon } from '../components/Icons'
import { profile } from '../data/profile'

export default function Contact() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Fallback: direct link remains available
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <AnimatedSection>
          <SectionHeading
            eyebrow="05 · Get In Touch"
            title="Connect & Opportunities"
            subtitle="Available for software development internships, On-the-Job Training (OJT), and collaborative technical projects."
          />
        </AnimatedSection>

        {/* Top Row: 3 Contact Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Email Card */}
          <AnimatedSection delay={0.04}>
            <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-xs hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center">
                    <Mail className="w-5 h-5" />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.email, 'email')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[var(--bg-page)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-colors cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Electronic Mail
                </p>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-[var(--text-primary)] break-all">
                  {profile.email}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold text-[var(--accent-secondary)] hover:underline"
                >
                  <span>Compose Mail Client</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Phone Card */}
          <AnimatedSection delay={0.08}>
            <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-xs hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center">
                    <Phone className="w-5 h-5" />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(profile.phone, 'phone')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[var(--bg-page)] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)] transition-colors cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Voice / Mobile
                </p>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {profile.phone}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono font-semibold text-[var(--accent-secondary)] hover:underline"
                >
                  <span>Direct Dial Call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Location Card */}
          <AnimatedSection delay={0.12}>
            <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 shadow-xs hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-[var(--bg-page)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                    IST (UTC+5:30)
                  </span>
                </div>

                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Geographic Base
                </p>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  {profile.location}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)]">
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  Open to on-site in Mumbai &bull; Remote friendly
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom Row: 3 Profile & Resume Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <AnimatedSection delay={0.14}>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs hover:border-[var(--border-strong)] transition-colors group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-[var(--text-primary)]">GitHub Profile</p>
                  <p className="text-xs font-mono text-[var(--text-muted)] truncate">@shani0136</p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)] transition-colors shrink-0" />
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.18}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-5 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs hover:border-[var(--border-strong)] transition-colors group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-[var(--text-primary)]">LinkedIn Profile</p>
                  <p className="text-xs font-mono text-[var(--text-muted)] truncate">
                    /in/shani-sharma
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-secondary)] transition-colors shrink-0" />
            </a>
          </AnimatedSection>

          <AnimatedSection delay={0.22}>
            <div className="flex items-center justify-between gap-3 p-5 sm:p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs hover:border-[var(--border-strong)] transition-colors">
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-[var(--text-primary)]">Applicant Resume</p>
                  <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 truncate">
                    Shani_Sharma_Resume.pdf
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={profile.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Preview Resume"
                  title="Preview Resume"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] transition-colors"
                >
                  <Eye className="w-4 h-4" />
                </a>
                <a
                  href={profile.resumePath}
                  download="Shani_Sharma_Resume.pdf"
                  aria-label="Download Resume"
                  title="Download Resume"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--accent-secondary)] hover:border-[var(--accent-secondary)] transition-colors"
                >
                  <Download className="w-4 h-4" />
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
