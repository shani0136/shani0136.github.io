import { useState, useEffect, useRef, useCallback } from 'react'

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? 'home')
  const clickTargetRef = useRef<string | null>(null)
  const lockTimeoutRef = useRef<number | null>(null)

  const clearClickLock = useCallback(() => {
    clickTargetRef.current = null
    if (lockTimeoutRef.current !== null) {
      window.clearTimeout(lockTimeoutRef.current)
      lockTimeoutRef.current = null
    }
  }, [])

  const selectSection = useCallback(
    (id: string) => {
      setActiveId(id)
      clearClickLock()
      clickTargetRef.current = id
      lockTimeoutRef.current = window.setTimeout(() => {
        clickTargetRef.current = null
        lockTimeoutRef.current = null
      }, 900)
    },
    [clearClickLock],
  )

  useEffect(() => {
    if (sectionIds.length === 0) return

    let rafId: number | null = null

    const getActiveFromScroll = (): string => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (scrollY <= 12) {
        return sectionIds[0]
      }

      if (scrollY + viewportHeight >= docHeight - 6) {
        return sectionIds[sectionIds.length - 1]
      }

      // Account for sticky floating navbar (~88px) plus a comfortable reading offset
      const triggerY = Math.min(160, Math.max(112, viewportHeight * 0.2))
      let currentId = sectionIds[0]

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        const top = el.getBoundingClientRect().top
        if (top <= triggerY) {
          currentId = id
        } else {
          break
        }
      }

      return currentId
    }

    const updateActiveSection = () => {
      rafId = null
      const detectedId = getActiveFromScroll()

      if (clickTargetRef.current !== null) {
        if (detectedId === clickTargetRef.current) {
          clearClickLock()
          setActiveId(detectedId)
        }
        return
      }

      setActiveId((prev) => (prev === detectedId ? prev : detectedId))
    }

    const handleScroll = () => {
      if (rafId !== null) return
      rafId = window.requestAnimationFrame(updateActiveSection)
    }

    const handleScrollEnd = () => {
      if (clickTargetRef.current !== null) {
        clearClickLock()
        const detectedId = getActiveFromScroll()
        setActiveId((prev) => (prev === detectedId ? prev : detectedId))
      }
    }

    updateActiveSection()

    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })
    window.addEventListener('scrollend', handleScrollEnd, { passive: true })

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
      }
      clearClickLock()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
      window.removeEventListener('scrollend', handleScrollEnd)
    }
  }, [sectionIds, clearClickLock])

  return { activeSection: activeId, selectSection }
}
