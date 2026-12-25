# Noise Fan's Skills

A collection of reusable workflows for coding agents such as Codex and Claude Code. Use these skills to write product requirements, work with Figma, plan and implement end-to-end tests, and document code changes for reviewers.

Each skill starts with a `SKILL.md` that tells the agent when to use it, what context to inspect, and what to deliver.

> [!TIP]
> These skills reflect my personal habits and how I think about workflows. Use the parts that fit the way you work and adapt them to your project's conventions.

## Skills

| Skill | Use it to |
| --- | --- |
| [`prd-writer`](skills/prd-writer/SKILL.md) | Turn a product idea into a PRD that covers user flows, states, data requirements, and acceptance cases. |
| [`figma-workflow`](skills/figma-workflow/SKILL.md) | Set up a Figma project, work with layouts and components, manage color variables, check contrast, and bring SVG icons into code. |
| [`refactoring-ui`](skills/refactoring-ui/SKILL.md) | Review or improve the visual hierarchy, spacing, typography, color, and imagery of an interface. |
| [`e2e-test-design`](skills/e2e-test-design/SKILL.md) | Decide which user journeys to verify, how to split them into independent cases, and what evidence proves each case passed. |
| [`swift-macos-e2e`](skills/swift-macos-e2e/SKILL.md) | Implement, review, and run native macOS E2E tests with XCUITest or a standalone Swift runner. |
| [`create-markdown-rule-docs`](skills/create-markdown-rule-docs/SKILL.md) | Document Markdown ESLint rule behavior, options, examples, and autofix limits in English and Chinese. |
| [`git-commit`](skills/git-commit/SKILL.md) | Draft a Conventional Commit message from staged or unstaged changes and the repository's conventions. |
| [`create-pr-description`](skills/create-pr-description/SKILL.md) | Draft or review a GitHub PR title and body from the branch diff and available verification results. |
| [`pr-feature-comment`](skills/pr-feature-comment/SKILL.md) | Draft a PR comment that explains what a feature does and walks reviewers through using it. |

## Install and Upgrade

Use the Skills CLI to see which skills are available from this repository.

```bash
npx skills add Fan-s-Collective/skills --list
```

Install a single skill in the current project.

```bash
npx skills add Fan-s-Collective/skills --skill e2e-test-design
```

Add `--global` to make the skill available across projects, or `--agent codex` to select a specific agent.

Update an installed skill with `npx skills update e2e-test-design`.

## Usage

Ask your agent for the outcome you need. You can also invoke an installed skill explicitly, for example with `$e2e-test-design` in Codex.

- “Use `$prd-writer` to turn this feature brief into requirements and acceptance cases.”
- “Use `$figma-workflow` to check the button layout and export its icon from this Figma node.”
- “Use `$e2e-test-design` to decide which save and reopen scenarios we should cover.”
- “Use `$swift-macos-e2e` to implement the approved scenarios in this app's existing test runner.”
- “Use `$create-pr-description` to draft a PR title and body from my branch diff and test results.”

## Troubleshooting

### No Skills Found

Use the `--list` command above to confirm the skill name. From a local checkout, run `npx skills add ./skills --list` at the repository root. Check that the skill folder contains a `SKILL.md` with `name` and `description` in its YAML frontmatter.

### Skill Not Loading

Check that you installed the skill for the agent you are using. If you installed it for one project, open that project in your agent.

### Generic Commit Messages

Ask `$git-commit` to inspect the current diff and point it to your repository's commit conventions if they are documented separately.

## Related Links

- [Agent Skills Specification](https://agentskills.io)
- [Skills Directory](https://skills.sh)
- [Skills CLI README](https://github.com/vercel-labs/skills/blob/main/README.md)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Codex Skills Documentation](https://developers.openai.com/codex/skills)

## License

[MIT](LICENSE)
