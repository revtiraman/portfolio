'use client'

// Visual RAG pipeline: Query → 4 retrievers → RRF Fusion → Self-Verifier → Answer
// Shows the funnel convergence of hybrid retrieval strategies.

const W = 340
const H = 370

// Node definitions
const QUERY       = { x: 170, y: 32,  w: 120, h: 24, label: 'Query Input',        color: '#00E5FF' }
const RETRIEVERS  = [
  { x: 48,  y: 110, w: 64, h: 22, label: 'Dense\nEmbed',    color: '#00E5FF' },
  { x: 118, y: 110, w: 64, h: 22, label: 'BM25\nKeyword',   color: '#00E5FF' },
  { x: 192, y: 110, w: 64, h: 22, label: 'Claim\nLevel',    color: '#00E5FF' },
  { x: 262, y: 110, w: 76, h: 22, label: 'Cross-\nEncoder', color: '#00E5FF' },
]
const RRF         = { x: 170, y: 200, w: 150, h: 28, label: 'RRF Fusion  k=60',  color: '#FFB454' }
const VERIFIER    = { x: 170, y: 278, w: 160, h: 28, label: '5-Stage Self-Verifier', color: '#FFB454' }
const ANSWER      = { x: 170, y: 348, w: 130, h: 28, label: '◈ Cited Answer',     color: '#4ADE80' }

function Rect({ node, animated }: { node: typeof QUERY; animated?: boolean }) {
  return (
    <g>
      <rect
        x={node.x - node.w / 2} y={node.y - node.h / 2}
        width={node.w} height={node.h} rx="5"
        fill={`${node.color}0f`}
        stroke={node.color}
        strokeWidth="1"
        style={animated ? { animation: 'rag-pulse 3s ease-in-out infinite' } : undefined}
      />
      {node.label.includes('\n') ? (
        <>
          <text x={node.x} y={node.y - 4.5} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill={node.color} dominantBaseline="middle">
            {node.label.split('\n')[0]}
          </text>
          <text x={node.x} y={node.y + 4.5} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill={node.color} dominantBaseline="middle">
            {node.label.split('\n')[1]}
          </text>
        </>
      ) : (
        <text x={node.x} y={node.y} textAnchor="middle" dominantBaseline="middle" fontSize="7" fontFamily="monospace" fontWeight="600" fill={node.color}>
          {node.label}
        </text>
      )}
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, color, dashed }: { x1: number; y1: number; x2: number; y2: number; color: string; dashed?: boolean }) {
  const markerKey = color === '#4ADE80' ? 'grn' : color === '#FFB454' ? 'amb' : 'cyn'
  return (
    <line
      x1={x1} y1={y1} x2={x2} y2={y2}
      stroke={color} strokeWidth="0.85" strokeOpacity="0.55"
      strokeDasharray={dashed ? '3 3' : undefined}
      markerEnd={`url(#rarr-${markerKey})`}
    />
  )
}

export function RagFunnelDiagram() {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full h-full"
      aria-label="Adaptive Hybrid RAG architecture"
    >
      <defs>
        {[
          { id: 'rarr-cyn', fill: '#00E5FF' },
          { id: 'rarr-amb', fill: '#FFB454' },
          { id: 'rarr-grn', fill: '#4ADE80' },
        ].map((m) => (
          <marker key={m.id} id={m.id} markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
            <path d="M0,0 L0,5 L5,2.5 z" fill={m.fill} opacity="0.8" />
          </marker>
        ))}
        <filter id="rag-glow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Query → Retrievers (spreading arrows) */}
      {RETRIEVERS.map((r) => (
        <Arrow key={r.x}
          x1={QUERY.x} y1={QUERY.y + QUERY.h / 2}
          x2={r.x}     y2={r.y - r.h / 2 - 3}
          color="#00E5FF"
        />
      ))}

      {/* Retrievers → RRF (converging arrows) */}
      {RETRIEVERS.map((r) => (
        <Arrow key={`r-rrf-${r.x}`}
          x1={r.x}   y1={r.y + r.h / 2}
          x2={RRF.x} y2={RRF.y - RRF.h / 2 - 3}
          color="#FFB454"
        />
      ))}

      {/* RRF → Verifier */}
      <Arrow x1={RRF.x} y1={RRF.y + RRF.h / 2} x2={VERIFIER.x} y2={VERIFIER.y - VERIFIER.h / 2 - 3} color="#FFB454" />

      {/* Self-verifier retry loop (curved annotation) */}
      <path
        d={`M ${VERIFIER.x + VERIFIER.w / 2} ${VERIFIER.y}
            C ${VERIFIER.x + VERIFIER.w / 2 + 30} ${VERIFIER.y - 10}
              ${VERIFIER.x + VERIFIER.w / 2 + 30} ${VERIFIER.y + 10}
              ${VERIFIER.x + VERIFIER.w / 2} ${VERIFIER.y + 2}`}
        fill="none" stroke="#FFB454" strokeWidth="0.7" strokeOpacity="0.4"
        strokeDasharray="3 3"
      />
      <text x={VERIFIER.x + VERIFIER.w / 2 + 8} y={VERIFIER.y} fontSize="6" fontFamily="monospace" fill="#FFB454" opacity="0.6" dominantBaseline="middle">
        k↑
      </text>

      {/* Verifier → Answer */}
      <Arrow x1={VERIFIER.x} y1={VERIFIER.y + VERIFIER.h / 2} x2={ANSWER.x} y2={ANSWER.y - ANSWER.h / 2 - 3} color="#4ADE80" />

      {/* Funnel outline — visual guide lines */}
      <line x1={48} y1={102} x2={QUERY.x - 30} y2={QUERY.y + 14} stroke="#00E5FF" strokeWidth="0.4" strokeOpacity="0.15" />
      <line x1={300} y1={102} x2={QUERY.x + 30} y2={QUERY.y + 14} stroke="#00E5FF" strokeWidth="0.4" strokeOpacity="0.15" />

      {/* Nodes */}
      <Rect node={QUERY} />
      {RETRIEVERS.map((r) => <Rect key={r.x} node={r} />)}
      <g filter="url(#rag-glow)"><Rect node={RRF} /></g>
      <g filter="url(#rag-glow)"><Rect node={VERIFIER} animated /></g>
      <g filter="url(#rag-glow)"><Rect node={ANSWER} /></g>

      {/* PDF parse label */}
      <text x={170} y={155} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="#8B949E" opacity="0.6">
        5-level PDF parse · HyDE · Cosine re-rank
      </text>

      {/* Header label */}
      <text x={10} y={14} fontSize="7" fontFamily="monospace" fill="#8B949E" opacity="0.6">
        HYBRID RAG PIPELINE · 4-WAY FUSION
      </text>

      <style>{`
        @keyframes rag-pulse {
          0%, 100% { stroke-opacity: 1; }
          50%       { stroke-opacity: 0.5; }
        }
      `}</style>
    </svg>
  )
}
