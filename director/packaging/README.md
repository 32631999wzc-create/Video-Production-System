# 视觉包装与精剪策略

[个人导演策略库](../README.md) · [状态与使用限制](../../README.md) · [逐文件授权](../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 字幕和图形层级 · ChatCut 字幕卡与 MG

`chatcut-mg` · 方法 · 方法摘选

查询字幕卡与 MG 的原生处理方式。公开插件指南需与本机工具逐项匹配。

[captions.md](../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/captions.md) · [motion-graphics.md](../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/motion-graphics.md) · [原件](https://github.com/ChatCut-Inc/agent-plugin/blob/7354dc0ad0d2122efbb1d69ed6094ed723e5dbd9/codex/skills/talking-head-guide/references/captions.md)

### 字幕断句 · Yomage 语义分页

`semantic-pages` · 方法 · 方法摘选

在标注过的逐字稿中按语义检查断句，再交给字幕模板。

[caption-semantic-pagination.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/caption-semantic-pagination.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/caption-semantic-pagination.md)

### 操作证据 · Yomage 证据区域与精剪

`evidence` · 方法 · 方法摘选 · 引自画面与素材选择策略

按真实界面状态选择原录屏、静态截图或局部聚焦，复核证据区域。

[evidence-state-roi-audit.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/evidence-state-roi-audit.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/evidence-state-roi-audit.md)

### 节奏变化 · Vidmoat pacing

`pacing` · Skill · 方法摘选 · 引自剪辑节奏与信息密度

读取节奏与动作剪接建议。Vidmoat 字段需原宿主，时长示例不作硬门槛。

[SKILL.md](../../sources/vidmoat/skills/skills/vidmoat/pacing/SKILL.md) · [原件](https://github.com/vidmoat/skills/blob/ec2c2a944a2d4524d4b3affc6af315511946d6b5/skills/vidmoat/pacing/SKILL.md)
