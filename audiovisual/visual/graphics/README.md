# 图形与信息可视化库

[视觉分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 信息对比 · AntV CompareBinaryHorizontal

`compare` · 组件 · 外部链接

可调用的双栏结构

[上游 1](https://github.com/antvis/Infographic/blob/5e456896e2c9731c5f031a9a6b50c36eb856f585/src/designs/structures/compare-binary-horizontal/index.tsx) · [上游 2](https://github.com/antvis/Infographic/blob/5e456896e2c9731c5f031a9a6b50c36eb856f585/src/templates/index.ts)

### 图形与数据动效 · Versus 对比动画

`versus` · 组件 · 已测帧 · 引自动效库

调用 Versus 传左右标题、两组字符串和帧长。原效果划去左列，不适用于两个中立选项。

[Explainers.tsx](../../../sources/loerstudio/remotion-motion-graphics/src/Explainers.tsx) · [theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/Explainers.tsx)

### 图标 · Lucide 飞机图标

`plane` · 图标 · 结构检查

引用原 SVG，颜色继承 currentColor。图标与原作者元数据同存。

[plane.svg](../../../sources/lucide-icons/lucide/icons/plane.svg) · [plane.json](../../../sources/lucide-icons/lucide/icons/plane.json) · [原件](https://github.com/lucide-icons/lucide/blob/4b22f8baf30548409000fb1ce59d00d634ccd4b6/icons/plane.svg)

### 图表选型 · UI UX Pro Max · 图表适用场景与限制

`chart-types` · 规范 · 已测查询

用 `python library.py ui chart comparison` 查上游记录。检索结果中的实现片段与推荐参数需在目标画幅试用。

[charts.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/charts.csv) · [原件](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max/data/charts.csv)

### 图解与主题 · 宝玉 SVG Diagram

`diagram` · Skill · 方法摘选

读取宝玉的 SVG 结构和原生主题变量。可配合 svg-theme 使用。此处未附生成整图或转 PNG 的入口。

[SKILL.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/SKILL.md) · [themes.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/themes.ts) · [dark.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/dark.json) · [light.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/light.json) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-diagram/SKILL.md)

### 图解与主题 · 宝玉 SVG 明暗切换与变量展开

`svg-theme` · 脚本 · 已测换色

使用 theme-switch.ts 替换 CSS 变量定义，或用 flatten-vars.ts 转成实际颜色。显式指定不同的输出路径。未集成 PNG 渲染。

[theme-switch.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/theme-switch.ts) · [flatten-vars.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/flatten-vars.ts) · [themes.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/themes.ts) · [dark.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/dark.json) · [light.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/light.json) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-diagram/scripts/theme-switch.ts)

### 时间线图表 · AntV SequenceTimeline

`timeline` · 组件 · 外部链接

时间线图形与视频编辑时间轴用途不同

[上游 1](https://github.com/antvis/Infographic/blob/5e456896e2c9731c5f031a9a6b50c36eb856f585/src/designs/structures/sequence-timeline.tsx)
