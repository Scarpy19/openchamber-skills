import { connectHost, HostRequestError } from '@openchamber/sdk';
import {
  applyHostReady,
  mountButton,
  mountSearchField,
  mountSelect,
} from '@openchamber/sdk/ui';
import type {
  ConflictKind,
  ConflictView,
  RootView,
  SkillState,
  SkillView,
  SkillsResponse,
  Summary,
} from '../shared/types.ts';
import {
  filterAndSortSkills,
  isClaudeSynced,
  isSkillFamily,
  SKILL_FAMILIES,
  SKILL_FAMILY_LABELS,
  skillFamily,
  type SkillFamily,
  type SkillSortMode,
  type SkillSourceFilter,
  type SkillStateFilter,
} from '../shared/filter.ts';
import { installScrollbarActivity } from './scrollbar.ts';
import css from './style.css';
import native from '../../ui/native.css';

const host = connectHost({ requestTimeoutMs: 30_000 });
const root = document.querySelector<HTMLElement>('#root');
if (!root) throw new Error('Missing #root');
installScrollbarActivity(document);
const style = document.createElement('style');
style.textContent = native + css;
document.head.append(style);

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text?: string): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

type Tone = 'info' | 'success' | 'warning' | 'error';
type NoticeAction = { label: string; onClick: () => void; primary?: boolean };
type Notice = { text: string; tone: Tone; actions?: NoticeAction[] };

class ServiceError extends Error {
  readonly code: string | null;
  readonly conflicts: ConflictView[];

  constructor(message: string, code: string | null, conflicts: ConflictView[]) {
    super(message);
    this.name = 'ServiceError';
    this.code = code;
    this.conflicts = conflicts;
  }
}

const isSkillState = (value: unknown): value is SkillState =>
  value === 'enabled' || value === 'disabled' || value === 'mixed' || value === 'conflict';
const isConflictKind = (value: unknown): value is ConflictKind =>
  value === 'both' ||
  value === 'duplicate' ||
  value === 'invalid' ||
  value === 'empty' ||
  value === 'read-error' ||
  value === 'manual' ||
  value === 'no-description';

const asString = (value: unknown, fallback = ''): string => (typeof value === 'string' ? value : fallback);
const asNullableString = (value: unknown): string | null =>
  typeof value === 'string' && value.length > 0 ? value : null;
const asBool = (value: unknown): boolean => value === true;
const asNumber = (value: unknown): number =>
  typeof value === 'number' && Number.isFinite(value) ? value : 0;
const stringArray = (value: unknown): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];

const parseConflict = (value: unknown): ConflictView | null => {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  if (!isConflictKind(record.kind) || typeof record.skillId !== 'string') return null;
  return {
    kind: record.kind,
    skillId: record.skillId,
    message: asString(record.message, "Conflict"),
    suggestion: asNullableString(record.suggestion),
    activePath: asNullableString(record.activePath),
    disabledPath: asNullableString(record.disabledPath),
    blocking: asBool(record.blocking),
  };
};

const parseSkill = (value: unknown): SkillView | null => {
  if (!value || typeof value !== 'object') return null;
  const record = value as Record<string, unknown>;
  if (typeof record.id !== 'string' || !record.id || !isSkillState(record.state)) return null;
  return {
    key: asString(record.key, record.id),
    id: record.id,
    scope: record.scope === 'project' ? 'project' : 'global',
    sourceId: asString(record.sourceId, 'opencode-global'),
    rootPath: asString(record.rootPath),
    name: asString(record.name, record.id),
    description: asString(record.description),
    state: record.state,
    advertised: asBool(record.advertised),
    autoInvokeOff: asBool(record.autoInvokeOff),
    activePaths: stringArray(record.activePaths),
    disabledPaths: stringArray(record.disabledPaths),
    conflicts: Array.isArray(record.conflicts)
      ? record.conflicts.map(parseConflict).filter((item): item is ConflictView => item !== null)
      : [],
    warnings: Array.isArray(record.warnings)
      ? record.warnings.filter((item): item is string => typeof item === 'string')
      : [],
    estimatedTokens: asNumber(record.estimatedTokens),
    ...(record.duplicateResolution && typeof record.duplicateResolution === 'object'
      ? { duplicateResolution: (() => {
          const resolution = record.duplicateResolution as Record<string, unknown>;
          const status = resolution.status === 'highest-scanned' || resolution.status === 'shadowed'
            ? resolution.status : 'unknown';
          return { status, winningPath: asNullableString(resolution.winningPath) };
        })() }
      : {}),
  };
};

const parseRoot = (value: unknown): RootView => {
  if (!value || typeof value !== 'object') {
    throw new ServiceError("The service returned invalid skill directory information.", 'parse', []);
  }
  const record = value as Record<string, unknown>;
  return {
    sourceId: asString(record.sourceId, 'opencode-global'),
    scope: record.scope === 'project' ? 'project' : 'global',
    label: asString(record.label, 'Skill directory'),
    path: asString(record.path),
    exists: asBool(record.exists),
    error: typeof record.error === 'string' ? record.error : null,
  };
};

const parseResponse = (value: unknown): SkillsResponse => {
  if (!value || typeof value !== 'object') throw new ServiceError("The service returned data in an unexpected format.", 'parse', []);
  const record = value as Record<string, unknown>;
  if (!Array.isArray(record.skills)) throw new ServiceError("The service returned data in an unexpected format.", 'parse', []);
  const skills = record.skills.map(parseSkill).filter((item): item is SkillView => item !== null);
  const conflicts = Array.isArray(record.conflicts)
    ? record.conflicts.map(parseConflict).filter((item): item is ConflictView => item !== null)
    : skills.flatMap((skill) => skill.conflicts);
  const blockingConflicts = conflicts.filter((conflict) => conflict.blocking).length;
  const summary: Summary = {
    total: skills.length,
    advertised: skills.filter((skill) => skill.advertised).length,
    disabled: skills.filter((skill) => skill.state === 'disabled').length,
    blockingConflicts,
    warnings: conflicts.length - blockingConflicts,
    estimatedTokens: skills.reduce((sum, skill) => sum + skill.estimatedTokens, 0),
  };
  const roots = Array.isArray(record.roots)
    ? record.roots.map(parseRoot)
    : record.root
      ? [parseRoot(record.root)]
      : [];
  return {
    skills,
    conflicts,
    summary,
    root: roots[0] ?? {
      sourceId: 'opencode-global',
      scope: 'global',
      label: 'Skill directory',
      path: '',
      exists: false,
      error: null,
    },
    roots,
    projectDirectory: typeof record.projectDirectory === 'string' ? record.projectDirectory : null,
    scannedAt: asNumber(record.scannedAt),
  };
};

