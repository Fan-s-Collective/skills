# 编写 Markdown 规则文档

这个 skill 用于编写或更新 `docs/rules/en` 和 `docs/rules/zh` 中的 Markdown ESLint 规则参考文档。目标是让文档与规则实现、选项、自动修复边界、测试和中英文版本保持一致。

## 使用方式

先读取 `src/rules/<rule-name>/index.ts`、规则测试以及相关 fixture，再写文档。重点检查 `meta.docs.description`、`schema`、`defaultOptions`、`meta.fixable`、消息定义和实际 valid/invalid/fix 行为。

实现和测试是事实来源。不要描述源码中不存在或测试未证明的选项、修复能力和忽略范围。

## 推荐结构

```md
# Rule Name

简介和使用动机

## Rule Details
## Options
## Valid
## Invalid
## Autofix
## Ignored Contexts
## When Not To Use It
## Related Rules
## Compatibility
```

H1、简介、`Rule Details`、`Valid`、`Invalid` 和 `When Not To Use It` 是必需部分。可配置规则必须有 `Options`，可修复规则必须有 `Autofix`，存在排除逻辑时必须有 `Ignored Contexts`。其余章节按需添加。

## Markdown 专属要求

必须说明规则处理的 Markdown 语法对象和上下文，而不能只写抽象的“格式检查”。明确记录段落、标题、行内元素、围栏代码块、行内代码、HTML、frontmatter、自定义容器和嵌套节点的处理方式。

如果规则跳过某些区域，必须单独列出。自定义容器和嵌套结构要说明边界、文件开头/结尾以及相邻节点的行为。

## 选项和示例

每个选项都说明路径、类型、默认值、可选值、语义和与其他选项的关系。无配置规则明确写出“该规则没有选项”。

每个主要行为都要有成对的正确/错误 Markdown 示例。示例应覆盖默认行为和重要边界，并且可以追溯到规则测试或 fixture。自动修复规则还要说明修改范围、跳过条件和可能的规则交互。

在“正确示例”和“错误示例”部分，应使用与文档语言一致的内容：英文文档应尽量使用纯英文示例，中文文档应尽量使用纯中文示例。只有在示例有意展示中英混合场景时，才保留另一种语言。规则语法、代码标识符、URL 以及其他决定行为的字面量必须保持不变。

编写新文档、选择示例形状或检查覆盖是否充分时，读取 [references/documentation-examples.md](references/documentation-examples.md)。其中的内容是可复用模式，不是可以脱离实现直接复制的 fixture；所有示例都必须以当前规则源码和测试为准。

## 双语同步

英文文档作为结构和术语基准，中文文档必须语义等价：章节顺序和示例覆盖保持一致，规则 ID、选项名、枚举值、代码和链接原样保留，只翻译说明文字。两个文件应在同一个变更中更新。

## 验证

检查标题、规则 ID、选项、默认值、链接、代码块语言和中英文结构一致性；确认示例与测试/fixture 对应。最后运行 `pnpm lint`、`pnpm test` 和 `pnpm typecheck`，涉及 parser 或 fixer 时运行 `pnpm test:cov`。
