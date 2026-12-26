# 音频处理

[声音分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 人声避让 · ChatCut 轨道角色与 Vidmoat ducking

`ducking` · 方法 · 方法摘选

查轨道角色与侧链示例，防止重复压低。未附 Vidmoat 的 duck_envelope.py。

[audio-and-music.md](../../../sources/ChatCut-Inc/agent-plugin/codex/skills/talking-head-guide/references/audio-and-music.md) · [SKILL.md](../../../sources/vidmoat/skills/skills/core/audio-ducking/SKILL.md) · [ffmpeg-recipes.md](../../../sources/vidmoat/skills/skills/core/audio-ducking/references/ffmpeg-recipes.md) · [原件](https://github.com/ChatCut-Inc/agent-plugin/blob/7354dc0ad0d2122efbb1d69ed6094ed723e5dbd9/codex/skills/talking-head-guide/references/audio-and-music.md)

### 响度与音轨比对 · 音频响度与削波检测

`audio-qa` · 脚本 · 音频测试

传入音视频文件路径并指定 --report-dir 和 --json。使用 FFmpeg、ffprobe 及 NumPy。

[audio_qa.py](../../../sources/salomonMuriel/media-production-skills/skills/sound-design/scripts/audio_qa.py) · [原件](https://github.com/salomonMuriel/media-production-skills/blob/6ba42845c9d355776fb10091e47ee32e035509fc/skills/sound-design/scripts/audio_qa.py)

### 混音 · 按提示点混合人声与其他音轨

`cue-mix` · 脚本 · 外部链接

需配套 foley.py、lib_audio 和原 cues 模型。不可直接单文件运行，暂保留上游入口。

[上游 1](https://github.com/salomonMuriel/media-production-skills/blob/6ba42845c9d355776fb10091e47ee32e035509fc/skills/sound-design/scripts/mix.py)