const request = async (method: 'GET' | 'POST', path: string, body?: unknown, query?: Record<string, string>): Promise<unknown> => {
  const response = await host.serviceRequest({
    method,
    path,
    ...(query ? { query } : {}),
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  let parsed: unknown;
  try {
    parsed = JSON.parse(response.body) as unknown;
  } catch {
    throw new ServiceError("The service returned unrecognized data. Try again.", 'parse', []);
  }
  if (response.status >= 400) {
    const record = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    const message = typeof record.error === 'string' ? record.error : `Request failed (${response.status})`;
    const code = typeof record.code === 'string' ? record.code : null;
    const conflicts = Array.isArray(record.conflicts)
      ? record.conflicts.map(parseConflict).filter((item): item is ConflictView => item !== null)
      : [];
    throw new ServiceError(message, code, conflicts);
  }
  return parsed;
};

/** Every skill route needs the active project path; the service process cannot infer it. */
const skillsRequest = async (method: 'GET' | 'POST', path: string, body?: unknown): Promise<unknown> => {
  const directory = projectDirectory;
  const payload = body === undefined || method === 'GET'
    ? undefined
    : { ...(body as Record<string, unknown>), directory: directory ?? undefined };
  const result = await request(method, path, payload, method === 'GET' && directory ? { directory } : undefined);
  if (directory !== projectDirectory) throw new Error('The project changed; rescan before making changes.');
  return result;
};

const describeError = (error: unknown): string => {
  if (error instanceof HostRequestError) {
    if (error.code === 'NO_SERVICE') return "Allow \"Skills\" to run its local service in Settings → Extensions.";
    if (error.code === 'SERVICE_FAILED') return "The local service is not ready. Reload the extension and try again.";
    if (error.code === 'DISABLED') return "The Skills extension is disabled. Enable it in extension settings.";
    if (error.code === 'HOST_TIMEOUT') return "The local service timed out. Try again.";
    return "Cannot connect to the local service. Check extension permissions.";
  }
  if (error instanceof ServiceError) return error.message;
  return error instanceof Error ? error.message : "The operation failed. Try again.";
};

const app = el('main', 'ext ext-container sk');
app.setAttribute('aria-label', "Skills Manager");
const header = el('header', 'sk-header');
const titleRow = el('div', 'sk-title-row');
const title = el('h1', 'sk-title', "Skills Manager");
const actionRoot = el('div', 'sk-actions');
const refresh = mountButton(actionRoot, {
  label: "Rescan",
  variant: 'outline',
  size: 'sm',
  onClick: () => {
    void loadSkills(true);
  },
});
const enableAll = mountButton(actionRoot, {
  label: "Enable all",
  variant: 'outline',
  size: 'sm',
  onClick: () => requestBulk(true),
});
const disableAll = mountButton(actionRoot, {
  label: "Disable all",
  variant: 'outline',
  size: 'sm',
  onClick: () => requestBulk(false),
});
titleRow.append(title, actionRoot);
const summary = el('p', 'sk-summary');
const summarySecondary = el('p', 'sk-summary sk-summary-secondary');

header.append(titleRow, summary, summarySecondary);

const body = el('div', 'sk-body');
const noticeRoot = el('div', 'sk-notice-root');
noticeRoot.setAttribute('aria-live', 'polite');
const conflictRoot = el('div');
const sourcesRoot = el('details', 'sk-sources');
const toolbar = el('div', 'sk-toolbar');
const searchSlot = el('div', 'sk-search-slot');
const toolbarSelects = el('div', 'sk-toolbar-selects');
const filterSlot = el('div', 'sk-filter-slot');
const sourceSlot = el('div', 'sk-source-slot');
const sortSlot = el('div', 'sk-sort-slot');
toolbarSelects.append(filterSlot, sourceSlot, sortSlot);
const familyChips = el('div', 'sk-family-chips');
familyChips.setAttribute('role', 'group');
familyChips.setAttribute('aria-label', 'Show skills from');
toolbar.append(searchSlot, toolbarSelects, familyChips);
const listRoot = el('div', 'sk-list');
const footer = el('footer', 'sk-footer');
footer.append(el('p', '', "Disabling renames SKILL.md to SKILL.md.disabled. Choices are saved per project and reapplied when sessions start. Enable all before uninstalling."));
body.append(noticeRoot, conflictRoot, sourcesRoot, toolbar, listRoot, footer);
app.append(header, body);
root.append(app);

let data: SkillsResponse | null = null;
let loading = false;
let scanSequence = 0;
let loadError: string | null = null;
let notice: Notice | null = null;
let busy: string | null = null;
let pendingBulk: boolean | null = null;
let pendingSourceDisable: string | null = null;
let queryRaw = '';
let stateFilter: SkillStateFilter = 'all';
let sourceFilter: SkillSourceFilter = 'all';
let sortMode: SkillSortMode = 'default';
const hiddenFamilies = new Set<SkillFamily>();
const collapsedFamilies = new Set<SkillFamily>();
let projectDirectory: string | null = null;
let filtersKey: string | null = null;
const expandedSkills = new Set<string>();
let lastBadgeCount: number | null | undefined;
let initialized = false;

const stateFilterOptions = () => [
  { id: 'all', label: "All states" },
  { id: 'enabled', label: "Enabled" },
  { id: 'disabled', label: "Disabled" },
  { id: 'attention', label: "Needs attention" },
];

const sourceFilterOptions = () => [
  { id: 'all', label: 'All sources' },
  { id: 'global', label: 'Global' },
  { id: 'project', label: 'Project' },
];

const sortModeOptions = () => [
  { id: 'default', label: "Default order" },
  { id: 'tokens', label: "Tokens (high to low)" },
  { id: 'name', label: "Name (A–Z)" },
  { id: 'state', label: "Needs attention first" },
];

const searchField = mountSearchField(searchSlot, {
  value: '',
  placeholder: "Search skills… (press /)",
  onChange: (value) => {
    queryRaw = value;
    render();
  },
});
const searchInputEl = (): HTMLInputElement | null => searchSlot.querySelector<HTMLInputElement>('input');
const syncSearchAria = (): void => {
  const input = searchInputEl();
  if (input) input.setAttribute('aria-label', "Search skills");
};
syncSearchAria();

const stateSelect = mountSelect(filterSlot, {
  value: 'all',
  options: stateFilterOptions(),
  onChange: (id) => {
    stateFilter = id === 'enabled' || id === 'disabled' || id === 'attention' ? id : 'all';
    stateSelect.update({ value: stateFilter });
    saveFilters();
    render();
  },
});
const stateSelectTrigger = filterSlot.querySelector<HTMLButtonElement>('.oc-sdk-trigger');
if (stateSelectTrigger) {
  stateSelectTrigger.setAttribute('aria-label', "Filter by status");
  stateSelectTrigger.removeAttribute('aria-labelledby');
}

const sourceSelect = mountSelect(sourceSlot, {
  value: 'all',
  options: sourceFilterOptions(),
  onChange: (id) => {
    sourceFilter = id === 'global' || id === 'project' ? id : 'all';
    sourceSelect.update({ value: sourceFilter });
    saveFilters();
    render();
  },
});
const sourceSelectTrigger = sourceSlot.querySelector<HTMLButtonElement>('.oc-sdk-trigger');
if (sourceSelectTrigger) {
  sourceSelectTrigger.setAttribute('aria-label', 'Filter by skill source');
  sourceSelectTrigger.removeAttribute('aria-labelledby');
}

const sortSelect = mountSelect(sortSlot, {
  value: 'default',
  options: sortModeOptions(),
  onChange: (id) => {
    sortMode = id === 'tokens' || id === 'name' || id === 'state' ? id : 'default';
    sortSelect.update({ value: sortMode });
    saveFilters();
    render();
  },
});
const sortSelectTrigger = sortSlot.querySelector<HTMLButtonElement>('.oc-sdk-trigger');
if (sortSelectTrigger) {
  sortSelectTrigger.setAttribute('aria-label', "Sort order");
  sortSelectTrigger.removeAttribute('aria-labelledby');
}

document.addEventListener('keydown', (event) => {
  if (event.defaultPrevented) return;
  if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
    const target = event.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }
    const input = searchInputEl();
    if (input) {
      event.preventDefault();
      input.focus();
      input.select();
    }
    return;
  }
  if (event.key === 'Escape') {
    if (pendingBulk !== null || pendingSourceDisable !== null) {
      event.preventDefault();
      pendingBulk = null;
      pendingSourceDisable = null;
      render();
      return;
    }
  }
});

