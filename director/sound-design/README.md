# 声音设计策略

[个人导演策略库](../README.md) · [状态与使用限制](../../README.md) · [逐文件授权](../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 人声避让 · ChatCut 轨道角色与 Vidmoat ducking

`ducking` · 方法 · 方法摘选 · 引自音频处理

查轨道角色与侧链示例，防止重复压低。未附 Vidmoat 的 duck_envelope.py。

[audio-and-music.md](../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/audio-and-music.md) · [SKILL.md](../../sources/vidmoat/skills/skills/core/audio-ducking/SKILL.md) · [ffmpeg-recipes.md](../../sources/vidmoat/skills/skills/core/audio-ducking/references/ffmpeg-recipes.md) · [原件](https://github.com/ChatCut-Inc/agent-plugin/blob/7354dc0ad0d2122efbb1d69ed6094ed723e5dbd9/codex/skills/talking-head-guide/references/audio-and-music.md)

### 停顿与留白 · Chris McCaleb 访谈

`silence` · 方法 · 外部链接 · 引自剪辑节奏与信息密度

引用编辑经验，不复制节目素材

[上游 1](https://blog.frame.io/2017/05/08/edit-with-silence/)

### 声画剪接 · Vidmoat 声画剪接与 Adobe J-cut / L-cut 说明

`split-edit` · Skill · 方法摘选 · 引自镜头语言与分镜设计

参照原 J/L cut 的声画偏移和余量方法，宿主命令仅适用 Vidmoat。

[SKILL.md](../../sources/vidmoat/skills/skills/vidmoat/j-l-cuts/SKILL.md) · [上游 1](https://www.adobe.com/creativecloud/video/post-production/cuts-in-film/l-and-j-cut.html) · [原件](https://github.com/vidmoat/skills/blob/ec2c2a944a2d4524d4b3affc6af315511946d6b5/skills/vidmoat/j-l-cuts/SKILL.md)

### 混音 · 按提示点混合人声与其他音轨

`cue-mix` · 脚本 · 外部链接 · 引自音频处理

需配套 foley.py、lib_audio 和原 cues 模型。不可直接单文件运行，暂保留上游入口。

[上游 1](https://github.com/salomonMuriel/media-production-skills/blob/6ba42845c9d355776fb10091e47ee32e035509fc/skills/sound-design/scripts/mix.py)

### 配乐选择 · OpenStoryline 中文选曲

`music-pick` · Prompt · 已测填参

用 prompt --id music-pick 传 candidates 和 user_request。只传有权使用的非空候选集，原提示强制选择一条。

[system.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/select_bgm/zh/system.md) · [user.md](../../sources/FireRedTeam/FireRed-OpenStoryline/prompts/tasks/select_bgm/zh/user.md) · [原件](https://github.com/FireRedTeam/FireRed-OpenStoryline/blob/c9e945215586f45c12a61c1951ee9a8e9c43a027/prompts/tasks/select_bgm/zh/system.md)

### 音效与叙事 · SFX 方法与 Randy Thom 访谈链接

`sfx-direction` · 方法 · 方法摘选

查动作音和效果处理方法，按需选用。未附 foley.py，访谈只提供原始链接。

[sfx.md](../../sources/salomonMuriel/media-production-skills/skills/sound-design/references/sfx.md) · [上游 1](https://blog.frame.io/2021/07/14/art-of-the-cut-audio-design-skywalker-sound-randy-thom/) · [原件](https://github.com/salomonMuriel/media-production-skills/blob/6ba42845c9d355776fb10091e47ee32e035509fc/skills/sound-design/references/sfx.md)
