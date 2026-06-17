'use client'

import { useEffect, useState, useCallback, useRef } from 'react'

const BOOT_LINES = [
  '> INITIALIZING REVTIRAMAN.SYS v2.6.0...',
  '> LOADING AI/ML SUBSYSTEMS................OK',
  '> MOUNTING AGENTIC PIPELINES..............OK',
  '> CALIBRATING RL ENVIRONMENT..............OK',
  '> VERIFYING MISSION RECORDS...............OK',
  '> SYSTEM READY.',
]

const CHAR_DELAY = 28   // ms per character
const LINE_PAUSE = 180  // ms between lines

const STORAGE_KEY = 'rt_booted'

interface BootScreenProps {
  onComplete: () => void
}

export function BootScreen({ onComplete }: BootScreenProps) {
  const [lines, setLines] = useState<string[]>([])
  const [currentLine, setCurrentLine] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [done, setDone] = useState(false)
  const [exiting, setExiting] = useState(false)
  const skipRef = useRef(false)

  const finish = useCallback(() => {
    if (skipRef.current) return
    skipRef.current = true
    setExiting(true)
    setTimeout(() => {
      try { localStorage.setItem(STORAGE_KEY, '1') } catch {}
      onComplete()
    }, 600)
  }, [onComplete])

  // Typing engine
  useEffect(() => {
    if (currentLine >= BOOT_LINES.length) {
      // All lines typed — brief pause then exit
      const t = setTimeout(finish, 400)
      return () => clearTimeout(t)
    }

    const line = BOOT_LINES[currentLine]

    if (currentChar < line.length) {
      const t = setTimeout(() => {
        setLines((prev) => {
          const next = [...prev]
          next[currentLine] = (next[currentLine] ?? '') + line[currentChar]
          return next
        })
        setCurrentChar((c) => c + 1)
      }, CHAR_DELAY)
      return () => clearTimeout(t)
    } else {
      // Line complete — move to next after pause
      const t = setTimeout(() => {
        setCurrentLine((l) => l + 1)
        setCurrentChar(0)
      }, LINE_PAUSE)
      return () => clearTimeout(t)
    }
  }, [currentLine, currentChar, finish])

  // Skip on any keypress or click
  useEffect(() => {
    const skip = () => {
      if (!skipRef.current) finish()
    }
    window.addEventListener('keydown', skip)
    window.addEventListener('pointerdown', skip)
    return () => {
      window.removeEventListener('keydown', skip)
      window.removeEventListener('pointerdown', skip)
    }
  }, [finish])

  return (
    <div
      className={`
        fixed inset-0 z-[200] bg-bg flex flex-col justify-center px-8 sm:px-16
        transition-opacity duration-500
        ${exiting ? 'opacity-0' : 'opacity-100'}
      `}
      aria-live="polite"
      aria-label="Boot sequence"
    >
      {/* Scanline overlay */}
      <div className="scanline pointer-events-none" aria-hidden="true" />

      {/* Top-left corner accent */}
      <div className="absolute top-8 left-8 flex items-center gap-3">
        <span className="font-display font-black text-2xl text-text">RT.</span>
        <span className="font-mono text-[10px] text-cyan uppercase tracking-[0.3em]">sys</span>
      </div>

      {/* Skip hint */}
      <div className="absolute top-8 right-8 font-mono text-[10px] text-text-dim animate-pulse">
        press any key to skip
      </div>

      {/* Terminal output */}
      <div className="max-w-2xl w-full">
        <div className="font-mono text-[10px] text-text-dim mb-6 uppercase tracking-widest">
          ██ MISSION CONTROL BOOT — {new Date().getFullYear()}
        </div>
        {BOOT_LINES.map((_, i) => (
          <div key={i} className="font-mono text-sm leading-8 text-green">
            {lines[i] ?? ''}
            {i === currentLine && currentLine < BOOT_LINES.length && (
              <span className="cursor-blink ml-px">▊</span>
            )}
          </div>
        ))}
      </div>

      {/* Bottom progress bar */}
      <div className="absolute bottom-8 left-8 right-8">
        <div className="h-px w-full bg-border">
          <div
            className="h-full bg-cyan transition-all duration-200"
            style={{
              width: `${Math.round((currentLine / BOOT_LINES.length) * 100)}%`,
            }}
          />
        </div>
        <div className="font-mono text-[9px] text-text-dim mt-2 uppercase tracking-widest">
          {Math.round((currentLine / BOOT_LINES.length) * 100)}% loaded
        </div>
      </div>
    </div>
  )
}