const rootBlocked = (): boolean => Boolean(data?.root.error || data?.roots.some((root) => root.error));

const visibleSkills = (): SkillView[] => {
  const snapshot = data;
  if (!snapshot) return [];
  return filterAndSortSkills(snapshot.skills, { query: queryRaw, stateFilter, sourceFilter, sortMode, hiddenFamilies });
};

/** FNV-1a; storage keys are capped at 128 chars, project paths are not. */
const hashText = (text: string): string => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
};

const filtersKeyFor = (directory: string | null): string => `filters:${directory ? hashText(directory) : 'none'}`;

const saveFilters = (): void => {
  if (!filtersKey) return;
  const value = { stateFilter, sourceFilter, sortMode, hiddenFamilies: [...hiddenFamilies], collapsedFamilies: [...collapsedFamilies] };
  void host.storage.set(filtersKey, value).catch(() => undefined);
};

const syncFilterControls = (): void => {
  stateSelect.update({ value: stateFilter });
  sourceSelect.update({ value: sourceFilter });
  sortSelect.update({ value: sortMode });
};

const loadFilters = async (directory: string | null): Promise<void> => {
  const key = filtersKeyFor(directory);
  filtersKey = key;
  let raw: unknown;
  try {
    raw = await host.storage.get(key);
  } catch {
    return;
  }
  if (filtersKey !== key) return;
  const saved = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  stateFilter = saved.stateFilter === 'enabled' || saved.stateFilter === 'disabled' || saved.stateFilter === 'attention' ? saved.stateFilter : 'all';
  sourceFilter = saved.sourceFilter === 'global' || saved.sourceFilter === 'project' ? saved.sourceFilter : 'all';
  sortMode = saved.sortMode === 'tokens' || saved.sortMode === 'name' || saved.sortMode === 'state' ? saved.sortMode : 'default';
  hiddenFamilies.clear();
  if (Array.isArray(saved.hiddenFamilies)) for (const family of saved.hiddenFamilies) if (isSkillFamily(family)) hiddenFamilies.add(family);
  collapsedFamilies.clear();
  if (Array.isArray(saved.collapsedFamilies)) for (const family of saved.collapsedFamilies) if (isSkillFamily(family)) collapsedFamilies.add(family);
  syncFilterControls();
  render();
};

