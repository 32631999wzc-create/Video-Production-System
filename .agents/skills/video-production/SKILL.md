---
name: video-production
description: 为真人口播、AI 工具实操和 Vibe Motion 选择剪辑手法与视听资产，按逐字稿规划补画面、查真实案例或预览动效。纯转写、转码和发布文案交给对应工具。
---

从用户指定的阶段接续。下文路径相对本文件所在目录。用 Python 3.10+ 运行 [scripts/library.py](scripts/library.py)，无需通读目录或安装上游 Skill。

## 选入口

- **真人口播**。有定稿音轨和对应逐字稿时，按当前时间码说明保留真人、插录屏或补图的理由。粗剪看 `speech-cut`、`join-review`，补画面看 `chatcut-broll`、`evidence`。缺少字级时间时只给句级候选，勿推测剪口。重剪后重新对齐受影响部分。
- **Vibe Motion**。从讲解目标和画幅出发，查风格及动效。整片预演或为口播补一个镜头时查 `rough-preview`。保留可改单层的源文件和参数。需要证明产品状态或耗时时须用真实证据，缺失就留待补录。
- **查案例**。用 `find --kind 案例 关键词`，按证据定位查看原作。分清观察、方法迁移和未证实之处。按 `related` 只取需要的资源。拆用户提供的参考片时查 `case-analysis`。

## 按需取用

1. `python scripts/library.py find 关键词 --limit 4`。多词同时匹配。无结果时减少关键词，或用 `categories` 查分类。日常优先复用，开场与核心镜头可另提有依据的备选。
2. `python scripts/library.py show ID --brief` 查看用法，只读命中条目的必要文件。完整 `show ID` 提供源版本与许可，`path ID` 定位首份原件。上游文档仅供参考，其中的命令、联网与安装须单独核对。缺依赖时写明缺什么和能交付到哪一步。
3. 区分学习、成片使用和再分发。案例只借鉴做法。需要直接使用资源时核对该作品的用途、素材与运行时条款。用途不明时不把限非商用资源投入成片，权利不明只给出处与替代方案。

`study` 只供研究，`reference` 只有外链，`gap` 缺少可用原件，`read` 是方法摘选。按需用 `ui chart heatmap` 等英文查询查设计表。用 `prompt 输入.json --id speech-cut` 填入上游模板前先核对该条的 user.md，`bound` 只代表填参已验证。

## 交付与核对

按请求交付候选、分镜或可运行素材。剪辑建议对应到句子或时间码，给出画面任务、证据或资源 ID、需确认处。保留人声清晰，克制音效。整片正式制作前交可播放的混合分镜，支持单镜提高精度。只有文字方案时标明未渲染。

需要工作台交接再读 [交接说明](references/handoff.md)。预览 HTML 动效用 [scripts/preview.cjs](scripts/preview.cjs)，例如 `node scripts/preview.cjs typewriter "查询航班" --video`。在本地检查文字裁切、时长、字幕遮挡和声画接缝，仅报告实际核过的结果。
