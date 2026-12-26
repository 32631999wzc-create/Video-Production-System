# 背景音乐

[声音分支](../README.md) · [状态与使用限制](../../../README.md) · [逐文件授权](../../../catalog/upstream.lock.json)

在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。

### 短配乐 · DURU-AI · Danmaku Short

`duru-short` · 音频 · 已解码

DURU-AI 原曲，16.032 秒 MP3。先试听并核对与口播的节奏。

[duru-danmaku-short.mp3](../../../sources/uncle-sheepsky/duru-ai-cc0-bgm/mp3/duru-danmaku-short.mp3) · [上游 1](https://github.com/uncle-sheepsky/duru-ai-cc0-bgm) · [原件](https://github.com/uncle-sheepsky/duru-ai-cc0-bgm/blob/21f08fd3e3e63454e6993666ae48a45ab7db60cc/mp3/duru-danmaku-short.mp3)

### 程序化配乐 · Cinetic 配乐渲染

`score-render` · 脚本 · 音频测试 · 引自声音生成能力

score.py 读取 cues 和 score-map。按测试说明提供独立输出目录，勿对原始音频目录使用 --stems。 测试的最响时刻早于设定强调点，合片前须复核。

[score.py](../../../sources/jdjf39/video-creator-skills/skills/cinetic/scripts/audio/score.py) · [synth.py](../../../sources/jdjf39/video-creator-skills/skills/cinetic/scripts/audio/synth.py) · [master.py](../../../sources/jdjf39/video-creator-skills/skills/cinetic/scripts/audio/master.py) · [原件](https://github.com/jdjf39/video-creator-skills/blob/14eff9f5a5d65470d9c3151d13a8aa96a8ef6968/skills/cinetic/scripts/audio/score.py)

### 配乐结构 · Cinetic 分段配乐示例

`score-map` · 配置 · 音频测试

示例包含 120 BPM、分段、和声与 @lockup 锚点，和 score-render 一起调用。

[score.json](../../../sources/jdjf39/video-creator-skills/skills/cinetic/assets/remotion-starter/audio/score.json) · [原件](https://github.com/jdjf39/video-creator-skills/blob/14eff9f5a5d65470d9c3151d13a8aa96a8ef6968/skills/cinetic/assets/remotion-starter/audio/score.json)
