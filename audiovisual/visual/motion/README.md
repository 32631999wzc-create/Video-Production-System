# 动效库

[视觉分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### UI 交互动效 · agent-cursor 指针操作

`agent-cursor` · 组件 · 已测帧

在 HyperFrames 宿主按原变量和挂载约定使用，先核对依赖、字体和裁切。 可用 node tests/html.cjs agent-cursor 生成离线抽帧。

[agent-cursor.html](../../../sources/heygen-com/hyperframes/registry/components/agent-cursor/agent-cursor.html) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/agent-cursor/agent-cursor.html)

### UI 交互动效 · UI UX Pro Max · 交互时长、缓动与 GSAP 片段

`gsap-motion` · 规范 · 已测查询

用 `python library.py ui gsap hover` 查上游记录。检索结果中的实现片段与推荐参数需在目标画幅试用。

[motion.csv](../../../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/data/motion.csv) · [原件](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/08bf7cb659675b8a5a7957904bc36315f0f798fe/.claude/skills/ui-ux-pro-max/data/motion.csv)

### UI 交互动效 · Motion Canvas 代码展示场景

`motion-code` · 组件 · 外部链接

需原运行环境

[上游 1](https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/examples/src/scenes/code.tsx)

### 图形与数据动效 · Versus 对比动画

`versus` · 组件 · 已测帧

调用 Versus 传左右标题、两组字符串和帧长。原效果划去左列，不适用于两个中立选项。

[Explainers.tsx](../../../sources/loerstudio/remotion-motion-graphics/src/Explainers.tsx) · [theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/Explainers.tsx)

### 字幕 · Remotion 字幕分页与展示

`remotion-pages` · 组件 · 外部链接 · 引自模板库

依赖使用条款分开核

