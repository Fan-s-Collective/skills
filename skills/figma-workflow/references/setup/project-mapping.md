# 工程目录与 Figma 文件映射

## 存储位置

映射文件统一存放在当前电脑的用户级 Agent 配置目录。

```text
~/.agents/.figma-projects.json
```

该文件为用户主目录下的个人全局配置，供当前电脑上的不同项目及 Agent 客户端共用。每个工程使用实际的绝对目录路径作为映射键。

## 查找与初始化判断

每次任务执行 [初始化脚本](../../scripts/setup.mjs)。将脚本路径替换为当前 Skill 内的实际绝对路径。

```sh
node /path/to/figma-workflow/scripts/setup.mjs check
```

- `--project-dir` 指定用户明确给出的目标工程目录，省略时使用当前工作目录。脚本规范化路径并进行最长层级匹配。
- `--file-url` 传入用户指定的完整 Figma 文件链接，优先用于当前任务。
- `--role` 传入用户已经明确的角色，取值为 `designer`、`developer` 或 `both`。
- 用户要求初始化时传入 `--initialize`，即使已有映射也进入 Setup。

没有匹配的映射或指定了 `--initialize` 时，`check` 返回 `needs-setup`。即使已有完整链接，也按 `nextAction` 处理。

- `ask-user` 时只询问 `questions` 中的缺失项。角色展示 `options` 中的选项，将用户选择对应的 `value` 传给 `--role`。文件链接使用自由输入。收到回答后保留原工程目录、已知参数和原有的 `--initialize` 标志，补充答案再执行 `check`。
- `initialize` 时问题已答完，按 [项目初始化（Setup）](index.md) 完成必要配置、保存和复查。

已有匹配的映射且未指定 `--initialize` 时，`check` 返回 `ready` 和 `continue`。用户明确指定的文件优先用于当前任务，不覆盖已有映射。

`node-id` 只能在确定 Figma 文件后用于定位节点。仅收到 `node-id` 时，先通过当前工程的映射确定文件 key。缺少对应映射时按上述流程初始化。

## 配置格式

```json
{
  "projects": {
    "/path/to/apps/editor": "<editor-file-key>",
    "/path/to/apps/desktop": "<desktop-file-key>"
  }
}
```

- `projects` 的键为目标工程的绝对目录路径，值为 Figma 文件 key。
- 从实际 Figma 文件链接中提取文件 key（例如 `/design/<fileKey>/...`），指定分支时使用分支 key。节点 ID 用于定位具体设计节点。
- 对工程路径进行规范化，按目录层级选择包含目标工程的最长匹配路径。设计阶段尚无代码工程时，将当前设计工作区的绝对目录映射至 Figma 文件，工程目录确定后可补充其他工程映射。

初始化的必要步骤完成后，使用脚本的 `save` 命令写入确认的映射，保留已有项目条目。

```sh
node /path/to/figma-workflow/scripts/setup.mjs save --project-dir /path/to/project --file-url 'https://www.figma.com/design/EXAMPLE_FILE_KEY/Design' --role designer
```

使用实际工程路径、已确认的 Figma 文件链接和用户角色。重新初始化时若沿用已有映射，可省略 `--file-url`。保存后按 [保存并复查](index.md#保存并复查) 核对持久化结果。
