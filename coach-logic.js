(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof root !== 'undefined') {
    root.CoachLogic = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SKILLS_DATA = [
    {
      id: 'python',
      name: 'Python',
      shareLabel: '100% (17/17)',
      weight: 10,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bpython\b/i, /\bpy\b/i],
    },
    {
      id: 'langchain',
      name: 'LangChain',
      shareLabel: '64.7% (11/17)',
      weight: 10,
      defaultStatus: 'missing',
      week: 1,
      hours: 2,
      patterns: [/\blangchain\b/i, /\blcel\b/i],
    },
    {
      id: 'embeddings',
      name: 'Embeddings',
      shareLabel: '58.8% (10/17)',
      weight: 9,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bembeddings?\b/i, /\bsentence[- ]transformers?\b/i, /\btext-embedding\b/i],
    },
    {
      id: 'vectordb',
      name: 'Vector Databases',
      shareLabel: '52.9% (9/17)',
      weight: 9,
      defaultStatus: 'missing',
      week: 2,
      hours: 2,
      patterns: [/\bvector\s*(?:db|database|databases|store|stores|search)\b/i, /\bpinecone\b/i, /\bweaviate\b/i, /\bqdrant\b/i, /\bpgvector\b/i, /\bchromadb?\b/i, /\bfaiss\b/i, /\bmilvus\b/i],
    },
    {
      id: 'git',
      name: 'Git',
      shareLabel: '52.9% (9/17)',
      weight: 6,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bgit\b/i, /\bgithub\b/i, /\bgitlab\b/i],
    },
    {
      id: 'rag',
      name: 'RAG (Retrieval-Augmented Generation)',
      shareLabel: '47.1% (8/17)',
      weight: 9,
      defaultStatus: 'partial',
      week: 3,
      hours: 2,
      patterns: [/\brag\b/i, /\bretrieval[- ]augmented\b/i, /\bhybrid search\b/i, /\brerank(?:ing)?\b/i],
    },
    {
      id: 'cicd',
      name: 'CI/CD for AI (LLMOps)',
      shareLabel: '41.2% (7/17)',
      weight: 8,
      defaultStatus: 'missing',
      week: 6,
      hours: 2,
      patterns: [/\bci\/?cd\b/i, /\bllmops\b/i, /\bgithub actions\b/i, /\bazure devops\b/i, /\blangsmith\b/i, /\bevals?\b/i, /\bevaluation\b/i],
    },
    {
      id: 'rest',
      name: 'REST APIs (FastAPI / Flask)',
      shareLabel: '41.2% (7/17)',
      weight: 7,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\brest\s*apis?\b/i, /\bfastapi\b/i, /\bflask\b/i, /\bgraphql\b/i],
    },
    {
      id: 'prompting',
      name: 'Prompt Engineering',
      shareLabel: '41.2% (7/17)',
      weight: 7,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bprompt\s*(?:engineering|design|tuning|optimization)\b/i, /\bfew-shot\b/i, /\bstructured outputs?\b/i],
    },
    {
      id: 'langgraph',
      name: 'LangGraph',
      shareLabel: '35.3% (6/17)',
      weight: 8,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\blanggraph\b/i, /\bstate\s*graphs?\b/i],
    },
    {
      id: 'agentic',
      name: 'Agentic AI',
      shareLabel: '26% (GenioPrep)',
      weight: 8,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bagentic\b/i, /\bmulti[- ]agent\b/i, /\bai agents?\b/i, /\btool calling\b/i, /\bfunction calling\b/i],
    },
    {
      id: 'sql',
      name: 'SQL & Relational DBs',
      shareLabel: '24% (GenioPrep)',
      weight: 6,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bsql\b/i, /\bpostgresql\b/i, /\bpostgres\b/i, /\bmysql\b/i, /\bsqlite\b/i],
    },
    {
      id: 'mcp',
      name: 'MCP (Model Context Protocol)',
      shareLabel: 'Emerging (Capgemini, EY)',
      weight: 7,
      defaultStatus: 'have',
      week: null,
      hours: 0,
      patterns: [/\bmcp\b/i, /\bmodel context protocol\b/i],
    },
    {
      id: 'cloud',
      name: 'AWS / Azure Cloud',
      shareLabel: 'High (enterprise cloud)',
      weight: 8,
      defaultStatus: 'missing',
      week: 5,
      hours: 3,
      patterns: [/\baws\b/i, /\bbedrock\b/i, /\bsagemaker\b/i, /\bazure\b/i, /\bazure ai\b/i],
    },
    {
      id: 'kubernetes',
      name: 'Kubernetes',
      shareLabel: 'High (cloud deployment)',
      weight: 7,
      defaultStatus: 'missing',
      week: 7,
      hours: 3,
      patterns: [/\bkubernetes\b/i, /\bk8s\b/i, /\bhelm\b/i, /\beks\b/i, /\baks\b/i, /\bgke\b/i],
    },
  ];

  const JD_PROFILES = [
    {
      id: 'all-bengaluru',
      label: 'All Bengaluru GenAI Roles (15 Market Skills)',
      requiredIds: SKILLS_DATA.map((s) => s.id),
    },
    {
      id: 'capgemini-agentic',
      label: 'Capgemini — Agentic AI Lead (Bengaluru)',
      requiredIds: ['python', 'langchain', 'langgraph', 'agentic', 'mcp', 'rag', 'vectordb', 'cloud', 'cicd', 'rest'],
    },
    {
      id: 'deloitte-genai',
      label: 'Deloitte — Senior Consultant Generative AI (Bengaluru)',
      requiredIds: ['python', 'langchain', 'rag', 'embeddings', 'vectordb', 'prompting', 'cloud', 'sql', 'rest', 'cicd'],
    },
    {
      id: 'ey-architect',
      label: 'EY — Senior AI Engineering / Agentic AI (Bengaluru)',
      requiredIds: ['python', 'agentic', 'mcp', 'langgraph', 'rag', 'vectordb', 'cloud', 'kubernetes', 'cicd', 'git'],
    },
    {
      id: 'product-ai',
      label: 'Product AI Teams (Databricks / Stripe / Applied Materials style)',
      requiredIds: ['python', 'embeddings', 'rag', 'vectordb', 'agentic', 'rest', 'cicd', 'kubernetes', 'sql', 'git'],
    },
  ];

  function scoreResume(resumeText, targetJdId) {
    const raw = String(resumeText || '').trim();
    if (raw.length < 30) {
      return {
        ok: false,
        error: 'Paste at least 30 characters of resume text (skills, projects, or experience) to calculate a match score.',
      };
    }

    const jd = JD_PROFILES.find((p) => p.id === targetJdId) || JD_PROFILES[0];
    const targetSkills = SKILLS_DATA.filter((s) => jd.requiredIds.includes(s.id));

    const matched = [];
    const missing = [];
    let totalWeight = 0;
    let matchedWeight = 0;

    for (const skill of targetSkills) {
      totalWeight += skill.weight;
      const hit = skill.patterns.some((re) => re.test(raw));
      if (hit) {
        matched.push(skill);
        matchedWeight += skill.weight;
      } else {
        missing.push(skill);
      }
    }

    const skillScore = totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 0;

    const hasMetrics = /\b\d+(?:\.\d+)?%|\b\d+x\b|\b\d+\s*(?:ms|sec|s|req|users|docs|k|m)\b/i.test(raw);
    const hasProduction = /\b(deployed|production|scalable|latency|throughput|observability|monitoring|docker|container)\b/i.test(raw);
    const hasPortfolio = /(github\.com|huggingface\.co|arxiv\.org|demo|live)/i.test(raw);

    const signalBonus = (hasMetrics ? 4 : 0) + (hasProduction ? 3 : 0) + (hasPortfolio ? 3 : 0);
    const score = Math.min(100, Math.round(skillScore * 0.9 + signalBonus));

    const recommendations = [];
    if (missing.length > 0) {
      recommendations.push(`Add explicit keywords and project bullets for top missing skills: ${missing.slice(0, 4).map((s) => s.name).join(', ')}.`);
    }
    if (!hasMetrics) {
      recommendations.push('Quantify GenAI impact with metrics (e.g., retrieval latency in ms, eval pass rate %, token/cost reduction).');
    }
    if (!hasProduction) {
      recommendations.push('Highlight production deployment details (Docker, FastAPI endpoints, CI eval gates, latency/monitoring).');
    }
    if (!hasPortfolio) {
      recommendations.push('Include clickable GitHub repo or live demo links to overcome the 0–1 yr experience filter (only 9% of listings).');
    }
    if (recommendations.length === 0) {
      recommendations.push('Strong alignment across keywords, measurable metrics, and production signals for this target JD.');
    }

    return {
      ok: true,
      jdLabel: jd.label,
      score,
      skillScore,
      matched,
      missing,
      signals: { hasMetrics, hasProduction, hasPortfolio },
      recommendations,
    };
  }

  const INTERVIEW_QUESTIONS = [
    {
      id: 'iq-1',
      difficulty: 'easy',
      topic: 'RAG',
      question: 'Why does fixed-size character chunking fail on technical documents, and how do you improve it?',
      keyPoints: [
        'Naive fixed chunks split tables, code blocks, and headings mid-thought, hurting embedding semantic coherence.',
        'Use recursive/structural splitters (markdown headers, semantic boundaries) with 10–15% overlap.',
        'Attach section metadata (doc title, header path, page) and pair dense vectors with BM25 keyword search.',
      ],
      followUp: 'How would you pick chunk size for code repositories vs. legal PDFs?',
    },
    {
      id: 'iq-2',
      difficulty: 'easy',
      topic: 'Prompting & APIs',
      question: 'How do you guarantee valid JSON output from an LLM inside a FastAPI endpoint?',
      keyPoints: [
        'Use native structured outputs / JSON schema mode rather than hoping regex cleans free-form text.',
        'Validate payloads with Pydantic models and retry with validation error feedback on schema mismatch.',
        'Return clear HTTP 422/502 error boundaries and log raw failure reasons without leaking internal prompts.',
      ],
      followUp: 'What happens when a schema has deeply nested optional fields?',
    },
    {
      id: 'iq-3',
      difficulty: 'easy',
      topic: 'Embeddings & Vector DBs',
      question: 'Compare cosine similarity, dot product, and Euclidean distance for vector search.',
      keyPoints: [
        'When embeddings are L2-normalized, cosine similarity and dot product yield identical ranking.',
        'Dot product is faster at scale when vectors are pre-normalized.',
        'Know your embedding model dimension and metric requirement before creating the index (e.g., pgvector HNSW/IVFFlat).',
      ],
      followUp: 'Why must query and document embeddings come from the exact same model checkpoint?',
    },
    {
      id: 'iq-4',
      difficulty: 'medium',
      topic: 'RAG & Reranking',
      question: 'Design a hybrid retrieval + reranking pipeline for 500k enterprise docs with <800ms p95 latency.',
      keyPoints: [
        'Run parallel BM25 lexical search and dense HNSW vector search, then fuse with Reciprocal Rank Fusion (RRF).',
        'Fetch top-40 candidates cheaply, then apply a cross-encoder reranker on top-40 to keep top-6 for generation.',
        'Cache frequent query embeddings and use metadata pre-filtering (tenant, date, access scope) before ANN lookup.',
      ],
      followUp: 'How do you enforce document-level RBAC so unauthorized chunks never reach the LLM context?',
    },
    {
      id: 'iq-5',
      difficulty: 'medium',
      topic: 'LangGraph',
      question: 'When should you choose LangGraph over a linear LangChain LCEL chain?',
      keyPoints: [
        'Use LCEL for single-pass DAGs (retrieve -> format -> generate -> parse).',
        'Use LangGraph when workflows require cycles, conditional routing, retry loops, parallel fan-out, or stateful memory.',
        'LangGraph checkpointers enable pause/resume human-in-the-loop approvals before side-effecting tool calls.',
      ],
      followUp: 'How do you prevent infinite tool-calling loops in a cyclic agent graph?',
    },
    {
      id: 'iq-6',
      difficulty: 'medium',
      topic: 'MCP',
      question: 'What problem does Model Context Protocol (MCP) solve vs. custom REST tool wrappers?',
      keyPoints: [
        'MCP standardizes tool, resource, and prompt discovery over JSON-RPC (stdio or Streamable HTTP/SSE) across clients.',
        'Avoids N x M glue code: write one MCP server and expose it cleanly to IDEs, agents, and chat hosts.',
        'Enforces strict JSON Schema tool inputs, capability negotiation, and scoped auth boundaries.',
      ],
      followUp: 'How do you secure an HTTP MCP server against SSRF or prompt-injected tool arguments?',
    },
    {
      id: 'iq-7',
      difficulty: 'hard',
      topic: 'LLMOps & Evals',
      question: 'Your RAG agent hallucinates subtly after a model or prompt bump. Design the CI/CD eval gate.',
      keyPoints: [
        'Maintain a versioned golden dataset of real queries, expected retrieved chunk IDs, and ground-truth criteria.',
        'Split retrieval metrics (Context Recall@k, MRR) from generation metrics (Faithfulness, Answer Relevance, JSON validity).',
        'Run deterministic + LLM-as-judge evals in GitHub Actions on PRs and block merges if faithfulness drops below threshold.',
      ],
      followUp: 'How do you catch LLM-as-judge verbosity or self-preference bias?',
    },
    {
      id: 'iq-8',
      difficulty: 'hard',
      topic: 'Kubernetes & Cloud',
      question: 'Architect an autoscaling FastAPI + LangGraph agent service on Kubernetes (EKS/AKS) handling bursty streaming traffic.',
      keyPoints: [
        'Keep API pods stateless with async streaming (SSE), externalizing LangGraph checkpoints to Postgres/Redis.',
        'Configure HPA on custom queue/in-flight stream metrics rather than CPU alone (LLM calls are I/O-bound).',
        'Set pod disruption budgets, graceful shutdown draining active SSE streams, circuit breakers, and fallback model routing.',
      ],
      followUp: 'How do you isolate GPU embedding inference pods from CPU orchestration pods?',
    },
    {
      id: 'iq-9',
      difficulty: 'hard',
      topic: 'Agentic Security',
      question: 'How do you defend a multi-agent system with SQL and repo write tools against indirect prompt injection?',
      keyPoints: [
        'Treat retrieved web/doc content as untrusted data, never concatenating it into system instructions.',
        'Apply least-privilege tool scoping: read-only SQL roles, parameterized queries, and allowlisted paths.',
        'Require human-in-the-loop confirmation or policy guardrails before destructive/external side effects.',
      ],
      followUp: 'How would you audit and replay an agent incident in production?',
    },
  ];

  const ROADMAP_MODULES = [
    { week: 1, skillId: 'langchain', title: 'LangChain Fundamentals & LCEL', defaultHours: 2, level: 'Beginner', project: 'Structured-output RAG chatbot', focus: 'core' },
    { week: 2, skillId: 'vectordb', title: 'Vector Databases (Pinecone / pgvector / Qdrant)', defaultHours: 2, level: 'Beginner', project: 'Hybrid-indexed document Q&A', focus: 'core' },
    { week: 3, skillId: 'rag', title: 'Advanced & Agentic RAG + Reranking', defaultHours: 2, level: 'Intermediate', project: 'Multi-hop RAG with RRF + reranker', focus: 'core' },
    { week: 4, skillId: 'langgraph', title: 'LangGraph Multi-Agent Workflows', defaultHours: 3, level: 'Intermediate', project: 'Stateful supervisor agent with HITL', focus: 'agentic' },
    { week: 5, skillId: 'cloud', title: 'AWS Bedrock / Azure AI Foundry Deployment', defaultHours: 3, level: 'Beginner', project: 'FastAPI + Bedrock/Azure endpoint', focus: 'cloud' },
    { week: 6, skillId: 'cicd', title: 'CI/CD & LLMOps Regression Gates', defaultHours: 2, level: 'Intermediate', project: 'GitHub Actions automated eval CI', focus: 'cloud' },
    { week: 7, skillId: 'kubernetes', title: 'Kubernetes for AI Services', defaultHours: 3, level: 'Intermediate', project: 'Autoscale FastAPI agent on K8s', focus: 'cloud' },
    { week: 8, skillId: 'cicd', title: 'Model Evaluation & Observability', defaultHours: 2, level: 'Intermediate', project: 'Golden dataset + LangSmith tracing', focus: 'agentic' },
    { week: 9, skillId: 'mcp', title: 'MCP Server & Tool Integration', defaultHours: 2, level: 'Intermediate', project: 'Production MCP server with tests', focus: 'agentic' },
    { week: 10, skillId: 'capstone', title: 'Capstone: Enterprise Agentic System', defaultHours: 4, level: 'Advanced', project: 'End-to-end deployed GenAI flagship', focus: 'core' },
    { week: 11, skillId: 'resume', title: 'Resume & LinkedIn Metric Rewrite', defaultHours: 1, level: 'Beginner', project: 'Tailored GenAI resume + GitHub READMEs', focus: 'career' },
    { week: 12, skillId: 'interview', title: 'Bengaluru Applications & Mock Loops', defaultHours: 2, level: 'Beginner', project: 'Targeted applications + system design drills', focus: 'career' },
  ];

  function generateRoadmap(options) {
    const opts = options || {};
    const selectedGaps = Array.isArray(opts.gapIds) && opts.gapIds.length > 0
      ? new Set(opts.gapIds)
      : new Set(['langchain', 'vectordb', 'rag', 'cloud', 'cicd', 'kubernetes']);
    const weeklyCapacity = Math.max(3, Math.min(25, Number(opts.hoursPerWeek) || 10));
    const focusTrack = opts.focusTrack || 'balanced';

    const scored = ROADMAP_MODULES.map((mod) => {
      const closesGap = selectedGaps.has(mod.skillId);
      let priority = closesGap ? 100 : 20;
      if (focusTrack === 'cloud' && mod.focus === 'cloud') priority += 25;
      if (focusTrack === 'agentic' && mod.focus === 'agentic') priority += 25;
      if (mod.skillId === 'capstone') priority = 10;
      if (mod.skillId === 'resume') priority = 5;
      if (mod.skillId === 'interview') priority = 1;

      const scaleFactor = weeklyCapacity >= 12 ? 1.5 : weeklyCapacity <= 5 ? 0.8 : 1;
      const plannedHours = Math.max(1, Math.round(mod.defaultHours * scaleFactor));
      const practiceHours = Math.max(1, Math.round(weeklyCapacity * 0.5));

      return {
        ...mod,
        closesGap,
        priority,
        studyHours: plannedHours,
        buildHours: practiceHours,
        totalWeekHours: Math.min(weeklyCapacity, plannedHours + practiceHours),
      };
    });

    // Order core/gap modules first (weeks 1-9), keeping capstone/resume/interview at weeks 10-12
    const core = scored.filter((m) => m.week <= 9).sort((a, b) => b.priority - a.priority || a.week - b.week);
    const finale = scored.filter((m) => m.week >= 10).sort((a, b) => a.week - b.week);
    const ordered = [...core, ...finale].map((m, idx) => ({ ...m, planWeek: idx + 1 }));

    const totalHours = ordered.reduce((acc, m) => acc + m.totalWeekHours, 0);
    const gapCoverageCount = ordered.filter((m) => m.closesGap).length;

    const lines = [
      `# Personalized 12-Week GenAI Roadmap (${weeklyCapacity} hrs/wk · ${focusTrack} focus)`,
      '',
      ...ordered.map((m) => `Week ${m.planWeek}: ${m.title}${m.closesGap ? ' [GAP PRIORITY]' : ''} — ${m.totalWeekHours}h (${m.studyHours}h study + ${m.buildHours}h build) | Deliverable: ${m.project}`),
    ];

    return {
      weeks: ordered,
      totalHours,
      weeklyCapacity,
      gapCoverageCount,
      markdown: lines.join('\n'),
    };
  }

  const COMPANY_STATUSES = ['Not Applied', 'Saved', 'Applied', 'Interviewing', 'Offer', 'Archived'];

  const VERIFIED_COMPANIES = [
    {
      id: 'accenture',
      name: 'Accenture',
      type: 'Consulting & Enterprise AI',
      location: 'Bengaluru',
      focus: 'Enterprise GenAI & Agentic Delivery (~60 roles cited)',
      jdUrl: 'https://www.accenture.com/in-en/careers',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
    {
      id: 'deloitte',
      name: 'Deloitte',
      type: 'Consulting & Enterprise AI',
      location: 'Bengaluru',
      focus: 'Senior Consultant — Generative AI Platform Integration',
      jdUrl: 'https://southasiacareers.deloitte.com/job/Bengaluru-Senior-Consultant-Generative-AI-Bengaluru-Engineering-Platform-Development-%26-Integration/59415344',
      sourceNote: 'Verified Deloitte JD (Dec 2026)',
    },
    {
      id: 'ey',
      name: 'EY',
      type: 'Consulting & Enterprise AI',
      location: 'Bengaluru',
      focus: 'Senior AI Engineering & Mistral Agentic AI Architect (MCP)',
      jdUrl: 'https://careers.ey.com/ey/job/Bengaluru-EY-GDS-Consulting-AIA-Mistral-Agentic-AI-Developer-Senior-Manager-KA-560048/1457658633',
      sourceNote: 'Verified EY JD (Dec 2026)',
    },
    {
      id: 'capgemini',
      name: 'Capgemini',
      type: 'Consulting & Enterprise AI',
      location: 'Bengaluru',
      focus: 'Agentic AI Lead (LangGraph, MCP, RAG)',
      jdUrl: 'https://careers.capgemini.com/job/Bangalore-Agentic-AI-Lead/1460993933',
      sourceNote: 'Verified Capgemini JD (Dec 2026)',
    },
    {
      id: 'applied-materials',
      name: 'Applied Materials',
      type: 'Product & Industrial AI',
      location: 'Bengaluru',
      focus: 'Senior AI Engineer — Agentic AI',
      jdUrl: 'https://jobs.appliedmaterials.com/job/bengaluru/senior-ai-engineer-agentic-ai/95/101025971776',
      sourceNote: 'Verified Applied Materials JD (Dec 2026)',
    },
    {
      id: 'databricks',
      name: 'Databricks',
      type: 'Product Engineering',
      location: 'Bengaluru',
      focus: 'Agentic AI, Vector Indexing & LLMOps Platform',
      jdUrl: 'https://www.databricks.com/company/careers',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
    {
      id: 'stripe',
      name: 'Stripe',
      type: 'Product Engineering',
      location: 'Bengaluru',
      focus: 'Applied AI & Production ML Systems',
      jdUrl: 'https://stripe.com/jobs',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
    {
      id: 'meta',
      name: 'Meta',
      type: 'Product Engineering',
      location: 'Bengaluru',
      focus: 'GenAI Infrastructure & Applied AI',
      jdUrl: 'https://www.metacareers.com/',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
    {
      id: 'uber',
      name: 'Uber',
      type: 'Product Engineering',
      location: 'Bengaluru',
      focus: 'Applied GenAI & Platform Engineering',
      jdUrl: 'https://www.uber.com/in/en/careers/',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
    {
      id: 'paypal',
      name: 'PayPal',
      type: 'Product Engineering',
      location: 'Bengaluru',
      focus: 'Agentic AI & Risk/Commerce GenAI',
      jdUrl: 'https://careers.pypl.com/',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
    {
      id: 'adyen',
      name: 'Adyen',
      type: 'Product Engineering',
      location: 'Bengaluru',
      focus: 'Applied AI & Fintech ML Engineering',
      jdUrl: 'https://careers.adyen.com/',
      sourceNote: 'Cited in Market Summary (Dec 2026)',
    },
  ];

  function mergeCompanyState(savedState) {
    const state = savedState && typeof savedState === 'object' ? savedState : {};
    const statuses = state.statuses && typeof state.statuses === 'object' ? state.statuses : {};
    const notes = state.notes && typeof state.notes === 'object' ? state.notes : {};
    const custom = Array.isArray(state.custom) ? state.custom : [];

    const base = VERIFIED_COMPANIES.map((c) => ({
      ...c,
      custom: false,
      status: COMPANY_STATUSES.includes(statuses[c.id]) ? statuses[c.id] : 'Not Applied',
      note: typeof notes[c.id] === 'string' ? notes[c.id] : '',
    }));

    const extras = custom
      .filter((c) => c && typeof c.name === 'string' && c.name.trim())
      .map((c) => ({
        id: String(c.id || `custom-${c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`),
        name: c.name.trim().slice(0, 80),
        type: (c.type || 'Custom Target').trim().slice(0, 60),
        location: (c.location || 'Bengaluru').trim().slice(0, 50),
        focus: (c.focus || 'GenAI Engineer').trim().slice(0, 120),
        jdUrl: /^https?:\/\//i.test(c.jdUrl || '') ? c.jdUrl.trim() : '',
        sourceNote: 'Added by you',
        custom: true,
        status: COMPANY_STATUSES.includes(statuses[c.id] || c.status) ? (statuses[c.id] || c.status) : 'Not Applied',
        note: typeof notes[c.id] === 'string' ? notes[c.id] : (typeof c.note === 'string' ? c.note : ''),
      }));

    return [...base, ...extras];
  }

  function summarizeCompanies(companies) {
    const counts = { total: companies.length, active: 0, applied: 0, interviewing: 0, offer: 0 };
    for (const c of companies) {
      if (c.status === 'Applied') counts.applied++;
      if (c.status === 'Interviewing') counts.interviewing++;
      if (c.status === 'Offer') counts.offer++;
      if (c.status !== 'Not Applied' && c.status !== 'Archived') counts.active++;
    }
    return counts;
  }

  function resolveNextTheme(currentTheme) {
    return currentTheme === 'light' ? 'dark' : 'light';
  }

  return {
    SKILLS_DATA,
    JD_PROFILES,
    INTERVIEW_QUESTIONS,
    ROADMAP_MODULES,
    COMPANY_STATUSES,
    VERIFIED_COMPANIES,
    scoreResume,
    generateRoadmap,
    mergeCompanyState,
    summarizeCompanies,
    resolveNextTheme,
  };
});