[上游 1](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/captions/src/create-tiktok-style-captions.ts) · [上游 2](https://github.com/remotion-dev/skills/blob/2d814248b8204fd4ee081ec67a8d334f020a3b88/skills/remotion-captions/display-captions.md)

### 字幕和图形层级 · ChatCut 字幕卡与 MG

`chatcut-mg` · 方法 · 方法摘选 · 引自视觉包装与精剪策略

查询字幕卡与 MG 的原生处理方式。公开插件指南需与本机工具逐项匹配。

[captions.md](../../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/captions.md) · [motion-graphics.md](../../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/motion-graphics.md) · [原件](https://github.com/ChatCut-Inc/agent-plugin/blob/7354dc0ad0d2122efbb1d69ed6094ed723e5dbd9/codex/skills/talking-head-guide/references/captions.md)

### 手账拼贴 · Morandi Journal 手账风格

`morandi-journal` · 规范 · 方法摘选 · 引自视觉风格库

读取原色板、笔触与避免项。调用时引用同一风格定义，未附纸纹文件。

[morandi-journal.md](../../../sources/JimLiu/baoyu-skills/skills/baoyu-infographic/references/styles/morandi-journal.md) · [原件](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-infographic/references/styles/morandi-journal.md)

### 文字动效 · KineticCaptions

`kinetic-captions` · 组件 · 已测帧

传 captions 和 accent。TypeScript 需配套版本的 @remotion/captions 类型，完整词时序和字体须按目标工程复查。

[Captions.tsx](../../../sources/loerstudio/remotion-motion-graphics/src/Captions.tsx) · [theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [scale.ts](../../../sources/loerstudio/remotion-motion-graphics/src/scale.ts) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/Captions.tsx)

### 文字动效 · HyperFrames 打字机 typewriter

`typewriter` · 组件 · 已测帧

按上游 text、tone、caret 变量传值。用 `node tests/html.cjs typewriter "先输入关键词" --video` 预览，保留原文末尾的 GSAP 时间线。

[typewriter.html](../../../sources/heygen-com/hyperframes/registry/components/typewriter/typewriter.html) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/typewriter/typewriter.html)

### 时间线图表 · AntV SequenceTimeline

`timeline` · 组件 · 外部链接 · 引自图形与信息可视化库

时间线图形与视频编辑时间轴用途不同

[上游 1](https://github.com/antvis/Infographic/blob/5e456896e2c9731c5f031a9a6b50c36eb856f585/src/designs/structures/sequence-timeline.tsx)

### 转场 · Motion Canvas slideTransition

`canvas-slide` · 组件 · 外部链接

与同名滑动效果分开记录运行时

[上游 1](https://github.com/motion-canvas/motion-canvas/blob/7b91435c301d530351dcf5ebb91dd139c002e405/packages/core/src/transitions/slideTransition.ts)

### 转场 · torn-paper-rip 撕纸

`paper-rip` · 组件 · 已测帧

按 registry 参数接入 HyperFrames。检查转场与声音长度。 可用 node tests/html.cjs paper-rip 生成离线抽帧。

[torn-paper-rip.html](../../../sources/heygen-com/hyperframes/registry/components/torn-paper-rip/torn-paper-rip.html) · [registry-item.json](../../../sources/heygen-com/hyperframes/registry/components/torn-paper-rip/registry-item.json) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/torn-paper-rip/torn-paper-rip.html)

### 转场 · Remotion slide

`remotion-slides` · 组件 · 外部链接

实现和使用指南分别核权

[上游 1](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/transitions/src/presentations/slide.tsx) · [上游 2](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/transitions/src/TransitionSeries.tsx) · [上游 3](https://github.com/remotion-dev/skills/blob/2d814248b8204fd4ee081ec67a8d334f020a3b88/skills/remotion-markup/transitions.md)

### 镜头运动 · cursor-zoom-follow 光标跟随

`cursor-follow` · 组件 · 已测帧

在 HyperFrames 宿主按原变量和挂载约定使用，先核对依赖、字体和裁切。 可用 node tests/html.cjs cursor-follow 生成离线抽帧。

[cursor-zoom-follow.html](../../../sources/heygen-com/hyperframes/registry/components/cursor-zoom-follow/cursor-zoom-follow.html) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/cursor-zoom-follow/cursor-zoom-follow.html)

### 镜头运动 · PunchCamera 局部放大

`punch-camera` · 组件 · 已测帧

调用 PunchCamera 传 beats 和 children，按帧号指定缩放。

[Camera.tsx](../../../sources/loerstudio/remotion-motion-graphics/src/Camera.tsx) · [theme.ts](../../../sources/loerstudio/remotion-motion-graphics/src/theme.ts) · [原件](https://github.com/loerstudio/remotion-motion-graphics/blob/a4eb3aed06e8a968ad7bd4b5d1ea246693c3c1a2/src/Camera.tsx)

### 镜头运动 · ui-focus-zoom 局部聚焦

`ui-focus` · 组件 · 已测帧

在 HyperFrames 宿主按原变量和挂载约定使用，先核对依赖、字体和裁切。 可用 node tests/html.cjs ui-focus 生成离线抽帧。

[ui-focus-zoom.html](../../../sources/heygen-com/hyperframes/registry/components/ui-focus-zoom/ui-focus-zoom.html) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/ui-focus-zoom/ui-focus-zoom.html)

### 风格化动效 · paper-collage-reveal 纸片拼贴

`paper-collage` · 组件 · 已测帧

用原插槽传入画面，demo.html 提供原始使用示例。外部 GSAP 依赖另核。 可用 node tests/html.cjs paper-collage 生成离线抽帧。 测试使用默认内容，后段为静止展示。

[paper-collage-reveal.html](../../../sources/heygen-com/hyperframes/registry/components/paper-collage-reveal/paper-collage-reveal.html) · [registry-item.json](../../../sources/heygen-com/hyperframes/registry/components/paper-collage-reveal/registry-item.json) · [demo.html](../../../sources/heygen-com/hyperframes/registry/components/paper-collage-reveal/demo.html) · [原件](https://github.com/heygen-com/hyperframes/blob/a7735dba5dfd6a8a2a87d4bd3fcae2b26f3dca49/registry/components/paper-collage-reveal/paper-collage-reveal.html)
