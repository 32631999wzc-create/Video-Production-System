# 视觉风格库

[视觉分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 图解与主题 · 宝玉 SVG Diagram

`diagram` · Skill · 方法摘选 · 引自图形与信息可视化库

读取宝玉的 SVG 结构和原生主题变量。可配合 svg-theme 使用。此处未附生成整图或转 PNG 的入口。

[SKILL.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/SKILL.md) · [themes.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/themes.ts) · [dark.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/dark.json) · [light.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/light.json) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-diagram/SKILL.md)

### 图解与主题 · 宝玉 SVG 明暗切换与变量展开

`svg-theme` · 脚本 · 已测换色 · 引自图形与信息可视化库

使用 theme-switch.ts 替换 CSS 变量定义，或用 flatten-vars.ts 转成实际颜色。显式指定不同的输出路径。未集成 PNG 渲染。

[theme-switch.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/theme-switch.ts) · [flatten-vars.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/flatten-vars.ts) · [themes.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/themes.ts) · [dark.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/dark.json) · [light.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/light.json) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-diagram/scripts/theme-switch.ts)

### 手账拼贴 · Morandi Journal 手账风格

`morandi-journal` · 规范 · 方法摘选

读取原色板、笔触与避免项。调用时引用同一风格定义，未附纸纹文件。

[morandi-journal.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-infographic/references/styles/morandi-journal.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-infographic/references/styles/morandi-journal.md)

### 界面风格 · UI UX Pro Max · 风格与设计变量

`ui-styles` · 规范 · 已测查询

用 `python library.py ui style minimalism` 查上游记录。检索结果中的实现片段与推荐参数需在目标画幅试用。

[styles.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/styles.csv) · [原件](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max/data/styles.csv)

### 设计语言 · Open Artifacts 设计系统取用说明

`design-systems` · Workflow · 方法摘选

按原文核对品牌手册、字体、标志与实际可用组件。文中的宿主目录约定仅适用于 Open Artifacts。

[design-systems.md](../../../sources/openartifactsai/open-artifacts/artifact-types/motion/reference/design-systems.md) · [原件](https://github.com/openartifactsai/open-artifacts/blob/292c4e78f6a95a1f1b460bae579b75ca5f042e37/artifact-types/motion/reference/design-systems.md)
