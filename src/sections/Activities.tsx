import { Trophy, Users } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'
import { activities } from '../data/activities'

export default function Activities() {
  return (
    <section
      id="activities"
      className="py-16 sm:py-24 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1560px] mx-auto px-4 sm:px-8 lg:px-12">
        <AnimatedSection>
          <SectionHeading
            eyebrow="05 · Activities & Leadership"
            title="Activities & Achievements"
            subtitle="College technical events, quiz coordination, and team hackathon participation."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {activities.map((activity, index) => {
            const Icon = index === 0 ? Users : Trophy
            const num = `0${index + 1}`
            return (
              <AnimatedSection key={activity.id} delay={index * 0.06}>
                <div className="h-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-9 shadow-xs hover:border-[var(--border-strong)] transition-colors flex flex-col">
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xl font-bold text-[var(--border-strong)]">
                        {num}
                      </span>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-[var(--bg-page)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                      {activity.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {activity.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base font-semibold text-[var(--accent-secondary)]">
                    {activity.organization}
                  </p>
                  <p className="mt-4 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
