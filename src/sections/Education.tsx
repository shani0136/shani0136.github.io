import { GraduationCap, Award, Calendar, Building2 } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { educationList } from '../data/education'

export default function Education() {
  return (
    <section
      id="education"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <AnimatedSection>
          <SectionHeading
            eyebrow="04 · Education & Academic Track"
            title="Education & Academic Journey"
            subtitle="Undergraduate coursework and academic standing at the University of Mumbai."
          />
        </AnimatedSection>

        <div className="space-y-6">
          {educationList.map((edu, index) => (
            <AnimatedSection key={edu.id} delay={index * 0.06}>
              <div className="relative pl-6 sm:pl-9 border-l-2 border-[var(--accent-secondary)]">
                <span className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-[var(--accent-secondary)] ring-4 ring-[var(--bg-page)]" />

                <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-10 shadow-xs hover:border-[var(--border-strong)] transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-6 pb-6 border-b border-[var(--border-subtle)]">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--accent-soft)] text-[var(--accent-secondary)]">
                        <GraduationCap className="w-4 h-4" />
                        <span>{edu.status}</span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>

                      <div className="flex items-start gap-2.5 pt-1 text-base sm:text-lg font-semibold text-[var(--text-secondary)]">
                        <Building2 className="w-5 h-5 text-[var(--accent-secondary)] shrink-0 mt-0.5" />
                        <div>
                          <p>{edu.college}</p>
                          <p className="text-sm sm:text-base font-normal text-[var(--text-muted)]">
                            {edu.university}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-3">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium bg-[var(--bg-page)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                        <Calendar className="w-4 h-4 text-[var(--accent-secondary)]" />
                        <span>{edu.period}</span>
                      </span>
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-bold bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)]">
                        <Award className="w-4 h-4" />
                        <span>{edu.sgpa}</span>
                      </span>
                    </div>
                  </div>

                  <ul className="mt-6 grid sm:grid-cols-2 gap-4">
                    {edu.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-page)] border border-[var(--border-subtle)] text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed"
                      >
                        <span className="w-2 h-2 rounded-full bg-[var(--accent-secondary)] mt-2 shrink-0" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
