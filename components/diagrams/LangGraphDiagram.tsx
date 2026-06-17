'use client'

// 9-node LangGraph for RepoAgent. Flow: Router → Planner → Coder → Executor.
// Failure loop: Executor → Debugger → Reflector → Coder (retry).
// Success path: Executor/Validator → Summarizer.

type NodeDef = { id: string; x: number; y: number; label: string; color: 'cyan' | 'amber' | 'green' | 'dim' }
type EdgeDef = { from: string; to: string; color?: string; dashed?: boolean; label?: string }

const NODES: NodeDef[] = [
  { id: 'router',     x: 40,  y: 120, label: 'Router',     color: 'cyan'  },
  { id: 'memory',     x: 40,  y: 200, label: 'Memory',     color: 'dim'   },
  { id: 'planner',    x: 130, y: 70,  label: 'Planner',    color: 'cyan'  },
  { id: 'coder',      x: 220, y: 70,  label: 'Coder',      color: 'cyan'  },
  { id: 'executor',   x: 310, y: 70,  label: 'Executor',   color: 'cyan'  },
  { id: 'debugger',   x: 310, y: 190, label: 'Debugger',   color: 'amber' },
  { id: 'reflector',  x: 220, y: 190, label: 'Reflector',  color: 'amber' },
  { id: 'validator',  x: 130, y: 190, label: 'Validator',  color: 'green' },
  { id: 'summarizer', x: 385, y: 130, label: 'Summarizer', color: 'green' },
]

const COLORS = {
  cyan:  { stroke: '#00E5FF', fill: 'rgba(0,229,255,0.08)'   },
  amber: { stroke: '#FFB454', fill: 'rgba(255,180,84,0.08)'  },
  green: { stroke: '#4ADE80', fill: 'rgba(74,222,128,0.08)'  },
  dim:   { stroke: '#8B949E', fill: 'rgba(139,148,158,0.06)' },
}

const EDGES: EdgeDef[] = [
  { from: 'router',    to: 'planner',    color: '#00E5FF' },
  { from: 'router',    to: 'memory',     color: '#8B949E', dashed: true },
  { from: 'memory',    to: 'planner',    color: '#8B949E', dashed: true },
  { from: 'planner',   to: 'coder',      color: '#00E5FF' },
  { from: 'coder',     to: 'executor',   color: '#00E5FF' },
  { from: 'executor',  to: 'summarizer', color: '#4ADE80', dashed: true, label: 'ok' },
  { from: 'executor',  to: 'debugger',   color: '#FF4D4D', label: 'err' },
  { from: 'debugger',  to: 'reflector',  color: '#FFB454' },
  { from: 'reflector', to: 'coder',      color: '#FFB454', label: 'retry' },
  { from: 'reflector', to: 'validator',  color: '#FFB454', dashed: true },
  { from: 'validator', to: 'summarizer', color: '#4ADE80', dashed: true },
]

const NR = 26  // node half-width (rect)
const NH = 18  // node half-height

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!
}

// Clamp edge endpoint to rect border
function edgePt(from: { x: number; y: number }, to: { x: number; y: number }) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const scale = Math.min(NR / Math.abs(dx || 1), NH / Math.abs(dy || 1), 1)
  const offsetX = (dx / len) * Math.sqrt((NR * (dx / len)) ** 2 + (NH * (dy / len)) ** 2)
  const offsetY = (dy / len) * Math.sqrt((NR * (dx / len)) ** 2 + (NH * (dy / len)) ** 2)
  // Simpler: just step back by (NR+4) along the direction
  const step = Math.sqrt(NR ** 2 + NH ** 2) + 2
  return {
    x: to.x - (dx / len) * (step * 0.7),
    y: to.y - (dy / len) * (step * 0.5),
  }
}

export function LangGraphDiagram() {
  return (
    <svg
      viewBox="0 0 430 270"
      className="w-full h-full"
      aria-label="RepoAgent LangGraph architecture"
    >
      <defs>
        {(['cyan', 'amber', 'green', 'red', 'dim'] as const).map((c) => {
          const fill = c === 'cyan' ? '#00E5FF' : c === 'amber' ? '#FFB454' : c === 'green' ? '#4ADE80' : c === 'red' ? '#FF4D4D' : '#8B949E'
          return (
            <marker key={c} id={`arr-${c}`} markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L6,3 z" fill={fill} opacity="0.85" />
            </marker>
          )
        })}
        <filter id="lg-glow">
          <feGaussianBlur stdDeviation="2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Edges */}
      {EDGES.map((e, i) => {
        const from = getNode(e.from)
        const to   = getNode(e.to)
        const end  = edgePt(from, to)
        const markerKey = e.color === '#4ADE80' ? 'green' : e.color === '#FFB454' ? 'amber' : e.color === '#FF4D4D' ? 'red' : e.color === '#8B949E' ? 'dim' : 'cyan'
        return (
          <g key={i}>
            <line
              x1={from.x} y1={from.y}
              x2={end.x}  y2={end.y}
              stroke={e.color ?? '#00E5FF'}
              strokeWidth="1"
              strokeOpacity="0.6"
              strokeDasharray={e.dashed ? '4 3' : undefined}
              markerEnd={`url(#arr-${markerKey})`}
            />
            {e.label && (
              <text
                x={(from.x + end.x) / 2 + 4}
                y={(from.y + end.y) / 2 - 4}
                fontSize="6.5" fontFamily="monospace"
                fill={e.color ?? '#00E5FF'} opacity="0.75"
              >
                {e.label}
              </text>
            )}
          </g>
        )
      })}

      {/* Nodes */}
      {NODES.map((n) => {
        const c = COLORS[n.color]
        return (
          <g key={n.id}>
            <rect
              x={n.x - NR} y={n.y - NH}
              width={NR * 2} height={NH * 2}
              rx="5"
              fill={c.fill}
              stroke={c.stroke}
              strokeWidth="1"
              filter={n.color === 'cyan' ? 'url(#lg-glow)' : undefined}
            />
            <text
              x={n.x} y={n.y + 1}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="7.5" fontFamily="monospace" fontWeight="600"
              fill={c.stroke}
            >
              {n.label}
            </text>
          </g>
        )
      })}

      {/* Flow direction label */}
      <text x="12" y="14" fontSize="7" fontFamily="monospace" fill="#8B949E" opacity="0.6">
        EXECUTION GRAPH · 9 NODES
      </text>

      {/* Legend */}
      {[
        { color: '#00E5FF', label: 'Planning/Execution' },
        { color: '#FFB454', label: 'Debug/Reflect' },
        { color: '#4ADE80', label: 'Validate/Output' },
      ].map((l, i) => (
        <g key={l.label} transform={`translate(${10 + i * 128}, 252)`}>
          <rect width="8" height="8" rx="2" fill={l.color} opacity="0.7" />
          <text x="12" y="6.5" fontSize="6.5" fontFamily="monospace" fill="#8B949E">
            {l.label}
          </text>
        </g>
      ))}
    </svg>
  )
}
