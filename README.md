<p align="center">
  <img src="assets/packtrellis.png" alt="PackTrellis" width="128" />
</p>
<h1 align="center">PackTrellis</h1>
<p align="center"><strong>Find out which npm packages to publish first.</strong></p>
<p align="center">
  <a href="https://github.com/saidi19/packtrellis/actions/workflows/test.yml"><img src="https://github.com/saidi19/packtrellis/actions/workflows/test.yml/badge.svg?branch=main" alt="CI"></a>
  <a href="https://github.com/saidi19/packtrellis/releases/tag/v0.1.0-beta.1"><img src="https://img.shields.io/badge/beta-v0.1.0--beta.1-635bff" alt="Public beta"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-20bf99" alt="MIT license"></a>
</p>

Your app depends on a library in the same workspace. Local tests pass, but the packed app still points to `workspace:*`, or the library version it needs hasn't reached npm yet.

PackTrellis reads the actual `.tgz` files you plan to ship. It checks direct dependencies, follows npm aliases and groups packages into publication stages. It works offline by default and never publishes anything.

[Playground](https://saidi19.github.io/packtrellis/#playground) · [Docs](https://saidi19.github.io/packtrellis/docs.html) · [npm](https://www.npmjs.com/package/packtrellis) · [GitHub Marketplace](https://github.com/marketplace/actions/packtrellis)

Release guides · [Workspace references in tarballs](https://saidi19.github.io/packtrellis/workspace-protocol.html) · [Publish order and cycles](https://saidi19.github.io/packtrellis/publish-order.html) · [Version mismatches](https://saidi19.github.io/packtrellis/version-mismatch.html)

## Quick start

Use Node.js 22 or newer. Install the beta from npm, or try the [browser playground](https://saidi19.github.io/packtrellis/#playground) without uploading your files.

```sh
npm install -g packtrellis@beta
packtrellis --help
```

A standalone [GitHub release archive](https://github.com/saidi19/packtrellis/releases/download/v0.1.0-beta.1/packtrellis-0.1.0-beta.1.tgz) is also available.

Try a small release in an empty directory with a POSIX shell. Here `app` uses the name `local` for `lib`.

```sh
mkdir lib app
echo '{"name":"lib","version":"1.0.0"}' > lib/package.json
echo '{"name":"app","version":"1.0.0","dependencies":{"local":"npm:lib@^1"}}' > app/package.json
npm pack ./lib ./app --ignore-scripts
packtrellis --strict app-1.0.0.tgz lib-1.0.0.tgz
```

```text
READY lib → app
app-1.0.0.tgz local npm:lib@^1 batch
```

Publish `lib` first. Once it is visible in the registry, publish `app`. Packages in the same stage can be released together as far as the checked dependencies are concerned. Use `--json` for the individual checks, cycles, order and stages.

## GitHub Action

Run this step after packing your archives. Paths are relative to the workspace. Supply one path per line without globs.

```yaml
- name: Plan the release
  id: plan
  uses: saidi19/packtrellis@v0.1.0-beta.1
  with:
    files: |
      app-1.0.0.tgz
      lib-1.0.0.tgz
    strict: 'true'
```

The Action runs on Node 24. No npm login, dependency install or write permission is required. Outputs are `status`, `rounds`, and JSON-encoded `order` and `stages`. A cycle produces a null order. Only act on the plan when the status is `ready`.

## Registry checks

For a dependency that should already be public, allow its real registry name. Omit that dependency's tarball from the batch to check whether npm has it.

```sh
packtrellis --strict --allow @example/core --retries 3 --delay 10 app.tgz
```

Replace `@example/core` with your public dependency. An alias such as `npm:@example/core@^2` resolves to `@example/core`. Granting access to the local alias alone does not send the target name.

| CLI | Action input | Default | Behavior |
| --- | --- | --- | --- |
| Repeat `--allow NAME` | `allow` | Empty | Query only listed names on the public npm registry, one per line in YAML |
| `--retries N` | `retries` | 0 | Up to 10 extra rounds for unresolved allowed targets |
| `--delay SECONDS` | `delay` | 10 | Wait 0–300 seconds between rounds |
| `--strict` | `strict` | CLI off, Action on | Fail when a check needs review |
| `--at ISO_DATE` | CLI only | Now | Check recorded publication times at a fixed cutoff. Incompatible with retries |

Never allow private names. Registry requests reveal allowed target names to npm. Historical checks only see versions still listed by the registry.

## Reading the result

| Status | Exit code | What to do |
| --- | --- | --- |
| `ready` | 0 | Follow the suggested stages and verify each publication |
| `review` | 0 or 2 in strict mode | Inspect unchecked targets, missing versions, unsupported specs or cycles |
| `blocked` | 1 | Replace unresolved workspace references in the final package and repack |

Invalid inputs exit with code 2. Failed registry lookups leave required checks unresolved.

## Limits

Use trusted archives only. PackTrellis reads a single root folder's package.json without executing package scripts. It checks required direct dependencies. It skips bundled, development, peer and optional dependencies for blocking decisions. Aliases need explicit semver versions or ranges. Tags and other unsupported specs need review.

A ready plan does not guarantee installation, linking or runtime compatibility. Keep a clean consumer install and smoke test in your release process.

## Development

```sh
npm ci --ignore-scripts
npm run build
npm run build:site
npm test
```

Commit the rebuilt `dist/` files with source changes. CI checks the bundles, installs the packed CLI and exercises the Action with local packages.

[MIT license](LICENSE) · [Bundled dependency notices](dist/NOTICE.txt)

## Contributing and security

See the [contribution guide](CONTRIBUTING.md) for local setup, tests and pull requests.
Use [issue forms](https://github.com/saidi19/packtrellis/issues/new/choose) for bugs or feature requests.
For vulnerabilities, follow the [private reporting instructions](SECURITY.md).
