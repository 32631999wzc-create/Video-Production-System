# 内容理解与叙事策略

[个人导演策略库](../README.md) · [状态与使用限制](../../README.md) · [逐文件授权](../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 主张与证据顺序 · Yomage 内容审核

`content-review` · Skill · 方法摘选

先读中英双语确认节点与反馈处理，必要时查总 Skill。宿主命令、其他脚本和审核界面未内置。

[first-approval-and-style-gates.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/first-approval-and-style-gates.md) · [creator-feedback-review.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/references/creator-feedback-review.md) · [SKILL.md](../../sources/yomage-ai/ai-video-director-skill/skill/ai-video-director/SKILL.md) · [原件](https://github.com/yomage-ai/ai-video-director-skill/blob/04cc09d77c631440f964a614bebea2a318c037b3/skill/ai-video-director/references/first-approval-and-style-gates.md)

### 叙事组织 · OpenStoryline 镜头分组

`group-shots` · Prompt · 已测填参

用 prompt --id group-shots 传 clip_captions、clip_number 和 user_request。原流程要求用完输入，仅传预选片段。

[system.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/group_clips/zh/system.md) · [user.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/group_clips/zh/user.md) · [SKILL.md](../../sources/FireRedTeam/FireRed-OpenStoryline/.storyline/skills/default_editing_workflow_skill/SKILL.md) · [原件](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/prompts/tasks/group_clips/zh/system.md)

### 口误与重复 · OpenStoryline 口播清洗

`speech-cut` · Prompt · 已测填参 · 引自粗剪策略

用 `prompt --id speech-cut` 填写原中文提示词，需当前句和字级时间。执行剪辑节点另需 OpenStoryline。

[system.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/speech_rough_cut/zh/system.md) · [user.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/speech_rough_cut/zh/user.md) · [SKILL.md](../../sources/FireRedTeam/FireRed-OpenStoryline/.storyline/skills/speech_rough_cut_skill/SKILL.md) · [原件](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/prompts/tasks/speech_rough_cut/zh/system.md)
