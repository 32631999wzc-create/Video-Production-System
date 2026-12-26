# 模板库

[视觉分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### UI 交互动效 · Motion Canvas 代码展示场景

`motion-code` · 组件 · 外部链接 · 引自动效库

需原运行环境

[上游 1](https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/examples/src/scenes/code.tsx)

### 图形与数据动效 · Versus 对比动画

`versus` · 组件 · 已测帧 · 引自动效库

调用 Versus 传左右标题、两组字符串和帧长。原效果划去左列，不适用于两个中立选项。

[Explainers.tsx](../../../sources/loerstudio/remotion-motion-graphics/src/Explainers.tsx) · [theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/Explainers.tsx)

### 字幕 · Remotion 字幕分页与展示

`remotion-pages` · 组件 · 外部链接

依赖使用条款分开核

[上游 1](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/captions/src/create-tiktok-style-captions.ts) · [上游 2](https://github.com/remotion-dev/skills/blob/2d814248b8204fd4ee081ec67a8d334f020a3b88/skills/remotion-captions/display-captions.md)

### 字幕和图形层级 · ChatCut 字幕卡与 MG

`chatcut-mg` · 方法 · 方法摘选 · 引自视觉包装与精剪策略

查询字幕卡与 MG 的原生处理方式。公开插件指南需与本机工具逐项匹配。

[captions.md](../../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/captions.md) · [motion-graphics.md](../../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/motion-graphics.md) · [原件](https://github.com/ChatCut-Inc/agent-plugin/blob/7354dc0ad0d2122efbb1d69ed6094ed723e5dbd9/codex/skills/talking-head-guide/references/captions.md)

### 字幕断句 · Yomage 语义分页

`semantic-pages` · 方法 · 方法摘选 · 引自视觉包装与精剪策略

在标注过的逐字稿中按语义检查断句，再交给字幕模板。

[caption-semantic-pagination.md](../../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/caption-semantic-pagination.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/caption-semantic-pagination.md)

### 字形与标题 · 宝玉封面字体维度

`cover-font` · 规范 · 方法摘选 · 引自字体与排版库

按 Font 维度查看标题字形与线条特征。

[font.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/dimensions/font.md) · [auto-selection.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/auto-selection.md) · [compatibility.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/compatibility.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-cover-image/references/dimensions/font.md)

### 封面 · 宝玉封面生成入口

`cover` · Skill · 方法摘选

依据封面五维选择和兼容矩阵筛选。收录局部指南与匹配表，完整流程需原仓库的其他参考和生图工具，输出不保证分层。

[SKILL.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/SKILL.md) · [compatibility.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/compatibility.md) · [auto-selection.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/auto-selection.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-cover-image/SKILL.md)

### 封面构图 · 宝玉封面布局与留白

`layout-cover` · Prompt · 方法摘选 · 引自构图与布局库

从 Composition Guidance 查看构图与留白，配套使用 cover 的选型表。需要独立的图像生成工具。

[base-prompt.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-cover-image/references/base-prompt.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-cover-image/references/base-prompt.md)

### 文字动效 · KineticCaptions

`kinetic-captions` · 组件 · 已测帧 · 引自动效库

传 captions 和 accent。TypeScript 需配套版本的 @remotion/captions 类型，完整词时序和字体须按目标工程复查。

[Captions.tsx](../../../sources/loerstudio/remotion-motion-graphics/src/Captions.tsx) · [theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/Captions.tsx)

### 转场 · Motion Canvas slideTransition

`canvas-slide` · 组件 · 外部链接 · 引自动效库

与同名滑动效果分开记录运行时

[上游 1](https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/core/src/transitions/slideTransition.ts)

### 转场 · Remotion slide

`remotion-slides` · 组件 · 外部链接 · 引自动效库

实现和使用指南分别核权

[上游 1](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/transitions/src/presentations/slide.tsx) · [上游 2](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/transitions/src/TransitionSeries.tsx) · [上游 3](https://github.com/remotion-dev/skills/blob/2d814248b8204fd4ee081ec67a8d334f020a3b88/skills/remotion-markup/transitions.md)

### 风格化动效 · paper-collage-reveal 纸片拼贴

`paper-collage` · 组件 · 已测帧 · 引自动效库

用原插槽传入画面，demo.html 提供原始使用示例。外部 GSAP 依赖另核。 可用 node tests/html.cjs paper-collage 生成离线抽帧。 测试使用默认内容，后段为静止展示。

[paper-collage-reveal.html](../../../sources/heygen-com/hyperframes/registry/components/paper-collage-reveal/paper-collage-reveal.html) · [registry-item.json](../../../sources/heygen-com/hyperframes/registry/components/paper-collage-reveal/registry-item.json) · [demo.html](../../../sources/heygen-com/hyperframes/registry/components/paper-collage-reveal/demo.html) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/paper-collage-reveal/paper-collage-reveal.html)
