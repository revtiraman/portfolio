// ═══════════════════════════════════════════════════════════════
// Single source of truth — update this file to change any content
// on the portfolio without touching component code.
// ═══════════════════════════════════════════════════════════════

export const personal = {
  name: 'Revtiraman Tripathi',
  email: 'revtiraman1234@gmail.com',
  phone: '+91 7985654206',
  github: 'https://github.com/revtiraman',
  linkedin: 'https://linkedin.com/in/revtiraman',
  location: 'Delhi, India',
  available: true,
  availabilityNote: 'Open to opportunities',
  roles: [
    'AI / ML Engineer',
    'Agentic Systems Builder',
    'Reinforcement Learning Researcher',
    'LLM Infrastructure Engineer',
  ],
  tagline:
    'I build autonomous agents and real-time AI systems — from RL-trained recovery agents (top 0.4% of 70K teams) to sub-40ms inference pipelines.',
  shortBio:
    'Final-year B.Tech AI & Data Science student at GGSIPU, building production-grade agentic pipelines, RL agents, and real-time inference systems — with hard numbers to show for it.',
  resumeUrl: '/resume.pdf',
} as const

export const heroStats = [
  { value: '37ms', label: 'Inference latency', sub: 'down from 100ms (~60%)' },
  { value: '96%', label: 'Pose accuracy', sub: '+16pp improvement' },
  { value: '1.25M', label: 'RL training steps', sub: 'RecurrentPPO + LSTM' },
  { value: 'Top 0.4%', label: 'Hackathon rank', sub: '300 of 70,000+ teams' },
] as const

export const education = {
  degree: 'B.Tech — Artificial Intelligence & Data Science',
  institution: 'University School of Automation and Robotics, GGSIPU',
  period: '2022 – 2026',
  cgpa: '8.0',
  courses: [
    'Data Structures & Algorithms',
    'Machine Learning',
    'Generative AI / LLMs',
    'Distributed Systems',
    'Operating Systems',
  ],
} as const

export type Experience = {
  role: string
  org: string
  period: string
  type: 'industry' | 'research'
  bullets: string[]
  metrics: { label: string; value: string }[]
  tech: string[]
}

export const experience: Experience[] = [
  {
    role: 'AI Intern',
    org: 'Pharynx AI',
    period: 'Aug 2025',
    type: 'industry',
    bullets: [
      'Built a real-time AI fitness coaching system (MediaPipe + MLP) by replacing frame-level CNN inference with keypoint-based inference and ONNX export — cutting latency from 100ms to 37ms (~60% reduction) and enabling 27 FPS on CPU-only hardware.',
      'Introduced Bi-LSTM over 30-frame windows for sequential pose dynamics, boosting correctness detection from 80% to 96% (+16pp) and reducing unstable predictions by ~60% through filtered inference.',
      'Designed a multi-stage agentic pipeline (extraction → temporal reasoning → feedback) using PyTorch and OpenCV, validated across 100+ real-time inference runs on diverse pose sequences.',
    ],
    metrics: [
      { label: 'Latency', value: '100ms → 37ms' },
      { label: 'Accuracy', value: '80% → 96%' },
      { label: 'Throughput', value: '27 FPS CPU' },
    ],
    tech: ['MediaPipe', 'Bi-LSTM', 'ONNX', 'PyTorch', 'OpenCV'],
  },
  {
    role: 'Founding SDE Intern',
    org: 'Profundis AI',
    period: 'Sep – Nov 2025',
    type: 'industry',
    bullets: [
      'Built a multi-agent LLM inference pipeline with retrieval, batching, and token optimisation achieving sub-120ms p99 latency while serving 200+ concurrent users.',
      'Engineered a FastAPI + asyncio backend with caching and session management that improved response consistency by ~40% under sustained load.',
    ],
    metrics: [
      { label: 'Latency', value: '<120ms p99' },
      { label: 'Users', value: '200+ concurrent' },
      { label: 'Consistency', value: '+40% under load' },
    ],
    tech: ['FastAPI', 'asyncio', 'LLM Inference', 'Batching', 'Token Optimisation'],
  },
  {
    role: 'Research Intern',
    org: 'IIIT Allahabad',
    period: 'Jul – Aug 2024',
    type: 'research',
    bullets: [
      'Developed a multimodal Med-VQA system on VQA-Med 2019 (4.2K pairs) using a CNN autoencoder and cross-modal attention mechanism for clinical answer generation — advised by Prof. Sonali Aggrawal.',
      'Proposed a 4-class question-type router (modality / organ / abnormality / plane) with specialised answer modules per type, allowing domain-specific reasoning paths.',
      'Evaluated the system using BLEU-1, BLEU-4, and top-1 accuracy with question-conditioned cross-attention for fine-grained measurement.',
    ],
    metrics: [
      { label: 'Dataset', value: 'VQA-Med 2019' },
      { label: 'Pairs', value: '4.2K Q&A pairs' },
      { label: 'Eval', value: 'BLEU-1/4 + Top-1' },
    ],
    tech: ['CNN Autoencoder', 'Cross-Modal Attention', 'Med-VQA', 'BLEU', 'PyTorch'],
  },
]

