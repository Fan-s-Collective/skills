---
name: figma-workflow
description: "适用于 Figma 项目初始化、设计和维护，以及根据设计图还原界面。也适用于仅提供 node-id 的设计节点或图标操作请求。涵盖页面与组件管理、自动布局与尺寸规则、图标绘制与评审、色卡与颜色变量、WCAG 对比度计算，以及 SVG 图标的导出、导入和代码使用。"
---

## 初始化检查

每次开始 Figma 任务时，先在目标工程目录单独运行 [初始化脚本](scripts/setup.mjs) 的 `check`，包括只给出 `node-id` 或已提供完整链接的请求。使用当前技能的绝对路径，不要与查找文件、读取设计规范或调用 Figma MCP 并行执行。

```sh
node /path/to/figma-workflow/scripts/setup.mjs check
```

按 [工程映射规则](references/setup/project-mapping.md) 传入已知的 `--project-dir`、`--file-url` 和 `--role`。用户要求初始化时加 `--initialize`。

根据 `check` 返回的 `nextAction` 执行下一步。

- **`ask-user`** 立即向用户提出 `questions` 中的全部问题并等待回答。Codex 优先使用 `request_user_input_async`，其他客户端使用 `AskUserQuestion` 或等效工具。没有可用工具时直接在对话中提问。收到回答后补齐参数，重新运行 `check`。
- **`initialize`** 只执行 [项目初始化（Setup）](references/setup/index.md) 所需的操作。保存映射后重新检查。
- **`continue`** 仅当 `check` 返回 `ready` 时，静默使用返回的 `fileKey` 执行原始任务。

在 `needs-setup` 期间暂停原始任务。不得从浏览器标签页、历史会话或记忆推断目标文件，也不得提前读取或修改目标节点。检查失败或结果无法识别时，停止并报告原因。

## 参考规范

检查通过后，以已确定的 Figma 文件、用户指定的节点和目标工程的现有约定为依据。操作前读取相关页面、组件和设计规范。涉及代码资源时，确认实际项目的资源目录、命名和加载方式。引入新约定时与现有设计系统保持一致。

- [Page 管理规范](references/page.md)，组织页面、Section、主组件和组件集，维护实例引用。
- [布局与尺寸规则](references/layout.md)，设置自动布局及 Hug、Fill、Fixed 尺寸。
- 图标设计与使用
  - [图标设计](references/icon/design.md)，绘制图标、管理主组件与状态，使用 ICON Grid 24 的形状基准、辅助线和安全区评审图标。
  - [图标使用](references/icon/usage.md)，定位图标来源，确定实际使用的颜色和尺寸，复用项目资源。
    - [SVG 导出与导入](references/icon/usage/useSVGFile.md)，从 Figma 导出 SVG，按项目约定命名、导入及模板化。
    - [Swift 图标使用](references/icon/usage/useSwift.md)，在 SwiftUI 和 AppKit 中加载图标资源、设置尺寸及渲染颜色。
- [色卡与颜色变量](references/color-variables.md)，制作色卡，创建、复用和迁移颜色变量。
- [WCAG 对比度计算](references/wcag-contrast.md)，计算前景文字与背景的对比度及等级。
