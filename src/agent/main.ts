// One entry for the hidden `/skill-plan` command frame and the `SkillPlan` chat block.
import { connectHost, type GuestBlockCall } from '@openchamber/sdk';
import { applyHostReady, mountButton } from '@openchamber/sdk/ui';
import { changedKeys, describeError, loadPins, parseResponse, projectKey, request } from '../shared/api.ts';
import { buildCatalog, resolvePlan, type Plan } from '../shared/plan.ts';
import type { SkillsResponse } from '../shared/types.ts';
import css from './style.css';
import native from '../../ui/native.css';

const host = connectHost({ requestTimeoutMs: 30_000 });
let directory: string | null = null;
const ready = new Promise<void>((resolve) => {
  host.onReady((context) => {
    applyHostReady(context, document.documentElement);
    directory = context.directory ?? null;
    resolve();
  });
});

const scan = async (): Promise<SkillsResponse> =>
  parseResponse(await request(host, 'GET', '/skills', undefined, directory ? { directory } : undefined));

host.onResolve(async ({ command, args }) => {
  if (command !== 'skill-plan') return null;
  await ready;
  const [data, pins] = await Promise.all([scan(), loadPins(host, directory)]);
  return {
    providerId: 'skills-manager',
    id: `catalog-${data.scannedAt || Date.now()}`,
    title: `Skill catalog · ${data.skills.length} skills`,
    url: '',
    text: buildCatalog(data.skills, pins, args),
  };
});

// ---- SkillPlan block ----

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text?: string): HTMLElementTagNameMap[K] => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const root = document.querySelector<HTMLElement>('#root');
const fit = (): void => void host.setHeight(Math.ceil(document.documentElement.scrollHeight)).catch(() => undefined);

const appliedKey = (call: GuestBlockCall): string =>
  projectKey('plan', `${directory ?? ''}\n${call.args.enable ?? ''}\n${call.args.disable ?? ''}`);

