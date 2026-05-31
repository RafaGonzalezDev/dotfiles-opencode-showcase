# CLI flow

The CLI is an interactive terminal application built with TypeScript, React, and Ink. It guides a user through runtime checks, profile selection, backup, install, verification, and restore flows.

## Main phases

```txt
welcome
system-check
opencode-check
opencode-update/opencode-install
framework-selection
config-detection
install-confirmation
backup
installation
verification
summary
```

Additional screens handle blocked prerequisites, manual install guidance, detailed differences, and recent backup restoration.

## Runtime checks

The setup flow checks:

- operating system;
- Node.js;
- npm;
- Git;
- Homebrew availability where relevant;
- current shell;
- OpenCode runtime installation and active binary path.

Node.js, npm, and Git are treated as blocking prerequisites.

## Runtime install and update

When OpenCode is missing or outdated, the CLI can guide installation or update through supported package managers. If a command succeeds but the active shell still points to a different binary, the CLI reports a recoverable PATH warning instead of claiming a clean install.

## Profile selection

Profiles are discovered from `frameworks/` by validating the managed profile contract. The selection screen groups the minimal `vanilla` profile separately from richer team profiles.

## Difference detection

Before installation, the CLI compares the selected profile against the current managed config. Users can inspect which managed entries are new, identical, or different.

## Backup and restore

The CLI can list recent backups and restore either v2 manifest snapshots or legacy v1 snapshots. Restore uses the same staging and rollback pattern as installation.

## Validation commands

For local development:

```bash
npm run build
npm test
npm run check
```

The tests use temporary directories under `/tmp` and do not require real OpenCode credentials or private configuration.
