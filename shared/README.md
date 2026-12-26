# 工程交接与待查来源

[总览](../README.md) · [验证与复现](verification.md) · [上游版本](../catalog/upstream.lock.json)

## 两种制作方式怎样共用资源

| 工作 | 决策入口 | 可交接的内容 | 能力边界 |
| --- | --- | --- | --- |
| Vibe Motion | [分镜与占位](../director/storyboard/README.md) · [风格](../audiovisual/visual/styles/README.md) | Open Artifacts 的场景记录与占位方式可供参考。选中镜头可取 [动效原件](../audiovisual/visual/motion/README.md) 在对应宿主用参数替换 | 可离线测试单一组件。全片播放与单镜替换还需宿主 |
| 真人口播 | [粗剪](../director/rough-cut/README.md) · [操作证据](../director/footage/README.md) · [剪口复核](../director/review/README.md) | 上游中文提示词可填入字级时间。真人画面、逐字稿与录屏留在作品侧，分镜引用选定音轨的时间码 | 模板填参未调用模型，不会修改 ChatCut 工程。打字动画不能作为真实响应耗时的证据 |
| 合成与审片 | [音频处理](../audiovisual/sound/processing/README.md) · [声音设计](../director/sound-design/README.md) | 保留源文件、变量、时间基准和生成片段。导入工作台后可据此局部重做 | 导入 MP4 后只能整片裁切，文字与图层须回到组件工程修改 |

## 工作台和时间线

- **ChatCut** 可从 [Yomage 的交接说明](../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/chatcut-handoff.md) 查阅宿主如何接收剪辑决策。此处保存上游方法，具体可用操作仍取决于连接的 Desktop 版本。
- **Remotion** 的 [renderMedia](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/renderer/src/render-media.ts) 与 [stitchFramesToVideo](https://github.com/remotion-dev/remotion/blob/7455387a323ffd9bbaf059886b6e7f47fa6b7071/packages/renderer/src/stitch-frames-to-video.ts) 分担渲染与编码。这里用 Player 复查帧，未打包渲染器。
- **时间轴交接** 可对照 [OpenStoryline 编排节点](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/src/open_storyline/nodes/core_nodes/plan_timeline.py) 与 [Open Artifacts 剪口联动](https://github.com/openartifactsai/open-artifacts/blob/292c4e78f6a95a1f1b460bae579b75ca5f042e37/packages/motion-core/src/video-clips/trim-pins.ts)。两侧需分别核对源素材入出点、节目时间和帧率。这里未实现工作台间的自动互转。
- **FFmpeg** 在本次复现中承担五份媒体解码、预览帧编码和音频测量。HTML 预览用 Chromium 执行原组件和 GSAP 时间线。

## 仍待核验

[VerticalTicker](https://github.com/vibe-motion/skills/blob/f558ec411484b7b20893dff0a1d4408dd386044c/remotion-3d-ticker/assets/VerticalTicker.tsx)、[Auto Motion 提示词](https://github.com/vibe-motion/auto-motion/blob/17ead629d010f7e5495f645d46fafd6876482c32/PROMPT.md) 和 [Locomotion](https://github.com/locomotion-pro/locomotion/blob/d42711f950c2c6776056df4d9c7c729d4490ba50/README.md) 只留发现链接。当前未确定分发条件，调用和测试均不依赖它们。素材包缺项可用 `python library.py find --status gap` 查看。
