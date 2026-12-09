import { useRef, useState, useEffect } from 'react'
import { Award, CheckCircle2 } from 'lucide-react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'

interface Milestone {
  id: string
  period: string
  badge: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  proofCategory: string
  proofOrg: string
  isEducation?: boolean
  proofBullets?: string[]
}

const milestones: Milestone[] = [
  {
    id: 'bsc-it',
    period: 'Expected 2027',
    badge: '9.27 SGPA (Sem IV)',
    title: 'B.Sc. Information Technology',
    subtitle: "Gokhale Education Society's Shri Bhausaheb Vartak College (University of Mumbai)",
    description:
      'Third-Year student (currently Semester VI) at the University of Mumbai with a Semester IV SGPA of 9.27/10. Focusing on programming fundamentals, web technologies, databases, and software development.',
    tags: ['Programming Fundamentals', 'Web Technologies', 'Databases', 'Software Development'],
    proofCategory: 'Degree Program',
    proofOrg: 'GES Shri Bhausaheb Vartak College · Univ. of Mumbai',
    isEducation: true,
  },
  {
    id: 'hackathon',
    period: 'College Hackathon',
    badge: 'Team Leader',
    title: 'Hackathon Participant',
    subtitle: "Vivek Education Society's Vivek College of Commerce",
    description:
      'Participated in a college hackathon and collaborated on a team-based project, serving as team leader in a three-member team building a real-time messaging web application.',
    tags: ['Team Leadership', 'React & TypeScript', 'Firebase', 'Team Collaboration'],
    proofCategory: 'Collegiate Hackathon',
    proofOrg: "Vivek Education Society's Vivek College of Commerce",
    proofBullets: [
      'Collaborated on a team-based web application project during a college hackathon.',
      'Served as team leader in a three-member team.',
      'Built real-time messaging and authentication features using Firebase.',
    ],
  },
  {
    id: 'tech-today-2026',
    period: '2026',
    badge: 'Co-coordinator',
    title: 'IT Quiz Co-coordinator',
    subtitle: 'Tech Today 2026',
    description:
      "Fest Co-coordinator: Managed 3-round college IT Quiz for 40 participants at 'Tech Today 2026'.",
    tags: ['Event Coordination', 'Participant Screening', 'Round Management'],
    proofCategory: 'Technical Event',
    proofOrg: 'Tech Today 2026 · College IT Quiz',
    proofBullets: [
      "Managed 3-round college IT Quiz for 40 participants at 'Tech Today 2026'.",
      'Handled participant screening and round progression.',
      'Supported smooth execution of the technical competition.',
    ],
  },
]

