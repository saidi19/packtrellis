# Contributing to PackTrellis

Use a public issue for a reproducible bug or a release workflow that PackTrellis cannot handle. For a possible vulnerability, follow the [security policy](SECURITY.md) instead.

## Run the project

Use Node.js 22 or 24 and npm. From the repository root, run

```sh
npm ci --ignore-scripts
npm run build
npm run build:site
npm test
```

To preview the playground, serve the generated directory with `python3 -m http.server 8096 --bind 127.0.0.1 --directory _site` and open http://127.0.0.1:8096/. Keep generated site files out of commits.

## Make a change

1. Create a branch from main. Keep changes focused on one behavior.
2. Reproduce the problem with a small synthetic example. Use dummy names and versions instead of real private packages. Keep tests offline and avoid time-dependent expectations.
3. For dependency resolution, edit `check.mjs` and add a case in `check.test.mjs` or `features.test.mjs`. For browser behavior, use `site/site.test.mjs`. For CLI or Action output, test the exit status and the output used by callers.
4. Rebuild after source or dependency changes. Commit any changed files in `dist/` with the source. Do not edit the bundles by hand. Keep `package-lock.json` in sync.
5. Describe what changed, how you verified it and any remaining limits. Update the README or docs for user-visible changes.

## Review checks

CI runs tests and checks the packed CLI on Linux, macOS and Windows with Node 22 and 24. The bundled GitHub Action runs on its own Node 24 runtime. CI also checks the publication order of two local packages and verifies that a leaked workspace reference fails.

Never include credentials, internal registry addresses, customer files or unpublished archives in an issue, test, log or pull request.
