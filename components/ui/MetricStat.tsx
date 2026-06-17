'use client'

import { useEffect, useRef, useState } from 'react'

interface MetricStatProps {
  value: string
  label: string
  sub?: string
}

export function MetricStat({ value, label, sub }: MetricStatProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`
        relative flex flex-col items-center text-center p-5 rounded-xl
        border border-border bg-surface/80 backdrop-blur-sm
        transition-all duration-700
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
      `}
    >
      {/* Top accent line */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan to-transparent opacity-60 rounded-t-xl" />

      {/* Value */}
      <span
        className={`
          font-display font-black text-3xl sm:text-4xl tracking-tight leading-none mb-2
          transition-all duration-1000 delay-150
          ${visible ? 'opacity-100 metric-glow' : 'opacity-0'}
        `}
        style={{ color: 'var(--cyan)' }}
      >
        {value}
      </span>

      {/* Label */}
      <span className="font-body text-sm font-medium text-text mb-1">{label}</span>

      {/* Sub */}
      {sub && (
        <span className="font-mono text-[10px] text-text-dim uppercase tracking-wider">{sub}</span>
      )}
    </div>
  )
}
