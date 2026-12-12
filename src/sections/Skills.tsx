import { lazy, Suspense } from 'react'
import {
  Globe,
  Server,
  Database,
  Cpu,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import SectionHeading from '../components/SectionHeading'

const TechSpheresCanvas = lazy(() => import('../components/TechSpheresCanvas'))

type SkillStatus = 'Project Experience' | 'Academic Knowledge' | 'Currently Learning'

interface SkillChip {
  name: string
  status: SkillStatus
}

interface CompactSkillCard {
  id: string
  title: string
  description: string
  icon: LucideIcon
  items: SkillChip[]
}

const statusMeta: Record<SkillStatus, { badge: string; dot: string; short: string }> = {
  'Project Experience': {
    badge:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60',
    dot: 'bg-emerald-500',
    short: 'Project',
  },
  'Academic Knowledge': {
    badge:
      'bg-[var(--accent-soft)] text-[var(--accent-secondary)] border-[var(--border-subtle)]',
    dot: 'bg-[var(--accent-secondary)]',
    short: 'Academic',
  },
  'Currently Learning': {
    badge:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
    dot: 'bg-amber-500',
    short: 'Learning',
  },
}

const compactCards: CompactSkillCard[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    description: 'Building responsive, accessible interfaces with modern component architectures and type safety.',
    icon: Globe,
    items: [
      { name: 'HTML5', status: 'Project Experience' },
      { name: 'CSS3', status: 'Project Experience' },
      { name: 'JavaScript', status: 'Project Experience' },
      { name: 'React.js', status: 'Project Experience' },
      { name: 'TypeScript', status: 'Project Experience' },
      { name: 'Tailwind CSS', status: 'Project Experience' },
      { name: 'Vite', status: 'Project Experience' },
      { name: 'Recharts', status: 'Project Experience' },
    ],
  },
  {
    id: 'backend-programming',
    title: 'Backend & Programming',
    description: 'Core programming languages and server-side fundamentals for application logic and APIs.',
    icon: Server,
    items: [
      { name: 'Node.js', status: 'Currently Learning' },
      { name: 'Express.js', status: 'Currently Learning' },
      { name: '.NET', status: 'Currently Learning' },
      { name: 'C', status: 'Academic Knowledge' },
      { name: 'C++', status: 'Academic Knowledge' },
      { name: 'Python', status: 'Academic Knowledge' },
      { name: 'Java', status: 'Academic Knowledge' },
      { name: 'C#', status: 'Academic Knowledge' },
    ],
  },
  {
    id: 'database-cloud-ai',
    title: 'Databases, Cloud & AI',
    description: 'Real-time data persistence, edge deployment, and generative AI integration in production.',
    icon: Database,
    items: [
      { name: 'Firebase Firestore', status: 'Project Experience' },
      { name: 'Firebase Authentication', status: 'Project Experience' },
      { name: 'Cloudflare Workers', status: 'Project Experience' },
      { name: 'Cloudflare Pages', status: 'Project Experience' },
      { name: 'Google Gemini API', status: 'Project Experience' },
      { name: 'Generative AI Tools', status: 'Project Experience' },
      { name: 'MySQL', status: 'Academic Knowledge' },
      { name: 'SQL', status: 'Academic Knowledge' },
    ],
  },
  {
    id: 'cs-foundations',
    title: 'Computer Science Foundations',
    description: 'University of Mumbai B.Sc. IT coursework grounding system design and problem-solving.',
    icon: Cpu,
    items: [
      { name: 'Data Structures & Algorithms', status: 'Academic Knowledge' },
      { name: 'Computer Networks', status: 'Academic Knowledge' },
      { name: 'Operating Systems', status: 'Academic Knowledge' },
      { name: 'Database Management Systems', status: 'Academic Knowledge' },
      { name: 'Object-Oriented Programming', status: 'Academic Knowledge' },
      { name: 'Software Engineering', status: 'Academic Knowledge' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    description: 'Version control, editors, API testing, and cloud deployment tooling for daily workflows.',
    icon: Wrench,
    items: [
      { name: 'Git', status: 'Project Experience' },
      { name: 'GitHub', status: 'Project Experience' },
      { name: 'VS Code', status: 'Project Experience' },
      { name: 'Visual Studio', status: 'Academic Knowledge' },
      { name: 'Postman', status: 'Currently Learning' },
      { name: 'Firebase Console', status: 'Project Experience' },
      { name: 'Wrangler (Cloudflare)', status: 'Project Experience' },
      { name: 'Antigravity IDE', status: 'Project Experience' },
    ],
  },
]

const marqueeRow1 = [
  { label: 'HTML5', dot: '#E34F26' },
  { label: 'CSS3', dot: '#264DE4' },
  { label: 'JAVASCRIPT', dot: '#FACC15' },
  { label: 'REACT.JS', dot: '#38BDF8' },
  { label: 'TYPESCRIPT', dot: '#3178C6' },
  { label: 'TAILWIND CSS', dot: '#06B6D4' },
  { label: 'VITE', dot: '#8B5CF6' },
  { label: 'NODE.JS', dot: '#16A34A' },
  { label: 'EXPRESS.JS', dot: '#64748B' },
  { label: '.NET', dot: '#512BD4' },
]

const marqueeRow2 = [
  { label: 'PYTHON', dot: '#3776AB' },
  { label: 'JAVA', dot: '#EA580C' },
  { label: 'C / C++', dot: '#2563EB' },
  { label: 'C#', dot: '#68217A' },
  { label: 'FIREBASE FIRESTORE', dot: '#F97316' },
  { label: 'MYSQL', dot: '#00758F' },
  { label: 'CLOUDFLARE WORKERS', dot: '#EA580C' },
  { label: 'GOOGLE GEMINI API', dot: '#4F46E5' },
  { label: 'GIT & GITHUB', dot: '#EF4444' },
  { label: 'VS CODE', dot: '#0EA5E9' },
]

function MarqueeStrip({
  items,
  direction,
}: {
  items: { label: string; dot: string }[]
  direction: 'left' | 'right'
}) {
  const repeated = [...items, ...items]
  return (
    <div className="overflow-hidden py-1.5">
      <div className={direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'}>
        {repeated.map((item, i) => (
          <div
            key={`${item.label}-${i}`}
            className="inline-flex items-center gap-2 px-5 py-1 shrink-0"
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: item.dot }}
            />
            <span className="font-mono text-xs font-bold tracking-[0.12em] text-[var(--text-secondary)] whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="stack"
      className="py-12 sm:py-16 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1760px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
        <AnimatedSection>
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 mb-6">
            <SectionHeading
              className="mb-0"
              eyebrow="03 · Development Toolkit"
              title="Tech Stack & Core Competencies"
              subtitle="Technologies and tools I use to build digital experiences."
            />

            <div className="flex flex-wrap items-center gap-2 lg:mb-10 shrink-0">
              {(['Project Experience', 'Academic Knowledge', 'Currently Learning'] as const).map(
                (status) => (
                  <span
                    key={status}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[11px] font-medium border ${statusMeta[status].badge}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${statusMeta[status].dot}`} />
                    <span>{status}</span>
                  </span>
                ),
              )}
            </div>
          </div>
        </AnimatedSection>

        {/* Compact Interactive 3D Showcase */}
        <AnimatedSection delay={0.04} className="mb-5">
          <Suspense
            fallback={
              <div className="h-[690px] sm:h-[580px] lg:h-[560px] w-full rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 flex items-center justify-center">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
                  Loading 3D Tech Stack...
                </span>
              </div>
            }
          >
            <TechSpheresCanvas />
          </Suspense>
        </AnimatedSection>

        {/* Compact Dual-Row Scrolling Tech Marquee */}
        <AnimatedSection delay={0.06} className="mb-7">
          <div className="marquee-wrapper rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/70 py-1.5 overflow-hidden">
            <MarqueeStrip items={marqueeRow1} direction="left" />
            <MarqueeStrip items={marqueeRow2} direction="right" />
          </div>
        </AnimatedSection>

        {/* 5 Skill Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {compactCards.map((card, index) => {
            const Icon = card.icon
            const isLastWide = index === compactCards.length - 1
            return (
              <AnimatedSection
                key={card.id}
                delay={index * 0.04}
                className={`h-full ${isLastWide ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <article className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs hover:border-[var(--border-strong)] transition-colors flex flex-col">
                  <div className="flex items-start gap-3 mb-4 pb-3 border-b border-[var(--border-subtle)]">
                    <div className="w-9 h-9 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-secondary)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)]">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-[var(--text-muted)] leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {card.items.map((item) => {
                      const meta = statusMeta[item.status]
                      return (
                        <span
                          key={item.name}
                          title={`${item.name} — ${item.status}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-xs font-medium bg-[var(--bg-page)] text-[var(--text-primary)] border border-[var(--border-subtle)]"
                        >
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${meta.dot}`} />
                          <span>{item.name}</span>
                        </span>
                      )
                    })}
                  </div>
                </article>
              </AnimatedSection>
            )
          })}
        </div>
      </div>
    </section>
  )
}
