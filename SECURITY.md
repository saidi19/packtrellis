# Security policy

## Report a problem privately

[Report a vulnerability to the maintainers](https://github.com/saidi19/packtrellis/security/advisories/new) through GitHub. Keep security reports out of public issues, pull requests and CI logs.

Include the affected version or commit, the surface (CLI, GitHub Action or browser playground), the expected and observed behavior, and the impact. Use a small synthetic example. Remove tokens, internal names, private registry URLs, local paths and customer data. Never attach a private archive.

## Supported versions

The current beta line is 0.1.0-beta. Fixes target the newest beta and the default branch. Check [releases](https://github.com/saidi19/packtrellis/releases) before filing a report.

## Safe use

- Use trusted tarballs. A package can contain misleading metadata or consume significant resources. The CLI and Action are not isolation environments.
- CLI and Action checks run offline unless you allow public npm names. Allow the real public target of an alias. Keep private names off the allowlist.
- The playground reads local archives in a browser worker. Downloaded reports can include package names and dependency ranges. Review them before sharing.
- For CI, use a read-only token, pin the Action to a reviewed commit and treat package names and output as data. Never run output as shell commands.
- A ready result covers required direct dependency checks only. Test installation and runtime behavior separately.
