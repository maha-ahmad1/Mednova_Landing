'use client'
import { useEffect, useRef } from 'react'

export function useJourneyReveal() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const stages = el.querySelectorAll<HTMLElement>('.journey-stage')
          stages.forEach((stage, i) => {
            setTimeout(() => stage.classList.add('revealed'), i * 130)
          })
          observer.unobserve(el)
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return ref
}
