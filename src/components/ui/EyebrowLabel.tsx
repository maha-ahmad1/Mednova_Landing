import { cn } from '@/lib/utils'

interface Props {
  children: React.ReactNode
  className?: string
  light?: boolean
  centered?: boolean
}

export default function EyebrowLabel({ children, className, light, centered }: Props) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-[11px] font-extrabold tracking-[.14em] uppercase',
        light ? 'text-teal-light' : 'text-[--teal]',
        centered && 'justify-center',
        className
      )}
    >
      <span
        className="inline-block w-5 h-[2px] flex-shrink-0"
        style={{ background: light ? 'var(--teal-light)' : 'var(--teal)' }}
      />
      {children}
    </div>
  )
}