const renderFamilyChips = (): void => {
  familyChips.replaceChildren();
  const skills = data?.skills ?? [];
  const counts = new Map<SkillFamily, number>();
  for (const skill of skills) {
    const family = skillFamily(skill);
    counts.set(family, (counts.get(family) ?? 0) + 1);
  }
  const present = SKILL_FAMILIES.filter((family) => counts.has(family) || hiddenFamilies.has(family));
  familyChips.hidden = present.length < 2;
  for (const family of present) {
    const shown = !hiddenFamilies.has(family);
    const chip = el('button', 'sk-chip');
    chip.type = 'button';
    chip.setAttribute('aria-pressed', shown ? 'true' : 'false');
    chip.title = shown ? `Hide ${SKILL_FAMILY_LABELS[family]} skills` : `Show ${SKILL_FAMILY_LABELS[family]} skills`;
    chip.append(el('span', '', SKILL_FAMILY_LABELS[family]), el('span', 'sk-chip-count', String(counts.get(family) ?? 0)));
    chip.addEventListener('click', () => {
      if (shown) hiddenFamilies.add(family);
      else hiddenFamilies.delete(family);
      saveFilters();
      render();
      familyChips.querySelectorAll<HTMLButtonElement>('.sk-chip')[present.indexOf(family)]?.focus();
    });
    familyChips.append(chip);
  }
};

const badge = (text: string, tone: Tone | 'neutral' = 'neutral'): HTMLSpanElement => {
  const node = el('span', 'sk-badge', text);
  node.dataset.tone = tone;
  return node;
};

const conflictTitle = (kind: ConflictKind): string => {
  switch (kind) {
    case 'both':
      return "Both entry and disabled file exist";
    case 'duplicate':
      return "Multiple entries for one ID";
    case 'invalid':
      return "Frontmatter could not be parsed";
    case 'empty':
      return "Entry file is empty";
    case 'read-error':
      return "Entry cannot be read";
    case 'manual':
      return "Manual invocation only";
    case 'no-description':
      return "No description";
    default:
      return "Conflict";
  }
};

const pathLine = (label: string, file: string | null): HTMLElement | null => {
  if (!file) return null;
  const line = el('p', 'sk-path');
  line.append(el('span', 'sk-path-label', `${label}:`), el('code', '', file));
  return line;
};

const actionButton = (label: string, onClick: () => void, primary = false, disabled = false): HTMLButtonElement => {
  const button = el('button', primary ? 'sk-inline-button sk-inline-primary' : 'sk-inline-button', label);
  button.type = 'button';
  button.disabled = Boolean(busy) || disabled;
  button.addEventListener('click', onClick);
  return button;
};

const conflictItem = (conflict: ConflictView): HTMLElement => {
  const item = el('li', 'sk-conflict-item');
  item.dataset.tone = conflict.blocking ? 'error' : 'warning';
  const copy = el('div', 'sk-conflict-copy');
  copy.append(el('strong', '', conflictTitle(conflict.kind)), el('p', 'sk-conflict-message', conflict.message));
  if (conflict.suggestion) copy.append(el('p', 'sk-conflict-suggestion', `Fix: ${conflict.suggestion}`));
  if (conflict.kind === 'both') {
    copy.append(pathLine("Active entry", conflict.activePath) ?? el('span'));
    copy.append(pathLine("Disabled entry", conflict.disabledPath) ?? el('span'));
  } else if (conflict.activePath ?? conflict.disabledPath) {
    copy.append(pathLine("Entry", conflict.activePath ?? conflict.disabledPath) ?? el('span'));
  }
  item.append(copy);

  if (conflict.kind === 'both' && conflict.activePath) {
    const actions = el('div', 'sk-conflict-actions');
    actions.append(
      actionButton("Keep enabled", () => void resolveConflict(conflict, 'enabled'), false, rootBlocked()),
      actionButton("Keep disabled", () => void resolveConflict(conflict, 'disabled'), false, rootBlocked()),
    );
    item.append(actions);
  }
  return item;
};

const renderConflicts = (): void => {
  conflictRoot.replaceChildren();
  if (!data) return;
  const rootConflicts: ConflictView[] = data.roots
    .filter((root) => Boolean(root.error))
    .map((root) => ({
      kind: 'read-error' as const,
      skillId: '',
      message: `Cannot read ${root.label}: ${root.error ?? ''} (${root.path})`,
      suggestion: 'Check that the directory exists and is readable, then rescan.',
      activePath: root.path || null,
      disabledPath: null,
      blocking: true,
    }));
  const all = [...rootConflicts, ...data.conflicts];
  const blocking = all.filter((conflict) => conflict.blocking);
  const warnings = all.filter((conflict) => !conflict.blocking);
  if (blocking.length === 0 && warnings.length === 0) return;

  const card = el('section', 'sk-conflicts');
  card.setAttribute('aria-label', "Conflict check");
  const head = el('div', 'sk-section-head');
  head.append(
    el('h2', 'sk-section-title', "Conflict check"),
    el('span', 'sk-section-count', `To resolve: ${blocking.length} · Warnings: ${warnings.length}`),
  );
  card.append(head);

  if (blocking.length > 0) {
    const list = el('ul', 'sk-conflict-list');
    for (const conflict of blocking) list.append(conflictItem(conflict));
    card.append(list);
  }
  if (warnings.length > 0) {
    const details = el('details', 'sk-warning-details');
    details.append(el('summary', '', `Warnings (${warnings.length})`));
    const list = el('ul', 'sk-conflict-list');
    for (const conflict of warnings) list.append(conflictItem(conflict));
    details.append(list);
    card.append(details);
  }
  conflictRoot.append(card);
};

