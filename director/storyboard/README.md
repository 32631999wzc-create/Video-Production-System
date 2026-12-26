# 镜头语言与分镜设计

[个人导演策略库](../README.md) · [状态与使用限制](../../README.md) · [逐文件授权](../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 分镜预演 · Open Artifacts 混合分镜

`rough-preview` · Workflow · 方法摘选

按原文 The first batch 查场景记录、占位和单镜替换机制。实际播放需原宿主的场景接口。

[rough-cut.md](../../sources/openartifactsai/open-artifacts/artifact-types/motion/reference/rough-cut.md) · [原件](https://github.com/openartifactsai/open-artifacts/blob/292c4e78f6a95a1f1b460bae579b75ca5f042e37/artifact-types/motion/reference/rough-cut.md)

### 叙事组织 · OpenStoryline 镜头分组

`group-shots` · Prompt · 已测填参 · 引自内容理解与叙事策略

用 prompt --id group-shots 传 clip_captions、clip_number 和 user_request。原流程要求用完输入，仅传预选片段。

[system.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/group_clips/zh/system.md) · [user.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/group_clips/zh/user.md) · [SKILL.md](../../sources/FireRedTeam/FireRed-OpenStoryline/.storyline/skills/default_editing_workflow_skill/SKILL.md) · [原件](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/prompts/tasks/group_clips/zh/system.md)

### 声画剪接 · Vidmoat 声画剪接与 Adobe J-cut / L-cut 说明

`split-edit` · Skill · 方法摘选

参照原 J/L cut 的声画偏移和余量方法，宿主命令仅适用 Vidmoat。

[SKILL.md](../../sources/vidmoat/skills/skills/vidmoat/j-l-cuts/SKILL.md) · [上游 1](https://www.adobe.com/creativecloud/video/post-production/cuts-in-film/l-and-j-cut.html) · [原件](https://github.com/vidmoat/skills/blob/ec2c2a944a2d4524d4b3affc6af315511946d6b5/skills/vidmoat/j-l-cuts/SKILL.md)

### 音效与叙事 · SFX 方法与 Randy Thom 访谈链接

`sfx-direction` · 方法 · 方法摘选 · 引自声音设计策略

查动作音和效果处理方法，按需选用。未附 foley.py，访谈只提供原始链接。

[sfx.md](../../sources/salomonMuriel/media-production-skills/skills/sound-design/references/sfx.md) · [上游 1](https://blog.frame.io/2021/07/14/art-of-the-cut-audio-design-skywalker-sound-randy-thom/) · [原件](https://github.com/salomonMuriel/media-production-skills/blob/6ba42845c9d355776fb10091e47ee32e035509fc/skills/sound-design/references/sfx.md)
