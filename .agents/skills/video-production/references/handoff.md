# 工作台和时间线

- **ChatCut** 可从 [Yomage 的交接说明](../assets/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/chatcut-handoff.md) 查阅宿主如何接收剪辑决策。此处保存上游方法，具体可用操作仍取决于连接的 Desktop 版本。
- **Remotion** 的 [renderMedia](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/renderer/src/render-media.ts) 与 [stitchFramesToVideo](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/renderer/src/stitch-frames-to-video.ts) 分担渲染与编码。播放器与渲染器由使用方工程提供。
- **时间轴交接** 可对照 [OpenStoryline 编排节点](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/src/open_storyline/nodes/core_nodes/plan_timeline.py) 与 [Open Artifacts 剪口联动](https://github.com/openartifactsai/open-artifacts/blob/292c4e78f6a95a1f1b460bae579b75ca5f042e37/packages/motion-core/src/video-clips/trim-pins.ts)。两侧需分别核对源素材入出点、节目时间和帧率。这里未实现工作台间的自动互转。
- **FFmpeg** 可承担媒体解码、预览帧编码和音频测量。HTML 预览用 Chromium 执行原组件和 GSAP 时间线。

## 仍待核验

[VerticalTicker](https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/remotion-3d-ticker/assets/VerticalTicker.tsx)、[Auto Motion 提示词](https://github.com/vibe-motion/auto-motion/blob/17ead629d010f7e5495f645d46fafd6876482c32/PROMPT.md) 和 [Locomotion](https://github.com/locomotion-pro/locomotion/blob/d42711f950c2c6776056df4d9c7c729d4490ba50/README.md) 只留发现链接。当前未确定分发条件，调用和测试均不依赖它们。素材包缺项可用 `python scripts/library.py find --status gap` 查看。
