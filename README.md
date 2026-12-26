# Video-Production-System

为真人口播、知识讲解和 AI 产品演示整理可复用的外部资源。先从导演策略查「这时需要什么画面」，再从视听资产查「用什么实现」。Vibe Motion 也可以单独调用视听资产。

**[导演策略](director/README.md)　[视觉资产](audiovisual/visual/README.md)　[声音资产](audiovisual/sound/README.md)　[工程交接](shared/README.md)　[实测与复现](shared/verification.md)**

| 想做的事 | 从这里进入 | 可用到哪一步 |
| --- | --- | --- |
| 剪一段口播 | [重复与口误](director/rough-cut/README.md) → [剪口复核](director/review/README.md) | 给上游中文提示词填入字级时间，得到待审的模型输入。保留原声供核听 |
| 展示工具操作 | [操作证据与 B-roll](director/footage/README.md) → [打字、光标和镜头跟随](audiovisual/visual/motion/README.md) | 先区分要核实的操作与辅助讲解。可换字导出[无声打字预览](shared/typewriter.mp4) |
| 做一张对比图 | [图表选型与 SVG](audiovisual/visual/graphics/README.md) → [动画对比](audiovisual/visual/motion/README.md) | 查图表选择依据、切换 SVG 主题，或在 Remotion 中看分列动画。Versus 自带否定左列的含义 |
| 试一套手账包装 | [风格](audiovisual/visual/styles/README.md) → [材质](audiovisual/visual/materials/README.md) → [拼贴与撕纸](audiovisual/visual/motion/README.md) | 用宝玉的 Morandi Journal 查色板和笔触，独立预览 HyperFrames 原效果。两者尚未合成统一风格包 |
| 做声音或拆案例 | [声音设计](director/sound-design/README.md) · [音频处理](audiovisual/sound/processing/README.md) · [剪辑案例](director/cases/README.md) | 已解码 5 个音频文件，跑过程序化配乐与响度检测。案例区提供上游拆解方法和手写案例 |

## 在终端调用

从仓库根目录运行。目录检索、原件校验、UI 查询和提示词填参只需 Python 3.10+，不需要模型密钥。

```sh
python library.py verify
python library.py find 打字机 --json
python library.py find --kind Skill
python library.py find 文字动效 --status rendered
python library.py show typewriter
python library.py path click
python library.py ui color travel --limit 2
python library.py prompt tests/sentence.json --id speech-cut
```

`find` 用空格连接多个必需关键词，输出简短候选。Agent 选定 ID 后调用 `show` 读取适用范围、相关文件、许可和固定版本链接。`path` 只返回首个本地文件的绝对路径，多文件实现请保留 `show` 列出的相对结构。外链和缺项不会被当成本地文件返回。

**可播放预览**需要 Node.js、Chromium 和 FFmpeg。[按实测环境准备依赖](shared/verification.md) 后运行下面的命令，输出写到本机 `.work/` 的独立目录中。

```sh
node tests/html.cjs typewriter "如何用 AI 做旅行规划？" --video
node tests/html.cjs paper-collage --video
```

## 怎样判断可用程度

首批有 25 个专业分类、65 条记录。其中 51 条有本地文件，11 条仅保留外部链接，3 条为缺项或私有内容。下表按条目计数，同一组件的跨分类引用只算一次。

| 状态 | 数量 | 验证范围 |
| --- | ---: | --- |
| `rendered` | 10 | 6 个 HTML 效果、3 个 Remotion 组件与一组配套参数做过抽帧和重复定位 |
| `queried` | 8 | UI UX Pro Max 原检索器和 7 组数据通过指定查询 |
| `theme-test` / `parsed` | 1 / 1 | SVG 明暗切换与变量展开已执行。飞机图标仅查 XML 结构 |
| `bound` | 3 | OpenStoryline 口播清洗、镜头分组、选曲已试填参，未向模型发送数据 |
| `decoded` / `audio-test` | 5 / 3 | 音频完整解码。配乐配置、合成脚本和独立检测脚本已联测，存在一条强调点警告 |
| `read` | 20 | 原文、规范、Prompt 或 Skill 节选可读取，部分脚本与宿主未随附 |
| `reference` / `gap` | 11 / 3 | 只留来源，或等待核权。真人形象与私人声线留在本地 |

## 文件组织与授权

- [分类](catalog/categories.json) → [条目](catalog/assets.json) → [原件清单](catalog/upstream.lock.json)。原件按上游仓库与路径存入 [sources](sources/)，每条只有一个主归属。`also` 提供交叉入口，Skill、Prompt 和组件均为载体。共享区只记录工具交接、验证和待查资源。
- 17 个上游项目的 102 份文件包括依赖、协议与署名文件。保留原始字节和 Git blob，适配放在调用端。更新条目后运行 `python library.py docs` 重建分类页，再运行 `python library.py verify`。不要在生成页单独改说明。
- [根目录 MIT](LICENSE) 适用于本仓库自有部分。第三方文件沿用各自许可，详见[来源、署名和使用条件](shared/credits.md)。本库只收录所列文件，未自动安装上游 Skill，原文中的命令和外部服务需另审。
- 私人参考片、录音、人像和项目授权文件请存于作品目录或本地 `private/`。公开目录不包含个人素材，不会自动上传或修改剪辑工程。
