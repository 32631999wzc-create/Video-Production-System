# 审片与质量评估

[个人导演策略库](../README.md) · [状态与使用限制](../../README.md) · [逐文件授权](../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 分镜预演 · Open Artifacts 混合分镜

`rough-preview` · Workflow · 方法摘选 · 引自镜头语言与分镜设计

按原文 The first batch 查场景记录、占位和单镜替换机制。实际播放需原宿主的场景接口。

[rough-cut.md](../../sources/openartifactsai/open-artifacts/artifact-types/motion/reference/rough-cut.md) · [原件](https://github.com/openartifactsai/open-artifacts/blob/292c4e78f6a95a1f1b460bae579b75ca5f042e37/artifact-types/motion/reference/rough-cut.md)

### 剪口复核 · 剪口播审核页

`cut-audit` · Skill · 外部链接 · 引自粗剪策略

优先复用现有转写，核对原有云依赖

[上游 1](https://github.com/Backtthefuture/videocut-skills/blob/72edd72f3d7ce9e6a41c902abb0cc10ed8323da6/%E5%89%AA%E5%8F%A3%E6%92%AD/SKILL.md) · [上游 2](https://github.com/Backtthefuture/videocut-skills/blob/72edd72f3d7ce9e6a41c902abb0cc10ed8323da6/%E5%89%AA%E5%8F%A3%E6%92%AD/scripts/generate_review.js)

### 听感与接缝 · Yomage 句首句尾复核

`join-review` · 方法 · 方法摘选

复核剪口两侧原声、停顿分类和试听位置。反馈表沿用上游示例，未附其余自动审片脚本。

[dialogue-join-audit.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/dialogue-join-audit.md) · [creator-feedback-review.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/creator-feedback-review.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/dialogue-join-audit.md)

### 响度与音轨比对 · 音频响度与削波检测

`audio-qa` · 脚本 · 音频测试 · 引自音频处理

传入音视频文件路径并指定 --report-dir 和 --json。使用 FFmpeg、ffprobe 及 NumPy。

[audio_qa.py](../../sources/salomonMuriel/media-production-skills/skills/sound-design/scripts/audio_qa.py) · [原件](https://github.com/salomonMuriel/media-production-skills/blob/6ba42845c9d355776fb10091e47ee32e035509fc/skills/sound-design/scripts/audio_qa.py)

### 操作证据 · Yomage 证据区域与精剪

`evidence` · 方法 · 方法摘选 · 引自画面与素材选择策略

按真实界面状态选择原录屏、静态截图或局部聚焦，复核证据区域。

[evidence-state-roi-audit.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/evidence-state-roi-audit.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/evidence-state-roi-audit.md)