const renderSources = (): void => {
  const open = sourcesRoot.open;
  sourcesRoot.replaceChildren();
  const snapshot = data;
  if (!snapshot) return;
  const available = snapshot.roots.filter((root) => root.exists).length;
  sourcesRoot.append(el('summary', '', `Detected skill sources: ${available}/${snapshot.roots.length} available`));
  const activeBySource = new Map<string, number>();
  for (const skill of snapshot.skills) {
    if (skill.activePaths.length > 0) activeBySource.set(skill.sourceId, (activeBySource.get(skill.sourceId) ?? 0) + 1);
  }
  const list = el('ul', 'sk-source-list');
  for (const root of snapshot.roots) {
    const item = el('li', 'sk-source-item');
    const head = el('div', 'sk-source-head');
    const status = root.error ? 'Error' : root.exists ? 'Available' : 'Not created';
    head.append(
      el('strong', '', root.label),
      badge(root.scope === 'project' ? 'Project' : 'Global', root.scope === 'project' ? 'info' : 'neutral'),
      badge(status, root.error ? 'error' : root.exists ? 'success' : 'neutral'),
    );
    const actions = el('div', 'sk-source-actions');
    const disable = actionButton('Disable all', () => requestSourceDisable(root.sourceId), false, (activeBySource.get(root.sourceId) ?? 0) === 0);
    actions.append(disable);
    if (root.path) {
      const open = actionButton('Open folder', () => {
        void (async () => {
          try {
            await skillsRequest('POST', '/sources/open', { path: root.path });
          } catch (error) {
            notice = { text: describeError(error), tone: 'error' };
            render();
          }
        })();
      }, false, !root.exists);
      actions.append(open);
    }
    head.append(actions);
    item.append(head, el('code', 'sk-source-path', root.path || 'No path'));
    if (root.error) item.append(el('p', 'sk-source-error', root.error));
    list.append(item);
  }
  sourcesRoot.append(list);
  sourcesRoot.open = open;
};

