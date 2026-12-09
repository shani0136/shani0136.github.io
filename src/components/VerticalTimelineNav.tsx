import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { navItems } from './Navbar'

interface VerticalTimelineNavProps {
  activeSection: string
}

export default function VerticalTimelineNav({ activeSection }: VerticalTimelineNavProps) {
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <aside
      aria-label="Section timeline navigation"
      className="hidden 2xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end"
    >
      <div className="relative flex flex-col gap-4 py-2 pr-1">
        {/* Vertical track */}
        <div
          aria-hidden="true"
          className="absolute right-[7px] top-3 bottom-3 w-[2px] rounded-full bg-[var(--border-subtle)]"
        />
        {/* Animated scroll progress line */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { scaleY: smoothProgress, originY: 0 }}
          className="absolute right-[7px] top-3 bottom-3 w-[2px] rounded-full bg-[var(--accent-secondary)]"
        />

        {navItems.map((item, idx) => {
          const isActive = activeSection === item.id
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.label}`}
              aria-current={isActive ? 'location' : undefined}
              className="group relative flex items-center gap-3 z-10"
            >
              <span
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 translate-x-0 bg-[var(--bg-surface)] text-[var(--accent-secondary)] border-[var(--border-strong)] shadow-xs'
                    : 'opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] shadow-xs'
                }`}
              >
                0{idx} &middot; {item.label}
              </span>

              <span
                className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-200 ${
                  isActive
                    ? 'scale-110 bg-[var(--accent-secondary)] border-[var(--bg-page)] ring-2 ring-[var(--accent-secondary)]/40'
                    : 'bg-[var(--bg-surface)] border-[var(--border-strong)] group-hover:border-[var(--accent-secondary)]'
                }`}
              />
            </a>
          )
        })}
      </div>
    </aside>
  )
}
