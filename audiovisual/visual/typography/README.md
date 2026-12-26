# 字体与排版库

[视觉分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 中文字体 · Noto Sans SC

`noto-sc` · 字体 · 外部链接

仅核元数据与 OFL，未打包字体

[上游 1](https://github.com/google/fonts/blob/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl/notosanssc/OFL.txt) · [上游 2](https://github.com/google/fonts/blob/ba5b6e57f9ba58c967fbe54dafb5eaa12fcc77c9/ofl/notosanssc/METADATA.pb)

### 字体搭配 · UI UX Pro Max 字体搭配表

`font-pairs` · 规范 · 已测查询

用 `python library.py ui typography elegant` 查标题与正文字族。未附字体，中文覆盖与使用许可另核。

[typography.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/typography.csv) · [原件](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max/data/typography.csv)

### 字号层级 · Remotion 字号与色彩参数

`type-scale` · 规范 · 已测帧

按 1080 宽基准取 TYPE、SAFE 和 useScale。在上游动画组件内使用。 仅测竖屏 720×1280。

[theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [package.json](../../../sources/loerstudio/remotion-motion-graphics/package.json) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/theme.ts)

### 字形与标题 · 宝玉封面字体维度

`cover-font` · 规范 · 方法摘选

按 Font 维度查看标题字形与线条特征。

[font.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/dimensions/font.md) · [auto-selection.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/auto-selection.md) · [compatibility.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/compatibility.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-cover-image/references/dimensions/font.md)

### 界面规范检索 · UI UX Pro Max 检索入口

`ui-search` · 脚本 · 已测查询 · 引自UI/UX 设计库

用 `python library.py ui style minimalism` 检索。仅接入已收录的七个数据域。未安装原 Skill 及其余命令。

[core.py](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/scripts/core.py) · [SKILL.md](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/SKILL.md) · [styles.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/styles.csv) · [products.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/products.csv) · [colors.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/colors.csv) · [ux-guidelines.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/ux-guidelines.csv) · [charts.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/charts.csv) · [motion.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/motion.csv) · [typography.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/typography.csv) · [原件](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max/scripts/core.py)
