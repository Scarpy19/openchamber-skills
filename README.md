# Skills Manager for OpenChamber

Enable or disable OpenCode and Claude-compatible file skills from an OpenChamber panel. Disabling renames the entry file (`SKILL.md` → `SKILL.md.disabled`, `<id>.md` → `<id>.md.disabled`); enabling renames it back. Skill bodies are never rewritten and nothing is deleted.

[Install in OpenChamber](openchamber://extensions/install?url=https%3A%2F%2Fgithub.com%2FScarpy19%2Fopenchamber-skills)

## Credits

Based on [openchamber-skills](https://github.com/chenyuhao0628/openchamber-skills) by [@chenyuhao0628](https://github.com/chenyuhao0628), the original author. This fork is English-only, with more skill sources, per-project memory and cross-platform fixes. The original MIT license and copyright notice are kept in [`LICENSE`](LICENSE).

## Install

In OpenChamber, open **Settings → Extensions → Add extension → URL** and paste:

```text
https://github.com/Scarpy19/openchamber-skills
```

Requires OpenChamber **2.7.2+**. Approve the local service when asked: it renames skill files with your user's permissions and receives session start/turn events (without content). No model, account or network access is requested.

If the original extension is installed, remove it first (both use the `skills-manager` ID).

> Enable all skills before uninstalling. Removing the extension does not restore disabled files.

## Features

- Global and project skills, grouped by source (collapsible, with on/total and tokens per group), each with its scope and path.
- Search (`/` to focus), filter by state or scope, hide whole sources (OpenCode, Claude, Claude sync, Agents, configured) with chips, sort by tokens, name or attention. Filters are remembered per project.
- Enable or disable all, or disable a whole source, with a file preview and undo of the last bulk action.
- Conflict and diagnostics check with suggested fixes.
- Estimated skills visible to the model and token cost per request.

## Let the chat agent choose skills

Type `/skill-plan <what you are about to do>` in the chat. It attaches the full skill catalog (including disabled skills, with token estimates) and asks the agent to answer with a **SkillPlan** block. The block lists each proposed enable/disable with its reason and the token change; untick what you disagree with and press **Apply** (undoable). Pin a skill in the panel (**Pin** next to its source) so plans never disable it. Pins are per project.

Changes are saved like any other per-project choice and take effect in the **next** session: a running session keeps the skills it loaded.

## Per-project memory

Changes made with a project open are saved per project (`profiles.json` in the service's data folder). Only the skills you changed are stored. They are reapplied when the panel loads and on `session-created`, `turn-started` and `turn-finished`, so:

- Skills restored by an external tool, such as Claude's account sync in `~/.claude/skills/synced/` (marked **Claude sync**), are disabled again.
- A global skill can be on in one project and off in another. Files are shared, so concurrent sessions in different projects follow the project that last started a turn.
- Without an open project nothing is saved or reapplied.

## Scanned locations

| Path | Scope |
| --- | --- |
| `~/.config/opencode/skills` (or `$XDG_CONFIG_HOME/opencode/skills`) | Global |
| `~/.claude/skills`, `~/.agents/skills` | Global |
| `<project>/.opencode/skills`, `.claude/skills`, `.agents/skills` | Project, plus ancestors up to the Git root |
| Local `skills` paths in `opencode.json` / `opencode.jsonc` | Global or project |

Built-in skills, remote catalogs and MCP tools are not managed. Each entry has a qualified ID (`<source>:<id>`, e.g. `claude-global:pdf`) so global and project copies never clash.

## Conflicts

| Condition | Behavior |
| --- | --- |
| `SKILL.md` and `SKILL.md.disabled` side by side | Blocking; choose **Keep enabled** or **Keep disabled**. The other file is backed up as `.conflict-*`. |
| Unreadable skill directory | Blocking; writes are stopped. |
| Duplicate IDs, empty or malformed entries, missing description, manual-only skills | Warning with a suggested fix. |

## Limitations

- No file watcher: rescan after editing skills outside the panel.
- Skills already loaded in a session stay available until a new session starts.
- Undo covers only the last bulk action and is lost when the service restarts.
- Not yet verified on Windows (paths and tests are written to be portable).

## Development

Requires Node.js **22.6+** built with TypeScript type-stripping support (Node 24 recommended).

```sh
npm ci
npm run typecheck
npm test        # builds first
npm run preview # panel with synthetic data on 127.0.0.1
```

For a local install, run `npm run build` and choose **Add extension → Folder**. See the [OpenChamber SDK docs](https://docs.openchamber.dev/sdk/).
