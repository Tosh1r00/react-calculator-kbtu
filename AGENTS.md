# Agent Instructions

## Project overview

React Calculator is a browser-based calculator built with React, TypeScript,
and Vite. The UI is under `src/components/`. Calculator state and arithmetic
are handled by `src/hooks/use-calculator.ts`. Tests are colocated with
components, with shared setup in `tests/setup.ts`.

## Setup and verification

Use pnpm with the committed lockfile. Record the Node.js and pnpm versions
when reporting verification results.

Approved project commands:

- `pnpm install --frozen-lockfile` — install locked dependencies.
- `pnpm dev` — start the local development server.
- `pnpm test` — run the Vitest suite.
- `pnpm lint` — run Biome checks.
- `pnpm type-check` — check TypeScript.
- `pnpm build` — build production assets.

If installation fails, report the exact error. If you run an available
local binary directly, record the exact command and its result.

## Coding and testing expectations

- Keep changes focused on the assigned task and follow the existing
  React and TypeScript conventions and Biome's kebab-case file naming rule.
- Match import casing to tracked filenames for Linux compatibility.
- Preserve existing calculator behavior unless the task explicitly changes it.
- Add or update a focused regression test for any behavior change.
- Run tests, lint, type checking, and build after changes. Report actual
  outcomes and identify any checks that could not be run.
- During read-only reviews, cite file paths and relevant lines or command
  output. Distinguish confirmed findings from unverified suggestions.

## Permissions and review

- Work on the assignment branch and preserve the baseline tag.
- Do not access, add, or disclose secrets or real personal data.
- Do not use destructive Git or shell commands, force-push, or rewrite history.
- Do not change dependency versions, the lockfile, or build-script
  permissions without human approval.
- Do not publish, deploy, or merge changes without human approval.
- Present the diff and verification results for human review before
  changes are accepted.