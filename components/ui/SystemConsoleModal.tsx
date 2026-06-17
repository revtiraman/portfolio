'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, GitFork } from 'lucide-react'
import { type Project } from '@/data/portfolio'
import { Tag } from './Tag'
import { Badge } from './Badge'
import { ServiceMeshDiagram } from '@/components/diagrams/ServiceMeshDiagram'
import { LangGraphDiagram }   from '@/components/diagrams/LangGraphDiagram'
import { RagFunnelDiagram }   from '@/components/diagrams/RagFunnelDiagram'

type Tab = 'overview' | 'architecture' | 'metrics'

const BADGE_VARIANT: Record<Project['status'], 'deployed' | 'active' | 'benchmarked'> = {
  DEPLOYED:    'deployed',
  ACTIVE:      'active',
  BENCHMARKED: 'benchmarked',
}

function Diagram({ type }: { type: Project['diagramType'] }) {
  if (type === 'service-mesh') return <ServiceMeshDiagram />
  if (type === 'langgraph')    return <LangGraphDiagram />
  if (type === 'rag-funnel')   return <RagFunnelDiagram />
  return null
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-[10px] text-cyan uppercase tracking-[0.3em]">{title}</span>
        <span className="flex-1 h-px bg-border" />
      </div>
      {children}
    </div>
  )
}

interface SystemConsoleModalProps {
  project: Project
  onClose: () => void
}

export function SystemConsoleModal({ project: p, onClose }: SystemConsoleModalProps) {
  const [tab, setTab] = useState<Tab>('overview')
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Escape key to close
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  // Lock body scroll
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  // Focus trap — focus close button on mount
  useEffect(() => { closeRef.current?.focus() }, [])

  return (
    <div
      className="fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-4"
      aria-modal="true"
      role="dialog"
      aria-label={`${p.name} system console`}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-bg/80 backdrop-blur-md"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      {/* Panel */}
      <motion.div
        ref={panelRef}
        className="relative z-10 w-full sm:max-w-4xl max-h-[92dvh] flex flex-col bg-surface border border-border sm:rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,0.6)]"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 320 }}
      >
        {/* Top accent line */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan to-transparent opacity-60" />

        {/* Header */}
        <div className="px-6 pt-5 pb-4 border-b border-border flex items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant={BADGE_VARIANT[p.status]} label={p.status} />
              {p.award && (
                <span className="font-mono text-[9px] text-amber bg-amber/8 border border-amber/20 rounded px-1.5 py-0.5 uppercase tracking-wide">
                  🏆 Top 0.4%
                </span>
              )}
            </div>
            <h2 className="font-display font-black text-2xl sm:text-3xl text-text tracking-tight leading-tight">
              {p.name}
            </h2>
            <p className="text-sm text-text-sub mt-1">{p.tagline}</p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close system console"
            className="flex-shrink-0 p-2 rounded-lg border border-border text-text-sub hover:text-text hover:border-border-hi hover:bg-surface2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-6 pt-3 pb-0 border-b border-border">
          {(['overview', 'architecture', 'metrics'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`
                px-4 py-2 font-mono text-[11px] uppercase tracking-widest rounded-t-lg border-b-2 transition-all
                ${tab === t
                  ? 'border-cyan text-cyan'
                  : 'border-transparent text-text-dim hover:text-text-sub'}
              `}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          <AnimatePresence mode="wait">
            {tab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.15 }}
                className="px-6 pt-6 pb-8"
              >
                <Section title="Problem">
                  <p className="text-sm text-text-sub leading-relaxed">{p.problem}</p>
                </Section>
                <Section title="Approach">
                  <p className="text-sm text-text-sub leading-relaxed">{p.approach}</p>
                </Section>
                <Section title="Results">
                  <p className="text-sm text-text-sub leading-relaxed">{p.results}</p>
                </Section>
                <Section title="Learnings">
                  <p className="text-sm text-text-sub leading-relaxed">{p.learnings}</p>
                </Section>
              </motion.div>
            )}

            {tab === 'architecture' && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.15 }}
                className="px-6 pt-6 pb-8"
              >
                <div className="aspect-[4/3] sm:aspect-[16/9] w-full rounded-xl border border-border bg-bg/60 p-4 mb-6">
                  <Diagram type={p.diagramType} />
                </div>
                <Section title="Architecture">
                  <p className="text-sm text-text-sub leading-relaxed">{p.architecture}</p>
                </Section>
              </motion.div>
            )}

            {tab === 'metrics' && (
              <motion.div
                key="metrics"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.15 }}
                className="px-6 pt-6 pb-8"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
                  {p.metrics.map((m) => (
                    <div key={m.label} className="rounded-xl border border-border bg-surface2 p-4 relative overflow-hidden">
                      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan/30 to-transparent" />
                      <div className="font-mono font-black text-xl text-cyan mb-1 leading-none">{m.value}</div>
                      <div className="font-mono text-[9px] text-text-dim uppercase tracking-widest leading-tight">{m.label}</div>
                    </div>
                  ))}
                </div>
                <Section title="Architecture">
                  <p className="text-sm text-text-sub leading-relaxed">{p.architecture}</p>
                </Section>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer — tech + links */}
        <div className="px-6 py-4 border-t border-border bg-surface2/40 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-1.5 flex-1 min-w-0">
            {p.tech.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
          <div className="flex gap-3 flex-shrink-0">
            {p.links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 font-mono text-xs text-text-sub hover:text-cyan border border-border hover:border-cyan/40 rounded-lg px-3 py-1.5 transition-all"
              >
                {l.label === 'GitHub' ? <GitFork size={12} /> : <ExternalLink size={12} />}
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
