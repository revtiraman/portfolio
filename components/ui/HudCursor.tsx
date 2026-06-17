'use client'

import { useEffect, useRef, useState } from 'react'

export function HudCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const posRef = useRef({ x: -100, y: -100 })
  const ringPos = useRef({ x: -100, y: -100 })
  const rafId = useRef<number>(0)

  useEffect(() => {
    // Respect reduced motion; also skip on touch-only devices
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(hover: none)').matches
    ) return

    function onMove(e: MouseEvent) {
      posRef.current = { x: e.clientX, y: e.clientY }
      if (!visible) setVisible(true)
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 3}px)`
      }
    }

    function loop() {
      // Ring follows with lag for that HUD parallax feel
      ringPos.current.x += (posRef.current.x - ringPos.current.x) * 0.12
      ringPos.current.y += (posRef.current.y - ringPos.current.y) * 0.12
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x - 16}px,${ringPos.current.y - 16}px)`
      }
      rafId.current = requestAnimationFrame(loop)
    }

    document.addEventListener('mousemove', onMove)
    rafId.current = requestAnimationFrame(loop)

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId.current)
    }
  }, [visible])

  if (!visible) return null

  return (
    <>
      {/* Outer ring — lags behind */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[999] pointer-events-none will-change-transform"
        aria-hidden="true"
        style={{ width: 32, height: 32 }}
      >
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          {/* Corner ticks at 0°, 90°, 180°, 270° */}
          <line x1="16" y1="0" x2="16" y2="6" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="32" y1="16" x2="26" y2="16" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="16" y1="32" x2="16" y2="26" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="0" y1="16" x2="6" y2="16" stroke="#00E5FF" strokeWidth="1" strokeOpacity="0.7" />
          {/* Circle */}
          <circle cx="16" cy="16" r="12" stroke="#00E5FF" strokeWidth="0.75" strokeOpacity="0.35" />
        </svg>
      </div>

      {/* Inner dot — snaps instantly */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[999] pointer-events-none will-change-transform"
        aria-hidden="true"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#00E5FF',
          boxShadow: '0 0 6px 2px rgba(0,229,255,0.6)',
        }}
      />
    </>
  )
}
