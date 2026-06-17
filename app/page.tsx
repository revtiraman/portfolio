import { Section } from '@/components/ui/Section'
import { MetricStat } from '@/components/ui/MetricStat'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { BootGate } from '@/components/ui/BootGate'
import { Typewriter } from '@/components/ui/Typewriter'
import { ParticleCanvas } from '@/components/ui/ParticleCanvas'
import { SystemsSection } from '@/components/sections/SystemsSection'
import { MissionLogSection } from '@/components/sections/MissionLogSection'
import { personal, heroStats, skills } from '@/data/portfolio'
import { ArrowDown, GitFork } from 'lucide-react'

export default function HomePage() {
  return (
    <>
      {/* Boot sequence overlay — first-visit only, fixed position, client-side */}
      <BootGate />

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20 pb-16 hud-grid overflow-hidden">
        {/* Particle network background */}
        <ParticleCanvas />

        <div className="scanline" aria-hidden="true" />

        {/* Radial glow behind name */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <div className="w-[700px] h-[700px] rounded-full bg-cyan/5 blur-[140px]" />
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <Badge variant="active" label="Available for opportunities" className="mb-8" />

          <h1 className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.95] mb-6">
            <span className="gradient-text-hero block">{personal.name}</span>
          </h1>

          {/* Typewriter role switcher */}
          <div className="mb-4 h-8 flex items-center justify-center">
            <Typewriter words={personal.roles} />
          </div>

          <p className="max-w-2xl text-base sm:text-lg text-text-sub leading-relaxed mb-10">
            {personal.tagline}
          </p>

          <div className="flex flex-wrap gap-3 justify-center mb-16">
            <Button variant="primary" size="lg">
              <a href="#systems" className="flex items-center gap-2">
                View Systems <ArrowDown size={16} />
              </a>
            </Button>
            <Button variant="ghost" size="lg">
              <a href={personal.resumeUrl} download>Download Resume</a>
            </Button>
            <Button variant="ghost" size="lg">
              <a href="#contact">Contact</a>
            </Button>
          </div>

          {/* Stat tiles */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl">
            {heroStats.map((stat) => (
              <MetricStat key={stat.label} value={stat.value} label={stat.label} sub={stat.sub} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── SYSTEMS / PROJECTS (client component — manages modal state) ─── */}
      <SystemsSection />

      {/* ─── EXPERIENCE / MISSION LOG (scroll-animated client component) ─── */}
      <MissionLogSection />

      {/* ─── SKILLS ─── */}
      <Section id="skills" label="Stack" heading="What I work with">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {(Object.entries(skills) as [string, readonly string[]][]).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-mono text-[10px] text-text-dim uppercase tracking-widest mb-4 pb-2 border-b border-border">
                {category}
              </h3>
              <div className="flex flex-col gap-2">
                {items.map((skill) => (
                  <div
                    key={skill}
                    className="px-3 py-2 rounded-lg border border-border bg-surface2/50 text-sm font-medium text-text hover:border-border-hi hover:text-cyan hover:bg-cyan/5 transition-all duration-150 cursor-default"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ─── CONTACT ─── */}
      <Section id="contact" label="Contact" heading="Let's work together" className="bg-surface/30">
        <div className="max-w-xl">
          <p className="text-text-sub text-lg leading-relaxed mb-8">
            Open to full-time roles, research collaborations, and ambitious projects in AI
            infrastructure, LLM systems, and autonomous agents.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg">
              <a href={`mailto:${personal.email}`}>{personal.email}</a>
            </Button>
            <Button variant="ghost" size="lg">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <GitFork size={18} /> GitHub
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  )
}
