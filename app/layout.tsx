import type { Metadata, Viewport } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HudCursor } from '@/components/ui/HudCursor'
import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  weight: ['400', '500', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Revtiraman Tripathi · AI/ML Engineer',
  description:
    'AI/ML Engineer building autonomous agents, real-time inference pipelines, and LLM infrastructure. Top 0.4% at Meta PyTorch Hackathon. 37ms inference latency. 96% accuracy.',
  keywords: [
    'AI Engineer',
    'ML Engineer',
    'LLM',
    'Reinforcement Learning',
    'Agentic Systems',
    'FastAPI',
    'PyTorch',
    'LangGraph',
  ],
  authors: [{ name: 'Revtiraman Tripathi' }],
  openGraph: {
    title: 'Revtiraman Tripathi · AI/ML Engineer',
    description:
      'Building autonomous agents and real-time AI systems — from RL-trained recovery agents (top 0.4% of 70K teams) to sub-40ms inference pipelines.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Revtiraman Tripathi · AI/ML Engineer',
    description: 'Building autonomous agents and real-time AI systems.',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0A0E14' },
    { media: '(prefers-color-scheme: light)', color: '#F6F8FA' },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased bg-bg text-text cursor-none">
        <ThemeProvider>
          <HudCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
