'use client'

// 10 microservice nodes in a ring, RL agent at center.
// Shows the SelfHealRL environment topology.

const AGENT = { x: 160, y: 160, r: 22 }
const NODE_R = 16

const NODES = [
  { id: 0, x: 160, y: 40,  label: 'API-GW',  status: 'healthy'  },
  { id: 1, x: 231, y: 63,  label: 'Auth',    status: 'healthy'  },
  { id: 2, x: 274, y: 123, label: 'Cache',   status: 'degraded' },
  { id: 3, x: 274, y: 197, label: 'DB',      status: 'failing'  },
  { id: 4, x: 231, y: 257, label: 'Worker',  status: 'degraded' },
  { id: 5, x: 160, y: 280, label: 'Queue',   status: 'healthy'  },
  { id: 6, x: 90,  y: 257, label: 'Monitor', status: 'healthy'  },
  { id: 7, x: 46,  y: 197, label: 'Logger',  status: 'degraded' },
  { id: 8, x: 46,  y: 123, label: 'Notifier',status: 'healthy'  },
  { id: 9, x: 90,  y: 63,  label: 'Metrics', status: 'healthy'  },
] as const

const STATUS = {
  healthy:  { stroke: '#4ADE80', fill: 'rgba(74,222,128,0.08)'  },
  degraded: { stroke: '#FFB454', fill: 'rgba(255,180,84,0.10)'  },
  failing:  { stroke: '#FF4D4D', fill: 'rgba(255,77,77,0.12)'   },
}

// Ring connections between adjacent nodes
const RING: [number, number][] = [
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,0],
]
// A few cross-mesh connections for visual complexity
const CROSS: [number, number][] = [[0,5],[3,8],[2,6]]

// Agent recovery beams — active recovery actions
const RECOVERY: number[] = [3, 2, 4]  // agent → these failing/degraded nodes

export function ServiceMeshDiagram() {
  return (
    <svg
      viewBox="0 0 320 320"
      className="w-full h-full"
      aria-label="SelfHealRL service mesh architecture"
    >
      <defs>
        <marker id="arrow-cyan" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L0,6 L6,3 z" fill="#00E5FF" opacity="0.8" />
        </marker>
        <filter id="glow-cyan">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-red">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Mesh background ring edges */}
      {RING.map(([a, b]) => (
        <line
          key={`r-${a}-${b}`}
          x1={NODES[a].x} y1={NODES[a].y}
          x2={NODES[b].x} y2={NODES[b].y}
          stroke="#E6EDF3" strokeWidth="0.5" strokeOpacity="0.08"
        />
      ))}
      {CROSS.map(([a, b]) => (
        <line
          key={`c-${a}-${b}`}
          x1={NODES[a].x} y1={NODES[a].y}
          x2={NODES[b].x} y2={NODES[b].y}
          stroke="#E6EDF3" strokeWidth="0.5" strokeOpacity="0.05"
        />
      ))}

      {/* Agent recovery beams */}
      {RECOVERY.map((ni) => (
        <line
          key={`beam-${ni}`}
          x1={AGENT.x} y1={AGENT.y}
          x2={NODES[ni].x} y2={NODES[ni].y}
          stroke="#00E5FF"
          strokeWidth="1"
          strokeOpacity="0.55"
          strokeDasharray="4 3"
          markerEnd="url(#arrow-cyan)"
          style={{
            animation: 'beam-pulse 2.4s ease-in-out infinite',
            animationDelay: `${ni * 0.3}s`,
          }}
        />
      ))}

      {/* Service nodes */}
      {NODES.map((n) => {
        const s = STATUS[n.status]
        return (
          <g key={n.id}>
            <circle
              cx={n.x} cy={n.y} r={NODE_R}
              fill={s.fill}
              stroke={s.stroke}
              strokeWidth={n.status === 'failing' ? 1.5 : 1}
              filter={n.status === 'failing' ? 'url(#glow-red)' : undefined}
              style={
                n.status === 'failing'
                  ? { animation: 'node-pulse 1.6s ease-in-out infinite' }
                  : undefined
              }
            />
            <text
              x={n.x} y={n.y + 1}
              textAnchor="middle" dominantBaseline="middle"
              fontSize="6.5" fontFamily="monospace"
              fill={s.stroke} opacity="0.9"
            >
              {n.label}
            </text>
          </g>
        )
      })}

      {/* RL Agent at center */}
      <circle
        cx={AGENT.x} cy={AGENT.y} r={AGENT.r + 6}
        fill="none" stroke="#00E5FF" strokeWidth="0.5" strokeOpacity="0.2"
        strokeDasharray="3 4"
      />
      <circle
        cx={AGENT.x} cy={AGENT.y} r={AGENT.r}
        fill="rgba(0,229,255,0.1)" stroke="#00E5FF" strokeWidth="1.5"
        filter="url(#glow-cyan)"
      />
      <text
        x={AGENT.x} y={AGENT.y - 5}
        textAnchor="middle" dominantBaseline="middle"
        fontSize="7" fontFamily="monospace" fontWeight="700"
        fill="#00E5FF"
      >
        RL
      </text>
      <text
        x={AGENT.x} y={AGENT.y + 6}
        textAnchor="middle" dominantBaseline="middle"
        fontSize="6" fontFamily="monospace"
        fill="#00E5FF" opacity="0.7"
      >
        Agent
      </text>

      {/* Legend */}
      {[
        { color: '#4ADE80', label: 'Healthy' },
        { color: '#FFB454', label: 'Degraded' },
        { color: '#FF4D4D', label: 'Failing' },
      ].map((l, i) => (
        <g key={l.label} transform={`translate(${14 + i * 88}, 306)`}>
          <circle r="4" fill={l.color} opacity="0.8" />
          <text x="8" y="1" fontSize="7" fontFamily="monospace" fill="#8B949E" dominantBaseline="middle">
            {l.label}
          </text>
        </g>
      ))}

      <style>{`
        @keyframes beam-pulse {
          0%, 100% { stroke-opacity: 0.55; }
          50%       { stroke-opacity: 0.15; }
        }
        @keyframes node-pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.5; }
        }
      `}</style>
    </svg>
  )
}
