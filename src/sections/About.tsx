import {
  Award,
  Building2,
  BookOpen,
  Code2,
  Globe,
  BarChart3,
  Sparkles,
  Network,
  Server,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'
import { activities } from '../data/activities'

const focusAreas: { label: string; icon: LucideIcon }[] = [
  { label: 'Software Development', icon: Code2 },
  { label: 'Web Technologies', icon: Globe },
  { label: 'Data Science', icon: BarChart3 },
  { label: 'AI Engineering', icon: Sparkles },
  { label: 'Computer Networks', icon: Network },
  { label: 'IT Infrastructure', icon: Server },
]

const coreSubjects = [
  'Computer Networks',
  'Operating Systems',
  'DBMS & SQL, MySQL',
  'Data Structures',
  'Software Engineering',
  'Core Java',
  'Python Programming',
  'C / C++, C#',
  'Web Designing',
]

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <AnimatedSection>
          <SectionHeading
            eyebrow="01 · Background & Academics"
            title="Academic Background & Focus"
          />
        </AnimatedSection>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Main Bio Card + Primary Focus Areas */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatedSection delay={0.05}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xs">
                {/* Card Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[var(--border-subtle)]">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
                      {profile.fullName}
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[var(--text-muted)]">
                      B.Sc. Information Technology &bull; Third Year &ndash; Semester VI
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>OJT / Internship Applicant</span>
                  </span>
                </div>

                {/* Bio Copy */}
                <div className="mt-6 space-y-4 text-base text-[var(--text-secondary)] leading-relaxed">
                  {profile.aboutParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                  <p className="font-medium text-[var(--text-primary)]">
                    Currently seeking an IT Trainee / OJT or software development internship
                    opportunity to apply technical knowledge, gain industry experience, and
                    contribute to real-world projects.
                  </p>
                </div>

                {/* Affiliated Institution Sub-Card */}
                <div className="mt-7 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 sm:p-5 flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Affiliated Institution
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      Gokhale Education Society&apos;s Shri Bhausaheb Vartak College
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-muted)]">
                      Mumbai &bull; University of Mumbai &bull; Expected Graduation: 2027
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Primary Technical Focus Areas Card */}
            <AnimatedSection delay={0.1}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    <Code2 className="w-4 h-4 text-[var(--accent-secondary)]" />
                    <span>Primary Technical Focus Areas</span>
                  </div>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {focusAreas.length} Core Focus Areas
                  </span>
                </div>

                <div className="mt-5 grid sm:grid-cols-2 gap-3">
                  {focusAreas.map(({ label, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3 px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)]"
                    >
                      <Icon className="w-4 h-4 text-[var(--accent-secondary)] shrink-0" />
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right Column: Academic Record + Core Technologies */}
          <div className="lg:col-span-5 space-y-6">
            <AnimatedSection delay={0.08}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    <Award className="w-4 h-4 text-[var(--accent-secondary)]" />
                    <span>Academic Excellence</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent-secondary)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)]" />
                    <span>ACADEMIC RECORD</span>
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  <div className="py-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                        Semester IV SGPA
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        University of Mumbai Official Record
                      </p>
                    </div>
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      9.27{' '}
                      <span className="text-sm font-medium text-[var(--text-muted)]">
                        / 10
                      </span>
                    </p>
                  </div>

                  <div className="py-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                        Current Academic Standing
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Third Year &bull; Enrolled &amp; Active Program
                      </p>
                    </div>
                    <span className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--bg-subtle)] text-[var(--text-primary)] border border-[var(--border-subtle)]">
                      Semester VI Active
                    </span>
                  </div>

                  <div className="pt-5 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm sm:text-base font-medium text-[var(--text-primary)]">
                        Expected Graduation
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        Bachelor of Science in IT
                      </p>
                    </div>
                    <span className="font-mono text-lg font-bold text-[var(--accent-secondary)]">
                      2027
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xs">
                <div className="pb-5 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    <BookOpen className="w-4 h-4 text-[var(--accent-secondary)]" />
                    <span>Core IT &amp; Engineering Subjects</span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                    Academic coursework and foundational subjects.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {coreSubjects.map((item) => (
                    <span
                      key={item}
                      className="px-3.5 py-2 rounded-lg font-mono text-xs sm:text-sm font-medium bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.16}>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-xs">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    <Trophy className="w-4 h-4 text-[var(--accent-secondary)]" />
                    <span>Leadership &amp; Activities</span>
                  </div>
                  <a
                    href="#timeline"
                    className="font-mono text-xs font-semibold text-[var(--accent-secondary)] hover:underline"
                  >
                    Timeline &rarr;
                  </a>
                </div>

                <div className="mt-4 space-y-3">
                  {activities.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]"
                    >
                      <p className="text-sm font-bold text-[var(--text-primary)]">
                        {item.title}
                      </p>
                      <p className="text-xs font-medium text-[var(--accent-secondary)] mt-0.5">
                        {item.organization}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