export type ProjectMetric = { label: string; value: string }

export type Project = {
  slug: string
  name: string
  tagline: string
  status: 'DEPLOYED' | 'ACTIVE' | 'BENCHMARKED'
  award?: string
  problem: string
  approach: string
  architecture: string
  results: string
  learnings: string
  metrics: ProjectMetric[]
  tech: string[]
  links: { label: string; url: string }[]
  diagramType: 'service-mesh' | 'langgraph' | 'rag-funnel'
}

export const projects: Project[] = [
  {
    slug: 'selfhealrl',
    name: 'SelfHealRL',
    tagline: 'Autonomous Microservices Recovery Agent',
    status: 'DEPLOYED',
    award: 'Top 300 / 70,000+ Teams · Top 0.4% · Meta PyTorch OpenEnv Hackathon × Scaler',
    problem:
      'Cascading failures in microservice meshes are fast-moving and hard for on-call engineers to triage in real time. Existing rule-based recovery scripts lack generalisability across failure patterns. The challenge: train an agent to autonomously diagnose and recover a 10-service mesh under time pressure, outperforming a Qwen2.5-72B zero-shot baseline.',
    approach:
      'Formulated the recovery task as a Partially Observable Markov Decision Process. Chose RecurrentPPO + LSTM because the agent needed to reason over sequences of system states rather than single snapshots — classical PPO underperformed badly on partial observability. Used 4-phase curriculum learning (easy → medium → hard → mixed) to avoid catastrophic forgetting and enable stable training at scale.',
    architecture:
      'Designed a 104-dimensional state space (service health vectors, dependency graph edges, latency percentiles, error rates) and 60 possible recovery actions (restart, scale, circuit-break, reroute, rollback). Action masking eliminated ~50% of semantically invalid actions at each step, dramatically improving sample efficiency. The LSTM memory window captured temporal patterns like "service A degraded 3 steps before service B failed."',
    results:
      'Achieved success rates of 0.90 (easy), 0.81 (medium), and 0.72 (hard) — all above target thresholds — over 1.25M training steps. Outperformed the Qwen2.5-72B zero-shot baseline on all difficulty tiers. Ranked in the top 0.4% of 70,000+ participating teams globally. Deployed as an OpenEnv-compliant API on HuggingFace Spaces with a Gradio demo and Docker container.',
    learnings:
      'Curriculum learning was non-negotiable — jumping straight to hard scenarios caused training collapse. Action masking provided a larger lift than expected; reducing the action space by 50% halved convergence time. The LSTM hidden state turned out to be the most information-dense part of the system for diagnosing cascading failures.',
    metrics: [
      { label: 'Easy env score', value: '0.90' },
      { label: 'Medium env score', value: '0.81' },
      { label: 'Hard env score', value: '0.72' },
      { label: 'RL training steps', value: '1.25M' },
      { label: 'Action space reduction', value: '~50%' },
      { label: 'Hackathon rank', value: 'Top 0.4%' },
    ],
    tech: ['RecurrentPPO', 'LSTM', 'PyTorch', 'OpenEnv', 'HuggingFace Spaces', 'Gradio', 'Docker', 'Curriculum RL'],
    links: [
      { label: 'GitHub', url: 'https://github.com/revtiraman' },
      { label: 'Live Demo', url: 'https://huggingface.co/spaces' },
    ],
    diagramType: 'service-mesh',
  },
  {
    slug: 'repoagent',
    name: 'RepoAgent',
    tagline: 'Autonomous AI Code Engineer',
    status: 'ACTIVE',
    problem:
      'Existing code-generation models produce single-shot outputs that fail silently on complex multi-step tasks — they cannot debug their own output, retry with context, or maintain a coherent plan across many tool calls. The goal: build an agent that can plan, write, execute, and self-heal across an entire software engineering workflow.',
    approach:
      'Used LangGraph to build a 9-node directed graph where each node is a specialised sub-agent (planner, coder, executor, debugger, reflector, etc.) with role-specific LLM routing. Debugger-driven retry loops allow the agent to catch runtime errors, update its plan, and re-attempt — enabling genuine self-healing rather than fail-and-exit.',
    architecture:
      'The codebase is indexed via AST parsing into a Chroma vector store with cosine re-ranking, giving the agent semantic search over the actual code structure (not just filenames or docstrings). Three LLM providers are used with role-specific overrides: a large model for planning, a mid-tier model for coding, and a fast model for reflection/debugging. FastAPI + WebSocket delivers real-time streaming of agent decisions to a dashboard.',
    results:
      '34% task success rate on a diverse benchmark of multi-step software engineering tasks. 69% plan fidelity (agent follows its initial plan to completion) and 56% stability (no unrecoverable state divergence). Deployed on AWS EC2 with <200ms WebSocket round-trip for real-time agent streaming.',
    learnings:
      'Role-specific model routing mattered enormously — using one model for all nodes hurt both performance and cost. AST indexing vs. plain text chunking improved retrieval relevance by a significant margin on algorithmic tasks. The biggest failure mode was "hallucinated tool calls" — adding a schema validation layer before tool execution cut error rates by ~40%.',
    metrics: [
      { label: 'Task success rate', value: '34%' },
      { label: 'Plan fidelity', value: '69%' },
      { label: 'Agent stability', value: '56%' },
      { label: 'LangGraph nodes', value: '9' },
      { label: 'LLM providers', value: '3' },
      { label: 'Deployment', value: 'AWS EC2' },
    ],
    tech: ['LangGraph', 'AST Indexing', 'Chroma', 'FastAPI', 'WebSocket', 'AWS EC2', '3-Provider LLM Routing'],
    links: [{ label: 'GitHub', url: 'https://github.com/revtiraman' }],
    diagramType: 'langgraph',
  },
  {
    slug: 'hybrid-rag',
    name: 'Adaptive Hybrid RAG',
    tagline: 'Scientific Paper Q&A System',
    status: 'BENCHMARKED',
    problem:
      'Single-strategy RAG (dense retrieval alone) fails on scientific literature: acronyms confuse embeddings, claim-level nuance is lost in chunk-level retrieval, and LLM hallucinations are hard to catch without structured verification. The goal: build a retrieval system robust enough for scientific Q&A with explicit hallucination control.',
    approach:
      'Combined four retrieval strategies (dense embedding, BM25, claim-level extraction, cross-encoder re-ranking) and fused their ranked lists via Reciprocal Rank Fusion (k=60). Added a 5-stage self-verifier that expands k from 12 to 30 across retries, masking any answer with confidence below 0.62 as unverified. This gives explicit, auditable hallucination control rather than best-effort generation.',
    architecture:
      'PDF parsing uses a 5-level fallback chain (Docling → Marker → BBox → PDFPlumber → pypdf) to handle the full spectrum of scientific PDF quality. HyDE (Hypothetical Document Embeddings) generates a hypothetical answer first, then retrieves documents similar to that answer — dramatically improving recall for abstract or indirect questions. The system routes across 4 LLM providers with citation augmentation on all final answers.',
    results:
      'Deployed as a multi-tenant FastAPI + React system with 4-provider LLM routing and a citation-augmented answer UI. Generated 200+ pull requests in production usage. The 5-stage self-verifier with k-expansion caught and masked hallucinations that slipped through single-pass retrieval in ~18% of tested queries.',
    learnings:
      'RRF fusion consistently outperformed weighted score fusion across all tested configurations — the simplicity of rank-based fusion is a genuine feature. The 5-level PDF parsing chain was essential: Docling alone handled ~60% of documents, but the remaining 40% required increasingly aggressive fallbacks. HyDE added ~12% improvement in recall for indirect questions with no meaningful latency cost.',
    metrics: [
      { label: 'Retrieval strategies', value: '4-way' },
      { label: 'RRF fusion', value: 'k = 60' },
      { label: 'Self-verifier stages', value: '5' },
      { label: 'Hallucination threshold', value: '0.62 confidence' },
      { label: 'PDF parse levels', value: '5-level fallback' },
      { label: 'PRs generated', value: '200+' },
    ],
    tech: [
      'BGE Embeddings', 'BM25', 'Cross-Encoder', 'RRF', 'HyDE',
      'Docling', 'PDFPlumber', 'FastAPI', 'React', 'Multi-tenant', '4-Provider LLM',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/revtiraman' }],
    diagramType: 'rag-funnel',
  },
]

export const skills = {
  Languages: ['Python', 'C++', 'JavaScript'],
  Frameworks: ['FastAPI', 'Flask', 'Node.js', 'React', 'LangChain', 'LangGraph'],
  'ML & Systems': ['PyTorch', 'Transformers', 'RAG', 'Chroma', 'ONNX', 'RL (PPO/LSTM)'],
  'Infra & Cloud': ['AWS EC2', 'WebSockets', 'Docker', 'Neo4j', 'MCP'],
} as const

// Skills → which projects/experience use them (for cross-reference highlighting)
export const skillUsage: Record<string, string[]> = {
  Python:       ['selfhealrl', 'repoagent', 'hybrid-rag', 'Pharynx AI', 'Profundis AI', 'IIIT Allahabad'],
  PyTorch:      ['selfhealrl', 'Pharynx AI', 'IIIT Allahabad'],
  'LangGraph':  ['repoagent'],
  FastAPI:      ['repoagent', 'hybrid-rag', 'Profundis AI'],
  React:        ['hybrid-rag'],
  'AWS EC2':    ['repoagent'],
  Docker:       ['selfhealrl'],
  Chroma:       ['repoagent'],
  ONNX:         ['Pharynx AI'],
  RAG:          ['hybrid-rag', 'Profundis AI'],
  WebSockets:   ['repoagent'],
}

export const currentlyBuilding = {
  name: 'OMS — Organisational Memory System',
  org: 'Inogen',
  location: 'Netherlands',
  status: 'LIVE',
  tagline: 'Enterprise AI Infrastructure · Graph-Native',
  summary:
    'AI agents don\'t learn from the organisations they work in. OMS is a build system for agent skills — corrections from many agents and users get de-duplicated, conflict-checked, and compiled into a Markdown skills hierarchy that any agent framework reads natively. The canonical store is a Neo4j graph database.',
  tech: ['Neo4j', 'LangGraph', 'FastAPI', 'MCP', 'Graph DB', 'Agent Memory'],
} as const