function MilestoneProofCard({ item }: { item: Milestone }) {
  return (
    <div className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-5 sm:p-6 shadow-xs">
      <div className="flex items-center justify-between gap-3 mb-3">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
          Milestone Proof
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Verified</span>
        </span>
      </div>

      <p className="text-xs font-medium text-[var(--text-muted)]">{item.proofCategory}</p>
      <p className="mt-1 text-base sm:text-lg font-bold text-[var(--text-primary)]">{item.title}</p>
      <p className="mt-0.5 text-xs font-mono text-[var(--text-muted)]">{item.proofOrg}</p>

      {item.isEducation ? (
        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Semester IV SGPA
              </p>
              <p className="mt-1 text-lg font-extrabold text-[var(--text-primary)]">
                9.27 <span className="text-xs font-normal text-[var(--text-muted)]">/ 10</span>
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Expected Graduation
              </p>
              <p className="mt-1 text-lg font-extrabold text-[var(--accent-secondary)]">2027</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-[var(--text-muted)]">Current Standing</span>
            <span className="font-semibold text-[var(--text-primary)]">
              Third Year &middot; Semester VI
            </span>
          </div>
        </div>
      ) : (
        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] space-y-2">
          {item.proofBullets?.map((bullet) => (
            <div
              key={bullet}
              className="flex items-start gap-2 text-xs text-[var(--text-secondary)] leading-relaxed"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-secondary)] mt-1.5 shrink-0" />
              <span>{bullet}</span>
            </div>
          ))}
          <div className="pt-2 mt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
            <span className="text-[var(--text-muted)]">Organizer</span>
            <span className="font-medium text-[var(--text-primary)] text-right">
              {item.subtitle}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const [activeMilestone, setActiveMilestone] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 55%', 'end 55%'],
  })
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  useEffect(() => {
    const updateActive = () => {
      const targetY = window.innerHeight * 0.55
      let activeIdx = 0

      itemRefs.current.forEach((el, idx) => {
        if (!el) return
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        if (center <= targetY + 40) {
          activeIdx = idx
        }
      })

      setActiveMilestone(activeIdx)
    }

    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  const scrollToMilestone = (idx: number) => {
    setActiveMilestone(idx)
    itemRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <section
      id="timeline"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <AnimatedSection>
          <SectionHeading
            eyebrow="04 · Education & Achievements"
            title="Academic Journey & Achievements"
            subtitle="Undergraduate university coursework, team hackathon collaboration, and collegiate technical event coordination."
          />
        </AnimatedSection>

        <div ref={timelineRef} className="relative space-y-6">
          {/* Base track line in the center (md+) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-14 bottom-14 w-[2px] -translate-x-1/2 bg-[var(--border-subtle)] z-10 pointer-events-none"
          />
          {/* Scroll-animated filling accent line in the center (md+) */}
          <motion.div
            aria-hidden="true"
            style={prefersReducedMotion ? undefined : { scaleY, originY: 0 }}
            className="hidden md:block absolute left-1/2 top-14 bottom-14 w-[2px] -translate-x-1/2 bg-[var(--accent-secondary)] z-10 pointer-events-none"
          />

          {milestones.map((item, idx) => {
            const isReached = idx <= activeMilestone
            const isActive = idx === activeMilestone
            return (
              <div
                key={item.id}
                ref={(el) => {
                  itemRefs.current[idx] = el
                }}
              >
                <AnimatedSection delay={idx * 0.05}>
                  <div
                    className={`rounded-3xl border bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10 shadow-xs transition-colors ${
                      isActive
                        ? 'border-[var(--border-strong)]'
                        : 'border-[var(--border-subtle)]'
                    }`}
                  >
                    <div className="grid md:grid-cols-12 gap-6 lg:gap-4 items-center">
                      {/* Left Column: Milestone Details */}
                      <div className="md:col-span-5">
                        <div className="flex flex-wrap items-center gap-2 mb-3">
                          <span className="px-3 py-1 rounded-full font-mono text-xs font-medium bg-[var(--bg-page)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full font-mono text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60">
                            {item.isEducation && <Award className="w-3.5 h-3.5" />}
                            <span>{item.badge}</span>
                          </span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm sm:text-base font-medium text-[var(--text-muted)]">
                          {item.subtitle}
                        </p>
                        <p className="mt-3 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                          {item.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-md font-mono text-xs bg-[var(--bg-page)] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Center Column: Bullet Dot on Vertical Timeline */}
                      <div className="hidden md:flex md:col-span-2 flex-col items-center justify-center relative z-20">
                        <button
                          type="button"
                          onClick={() => scrollToMilestone(idx)}
                          aria-label={`Jump to ${item.title}`}
                          aria-current={isActive ? 'step' : undefined}
                          className={`rounded-full ring-[6px] ring-[var(--bg-surface)] transition-all cursor-pointer ${
                            isActive
                              ? 'w-4 h-4 bg-[var(--accent-secondary)] shadow-[0_0_0_4px_rgba(194,107,72,0.22)]'
                              : isReached
                                ? 'w-3.5 h-3.5 bg-[var(--accent-secondary)]'
                                : 'w-3.5 h-3.5 bg-[var(--border-strong)] hover:bg-[var(--accent-secondary)]'
                          }`}
                        />
                      </div>

                      {/* Right Column: Milestone Proof Card */}
                      <div className="md:col-span-5">
                        <MilestoneProofCard item={item} />
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
