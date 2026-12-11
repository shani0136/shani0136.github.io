interface BrandLogoProps {
  size?: 'sm' | 'md'
}

const sizeClasses = {
  sm: {
    box: 'w-9 h-9',
    svg: 'w-6 h-6',
  },
  md: {
    box: 'w-10 h-10',
    svg: 'w-7 h-7',
  },
} as const

/** Custom interlocking SS monogram badge adapted for Light and Dark themes. */
export default function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const { box, svg } = sizeClasses[size]

  return (
    <span
      className={`relative inline-flex items-center justify-center ${box} rounded-xl border border-[#F4A261]/60 bg-gradient-to-br from-[#F4A261] to-[#C96B32] text-[#FFF5EB] dark:border-[#F4A261]/45 dark:bg-none dark:bg-[#302219] dark:text-[#F4A261] shadow-xs shrink-0 transition-colors`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className={svg}
        fill="currentColor"
      >
        <path d="M45.5 13H25.8C18.1 13 14.2 17.5 14.2 22.8C14.2 28.0 18.0 31.8 25.4 31.8H28.0C31.4 31.8 33.0 33.1 33.0 34.8C33.0 36.5 31.2 37.8 27.6 37.8H18.2L11.4 44.4H28.0C35.6 44.4 39.6 40.3 39.6 34.8C39.6 29.1 35.6 25.2 28.0 25.2H25.4C22.4 25.2 20.8 24.0 20.8 22.5C20.8 20.9 22.4 19.6 25.8 19.6H38.9L45.5 13Z" />
        <path d="M35.2 22.8H51.2L46.0 28.2H40.2L35.2 22.8Z" />
        <path d="M42.4 32.6H43.4C49.6 32.6 52.8 36.4 52.8 41.8C52.8 47.4 48.8 51.4 41.8 51.4H27.8L33.8 45.4H41.4C44.8 45.4 46.2 43.9 46.2 41.8C46.2 39.8 44.6 38.6 42.4 38.6V32.6Z" />
      </svg>
    </span>
  )
}