let rendered = false;
const renderPlan = async (call: GuestBlockCall): Promise<void> => {
  // onBlock replays; the plan is drawn once per frame.
  if (!root || rendered) return;
  rendered = true;
  await ready;
  const style = document.createElement('style');
  style.textContent = native + css;
  document.head.append(style);
  const box = el('section', 'sp');
  root.replaceChildren(box);
  box.append(el('p', 'sp-muted', 'Reading skills…'));
  fit();

  let plan: Plan;
  let data: SkillsResponse;
  try {
    const [scanned, pins] = await Promise.all([scan(), loadPins(host, directory)]);
    data = scanned;
    plan = resolvePlan(data.skills, call.args.enable ?? '', call.args.disable ?? '', pins);
  } catch (error) {
    box.replaceChildren(el('p', 'sp-error', describeError(error)));
    fit();
    return;
  }

  const applied = await host.storage.get(appliedKey(call)).catch(() => undefined);
  box.replaceChildren();
  const head = el('div', 'sp-head');
  head.append(el('strong', '', 'Skill plan'));
  const total = el('span', 'sp-total');
  head.append(total);
  box.append(head);
  if (call.args.why?.trim()) box.append(el('p', 'sp-muted', call.args.why.trim()));

  const chosen = new Set(plan.changes.map((change) => change.skill.key));
  const list = el('ul', 'sp-list');
  const updateTotal = (): void => {
    const delta = plan.changes.reduce(
      (sum, change) => sum + (chosen.has(change.skill.key) ? (change.enable ? change.tokens : -change.tokens) : 0), 0);
    total.textContent = `${delta <= 0 ? '−' : '+'}${Math.abs(delta).toLocaleString('en')} tok per request`;
    total.dataset.tone = delta <= 0 ? 'success' : 'warning';
  };
  for (const change of plan.changes) {
    const item = el('li', 'sp-item');
    const label = el('label', 'sp-label');
    const check = el('input');
    check.type = 'checkbox';
    check.checked = true;
    check.disabled = Boolean(applied);
    check.addEventListener('change', () => {
      if (check.checked) chosen.add(change.skill.key);
      else chosen.delete(change.skill.key);
      updateTotal();
      sync();
    });
    const text = el('span', 'sp-text');
    text.append(
      el('span', `sp-action`, change.enable ? 'Enable' : 'Disable'),
      el('span', 'sp-name', change.skill.name),
      el('span', 'sp-tok', `${change.enable ? '+' : '−'}${change.tokens} tok`),
    );
    if (change.reason) text.append(el('span', 'sp-reason', change.reason));
    text.title = change.skill.key;
    label.append(check, text);
    item.dataset.action = change.enable ? 'enable' : 'disable';
    item.append(label);
    list.append(item);
  }
  if (plan.changes.length) box.append(list);
  else box.append(el('p', 'sp-muted', 'Nothing to change: the skills are already as proposed.'));

  if (plan.skipped.length) {
    const details = el('details', 'sp-skipped');
    details.append(el('summary', '', `Skipped ${plan.skipped.length}`));
    const skippedList = el('ul', '');
    for (const skip of plan.skipped) skippedList.append(el('li', '', `${skip.ref}: ${skip.why}`));
    details.append(skippedList);
    details.addEventListener('toggle', fit);
    box.append(details);
  }

  const footer = el('div', 'sp-footer');
  const status = el('span', 'sp-muted');
  const actions = el('div', 'sp-actions');
  footer.append(status, actions);
  box.append(footer);
  let busy = false;
  let undoable = false;
  let done = typeof applied === 'string' ? applied : null;

  const apply = async (): Promise<void> => {
    const picked = plan.changes.filter((change) => chosen.has(change.skill.key));
    if (busy || done || !picked.length) return;
    busy = true;
    status.className = 'sp-muted';
    sync();
    try {
      const enable = picked.filter((change) => change.enable);
      const disable = picked.filter((change) => !change.enable);
      const raw = await request(host, 'POST', '/skills/batch', {
        directory: directory ?? undefined,
        enable: enable.map((change) => change.skill.key),
        disable: disable.map((change) => change.skill.key),
        expectedPaths: [...enable.flatMap((change) => change.skill.disabledPaths), ...disable.flatMap((change) => change.skill.activePaths)],
      });
      data = parseResponse(raw);
      done = `Applied ${(changedKeys(raw) ?? []).length} change(s). They take effect in the next session.`;
      void host.storage.set(appliedKey(call), done).catch(() => undefined);
      undoable = Boolean((raw as Record<string, unknown>).undoAvailable);
    } catch (error) {
      status.textContent = describeError(error);
      status.className = 'sp-error';
    } finally {
      busy = false;
      sync();
    }
  };

  const undo = async (): Promise<void> => {
    if (busy) return;
    busy = true;
    status.className = 'sp-muted';
    sync();
    try {
      await request(host, 'POST', '/skills/undo', { directory: directory ?? undefined });
      done = null;
      undoable = false;
      void host.storage.delete(appliedKey(call)).catch(() => undefined);
      for (const input of list.querySelectorAll('input')) input.disabled = false;
    } catch (error) {
      status.textContent = describeError(error);
      status.className = 'sp-error';
    } finally {
      busy = false;
      sync();
    }
  };

  const applyButton = mountButton(actions, { label: 'Apply', size: 'sm', onClick: () => void apply() });
  const undoButton = mountButton(actions, { label: 'Undo', variant: 'outline', size: 'sm', onClick: () => void undo() });

  function sync(): void {
    if (done) {
      status.textContent = done;
      status.className = 'sp-muted';
      for (const input of list.querySelectorAll('input')) input.disabled = true;
    } else if (status.className !== 'sp-error') {
      status.textContent = `${chosen.size} of ${plan.changes.length} selected`;
    }
    applyButton.update({ disabled: busy || Boolean(done) || chosen.size === 0, loading: busy && !done });
    undoButton.update({ disabled: busy || !undoable });
    const undoRoot = actions.lastElementChild as HTMLElement | null;
    if (undoRoot) undoRoot.hidden = !undoable;
    fit();
  }

  updateTotal();
  sync();
};

host.onBlock((call) => {
  if (call.name === 'SkillPlan') void renderPlan(call);
});
