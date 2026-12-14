import test from 'node:test';
import assert from 'node:assert/strict';
import type { SkillView } from '../src/shared/types.ts';
import { buildCatalog, parsePlanList, resolvePlan, tokensWhenEnabled } from '../src/shared/plan.ts';

const skill = (id: string, state: SkillView['state'], overrides: Partial<SkillView> = {}): SkillView => ({
  key: `opencode-global:${id}`,
  id,
  scope: 'global',
  sourceId: 'opencode-global',
  rootPath: '/s',
  name: id,
  description: `${id} description`,
  state,
  advertised: state === 'enabled',
  autoInvokeOff: false,
  activePaths: state === 'disabled' ? [] : [`/s/${id}/SKILL.md`],
  disabledPaths: state === 'enabled' ? [] : [`/s/${id}/SKILL.md.disabled`],
  conflicts: [],
  warnings: [],
  estimatedTokens: state === 'enabled' ? 30 : 0,
  ...overrides,
});

test('parsePlanList accepts parentheses, dashes, bare keys and colons in keys', () => {
  assert.deepEqual(parsePlanList('claude-global:pdf (reads PDFs); wrangler - not needed;\n swift ; '), [
    { ref: 'claude-global:pdf', reason: 'reads PDFs' },
    { ref: 'wrangler', reason: 'not needed' },
    { ref: 'swift', reason: '' },
  ]);
  assert.deepEqual(parsePlanList(''), []);
});

test('resolvePlan keeps safe changes and explains every skipped entry', () => {
  const skills = [
    skill('on', 'enabled'),
    skill('off', 'disabled'),
    skill('pinned', 'enabled'),
    skill('mixed', 'mixed'),
    skill('dup', 'enabled', { key: 'claude-global:dup' }),
    skill('dup', 'enabled', { key: 'agents-global:dup' }),
  ];
  const plan = resolvePlan(skills, 'off (needed); on', 'opencode-global:on; pinned; mixed; dup; ghost; off', new Set(['opencode-global:pinned']));
  assert.deepEqual(plan.changes.map((change) => [change.skill.key, change.enable, change.reason]), [
    ['opencode-global:off', true, 'needed'],
  ]);
  assert.equal(plan.changes[0]?.tokens, tokensWhenEnabled(skills[1]!));
  assert.ok((plan.changes[0]?.tokens ?? 0) > 0, 'disabled skills still get a token estimate');
  assert.deepEqual(plan.skipped.map((skip) => [skip.ref, skip.why]), [
    ['opencode-global:on', 'listed twice'],
    ['pinned', 'pinned'],
    ['mixed', 'needs attention in Skills Manager'],
    ['dup', 'unknown or ambiguous skill'],
    ['ghost', 'unknown or ambiguous skill'],
    ['off', 'listed twice'],
  ]);
});

test('buildCatalog lists every skill and stays within the attach limit', () => {
  const many = Array.from({ length: 300 }, (_, index) => skill(`s${index}`, index % 2 ? 'enabled' : 'disabled', { description: 'x'.repeat(500) }));
  const text = buildCatalog(many, new Set(['opencode-global:s1']), 'reverse an APK');
  assert.ok(text.length <= 16_000, `catalog is ${text.length} chars`);
  assert.match(text, /Task: reverse an APK/);
  assert.match(text, /opencode-global:s1 \| enabled \| 30 \| yes \|/);
  assert.equal(text.split('\n').filter((line) => line.startsWith('opencode-global:')).length, 300);
});
