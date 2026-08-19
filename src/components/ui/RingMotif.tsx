interface Props {
  size?: number
  className?: string
  variant?: 'full' | 'partial'
}

export default function RingMotif({ size = 52, className = '', variant = 'partial' }: Props) {
  const dashArray = variant === 'full' ? `${size * 2.8} 0` : `${size * 2.1} ${size * 0.6}`
  const r = (size / 2) - 3

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={`ring-grad-${size}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1C6B5A" />
          <stop offset="50%" stopColor="#32A88D" />
          <stop offset="100%" stopColor="#8FD5C3" />
        </linearGradient>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={`url(#ring-grad-${size})`}
        strokeWidth="2.5"
        strokeDasharray={dashArray}
        strokeLinecap="round"
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  )
}
