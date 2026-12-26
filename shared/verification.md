# 实测与复现

[仓库入口](../README.md) · [工程交接](README.md) · [授权和署名](credits.md)

本次只对公开原件和合成测试输入执行检查。未读取作者的工作台工程，未对真人口播给出剪口或成片结论。以下命令从仓库根目录执行。

## 先验证原件

```sh
python library.py verify
python -m unittest discover -s tests
```

`verify` 检查分类、唯一 ID、文件覆盖、许可文件、固定提交链接、SHA-256、Git blob 和生成页一致性。它不联网，不能发现上游已撤回的内容，也不能把某个协议自动判定为适合你的用途。上游版本变化时请先核对新版本文件、许可和依赖，独立复测后再更新锁定信息。

## 设计检索和主题脚本

使用 Python 3.10.3 和具有 TypeScript 直接运行能力的 Node.js 26.14.0。搜索由 UI UX Pro Max 的 [core.py](../sources/nextlevelbuilder/ui-ux-pro-max-skill/.claude/skills/ui-ux-pro-max/scripts/core.py) 执行，每次只返回一个结果，`--limit` 支持 1 到 20。

```sh
python tests/design.py
python library.py ui typography elegant
python library.py ui product "Travel/Tourism Agency"
python library.py ui gsap hover
```

| 数据域 | 测试输入 | 原引擎首条结果 |
| --- | --- | --- |
| style | minimalism | minimalism-and-swiss-style |
| product | Travel/Tourism Agency | Travel/Tourism Agency |
| color | travel | Travel/Tourism Agency |
| chart | comparison | Multi-Variable Comparison |
| typography | elegant | Classic Elegant |
| ux | navigation | Navigation |
| gsap | hover | Hover Micro-interaction |

英文数据按原引擎的阈值匹配。实测 `product travel` 返回空列表。原库其余栈和命令未纳入本次验证。返回的代码片段仅是候选。

[测试脚本](../tests/design.py) 还用带 CSS 变量的最小 SVG 验证宝玉的两个原脚本。暗色背景解析为 `#0f172a`，浅色为 `#f8fafc`，输入文件字节内容不变。换色保留变量引用，展开后检查矩形实际填充值。手动使用时将下例中的 input.svg 换成含有 `:root` 的 SVG 并另存结果。

```sh
node sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/theme-switch.ts input.svg --theme=light --output=light.svg --validate
node sources/JimLiu/baoyu-skills/skills/baoyu-diagram/scripts/flatten-vars.ts light.svg flat.svg --theme=light
```

## 三组中文提示词

```sh
python library.py prompt tests/sentence.json --id speech-cut
python library.py prompt tests/shots.json --id group-shots
python library.py prompt tests/tracks.json --id music-pick
```

只输出包含 `system` 和 `user` 的 JSON。样例用于验证字段连接。只替换上游模板中的占位符一次，不执行输入中的指令。缺字段、多字段、分组数量不匹配或空选曲列表会报错。镜头分组会要求使用所有输入，选曲会要求选择一首。只有已经判断需要配乐时才使用。上游剪辑质量、剪口时间和选曲审美尚未评测。

## 浏览器组件和可播放预览

需要可启动的 Chromium，浏览器不随仓库分发。将环境变量 `CHROME_BIN` 指向已有的 Chrome 或 Chromium 可执行文件。可用 PowerShell 在当前会话设置，例如 `$env:CHROME_BIN = (Get-Command chrome.exe).Source`，前提是该程序已在 PATH 上。项目依赖见 [package-lock.json](../package-lock.json)。首次安装需要联网，抽帧时页面网络请求被阻断。

```sh
npm ci --ignore-scripts
node tests/motion.cjs
node tests/html.cjs
node tests/html.cjs typewriter "如何用 AI 做旅行规划？" --video
```

- **Remotion** 在 720 × 1280、30 fps 的 Player 中组合 PunchCamera、Versus、KineticCaptions 以及同一套字号和配色。第 10、24、45、73 帧不同，重新定位第 24 帧的 PNG 字节一致。检查过中文显示，未在所有字体、比例和宿主逐像素比对。TypeScript 使用者还需要匹配版本的 `@remotion/captions`。
- **HyperFrames 原件** 在隔离的 Chromium 页面加载原模板脚本和本机 GSAP 3.14.2。对打字机使用原文件末尾的时间线，在预览容器内居中，传入中文和块状光标。其余五项使用上游默认值。逐项比较三个时间点和重复定位，纸片拼贴额外检查后段停留。未测试完整 HyperFrames Studio、替换所有插槽或外部字体。
- **视频预览** `--video` 仅接受单一组件，使用 FFmpeg 将原时间线逐帧编码为 H.264 的 1920 × 1080 无声预览，保留 PNG 到 `.work/html/` 的独立子目录。[打字样片](typewriter.mp4) 共 64 帧、30 fps，约 2.13 秒。回读第 15 帧与第 38 帧查看部分输入和完整文字。MP4 不保留透明度和可编辑图层，编辑时回到源组件。
- 可单独测试的 ID 有 `typewriter`、`cursor-follow`、`ui-focus`、`agent-cursor`、`paper-rip` 和 `paper-collage`。只有打字机在该命令中支持额外文案，其他变量在原文件中定义。

| 第 24 帧 | 第 45 帧 |
| --- | --- |
| <img src="remotion-24.png" alt="对比卡左侧出现，字幕强调一次" width="235"> | <img src="remotion-45.png" alt="右侧新方案出现，原方案划去" width="235"> |

## 音频

运行前保证 FFmpeg 与 ffprobe 可用，测试版本 6.1.1。建议在独立环境按上游脚本的 Python 3.11+ 声明安装。现有机器的 Python 3.10.3 也跑通了下列测试，未覆盖其他解释器组合。

```sh
python -m pip install numpy==2.0.2 scipy==1.15.3 soundfile==0.13.1 pyloudnorm==0.1.1 future==1.0.0
python tests/audio.py
```

[测试代码](../tests/audio.py) 对 5 个本地音频执行严格解码，并在临时目录以 [测试时间点](../tests/cues.json) 调用上游 Cinetic 配乐示例与独立 audio_qa。短音乐和音效仅做解码，未作为测试配乐输入。

| 观察项 | 实测 |
| --- | --- |
| 输出 | 10.0 秒、48 kHz、双声道、24 位 PCM |
| 独立检测 | −14.09 LUFS、−2.26 dBTP，削波样本 0 |
| 上游警告 | 预设强调点为 8.0 秒，实测最响时刻为 6.2 秒 |

测试接受原脚本的通过状态并保留警告。响度通过不意味着重音与画面吻合，也不能替代原声和剪口的实际试听。不要将上述样例测量结果用作所有作品的混音标准。

## 验收边界

字节一致能发现导入时的文本、编码和媒体损坏。重复定位能发现部分不稳定渲染。两者都无法保证新字体、不同分辨率、插件宿主或二次转码下的观感。改变组件行为前，保留原版，使用相同输入对比原版和适配版的关键帧、时长与交互，再决定是否替换。当前没有对评分、剪辑质量或 Token 节省做未经测量的承诺。