const renderNotice = (): void => {
  noticeRoot.replaceChildren();
  if (pendingBulk !== null) {
    const count = data
      ? data.skills.filter((skill) => (pendingBulk ? skill.disabledPaths.length : skill.activePaths.length) > 0).length
      : 0;
    const node = el('div', 'sk-notice', pendingBulk ? `Skills to enable: ${count}.` : `Skills to disable: ${count}.`);
    node.dataset.tone = 'warning';
    node.setAttribute('role', 'status');
    appendBulkPreview(node, data?.skills ?? [], () => pendingBulk === true);
    const actions = el('div', 'sk-notice-actions');
    actions.append(
      actionButton(pendingBulk ? "Confirm enable" : "Confirm disable", () => void applyBulk(), true),
      actionButton("Cancel", () => {
        pendingBulk = null;
        render();
      }),
    );
    node.append(actions);
    noticeRoot.append(node);
    return;
  }
  if (pendingSourceDisable !== null) {
    const sourceId = pendingSourceDisable;
    const root = data?.roots.find((item) => item.sourceId === sourceId);
    const affected = (data?.skills ?? []).filter((skill) => skill.sourceId === sourceId && skill.activePaths.length > 0);
    const node = el('div', 'sk-notice', `Disable all skills in ${root?.label ?? sourceId}? ${affected.length} skill(s) will be changed.`);
    node.dataset.tone = 'warning';
    node.setAttribute('role', 'status');
    appendBulkPreview(node, affected, () => false);
    const actions = el('div', 'sk-notice-actions');
    actions.append(
      actionButton('Confirm disable', () => void applySourceDisable(), true, affected.length === 0),
      actionButton('Cancel', () => {
        pendingSourceDisable = null;
        render();
      }),
    );
    node.append(actions);
    noticeRoot.append(node);
    return;
  }
  if (notice) {
    const node = el('div', 'sk-notice sk-notice-dismissible');
    node.dataset.tone = notice.tone;
    node.setAttribute('role', notice.tone === 'error' ? 'alert' : 'status');
    const body = el('div', 'sk-notice-body', notice.text);
    const close = el('button', 'sk-notice-close', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss notification');
    close.addEventListener('click', () => { notice = null; renderNotice(); });
    node.append(body, close);
    if (notice.actions?.length) {
      const actions = el('div', 'sk-notice-actions');
      for (const action of notice.actions) actions.append(actionButton(action.label, action.onClick, action.primary));
      node.append(actions);
    }
    noticeRoot.append(node);
    return;
  }
  if (loadError) {
    const node = el('div', 'sk-notice', loadError);
    node.dataset.tone = 'error';
    node.setAttribute('role', 'alert');
    noticeRoot.append(node);
    return;
  }
  if (loading && !data) {
    const node = el('div', 'sk-notice', "Reading skills…");
    node.dataset.tone = 'info';
    node.setAttribute('role', 'status');
    noticeRoot.append(node);
  }
};

const appendBulkPreview = (node: HTMLElement, skills: SkillView[], enable: (skill: SkillView) => boolean): void => {
  const details = el('details', 'sk-preview');
  details.open = true;
  details.append(el('summary', '', 'Files affected (current scan)'));
  const list = el('ul', 'sk-preview-list');
  for (const skill of skills) {
    const enabling = enable(skill);
    const paths = enabling ? skill.disabledPaths : skill.activePaths;
    for (const file of paths) {
      const item = el('li', '');
      item.append(el('strong', '', `${enabling ? 'Enable' : 'Disable'}: ${skill.key}`), el('code', 'sk-source-path', file));
      list.append(item);
    }
  }
  details.append(list);
  node.append(details);
};

const undoBulk = async (): Promise<void> => {
  if (busy) return;
  busy = 'undo';
  render();
  try {
    data = parseResponse(await skillsRequest('POST', '/skills/undo', {}));
    notice = { text: 'The last bulk operation was undone.', tone: 'success' };
  } catch (error) {
    notice = { text: describeError(error), tone: 'error' };
  } finally {
    busy = null;
    render();
  }
};

const renderSummary = (): void => {
  if (!data) {
    summary.textContent = loading ? "Reading skills…" : "Skills not read yet.";
    summarySecondary.textContent = "After disabling an entry document, OpenCode no longer discovers that skill.";
    return;
  }
  summary.textContent = `${data.summary.advertised} of ${data.summary.total} skills visible to the model · ~${data.summary.estimatedTokens.toLocaleString('en')} tokens per request`;
  const parts = [`${data.summary.disabled} disabled`];
  const projectCount = data.skills.filter((skill) => skill.scope === 'project').length;
  if (projectDirectory) parts.push(`${projectCount} from project`);
  if (data.summary.blockingConflicts > 0) parts.push(`${data.summary.blockingConflicts} blocking conflicts`);
  else parts.push("No conflicts");
  if (data.summary.warnings > 0) parts.push(`${data.summary.warnings} warnings`);
  if (data.roots.some((root) => root.error)) parts.push("A skill directory cannot be read");
  if (data.scannedAt > 0) {
    const scanned = new Date(data.scannedAt);
    if (!Number.isNaN(scanned.getTime())) {
      parts.push(`Scanned ${scanned.toLocaleTimeString('en', { hour: '2-digit', minute: '2-digit' })}`);
    }
  }
  summarySecondary.textContent = parts.join(' · ');
};

const skillAction = (skill: SkillView): HTMLElement => {
  const holder = el('div', 'sk-skill-action');
  const note = el('span', 'sk-action-note');
  const top = el('div', 'sk-action-top');
  const blocked = rootBlocked();

  if (skill.state === 'conflict') {
    note.textContent = blocked ? "Directory cannot be read" : "Resolve conflicts first";
    const button = el('button', 'sk-inline-button', "Resolve conflict");
    button.type = 'button';
    button.disabled = Boolean(busy) || blocked;
    button.addEventListener('click', () => {
      conflictRoot.scrollIntoView({ block: 'nearest' });
      conflictRoot.querySelector<HTMLButtonElement>('button')?.focus();
    });
    top.append(button);
    holder.append(note, top);
    return holder;
  }

  if (skill.state === 'mixed') {
    note.textContent = blocked ? "Directory cannot be read" : "Some entries disabled";
    const actions = el('div', 'sk-mini-actions');
    const on = el('button', 'sk-inline-button', "Enable all");
    on.type = 'button';
    on.disabled = Boolean(busy) || blocked;
    on.addEventListener('click', () => void toggleSkill(skill, true));
    const off = el('button', 'sk-inline-button', "Disable all");
    off.type = 'button';
    off.disabled = Boolean(busy) || blocked;
    off.addEventListener('click', () => void toggleSkill(skill, false));
    actions.append(on, off);
    holder.append(note, actions);
    return holder;
  }

  const checked = skill.state === 'enabled';
  const control = el('button', 'sk-switch');
  control.type = 'button';
  control.setAttribute('role', 'switch');
  control.setAttribute('aria-checked', checked ? 'true' : 'false');
  control.setAttribute('aria-label', `${checked ? "Disable" : "Enable"} ${skill.name}`);
  control.dataset.skillId = skill.key;
  control.disabled = Boolean(busy) || blocked;
  control.append(el('span', 'sk-thumb'));
  control.addEventListener('click', () => {
    if (control.disabled) return;
    void toggleSkill(skill, !checked);
  });

  note.textContent = blocked ? "Directory cannot be read" : checked ? "Enabled" : "Disabled";
  top.append(control);
  holder.append(note, top);
  return holder;
};

const renderSkill = (skill: SkillView): HTMLElement => {
  const row = el('article', 'sk-skill');
  row.dataset.state = skill.state;
  row.setAttribute('role', 'listitem');
  const main = el('div', 'sk-skill-main');
  const head = el('div', 'sk-skill-head');
  head.append(
    el('strong', 'sk-name', skill.name),
    badge(skill.scope === 'project' ? 'Project' : 'Global', skill.scope === 'project' ? 'info' : 'neutral'),
  );
  if (skill.state === 'enabled' && !skill.advertised) head.append(badge('Not advertised', 'warning'));
  if (isClaudeSynced(skill)) {
    const synced = badge('Claude sync', 'warning');
    synced.title = 'Claude restores this skill when it syncs your account. Skills Manager reapplies your choice when the panel opens or a session starts or ends a turn.';
    head.append(synced);
  }
  if (skill.duplicateResolution) {
    const status = skill.duplicateResolution.status;
    head.append(badge(status === 'highest-scanned' ? 'Highest scanned precedence' : status === 'shadowed' ? 'Shadowed in scanned sources' : 'Duplicate: uncertain', 'warning'));
  }
  const meta = el('div', 'sk-meta');
  if (skill.name !== skill.id) meta.append(el('code', 'sk-id', skill.id));
  if (skill.rootPath) {
    const source = el('span', 'sk-source', skill.sourceId === 'opencode-global' ? 'OpenCode' : skill.sourceId === 'opencode-project' ? 'Project OpenCode' : skill.sourceId.replace(/-/g, ' '));
    source.title = skill.rootPath;
    meta.append(source);
  }
  if (skill.estimatedTokens > 0) {
    meta.append(
      el('span', 'sk-token', `~${skill.estimatedTokens.toLocaleString('en')} tok`),
    );
  }
  const rawDescription = skill.description;
  const descriptionText = rawDescription || "No description; the model will not select it automatically.";
  const description = el('p', 'sk-desc', descriptionText);
  const expanded = expandedSkills.has(skill.key);
  if (expanded) description.classList.add('is-expanded');
  main.append(head, meta, description);
  if (rawDescription.length > 88 || rawDescription.includes('\n')) {
    const toggleDesc = el('button', 'sk-desc-toggle', expanded ? "Show less" : "Show more");
    toggleDesc.type = 'button';
    toggleDesc.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    toggleDesc.addEventListener('click', () => {
      const nextExpanded = !expandedSkills.has(skill.key);
      if (nextExpanded) expandedSkills.add(skill.key);
      else expandedSkills.delete(skill.key);
      description.classList.toggle('is-expanded', nextExpanded);
      toggleDesc.textContent = nextExpanded ? "Show less" : "Show more";
      toggleDesc.setAttribute('aria-expanded', nextExpanded ? 'true' : 'false');
    });
    main.append(toggleDesc);
  }
  const diagnostics = skill.conflicts.filter((conflict) => conflict.kind !== 'both');
  if (diagnostics.length > 0) {
    const list = el('ul', 'sk-diagnostics');
    for (const conflict of diagnostics) {
      const item = el('li', 'sk-diagnostic');
      item.append(el('p', 'sk-diagnostic-message', conflict.message));
      if (conflict.suggestion) item.append(el('p', 'sk-diagnostic-fix', `Fix: ${conflict.suggestion}`));
      const file = conflict.activePath ?? conflict.disabledPath;
      if (file) item.append(el('code', 'sk-diagnostic-file', file));
      list.append(item);
    }
    main.append(list);
  }
  row.append(main, skillAction(skill));
  return row;
};

const resetFilters = (): void => {
  queryRaw = '';
  stateFilter = 'all';
  sourceFilter = 'all';
  sortMode = 'default';
  hiddenFamilies.clear();
  searchField.update({ value: '', placeholder: "Search skills… (press /)" });
  syncSearchAria();
  stateSelect.update({ value: 'all', options: stateFilterOptions() });
  sourceSelect.update({ value: 'all', options: sourceFilterOptions() });
  sortSelect.update({ value: 'default', options: sortModeOptions() });
  saveFilters();
  render();
};

const renderList = (): void => {
  listRoot.replaceChildren();
  const snapshot = data;
  if (!snapshot) return;
  const skills = visibleSkills();
  if (skills.length === 0) {
    const hasFilter = queryRaw.trim().length > 0 || stateFilter !== 'all' || sourceFilter !== 'all' || hiddenFamilies.size > 0;
    const empty = el('div', 'sk-empty');
    empty.append(
      el(
        'h2',
        '',
        snapshot.skills.length === 0
          ? "No skills found"
          : "No matching skills",
      ),
      el(
        'p',
        '',
        snapshot.skills.length === 0
          ? `Check that a skill directory such as ${snapshot.roots[0]?.path ?? 'the skills directory'} exists, or rescan.`
          : "Try another search term or change the filters.",
      ),
    );
    if (snapshot.skills.length > 0 && hasFilter) {
      const actions = el('div', 'sk-empty-actions');
      actions.append(actionButton("Reset filters", resetFilters));
      empty.append(actions);
    }
    listRoot.append(empty);
    return;
  }
  const groups = new Map<SkillFamily, SkillView[]>();
  for (const skill of skills) {
    const family = skillFamily(skill);
    const group = groups.get(family);
    if (group) group.push(skill);
    else groups.set(family, [skill]);
  }
  if (groups.size < 2) {
    const list = el('div', 'sk-group-list');
    list.setAttribute('role', 'list');
    for (const skill of skills) list.append(renderSkill(skill));
    listRoot.append(list);
    return;
  }
  for (const family of SKILL_FAMILIES) {
    const members = groups.get(family);
    if (!members) continue;
    const group = el('details', 'sk-group');
    group.open = !collapsedFamilies.has(family);
    const head = el('summary', 'sk-group-head');
    const enabled = members.filter((skill) => skill.state === 'enabled').length;
    const tokens = members.reduce((sum, skill) => sum + skill.estimatedTokens, 0);
    head.append(
      el('span', 'sk-group-title', SKILL_FAMILY_LABELS[family]),
      el('span', 'sk-group-meta', `${enabled}/${members.length} on · ~${tokens.toLocaleString('en')} tok`),
    );
    group.addEventListener('toggle', () => {
      // Setting `open` on creation also queues a toggle event; save only real changes.
      if (group.open === !collapsedFamilies.has(family)) return;
      if (group.open) collapsedFamilies.delete(family);
      else collapsedFamilies.add(family);
      saveFilters();
    });
    const list = el('div', 'sk-group-list');
    list.setAttribute('role', 'list');
    for (const skill of members) list.append(renderSkill(skill));
    group.append(head, list);
    listRoot.append(group);
  }
};

const syncRailBadge = (): void => {
  const next = !data
    ? null
    : data.roots.some((root) => root.error)
      ? 1
      : data.summary.blockingConflicts > 0
        ? data.summary.blockingConflicts
        : null;
  if (next === lastBadgeCount) return;
  lastBadgeCount = next;
  void host.setBadge(next).catch(() => undefined);
};

const render = (): void => {
  app.setAttribute('aria-busy', loading ? 'true' : 'false');
  syncRailBadge();
  renderSummary();
  renderNotice();
  renderConflicts();
  renderSources();
  renderFamilyChips();
  renderList();
  refresh.update({ label: loading ? "Reading…" : "Rescan", loading, disabled: loading || Boolean(busy) });
  const blocked = rootBlocked();
  enableAll.update({ disabled: loading || Boolean(busy) || !data || blocked });
  disableAll.update({ disabled: loading || Boolean(busy) || !data || blocked });
};


const focusSkill = (id: string): void => {
  const target = Array.from(document.querySelectorAll<HTMLElement>('[data-skill-id]')).find(
    (node) => node.dataset.skillId === id,
  );
  target?.focus();
};

const loadSkills = async (showLoading = false, silent = false): Promise<void> => {
  const sequence = ++scanSequence;
  loading = true;
  if (!silent) loadError = null;
  if (showLoading) render();
  try {
    const response = parseResponse(await skillsRequest('GET', '/skills'));
    if (sequence !== scanSequence) return;
    data = response;
    loadError = null;
  } catch (error) {
    if (sequence === scanSequence && !silent) loadError = describeError(error);
  } finally {
    if (sequence === scanSequence) {
      loading = false;
      render();
    }
  }
};

const toggleSkill = async (skill: SkillView, enabled: boolean): Promise<void> => {
  if (busy) return;
  busy = `toggle:${skill.id}`;
  pendingBulk = null;
  notice = null;
  render();
  try {
    data = parseResponse(await skillsRequest('POST', '/skills/toggle', { id: skill.key, enabled }));
    notice = {
      text: enabled ? `Enabled ${skill.name}.` : `Disabled ${skill.name}; OpenCode will no longer discover it after the next scan.`,
      tone: 'success',
    };
    void host.toast({ kind: 'success', message: enabled ? `Enabled ${skill.name}` : `Disabled ${skill.name}` }).catch(() => undefined);
  } catch (error) {
    notice = { text: describeError(error), tone: 'error' };
    busy = null;
    render();
    void loadSkills(false, true);
    return;
  }
  busy = null;
  render();
  focusSkill(skill.id);
};

const resolveConflict = async (conflict: ConflictView, keep: 'enabled' | 'disabled'): Promise<void> => {
  if (busy) return;
  const entryPath = conflict.activePath ?? conflict.disabledPath;
  if (!entryPath) return;
  busy = `resolve:${entryPath}`;
  pendingBulk = null;
  notice = null;
  render();
  try {
    const raw = await skillsRequest('POST', '/skills/resolve', { path: entryPath, keep });
    const backupPath = raw && typeof raw === 'object' && typeof (raw as Record<string, unknown>).backupPath === 'string'
      ? (raw as Record<string, string>).backupPath
      : null;
    data = parseResponse(raw);
    notice = {
      text: keep === 'enabled'
        ? `Kept the enabled entry${backupPath ? `; the old disabled file was backed up to ${backupPath}` : ''}.`
        : `Kept the disabled entry${backupPath ? `; the old disabled file was backed up to ${backupPath}` : ''}.`,
      tone: 'success',
    };
    void host.toast({ kind: 'success', message: "Entry conflict resolved" }).catch(() => undefined);
  } catch (error) {
    notice = { text: describeError(error), tone: 'error' };
    busy = null;
    render();
    void loadSkills(false, true);
    return;
  }
  busy = null;
  render();
};

const requestBulk = (enabled: boolean): void => {
  if (!data || busy) return;
  pendingBulk = enabled;
  pendingSourceDisable = null;
  notice = null;
  render();
  noticeRoot.scrollIntoView({ block: 'nearest' });
  noticeRoot.querySelector<HTMLButtonElement>('button')?.focus();
};

const applyBulk = async (): Promise<void> => {
  if (pendingBulk === null || busy) return;
  const enabled = pendingBulk;
  pendingBulk = null;
  busy = 'bulk';
  notice = null;
  render();
  try {
    const expectedPaths = data?.skills.flatMap((skill) => enabled ? skill.disabledPaths : skill.activePaths) ?? [];
    const raw = await skillsRequest('POST', '/skills/bulk', { enabled, expectedPaths });
    const changed = raw && typeof raw === 'object' && Array.isArray((raw as Record<string, unknown>).changed)
      ? ((raw as Record<string, unknown>).changed as unknown[]).filter((item): item is string => typeof item === 'string')
      : [];
    data = parseResponse(raw);
    notice = {
      text: enabled ? `Skills enabled: ${changed.length}.` : `Skills disabled: ${changed.length}.`,
      tone: 'success',
      ...(raw && typeof raw === 'object' && (raw as Record<string, unknown>).undoAvailable
        ? { actions: [{ label: 'Undo last action', onClick: () => void undoBulk() }] }
        : {}),
    };
    void host.toast({ kind: 'success', message: enabled ? `Skills enabled: ${changed.length}.` : `Skills disabled: ${changed.length}.` }).catch(() => undefined);
  } catch (error) {
    notice = { text: describeError(error), tone: 'error' };
    busy = null;
    render();
    void loadSkills(false, true);
    return;
  }
  busy = null;
  render();
};

const requestSourceDisable = (sourceId: string): void => {
  if (!data || busy) return;
  pendingSourceDisable = sourceId;
  pendingBulk = null;
  notice = null;
  render();
  noticeRoot.scrollIntoView({ block: 'nearest' });
  noticeRoot.querySelector<HTMLButtonElement>('button')?.focus();
};

const applySourceDisable = async (): Promise<void> => {
  if (!data || busy || pendingSourceDisable === null) return;
  const sourceId = pendingSourceDisable;
  const affected = data.skills.filter((skill) => skill.sourceId === sourceId && skill.activePaths.length > 0);
  pendingSourceDisable = null;
  if (affected.length === 0) {
    render();
    return;
  }
  busy = 'bulk';
  notice = null;
  render();
  try {
    const expectedPaths = affected.flatMap((skill) => skill.activePaths);
    const raw = await skillsRequest('POST', '/skills/bulk', { enabled: false, sourceId, expectedPaths });
    data = parseResponse(raw);
    const changed = raw && typeof raw === 'object' && Array.isArray((raw as Record<string, unknown>).changed)
      ? ((raw as Record<string, unknown>).changed as unknown[]).filter((item): item is string => typeof item === 'string')
      : affected.map((skill) => skill.key);
    notice = {
      text: `Skills disabled in ${data.roots.find((root) => root.sourceId === sourceId)?.label ?? sourceId}: ${changed.length}.`,
      tone: 'success',
      ...(raw && typeof raw === 'object' && (raw as Record<string, unknown>).undoAvailable
        ? { actions: [{ label: 'Undo last action', onClick: () => void undoBulk() }] }
        : {}),
    };
  } catch (error) {
    notice = { text: describeError(error), tone: 'error' };
    busy = null;
    render();
    void loadSkills(false, true);
    return;
  }
  busy = null;
  render();
};

const updateDirectory = (directory: string | null): void => {
  const nextDirectory = typeof directory === 'string' && directory ? directory : null;
  if (initialized) {
    if (nextDirectory !== projectDirectory) {
      projectDirectory = nextDirectory;
      data = null;
      pendingBulk = null;
      pendingSourceDisable = null;
      void loadFilters(nextDirectory);
      void loadSkills(true);
    } else {
      render();
    }
    return;
  }
  initialized = true;
  projectDirectory = nextDirectory;
  void loadFilters(nextDirectory);
  void loadSkills(true);
};

host.onReady((context) => {
  applyHostReady(context, document.documentElement);
  document.documentElement.lang = 'en';
  document.title = "Skills Manager";
  updateDirectory(context.directory);
});

host.onDirectory((directory) => updateDirectory(directory));

document.title = "Skills Manager";
render();
