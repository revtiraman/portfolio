'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Sun, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  if (!mounted) {
    return (
      <div
        className="w-10 h-6 rounded-full border border-border bg-surface2 animate-pulse"
        aria-hidden="true"
      />
    )
  }

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={cn(
        'relative w-12 h-6 rounded-full border transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan',
        isDark
          ? 'bg-surface2 border-border hover:border-cyan/40'
          : 'bg-amber/20 border-amber/30 hover:border-amber',
      )}
    >
      {/* Track label: icon behind the thumb */}
      <span className="absolute inset-0 flex items-center px-1.5">
        {isDark ? (
          <Terminal size={10} className="text-cyan opacity-50 ml-auto" />
        ) : (
          <Sun size={10} className="text-amber opacity-70" />
        )}
      </span>

      {/* Thumb */}
      <span
        className={cn(
          'absolute top-0.5 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 shadow-sm',
          isDark
            ? 'left-0.5 bg-surface3 border border-border'
            : 'left-[calc(100%-1.375rem)] bg-amber border border-amber/70',
        )}
      >
        {isDark ? (
          <Terminal size={10} className="text-cyan" />
        ) : (
          <Sun size={10} className="text-bg" />
        )}
      </span>
    </button>
  )
}
