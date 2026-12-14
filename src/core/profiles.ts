import fs from 'node:fs/promises';
import path from 'node:path';
import { batchSetEnabled, scanSkills } from './skills.ts';
import type { ScanConfig } from './sources.ts';
import type { SkillsResponse } from '../shared/types.ts';

/** Per project directory: qualified skill key -> wanted enabled state. Only keys the user changed are stored; no project, no memory. */
type Store = Record<string, Record<string, boolean>>;


/**
 * Remembers what the user enabled or disabled in each project and reapplies it, because
 * external tools (e.g. Claude's account skill sync) restore entry files behind our back.
 */
export class SkillProfiles {
  private readonly file: string | null;
  private store: Store | null = null;

  constructor(dataDir: string | undefined) {
    this.file = dataDir && path.isAbsolute(dataDir) ? path.join(dataDir, 'profiles.json') : null;
  }

  private async load(): Promise<Store> {
    if (this.store) return this.store;
    let parsed: unknown = {};
    if (this.file) {
      try {
        parsed = JSON.parse(await fs.readFile(this.file, 'utf8'));
      } catch {
        parsed = {};
      }
    }
    const store: Store = {};
    if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
      for (const [project, entries] of Object.entries(parsed)) {
        if (!entries || typeof entries !== 'object') continue;
        const clean: Record<string, boolean> = {};
        for (const [key, value] of Object.entries(entries)) if (typeof value === 'boolean') clean[key] = value;
        store[project] = clean;
      }
    }
    this.store = store;
    return store;
  }

  private async save(): Promise<void> {
    if (!this.file || !this.store) return;
    const tmp = `${this.file}.${process.pid}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(this.store), { mode: 0o600 });
    await fs.rename(tmp, this.file);
  }

  /** Records the current state of `keys` (or of every key already remembered when omitted). */
  async remember(scan: SkillsResponse, keys?: Iterable<string>): Promise<void> {
    if (!scan.projectDirectory) return; // No project: nothing is remembered.
    const store = await this.load();
    const profile = store[scan.projectDirectory] ?? {};
    let changed = false;
    for (const key of keys ?? Object.keys(profile)) {
      const skill = scan.skills.find((item) => item.key === key);
      if (!skill || (skill.state !== 'enabled' && skill.state !== 'disabled')) continue;
      const enabled = skill.state === 'enabled';
      if (profile[key] !== enabled) {
        profile[key] = enabled;
        changed = true;
      }
    }
    if (!changed) return;
    store[scan.projectDirectory] = profile;
    await this.save();
  }

  /** Brings the files back to the remembered state; returns the fresh scan when anything moved. `scanned` must be current. */
  async apply(config: ScanConfig, scanned?: SkillsResponse): Promise<SkillsResponse | null> {
    if (!config.projectDirectory) return null;
    const profile = (await this.load())[config.projectDirectory];
    if (!profile || Object.keys(profile).length === 0) return null;
    const scan = scanned ?? await scanSkills(config);
    if (scan.roots.some((root) => root.error)) return null;
    const enable: string[] = [];
    const disable: string[] = [];
    for (const skill of scan.skills) {
      const wanted = profile[skill.key];
      if (wanted === undefined || skill.conflicts.some((conflict) => conflict.kind === 'both')) continue;
      if (wanted && skill.disabledPaths.length > 0) enable.push(skill.key);
      else if (!wanted && skill.activePaths.length > 0) disable.push(skill.key);
    }
    if (enable.length + disable.length === 0) return null;
    return batchSetEnabled(config, enable.slice(0, 100), disable.slice(0, 100), scan);
  }
}
