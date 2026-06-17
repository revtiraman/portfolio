'use client'

import { useEffect, useState } from 'react'

interface TypewriterProps {
  words: readonly string[]
  typingSpeed?: number   // ms per char
  deletingSpeed?: number // ms per char
  pauseMs?: number       // hold time after full word
}

type Phase = 'typing' | 'pausing' | 'deleting'

export function Typewriter({
  words,
  typingSpeed = 60,
  deletingSpeed = 30,
  pauseMs = 1800,
}: TypewriterProps) {
  const [displayed, setDisplayed] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('typing')

  useEffect(() => {
    const word = words[wordIndex % words.length]

    if (phase === 'typing') {
      if (displayed.length < word.length) {
        const t = setTimeout(
          () => setDisplayed(word.slice(0, displayed.length + 1)),
          typingSpeed,
        )
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('pausing'), pauseMs)
        return () => clearTimeout(t)
      }
    }

    if (phase === 'pausing') {
      setPhase('deleting')
    }

    if (phase === 'deleting') {
      if (displayed.length > 0) {
        const t = setTimeout(
          () => setDisplayed((d) => d.slice(0, -1)),
          deletingSpeed,
        )
        return () => clearTimeout(t)
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase('typing')
      }
    }
  }, [displayed, wordIndex, phase, words, typingSpeed, deletingSpeed, pauseMs])

  return (
    <span className="font-mono text-base sm:text-xl text-cyan inline-flex items-center gap-2">
      <span>{displayed}</span>
      <span className="cursor-blink">▊</span>
    </span>
  )
}
