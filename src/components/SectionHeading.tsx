interface SectionHeadingProps {
  eyebrow: string
  title: string
  subtitle?: string
}

export default function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-secondary)] mb-2">
        {eyebrow}
      </p>
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}
