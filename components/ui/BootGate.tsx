'use client'

import { useEffect, useState } from 'react'
import { BootScreen } from './BootScreen'

const STORAGE_KEY = 'rt_booted'

// Renders a full-screen boot overlay on first visit only.
// Uses fixed positioning so it sits on top of the page — no children needed.
export function BootGate() {
  const [showBoot, setShowBoot] = useState<boolean | null>(null)

  useEffect(() => {
    try {
      const seen = localStorage.getItem(STORAGE_KEY)
      setShowBoot(!seen)
    } catch {
      setShowBoot(false)
    }
  }, [])

  if (!showBoot) return null

  return <BootScreen onComplete={() => setShowBoot(false)} />
}
