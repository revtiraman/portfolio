import Link from 'next/link'
import { GitFork, Link2, Mail, Phone } from 'lucide-react'
import { personal } from '@/data/portfolio'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-surface/50 backdrop-blur-sm mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand + status */}
          <div>
            <div className="font-display font-bold text-2xl tracking-tight text-text mb-1">
              RT.
              <span className="ml-1 font-mono text-[10px] font-normal text-cyan uppercase tracking-[0.2em] align-middle">
                sys
              </span>
            </div>
            <p className="text-sm text-text-sub max-w-xs">
              {personal.name} · AI/ML Engineer · {personal.location}
            </p>
            {personal.available && (
              <span className="mt-2 inline-flex items-center gap-1.5 text-xs font-mono text-green">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green" />
                </span>
                {personal.availabilityNote}
              </span>
            )}
          </div>

          {/* Social links */}
          <div className="flex flex-col gap-3">
            <p className="text-[10px] font-mono text-text-dim uppercase tracking-widest">Connect</p>
            <div className="flex items-center gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-sub hover:text-cyan transition-colors duration-150"
                aria-label="GitHub"
              >
                <GitFork size={18} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-sub hover:text-cyan transition-colors duration-150"
                aria-label="LinkedIn"
              >
                <Link2 size={18} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="text-text-sub hover:text-cyan transition-colors duration-150"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href={`tel:${personal.phone}`}
                className="text-text-sub hover:text-cyan transition-colors duration-150"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-text-dim">
          <span>© {year} {personal.name}. All rights reserved.</span>
          <span>Built with Next.js · Tailwind CSS · Framer Motion</span>
        </div>
      </div>
    </footer>
  )
}
