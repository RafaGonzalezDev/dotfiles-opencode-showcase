# Safety model

The installer is designed around a narrow managed boundary: it updates only known OpenCode configuration entries and leaves unrelated files untouched.

## Managed entries

The CLI manages these entries inside the user's OpenCode config directory:

```txt
AGENTS.md
agents/
skills/
themes/
opencode.json
tui.json
```

Any other local files are outside the managed boundary.

## Preflight inspection

Before installing a profile, the CLI collects a manifest of the source profile and the current managed config. Each file record includes:

- normalized relative path;
- SHA-256 hash;
- file mode.

This allows the installer to detect missing, changed, or unexpected managed entries.

## Symlink rejection

Symbolic links are rejected in both profile assets and existing managed config entries. This prevents a profile from copying content outside the intended directory tree and avoids backing up or restoring unexpected external files.

## Backups

When replacing an existing managed config, the CLI can create a backup snapshot first. New backups include a v2 manifest with top-level entries and per-file records. Legacy v1 snapshots remain restorable for compatibility.

## Transactional install

The install flow avoids direct in-place replacement:

1. Prepare a temporary transaction directory.
2. Copy the selected profile into a staging area.
3. Compare the staged manifest with the source profile manifest.
4. Move existing managed entries into rollback storage.
5. Move staged entries into the OpenCode config directory.
6. Verify the final installed tree.
7. Restore rollback entries automatically if a blocking failure occurs.

## Verification

After installation, the CLI compares the selected profile manifest with the installed managed tree. Differences in file presence, content hash, or mode are reported as verification errors.

## Public showcase exclusions

This repository intentionally excludes:

- credentials, tokens, and auth files;
- private prompt/session history;
- local shell state;
- generated build output;
- organization-specific integrations;
- client-specific examples.

The included profiles are generic examples intended to demonstrate a safe pattern for managing agentic development environments.
