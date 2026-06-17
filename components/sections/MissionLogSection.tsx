'use client'

import { useRef, useState } from 'react'
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion'
import { ChevronDown, MapPin } from 'lucide-react'
import { experience, education, currentlyBuilding } from '@/data/portfolio'
import { Section } from '@/components/ui/Section'
import { Tag } from '@/components/ui/Tag'
import { Badge } from '@/components/ui/Badge'

// ─── Currently-building pinned card ──────────────────────────────────────────

function LiveCard() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative sm:pl-20 mb-14"
    >
      {/* Timeline dot — pulsing green */}
      <div className="hidden sm:block absolute left-6 top-1">
        <span className="relative flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-50" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-bg border-2 border-green items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-green" />
          </span>
        </span>
      </div>

      <div className="rounded-xl border border-green/25 bg-green/5 p-5 relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-green/50 to-transparent" />

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge variant="live" label="LIVE" />
          <span className="font-mono text-[10px] text-text-dim uppercase tracking-widest">Now</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-3">
          <div className="flex-1">
            <h3 className="font-display font-bold text-xl text-text mb-0.5">
              {currentlyBuilding.name}
            </h3>
            <div className="flex flex-wrap items-center gap-3 text-sm mb-3">
              <span className="font-mono text-xs text-green">{currentlyBuilding.org}</span>
              <span className="flex items-center gap-1 font-mono text-xs text-text-dim">
                <MapPin size={10} />
                {currentlyBuilding.location}
              </span>
              <span className="font-mono text-[10px] text-text-dim uppercase tracking-widest border border-border rounded px-1.5 py-0.5">
                {currentlyBuilding.tagline}
              </span>
            </div>
            <p className="text-sm text-text-sub leading-relaxed mb-4">
              {currentlyBuilding.summary}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {currentlyBuilding.tech.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Individual timeline entry ────────────────────────────────────────────────

interface EntryProps {
  role: string
  org: string
  period: string
  type: 'industry' | 'research'
  bullets: readonly string[]
  metrics: readonly { label: string; value: string }[]
  tech: readonly string[]
  index: number
}

function TimelineEntry({ role, org, period, type, bullets, metrics, tech, index }: EntryProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [expanded, setExpanded] = useState(false)

  const dotColor = type === 'research' ? '#FFB454' : '#00E5FF'
  const hasExtra = bullets.length > 2

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative sm:pl-20 mb-12"
    >
      {/* Timeline dot */}
      <motion.div
        className="hidden sm:flex absolute left-6 top-1 w-4 h-4 rounded-full border-2 bg-bg items-center justify-center"
        style={{ borderColor: dotColor }}
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: [0, 1.3, 1], opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3, duration: 0.4, ease: 'easeOut' }}
      >
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ background: dotColor }}
        />
      </motion.div>

      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-3">
        <h3 className="font-display font-bold text-lg text-text">{role}</h3>
        <span className="font-mono text-xs" style={{ color: dotColor }}>{org}</span>
        {type === 'research' && (
          <span className="font-mono text-[9px] text-amber bg-amber/8 border border-amber/20 rounded px-1.5 py-0.5 uppercase tracking-wide">
            Research
          </span>
        )}
        <span className="font-mono text-xs text-text-dim sm:ml-auto">{period}</span>
      </div>

      {/* Metric pills */}
      {metrics.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {metrics.map((m) => (
            <span
              key={m.label}
              className="font-mono text-xs text-amber bg-amber/8 border border-amber/20 rounded px-2 py-0.5"
            >
              {m.label}: <span className="font-bold">{m.value}</span>
            </span>
          ))}
        </div>
      )}

      {/* Bullets — first 2 always visible */}
      <ul className="space-y-2.5 mb-3">
        {bullets.slice(0, 2).map((b, j) => (
          <li key={j} className="text-sm text-text-sub leading-relaxed flex gap-2.5">
            <span className="mt-[5px] flex-shrink-0 w-1 h-1 rounded-full" style={{ background: dotColor }} />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {/* Extra bullets — expand/collapse */}
      {hasExtra && (
        <AnimatePresence>
          {expanded && (
            <motion.ul
              key="extra"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="overflow-hidden space-y-2.5 mb-3"
            >
              {bullets.slice(2).map((b, j) => (
                <li key={j} className="text-sm text-text-sub leading-relaxed flex gap-2.5">
                  <span className="mt-[5px] flex-shrink-0 w-1 h-1 rounded-full" style={{ background: dotColor }} />
                  <span>{b}</span>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      )}

      {/* Expand toggle */}
      {hasExtra && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mb-4 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-text-dim hover:text-text transition-colors"
        >
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={12} />
          </motion.span>
          {expanded ? 'Show less' : `+${bullets.length - 2} more`}
        </button>
      )}

      {/* Tech tags */}
      <div className="flex flex-wrap gap-1.5">
        {tech.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>
    </motion.div>
  )
}

// ─── Education entry ──────────────────────────────────────────────────────────

function EducationEntry() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="relative sm:pl-20"
    >
      <motion.div
        className="hidden sm:flex absolute left-6 top-1 w-4 h-4 rounded-full border-2 border-green bg-bg items-center justify-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={inView ? { scale: [0, 1.3, 1], opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 0.4 }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-green" />
      </motion.div>

      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 mb-2">
        <h3 className="font-display font-bold text-lg text-text">{education.degree}</h3>
        <span className="font-mono text-xs text-green">CGPA {education.cgpa}</span>
        <span className="font-mono text-xs text-text-dim sm:ml-auto">{education.period}</span>
      </div>
      <p className="text-sm text-text-sub mb-4">{education.institution}</p>
      <div className="flex flex-wrap gap-1.5">
        {education.courses.map((c) => <Tag key={c}>{c}</Tag>)}
      </div>
    </motion.div>
  )
}

// ─── Section wrapper with scroll-driven line ──────────────────────────────────

export function MissionLogSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 85%', 'end 15%'],
  })

  // Line fills from top as you scroll through the section
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <Section
      id="experience"
      label="Mission Log"
      heading="Where I've shipped"
      className="bg-surface/30"
    >
      <div ref={containerRef} className="relative">
        {/* Static background rail */}
        <div className="hidden sm:block absolute left-8 top-0 bottom-0 w-px bg-border/20" />

        {/* Scroll-driven fill line */}
        <div className="hidden sm:block absolute left-8 top-0 bottom-0 w-px overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 right-0 bottom-0 origin-top"
            style={{
              scaleY: lineScaleY,
              background: 'linear-gradient(to bottom, #00E5FF 0%, #FFB454 55%, #4ADE80 100%)',
              opacity: 0.5,
            }}
          />
        </div>

        {/* Currently building — top of timeline */}
        <LiveCard />

        {/* Experience entries */}
        {experience.map((exp, i) => (
          <TimelineEntry
            key={i}
            index={i}
            role={exp.role}
            org={exp.org}
            period={exp.period}
            type={exp.type}
            bullets={exp.bullets}
            metrics={exp.metrics}
            tech={exp.tech}
          />
        ))}

        {/* Education — bottom */}
        <EducationEntry />
      </div>
    </Section>
  )
}
