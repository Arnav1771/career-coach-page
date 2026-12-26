const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

const requiredIds = [
  'nav-readiness', 'progress-text', 'progress-bar', 'hours-remaining',
  'readiness-text', 'readiness-bar', 'readiness-sub', 'skill-filters',
  'skill-search', 'skills-tbody', 'week-filters', 'week-search',
  'training-grid', 'export-btn', 'reset-btn', 'toast',
];
for (const id of requiredIds) {
  assert(html.includes(`id="${id}"`), `Missing id="${id}"`);
}
for (let i = 1; i <= 12; i++) {
  assert(html.includes(`id="cb-${i}"`), `Missing cb-${i}`);
  assert(html.includes(`id="note-${i}"`), `Missing note-${i}`);
}

const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
assert(scriptMatch, 'Inline script tag missing');
new vm.Script(scriptMatch[1]);

console.log('CAREER_COACH_TESTS_PASSED');
