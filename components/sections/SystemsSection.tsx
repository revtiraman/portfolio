'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ExternalLink, GitFork } from 'lucide-react'
import { projects, type Project } from '@/data/portfolio'
import { Badge } from '@/components/ui/Badge'
import { Tag } from '@/components/ui/Tag'
import { Card } from '@/components/ui/Card'
import { Section } from '@/components/ui/Section'
import { SystemConsoleModal } from '@/components/ui/SystemConsoleModal'

const BADGE_VARIANT: Record<Project['status'], 'deployed' | 'active' | 'benchmarked'> = {
  DEPLOYED:    'deployed',
  ACTIVE:      'active',
  BENCHMARKED: 'benchmarked',
}

export function SystemsSection() {
  const [active, setActive] = useState<Project | null>(null)

  return (
    <>
      <Section
        id="systems"
        label="Systems"
        heading="What I've built"
        subheading="Each project is a live, interactive system. Click any card to explore the architecture, metrics, and decisions in depth."
      >
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p) => (
            <Card
              key={p.slug}
              as="article"
              hover
              className="flex flex-col gap-4 cursor-pointer relative overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
              onClick={() => setActive(p)}
            >
              {/* Top accent line — glows on hover */}
              <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent group-hover:via-cyan/70 transition-all duration-300" />

              <div className="flex items-start justify-between gap-2 flex-wrap">
                <Badge variant={BADGE_VARIANT[p.status]} label={p.status} />
                {p.award && (
                  <span className="font-mono text-[9px] text-amber bg-amber/8 border border-amber/20 rounded px-1.5 py-0.5 uppercase tracking-wide">
                    🏆 Top 0.4%
                  </span>
                )}
              </div>

              <div>
                <h3 className="font-display font-bold text-xl text-text group-hover:text-cyan transition-colors duration-150 mb-1">
                  {p.name}
                </h3>
                <p className="text-sm text-text-sub leading-snug">{p.tagline}</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {p.metrics.slice(0, 4).map((m) => (
                  <div key={m.label} className="bg-surface2 rounded-lg p-2.5">
                    <div className="font-mono text-sm font-bold text-cyan leading-tight">{m.value}</div>
                    <div className="font-mono text-[9px] text-text-dim uppercase tracking-wide mt-0.5 leading-tight">{m.label}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5 mt-auto">
                {p.tech.slice(0, 5).map((t) => <Tag key={t}>{t}</Tag>)}
                {p.tech.length > 5 && <Tag className="opacity-60">+{p.tech.length - 5}</Tag>}
              </div>

              <div className="flex gap-3 pt-2 border-t border-border">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 text-xs font-mono text-text-sub hover:text-cyan transition-colors"
                  >
                    {l.label === 'GitHub' ? <GitFork size={12} /> : <ExternalLink size={12} />}
                    {l.label}
                  </a>
                ))}
                <span className="ml-auto font-mono text-[9px] text-text-dim/50 group-hover:text-cyan/40 transition-colors">
                  click to explore →
                </span>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Modal */}
      <AnimatePresence>
        {active && (
          <SystemConsoleModal
            key={active.slug}
            project={active}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
