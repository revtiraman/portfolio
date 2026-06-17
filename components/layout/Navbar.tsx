'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Download } from 'lucide-react'
import { ThemeToggle } from '@/components/ui/ThemeToggle'
import { personal } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { label: 'Systems', href: '#systems' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change / resize
  useEffect(() => {
    const close = () => setMobileOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-bg/90 backdrop-blur-xl border-b border-border shadow-[0_4px_24px_rgba(0,0,0,0.3)]'
          : 'bg-transparent',
      )}
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link
          href="/"
          className="font-display font-bold text-xl tracking-tight text-text hover:text-cyan transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan rounded"
        >
          RT.
          <span className="ml-1 font-mono text-[10px] font-normal text-cyan uppercase tracking-[0.2em] align-middle">
            sys
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 text-sm font-medium text-text-sub hover:text-text rounded-md transition-colors duration-150 relative group"
            >
              {link.label}
              <span className="absolute bottom-1 left-3 right-3 h-px bg-cyan scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </a>
          ))}
        </div>

        {/* Right: Resume + ThemeToggle + Mobile toggle */}
        <div className="flex items-center gap-2">
          {/* Status dot — desktop only */}
          {personal.available && (
            <span className="hidden lg:flex items-center gap-1.5 text-xs font-mono text-green mr-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green" />
              </span>
              {personal.availabilityNote}
            </span>
          )}

          <a
            href={personal.resumeUrl}
            download
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium border border-border rounded text-text-sub hover:border-border-hi hover:text-cyan transition-all duration-150"
            aria-label="Download Resume PDF"
          >
            <Download size={12} />
            Resume
          </a>

          <ThemeToggle />

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded text-text-sub hover:text-text transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300',
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0',
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="bg-surface/95 backdrop-blur-xl border-b border-border px-4 pb-4 pt-2 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 px-2 text-sm font-medium text-text-sub hover:text-text border-b border-border last:border-0 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={personal.resumeUrl}
            download
            className="mt-2 flex items-center gap-2 py-2 px-2 text-sm font-mono text-cyan"
            onClick={() => setMobileOpen(false)}
          >
            <Download size={14} />
            Download Resume
          </a>
        </div>
      </div>
    </header>
  )
}
