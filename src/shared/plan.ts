import type { SkillView } from './types.ts';

/** Rough per-request cost of advertising a skill to the model. */
export const estimateTokens = (name: string, id: string, description: string): number =>
  Math.max(1, Math.ceil((name.length + id.length + description.length) / 4) + 8);

/** What the skill costs (or would cost) per request while enabled. */
export const tokensWhenEnabled = (skill: SkillView): number =>
  skill.autoInvokeOff ? 0 : skill.estimatedTokens || estimateTokens(skill.name, skill.id, skill.description);

export type PlanChange = { skill: SkillView; enable: boolean; reason: string; tokens: number };
export type PlanSkip = { ref: string; why: string };
export type Plan = { changes: PlanChange[]; skipped: PlanSkip[] };

/** Splits `key (reason); key - reason; key` into entries. */
export const parsePlanList = (value: string): { ref: string; reason: string }[] =>
  value
    .split(/[;\n]/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const match = /^(\S+)\s*(?:\((.*)\)|[-–—]\s*(.*))?$/.exec(item);
      return match ? { ref: match[1] ?? item, reason: (match[2] ?? match[3] ?? '').trim() } : { ref: item, reason: '' };
    });

const findRef = (skills: readonly SkillView[], ref: string): SkillView | null => {
  const exact = skills.find((skill) => skill.key === ref);
  if (exact) return exact;
  const byId = skills.filter((skill) => skill.id === ref);
  return byId.length === 1 ? (byId[0] ?? null) : null;
};

/** Turns an agent's proposal into concrete, safe changes; anything doubtful is skipped with a reason. */
export const resolvePlan = (
  skills: readonly SkillView[],
  enableList: string,
  disableList: string,
  pinned: ReadonlySet<string>,
): Plan => {
  const changes: PlanChange[] = [];
  const skipped: PlanSkip[] = [];
  const seen = new Set<string>();
  const entries = [
    ...parsePlanList(enableList).map((entry) => ({ ...entry, enable: true })),
    ...parsePlanList(disableList).map((entry) => ({ ...entry, enable: false })),
  ];
  for (const entry of entries) {
    const skill = findRef(skills, entry.ref);
    if (!skill) {
      skipped.push({ ref: entry.ref, why: 'unknown or ambiguous skill' });
      continue;
    }
    if (seen.has(skill.key)) {
      skipped.push({ ref: entry.ref, why: 'listed twice' });
      continue;
    }
    seen.add(skill.key);
    if (skill.state === 'mixed' || skill.state === 'conflict') {
      skipped.push({ ref: entry.ref, why: 'needs attention in Skills Manager' });
      continue;
    }
    if (skill.state === (entry.enable ? 'enabled' : 'disabled')) continue;
    if (!entry.enable && pinned.has(skill.key)) {
      skipped.push({ ref: entry.ref, why: 'pinned' });
      continue;
    }
    changes.push({ skill, enable: entry.enable, reason: entry.reason, tokens: tokensWhenEnabled(skill) });
  }
  return { changes, skipped };
};

const CATALOG_MAX = 15_500;

/** Text attached by `/skills`: instructions plus one line per skill, descriptions trimmed to fit. */
export const buildCatalog = (skills: readonly SkillView[], pinned: ReadonlySet<string>, task: string): string => {
  const head = [
    'Skills Manager catalog. Decide which skills the task below needs and reply with a SkillPlan block:',
    'SkillPlan("<enable>", "<disable>", "<one-line summary>") where each list is "key (short reason); key (reason)".',
    'List only changes. Never disable pinned skills. Prefer disabling skills unrelated to the task to save tokens.',
    'Changes take effect in the next session.',
    `Task: ${task.trim() || '(not given: judge from this conversation and project)'}`,
    '',
    'key | state | tokens | pinned | description',
  ].join('\n');
  const rows = skills.map((skill) => ({
    prefix: `${skill.key} | ${skill.state} | ${tokensWhenEnabled(skill)} | ${pinned.has(skill.key) ? 'yes' : 'no'} | `,
    description: skill.description.replace(/\s+/g, ' ').trim(),
  }));
  const fixed = head.length + rows.reduce((sum, row) => sum + row.prefix.length + 1, 1);
  const perRow = rows.length ? Math.max(0, Math.floor((CATALOG_MAX - fixed) / rows.length)) : 0;
  const lines = rows.map((row) =>
    row.prefix + (row.description.length > perRow ? `${row.description.slice(0, Math.max(0, perRow - 1))}…` : row.description));
  return `${head}\n${lines.join('\n')}`;
};
