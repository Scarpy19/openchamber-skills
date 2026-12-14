import { HostRequestError, type connectHost } from '@openchamber/sdk';
import type { ConflictKind, ConflictView, RootView, SkillState, SkillView, SkillsResponse, Summary } from '../shared/types.ts';

export type Host = ReturnType<typeof connectHost>;

export class ServiceError extends Error {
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

export const parseResponse = (value: unknown): SkillsResponse => {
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

export const request = async (host: Host, method: 'GET' | 'POST', path: string, body?: unknown, query?: Record<string, string>): Promise<unknown> => {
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

export const describeError = (error: unknown): string => {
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

export const changedKeys = (raw: unknown): string[] | null => {
  const changed = raw && typeof raw === 'object' ? (raw as Record<string, unknown>).changed : undefined;
  return Array.isArray(changed) ? changed.filter((item): item is string => typeof item === 'string') : null;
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

/** Extension storage key scoped to one project (or `none` without one). */
export const projectKey = (prefix: string, directory: string | null): string =>
  `${prefix}:${directory ? hashText(directory) : 'none'}`;

/** Skills the user pinned in this project; agents' plans never disable them. */
export const loadPins = async (host: Host, directory: string | null): Promise<Set<string>> => {
  try {
    const raw = await host.storage.get(projectKey('pins', directory));
    return new Set(Array.isArray(raw) ? raw.filter((item): item is string => typeof item === 'string') : []);
  } catch {
    return new Set();
  }
};

export const savePins = (host: Host, directory: string | null, pins: ReadonlySet<string>): Promise<void> =>
  host.storage.set(projectKey('pins', directory), [...pins]);
