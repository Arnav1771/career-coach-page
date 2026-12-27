const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const CoachLogic = require('./coach-logic.js');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

test('HTML preserves all required legacy and new feature element IDs', () => {
  const requiredIds = [
    'nav-readiness', 'progress-text', 'progress-bar', 'hours-remaining',
    'readiness-text', 'readiness-bar', 'readiness-sub', 'skill-filters',
    'skill-search', 'skills-tbody', 'week-filters', 'week-search',
    'training-grid', 'export-btn', 'reset-btn', 'toast',
    'theme-toggle', 'resume-jd-select', 'resume-input', 'resume-error',
    'resume-analyze-btn', 'resume-clear-btn', 'resume-results',
    'iq-progress', 'iq-filters', 'iq-search', 'iq-list',
    'gen-gap-checks', 'gen-hours', 'gen-track', 'gen-roadmap-btn',
    'copy-gen-roadmap-btn', 'gen-roadmap-output',
    'company-summary', 'company-filters', 'company-search', 'company-tbody',
    'add-company-form', 'new-company-name', 'new-company-focus', 'new-company-url',
  ];
  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing id="${id}"`);
  }
  for (let i = 1; i <= 12; i++) {
    assert.ok(html.includes(`id="cb-${i}"`), `Missing cb-${i}`);
    assert.ok(html.includes(`id="note-${i}"`), `Missing note-${i}`);
  }
});

test('Inline script compiles cleanly and references coach-logic.js', () => {
  assert.ok(html.includes('<script src="coach-logic.js"></script>'));
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch, 'Inline script tag missing');
  new vm.Script(scriptMatch[1]);
});

test('scoreResume validates short input and avoids false substring matches', () => {
  const empty = CoachLogic.scoreResume('too short', 'all-bengaluru');
  assert.equal(empty.ok, false);
  assert.match(empty.error, /30 characters/);

  const falsePositiveCheck = CoachLogic.scoreResume(
    'Managed average storage logistics and general operations over 3 years.',
    'all-bengaluru',
  );
  assert.equal(falsePositiveCheck.ok, true);
  assert.equal(falsePositiveCheck.matched.some((s) => s.id === 'rag'), false);
});

test('scoreResume scores matching GenAI resume accurately against target JD', () => {
  const sample = [
    'Built multi-agent LangGraph and LangChain RAG systems using Python, FastAPI, pgvector vector database, and MCP.',
    'Deployed production services on AWS Bedrock and Kubernetes with GitHub Actions CI/CD evals reducing latency by 35%.',
    'Portfolio: https://github.com/example/genai-agent',
  ].join(' ');
  const res = CoachLogic.scoreResume(sample, 'capgemini-agentic');
  assert.equal(res.ok, true);
  assert.equal(res.skillScore, 100);
  assert.equal(res.score, 100);
  assert.equal(res.missing.length, 0);
  assert.equal(res.signals.hasMetrics, true);
  assert.equal(res.signals.hasProduction, true);
  assert.equal(res.signals.hasPortfolio, true);
});

test('generateRoadmap prioritizes selected gaps and produces 12 weeks + Markdown', () => {
  const plan = CoachLogic.generateRoadmap({
    gapIds: ['kubernetes', 'cicd'],
    hoursPerWeek: 12,
    focusTrack: 'cloud',
  });
  assert.equal(plan.weeks.length, 12);
  assert.equal(plan.gapCoverageCount, 3); // cicd appears in weeks 6 & 8 + kubernetes week 7
  assert.ok(plan.weeks[0].closesGap);
  assert.ok(plan.totalHours > 0);
  assert.match(plan.markdown, /Week 1:/);
  assert.match(plan.markdown, /Week 12:/);
});

test('INTERVIEW_QUESTIONS covers easy, medium, and hard tiers with rubrics', () => {
  const counts = { easy: 0, medium: 0, hard: 0 };
  for (const q of CoachLogic.INTERVIEW_QUESTIONS) {
    counts[q.difficulty]++;
    assert.ok(q.question.length > 10);
    assert.ok(Array.isArray(q.keyPoints) && q.keyPoints.length >= 2);
    assert.ok(q.followUp.length > 5);
  }
  assert.equal(counts.easy, 3);
  assert.equal(counts.medium, 3);
  assert.equal(counts.hard, 3);
});

test('Company tracker starts clean with Not Applied and merges custom entries safely', () => {
  const initial = CoachLogic.mergeCompanyState({});
  assert.ok(initial.length >= 11);
  assert.ok(initial.every((c) => c.status === 'Not Applied'));
  assert.equal(CoachLogic.summarizeCompanies(initial).active, 0);

  const merged = CoachLogic.mergeCompanyState({
    statuses: { deloitte: 'Applied', ey: 'Interviewing' },
    notes: { deloitte: 'Referred via alumni' },
    custom: [{ id: 'custom-1', name: 'Krutrim', focus: 'LLM Infra', jdUrl: 'javascript:alert(1)' }],
  });
  const deloitte = merged.find((c) => c.id === 'deloitte');
  const custom = merged.find((c) => c.id === 'custom-1');
  assert.equal(deloitte.status, 'Applied');
  assert.equal(deloitte.note, 'Referred via alumni');
  assert.equal(custom.jdUrl, ''); // blocks non-http(s) URLs
  const summary = CoachLogic.summarizeCompanies(merged);
  assert.equal(summary.applied, 1);
  assert.equal(summary.interviewing, 1);
  assert.equal(summary.active, 2);
});

test('resolveNextTheme toggles between dark and light', () => {
  assert.equal(CoachLogic.resolveNextTheme('dark'), 'light');
  assert.equal(CoachLogic.resolveNextTheme('light'), 'dark');
});
