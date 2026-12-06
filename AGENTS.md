# Agent guide: updating this project

OpenChamber extension (Skills Manager). Source in `src/`, built bundles in `panel/main.js` and `service/main.js`. **The bundles are committed**: OpenChamber installs straight from the repo, so a change that is not rebuilt does not ship.

## Update checklist

1. **Change the code** in `src/` (never edit `panel/main.js` or `service/main.js` by hand).
   - `src/core/`: scanning, renames, per-project profiles. `src/service/main.ts`: HTTP routes and session events. `src/panel/`: UI.
   - New manifest keys (`package.json` → `openchamber.contributes`) may need a higher `engines.openchamber` floor; check `node_modules/@openchamber/sdk/GUEST_SERVICES.md` and `API.md`.
2. **Add or update tests** in `tests/` for behavior changes.
3. **Verify** (all must pass):
   ```sh
   npm ci                # if node_modules is missing
   npm run typecheck
   npm test              # also runs the build
   ```
   `npm test` needs Node with TypeScript type stripping. If it fails with `ERR_NO_TYPESCRIPT`, use the local Node 24:
   `PATH=~/.local/share/node24/bin:$PATH npm test`
4. **Rebuild** if you have not run the tests: `npm run build`. Commit the updated `panel/main.js` and `service/main.js`.
5. **Update `README.md`** when user-visible behavior, permissions or install steps change. Keep it short and keep the credit to the original author (@chenyuhao0628) and the `LICENSE`.
6. **Bump the version** (semver) in `package.json` and `package-lock.json`:
   ```sh
   npm version patch --no-git-tag-version   # fixes
   npm version minor --no-git-tag-version   # new features or new permissions
   npm version major --no-git-tag-version   # breaking changes
   ```
7. **Commit and push** to `main` on `github.com/Scarpy19/openchamber-skills` as `Scarpy19`. Git has no global identity on this machine; pass it per command:
   ```sh
   git -c user.name=Scarpy19 -c user.email=63962989+Scarpy19@users.noreply.github.com commit -m "..."
   git push origin main
   ```
   Do not create tags unless asked.

## Rules

- The panel is English-only; plain strings, no i18n wrapper.
- Never delete user files; skills are toggled only by renaming entry files.
- Keep the service loopback-only with Bearer checks.
