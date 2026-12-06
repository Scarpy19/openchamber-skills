import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { scanSkills, setSkillEnabled } from '../src/core/skills.ts';
import { SkillProfiles } from '../src/core/profiles.ts';

const exists = async (file: string): Promise<boolean> => stat(file).then(() => true, () => false);

test('profiles reapply remembered choices per project and survive a restart', async (t) => {
  const home = await mkdtemp(path.join(os.tmpdir(), 'skills-profiles-'));
  const previousXdg = process.env.XDG_CONFIG_HOME;
  process.env.XDG_CONFIG_HOME = path.join(home, '.config');
  t.after(async () => {
    if (previousXdg === undefined) delete process.env.XDG_CONFIG_HOME;
    else process.env.XDG_CONFIG_HOME = previousXdg;
    await rm(home, { recursive: true, force: true });
  });
  const entry = path.join(home, '.config/opencode/skills/alpha/SKILL.md');
  await mkdir(path.dirname(entry), { recursive: true });
  await writeFile(entry, '---\nname: alpha\ndescription: Alpha\n---\n');
  const projectA = path.join(home, 'a');
  const projectB = path.join(home, 'b');
  await mkdir(projectA);
  await mkdir(projectB);
  const dataDir = path.join(home, 'data');
  await mkdir(dataDir);

  const profiles = new SkillProfiles(dataDir);
  const inA = { home, projectDirectory: projectA };
  const inB = { home, projectDirectory: projectB };

  // Project A disables alpha; project B keeps it enabled.
  await profiles.remember(await setSkillEnabled(inA, 'opencode-global:alpha', false), ['opencode-global:alpha']);
  await profiles.remember(await setSkillEnabled(inB, 'opencode-global:alpha', true), ['opencode-global:alpha']);

  // An external sync restores the entry; a fresh service process reapplies A's choice.
  const restarted = new SkillProfiles(dataDir);
  assert.equal(await restarted.apply(inB), null);
  assert.equal(await exists(entry), true);
  const applied = await restarted.apply(inA);
  assert.equal(applied?.skills[0]?.state, 'disabled');
  assert.equal(await exists(`${entry}.disabled`), true);

  // Switching to B brings it back.
  await restarted.apply(inB);
  assert.equal(await exists(entry), true);

  // Unremembered projects and skills are left alone.
  await rename(entry, `${entry}.disabled`);
  assert.equal(await restarted.apply({ home, projectDirectory: null }), null);
  assert.equal((await scanSkills({ home, projectDirectory: null })).skills[0]?.state, 'disabled');
});
