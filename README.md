# Video Production System

[video-production](.agents/skills/video-production/SKILL.md) 为口播剪辑、产品演示和程序化动效提供可检索的外部资源。用 Codex 打开本仓库，可按任务调用 `$video-production`。迁往其他项目时复制整个 `.agents/skills/video-production/`，保留随附授权。

| 从哪里开始 | 适用任务 |
| --- | --- |
| 导演策略 · 9 类 | 内容与叙事、节奏、粗剪、分镜、选材、包装、声音、审片、剪辑案例 |
| 视觉 · 10 类 | 风格、排版、材质、布局、UI/UX、图形、动效、素材、模板、视觉案例 |
| 声音 · 6 类 | 配乐、音效、环境音、人声、音频处理、声音生成 |

## 在仓库根目录调用

```sh
python library.py find 口播 --limit 4
python library.py find --kind 案例
python library.py show bughunter-demo --brief
python library.py show typewriter --brief
python library.py ui color travel
python library.py verify
```

检索、校验和提示词填参使用 Python 3.10+。条目内的脚本命令相对 Skill 目录。进入该目录后，可以用 `python scripts/library.py prompt 输入.json --id speech-cut` 填写上游提示词，字段见同条目的 user.md。只返回模型输入，不自动剪片。

可选 HTML 预览需 Chromium 和 Node.js。在 Skill 目录执行 `npm install --prefix scripts --ignore-scripts --no-package-lock`，将 `CHROME_BIN` 指向浏览器可执行文件。执行 `node scripts/preview.cjs typewriter "查询航班"` 取样帧，加 `--video` 用 FFmpeg 导出无声 MP4。输出留在当前目录的 `out/`，保留原件以便修改。

[资源目录](.agents/skills/video-production/references/catalog.json) · [案例](.agents/skills/video-production/references/cases.json) · [工作台交接](.agents/skills/video-production/references/handoff.md) · [来源与许可](NOTICE.md)

案例提供原作定位、可借鉴的动作、证据局限与关联资源。用 `show ID --brief` 看单条，完整 `show ID` 可查上游文件与随附许可。案例分析仅供学习，商业作品或分发模板前请按使用方式核权。根目录 [MIT](LICENSE) 只适用于本项目自有部分。
