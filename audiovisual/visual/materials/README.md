# 色彩与材质库

[视觉分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 图解与主题 · 宝玉 SVG 明暗切换与变量展开

`svg-theme` · 脚本 · 已测换色 · 引自图形与信息可视化库

使用 theme-switch.ts 替换 CSS 变量定义，或用 flatten-vars.ts 转成实际颜色。显式指定不同的输出路径。未集成 PNG 渲染。

[theme-switch.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/theme-switch.ts) · [flatten-vars.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/flatten-vars.ts) · [themes.ts](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/themes.ts) · [dark.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/dark.json) · [light.json](../../../sources/JimLiu/baoyu-skills/skills/baoyu-diagram/themes/light.json) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-diagram/scripts/theme-switch.ts)

### 字号层级 · Remotion 字号与色彩参数

`type-scale` · 规范 · 已测帧 · 引自字体与排版库

按 1080 宽基准取 TYPE、SAFE 和 useScale。在上游动画组件内使用。 仅测竖屏 720×1280。

[theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [package.json](../../../sources/loerstudio/remotion-motion-graphics/package.json) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/theme.ts)

### 手账拼贴 · Morandi Journal 手账风格

`morandi-journal` · 规范 · 方法摘选 · 引自视觉风格库

读取原色板、笔触与避免项。调用时引用同一风格定义，未附纸纹文件。

[morandi-journal.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-infographic/references/styles/morandi-journal.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-infographic/references/styles/morandi-journal.md)

### 纸张与纹理 · 纸纹、牛皮纸、牛仔布、胶带

`paper-material` · 待补或私有 · 缺项或私有

待核实成套纸纹、胶带与实物商用权。

### 配色 · UI UX Pro Max · 界面语义色板

`ui-colors` · 规范 · 已测查询

用 `python library.py ui color travel` 查上游记录。检索结果中的实现片段与推荐参数需在目标画幅试用。

[colors.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/colors.csv) · [原件](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max/data/colors.csv)
