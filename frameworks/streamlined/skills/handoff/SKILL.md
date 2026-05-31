---
name: handoff
description: Compact the current conversation into a handoff document for another agent to pick up. Use when the user asks to preserve session context, transfer work to a fresh agent, or prepare a continuation summary.
argument-hint: "What will the next session be used for?"
---

# Handoff

Write a handoff document summarizing the current conversation so a fresh agent can continue the work. Save the document as `handoff.md` in the agent's active working directory for the current workspace, not the operating system's temporary directory. If a `handoff.md` file already exists, overwrite it.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the document accordingly.

## Requirements

- The file must be named exactly `handoff.md`.
- Include only information needed by the next agent to continue effectively.
- Include a `suggested skills` section that recommends skills the next agent should invoke.
- Do not duplicate content already captured in other artifacts such as PRDs, plans, ADRs, issues, commits, or diffs. Reference those artifacts by path or URL instead.
- Redact sensitive information, including API keys, passwords, tokens, credentials, secrets, and personally identifiable information.
- Prefer concise bullet points and clear paths/URLs over narrative detail.
- State uncertainty explicitly and include quick verification steps when useful.

## Suggested Structure

```markdown
# Handoff

## Next session focus

## Current status

## Key context

## Artifacts to reference

## Suggested skills

## Open questions

## Verification steps
```
