# 粗剪策略

[个人导演策略库](../README.md) · [状态与使用限制](../../README.md) · [逐文件授权](../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 主张与证据顺序 · Yomage 内容审核

`content-review` · Skill · 方法摘选 · 引自内容理解与叙事策略

先读中英双语确认节点与反馈处理，必要时查总 Skill。宿主命令、其他脚本和审核界面未内置。

[first-approval-and-style-gates.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/first-approval-and-style-gates.md) · [creator-feedback-review.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/creator-feedback-review.md) · [SKILL.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/SKILL.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/first-approval-and-style-gates.md)

### 剪口复核 · 剪口播审核页

`cut-audit` · Skill · 外部链接

优先复用现有转写，核对原有云依赖

[上游 1](https://github.com/Backtthefuture/videocut-skills/blob/72edd72f3d7ce9e6a41c902abb0cc10ed8323da6/%E5%89%AA%E5%8F%A3%E6%92%AD/SKILL.md) · [上游 2](https://github.com/Backtthefuture/videocut-skills/blob/72edd72f3d7ce9e6a41c902abb0cc10ed8323da6/%E5%89%AA%E5%8F%A3%E6%92%AD/scripts/generate_review.js)

### 口误与重复 · OpenStoryline 口播清洗

`speech-cut` · Prompt · 已测填参

用 `prompt --id speech-cut` 填写原中文提示词，需当前句和字级时间。执行剪辑节点另需 OpenStoryline。

[system.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/speech_rough_cut/zh/system.md) · [user.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/speech_rough_cut/zh/user.md) · [SKILL.md](../../sources/FireRedTeam/FireRed-OpenStoryline/.storyline/skills/speech_rough_cut_skill/SKILL.md) · [原件](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/prompts/tasks/speech_rough_cut/zh/system.md)

### 听感与接缝 · Yomage 句首句尾复核

`join-review` · 方法 · 方法摘选 · 引自审片与质量评估

复核剪口两侧原声、停顿分类和试听位置。反馈表沿用上游示例，未附其余自动审片脚本。

[dialogue-join-audit.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/dialogue-join-audit.md) · [creator-feedback-review.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/creator-feedback-review.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/dialogue-join-audit.md)

### 真人和补画面 · ChatCut 口播与 B-roll 指南

`chatcut-broll` · 方法 · 方法摘选 · 引自画面与素材选择策略

读取 ChatCut 公开版 B-roll 子指南，执行前核对所用宿主参数。

[b-roll.md](../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/b-roll.md) · [原件](https://github.com/ChatCut-Inc/agent-plugin/blob/7354dc0ad0d2122efbb1d69ed6094ed723e5dbd9/codex/skills/talking-head-guide/references/b-roll.md)
