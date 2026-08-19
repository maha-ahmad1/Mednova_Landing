'use client'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { cn } from '@/lib/utils'

interface Props {
  children: React.ReactNode
  className?: string
  delay?: 0 | 1 | 2 | 3
}

export default function SectionReveal({ children, className, delay = 0 }: Props) {
  const ref = useScrollReveal()
  const delayClass = delay > 0 ? `delay-${delay}` : ''

  return (
    <div ref={ref} className={cn('reveal', delayClass, className)}>
      {children}
    </div>
  )
}
