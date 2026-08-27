---
name: create-pr-description
description: Create or revise GitHub pull request descriptions from the actual change, explaining its purpose, impact, and validation. Use when drafting a PR body; do not use for commit messages or release notes.
---

# Create PR Description

Write a clear, reviewable PR description from the repository's diff, tests, and project guidance. Help reviewers understand why the change exists, what behavior or structure changes, what remains compatible, and how the change was validated.

## Writing Method

Start by identifying the PR's dominant story:

- For a new capability, explain the outcome, intended users, and important boundaries.
- For a bug fix, explain the previous limitation, its observable failure, and the corrected behavior.
- For a refactor, explain the responsibility or maintainability goal and distinguish structural changes from behavioral changes.
- For documentation, tooling, or dependency work, explain the workflow or maintenance impact.

Then organize the description around reviewer questions:

1. **What changed?** State the result and motivation in a concise summary.
2. **Why was it necessary?** Add background or the prior problem when it affects review decisions.
3. **What should be verified?** Describe behavior, boundaries, compatibility, migration, or tradeoffs that matter for this change.
4. **How is it implemented?** Group material implementation changes by responsibility rather than repeating every changed file.
5. **What proves it?** Describe tests, checks, benchmarks, screenshots, or other validation and the cases they cover.

Use only the sections that add useful context. Add examples, before/after output, links, or screenshots when they make a behavior easier to understand. Read a repository's PR template, contribution guide, and recent PRs when available; follow their required structure and language.

Do not add a section merely because it appears in the outline. If a change has no meaningful tests or other validation, omit `Tests`. For documentation-only changes, prefer a short, lightweight summary of what was updated and why; do not apply the full structure unless the change has substantial user or compatibility impact.

## Style

- Lead with intent and impact, not a file-by-file diff summary.
- Use exact names from the codebase for APIs, configuration keys, error messages, and components when they help reviewers locate or verify the change.
- Describe meaningful boundaries and tradeoffs, including supported and unsupported cases, compatibility, migration, performance, security, or operational effects when applicable.
- Do not claim tests, benchmarks, compatibility, or user impact that the evidence does not support.
- Match the project's established language and tone. If no convention is discoverable, use clear English unless the user specifies another language.
- Prefer short paragraphs and focused bullets. Explain each concept once.
- Do not force a fixed heading order or template. Adapt the structure to the change and preserve repository-required headings.
- Prefer a brief summary over an empty body. Leave the body empty only when explicitly requested or clearly allowed by repository convention for a self-explanatory change.
- Keep documentation-only PRs simple and conversational when appropriate; reserve detailed problem, implementation, impact, and validation sections for changes that need them.

## Default Shape

For a non-trivial change, adapt this outline as needed. `Summary` is required; every other section is optional and should be included only when it adds decision-relevant information. A documentation-only PR may contain only `Summary`.

```md
## Summary <!-- required -->

<One concise paragraph describing the outcome and motivation.>

## Problem <!-- optional: use when prior limitations or context matter -->

<Previous limitation or context, when relevant.>

## Changes <!-- optional: use when implementation work needs grouping -->

- <Important behavior or user-facing change>
- <Implementation or integration change grouped by responsibility>

## Impact <!-- optional: use when compatibility or other effects matter -->

<Compatibility, migration, performance, security, or other material effects.>

## Tests <!-- optional: use when tests or other validation were performed -->

- <Validation type>: <behavior or edge case covered>
```

Omit sections that do not add decision-relevant information. Before drafting, inspect the diff and relevant tests; when evidence is missing, use neutral wording or identify the uncertainty rather than inventing a claim.

## Project-Specific Guidance

If the target repository has a matching profile in `references/project-profiles/`, read it after inspecting the repository and apply it only for that project. Profiles refine this general skill and must not become general rules.

- [eslint-plugin-md-style](references/project-profiles/eslint-plugin-md-style.md) — use only for `NoiseFan/eslint-plugin-md-style`.
