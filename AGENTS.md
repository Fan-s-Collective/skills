# Repository Guidelines

## 项目结构

每个技能放在 `skills/<skill-name>/`。在 `SKILL.md` 中说明适用场景和工作流程。详细指引和示例放在 `references/`，可复用模板放在 `assets/`，Codex 界面元数据放在 `agents/openai.yaml`。根目录 `README.md` 记录安装方式，`.github/workflows/release.yml` 根据版本标签发布发行说明。

## 开发命令

- `pnpm install` 安装开发依赖并配置 Git hooks。使用 Node.js 20.19 或以上版本，以及 `package.json` 中声明的 pnpm 版本。
- `pnpm lint` 用 ESLint 检查仓库，包含 Markdown。可用 `pnpm lint:fix` 自动修复，再检查变更。
- 在仓库根目录运行 `npx skills add ./skills --skill e2e-test-design`，用本地版本验证技能安装。按提示选择安装位置。

## 编写规范与验证

技能名使用小写字母和连字符，`SKILL.md` 的 `name` 与目录名一致。JavaScript 和 YAML 沿用两空格缩进。技能入口保持简洁，参考文件使用相对链接，有对应译文时同步更新受影响的内容。

修改后运行 lint，检查 YAML 元数据和受影响的链接。技能行为变更时，用代表性请求验证技能选择和实际交付。调整适用范围时，再用一个应由其他技能处理的相近请求核对边界。

## E2E 技能的职责边界

- [`e2e-test-design`](skills/e2e-test-design/SKILL.md) 负责跨框架的设计方法，包括覆盖范围、用例颗粒度、fixture 职责和验收证据。适用于 Playwright、Swift 等环境。
- [`swift-macos-e2e`](skills/swift-macos-e2e/SKILL.md) 负责在 Swift 原生 macOS 项目中落实用例，包括正文、准备和清理的分工，以及套件发现、CLI、报告器和桌面运行条件。项目特有的命令和签名配置由目标仓库维护。

## 提交与 Pull Request

遵循近期提交使用的 Conventional Commits 格式，例如 `feat(e2e-test-design): 新增端到端测试设计技能`。修改单个技能时，以技能名作为 scope。PR 说明改动内容、受影响的技能和验证结果，有相关 issue 时附上链接。
