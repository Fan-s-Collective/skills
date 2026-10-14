---
name: create-pr-description
description: Draft bilingual GitHub pull request titles and descriptions from the branch diff, check whether the title matches the body, and create or update the PR in English after confirmation. Use when submitting or maintaining a PR; do not use for commit messages or release notes.
---

# Create or Update PR Description

Write a clear, reviewable PR title and description from the repository's diff, tests, and project guidance. Help reviewers understand why the change exists, what behavior or structure changes, what remains compatible, and how the change was validated.

## Execution Scope

- Do not run repository scripts or validation commands such as `typecheck`, `test`, `lint`, `dev`, or `build` as part of preparing or submitting a PR description. Read source files and tests, and use existing command output, CI results, or user-provided evidence for validation claims. If no execution evidence is available, omit the result or state that it has not been run.
- Avoid temporary files. Prefer structured tool arguments or standard input for the PR body; use a temporary file only when the available submission tool requires a file path and cannot accept the body directly or through standard input.

## Workflow

1. Read the matching project profile, PR template, and repository guidance to determine the required language and structure.
2. Check whether the current branch already has a PR and read its relevant metadata:

   ```bash
   gh pr view --json number,url,title,body,baseRefName,headRefName,state
   ```

3. Inspect the commits and diff against the PR's base branch. Replace `<base>` with the actual base branch:

   ```bash
   git log --oneline <base>..HEAD
   git diff <base>...HEAD --stat
   git diff <base>...HEAD
   ```

   For an existing PR, the files and complete diff recorded by GitHub can also be inspected directly:

   ```bash
   gh pr diff --name-only
   gh pr diff
   ```

4. Read the key diff and related tests closely to identify the PR's dominant story. Distinguish test coverage visible in the diff from execution results supported by existing evidence; reading tests does not prove that they passed.
5. Check the title against the diff and the body's dominant story. For an existing PR, decide whether the current title accurately summarizes the change's purpose and scope. If it diverges materially, provide a suggested title and a short reason; otherwise state that no title change is needed. For a new PR, draft a title that matches the body.
6. Present the title assessment, Chinese title and body, and English title and body together for confirmation. Chinese is for confirming meaning; English is the final submission version. Keep both versions aligned when applying feedback, and do not create or update the PR before confirmation.
7. After confirmation, submit only the English body, then follow exactly one path below. With `gh`, use `--body-file -` to read multiline Markdown from standard input without creating a temporary file. Use a quoted heredoc delimiter that does not occur on a line in the body to preserve literal Markdown without shell expansion. Pass the title as a safely quoted argument.

### PR Does Not Exist

Create the PR with the confirmed English title and body:

```bash
gh pr create --base <base> --head <head> --title '<title>' --body-file - <<'PR_BODY'
<Confirmed English body>
PR_BODY
```

### PR Already Exists

Use the PR number returned by `gh pr view` to update the confirmed English body. When the title does not need to change:

```bash
gh pr edit <number> --body-file - <<'PR_BODY'
<Confirmed English body>
PR_BODY
```

When a title change is confirmed, update the English title and body together:

```bash
gh pr edit <number> --title '<title>' --body-file - <<'PR_BODY'
<Confirmed English body>
PR_BODY
```

After the operation, inspect the final result with `gh pr view <number>` and return the PR link to the user.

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
- Present both Chinese and English drafts during review. Always submit the PR title and body to GitHub in English, following the project's established tone.
- Prefer short paragraphs and focused bullets. Explain each concept once.
- Do not insert manual line breaks within a sentence. Keep each sentence on one line, and add line breaks only between sentences, paragraphs, list items, or Markdown blocks.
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
