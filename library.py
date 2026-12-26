"""Local, read-only discovery by default. Only 'docs' writes files."""
import argparse
import hashlib
import json
import re
import runpy
import sys
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent


def load(name):
    return json.loads((ROOT / "catalog" / (name + ".json")).read_text(encoding="utf-8"))


CATEGORIES = load("categories")
ASSETS = load("assets")
LOCK = load("upstream.lock")
BY_ID = {r["id"]: r for r in ASSETS}
STATUS = {
    "queried": "已测查询", "theme-test": "已测换色",
    "read": "方法摘选", "candidate": "待试运行", "rendered": "已测帧",
    "decoded": "已解码", "audio-test": "音频测试", "parsed": "结构检查",
    "bound": "已测填参", "reference": "外部链接", "gap": "缺项或私有",
}
BRANCHES = {"director": "个人导演策略库", "audiovisual/visual": "视觉分支",
            "audiovisual/sound": "声音分支"}
DOMAINS = ("style", "product", "color", "chart", "typography", "ux", "gsap")


def ui(domain, query, limit=1):
    """Pass an explicit domain to the pinned upstream search function."""
    script = BY_ID["ui-search"]["files"][0]
    check(hashlib.sha256((ROOT / script).read_bytes()).hexdigest() == LOCK[script]["sha256"], script)
    search = runpy.run_path(str(ROOT / script))["search"]
    return search(query, domain=domain, max_results=limit)


def find(words, status=None, kind=None):
    for item in ASSETS:
        if status and item["status"] != status:
            continue
        if kind and kind.casefold() != item["kind"].casefold():
            continue
        fields = [item[k] for k in ("id", "category", "title", "topic", "keywords", "kind")]
        names = [Path(f).name for f in item["files"]]
        corpus = " ".join(fields + item["also"] + names).casefold()
        if all(w.casefold() in corpus for w in words):
            yield item


def bind(data, key="speech-cut"):
    """Fill an OpenStoryline Chinese pair once. Never run tools or submit the result."""
    paths = BY_ID[key]["files"][:2]
    pair = {Path(f).stem: (ROOT / f).read_text(encoding="utf-8") for f in paths}
    token = re.compile(r"{{(\w+)}}")
    required = set(token.findall(pair["user"]))
    if not isinstance(data, dict) or set(data) != required:
        raise ValueError("需要字段 " + ", ".join(sorted(required)))
    if key == "group-shots":
        clips = data["clip_captions"]
        if not isinstance(clips, list) or not clips or data["clip_number"] != len(clips):
            raise ValueError("clip_number 必须等于预选片段的非零数量")
        if any(not isinstance(c, dict) or not {"clip_id", "caption", "duration"} <= c.keys()
               for c in clips):
            raise ValueError("每条片段需要 clip_id、caption 和 duration")
    if key == "music-pick":
        tracks = data["candidates"]
        if not isinstance(tracks, list) or not tracks or not all(isinstance(c, dict) and c for c in tracks):
            raise ValueError("请提供已获授权的候选曲目列表，空列表不调用选曲")

    def replace(m):
        v = data[m[1]]
        return v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)

    pair["user"] = token.sub(replace, pair["user"])
    return pair


def pages():
    yield "audiovisual", ("# 个人视听资产库\n\n[视觉分支](visual/README.md) · "
                          "[声音分支](sound/README.md) · [总览](../README.md)\n")
    for parent, label in BRANCHES.items():
        home = "../" * len(parent.split("/"))
        index = [f"# {label}", "", f"[总览]({home}README.md)", ""]
        for name, folder in CATEGORIES.items():
            if not folder.startswith(parent + "/"):
                continue
            items = [r for r in ASSETS if name in [r["category"], *r["also"]]]
            index.append(f"- [{name}]({folder.split('/')[-1]}/README.md) · " +
                         "、".join(dict.fromkeys(r["topic"] for r in items)))
            prefix = home + "../"
            out = [f"# {name}", "", f"[{label}](../README.md) · [状态与使用限制]({prefix}README.md) · "
                   f"[逐文件授权]({prefix}catalog/upstream.lock.json)", "",
                   "在仓库根目录运行 `python library.py show ID` 查看依赖文件和来源。", ""]
            for r in sorted(items, key=lambda row: (row["topic"], row["id"])):
                local = [f"[{Path(f).name}]({prefix}{quote(f)})" for f in r["files"]]
                refs = [f"[上游 {i}]({quote(ref['url'], safe=':/%')})"
                        for i, ref in enumerate(r.get("source", []), 1)]
                if r["files"]:
                    refs.append(f"[原件]({quote(LOCK[r['files'][0]]['url'], safe=':/%')})")
                origin = "" if name == r["category"] else f" · 引自{r['category']}"
                out.extend([f"### {r['topic']} · {r['title']}", "",
                            f"`{r['id']}` · {r['kind']} · {STATUS[r['status']]}{origin}", "", r["usage"], ""])
                if local or refs:
                    out.extend([" · ".join(local + refs), ""])
            yield folder, "\n".join(out)
        yield parent, "\n".join(index) + "\n"


def check(ok, message):
    if not ok:
        raise ValueError(message)


def verify():
    check(len(BY_ID) == len(ASSETS), "重复 ID")
    check(len(CATEGORIES) == len(set(CATEGORIES.values())), "分类目录重复")
    handoff = (ROOT / "shared/README.md").read_text(encoding="utf-8")
    indexed = set(re.findall(r"\]\(\.\./(sources/[^)]+)\)", handoff))
    covered = set()
    for r in ASSETS:
        names = [r["category"], *r["also"]]
        check(len(names) == len(set(names)) and set(names) <= CATEGORIES.keys(), r["id"])
        covered.update(names)
        check(r["status"] in STATUS and r["usage"] and r["topic"] and r["kind"], r["id"])
        check(bool(r["files"]) == (r["status"] not in {"gap", "reference"}), r["id"])
        check(r["status"] != "reference" or r.get("source"), r["id"])
        for ref in r.get("source", []):
            check(ref["url"].startswith("https://") and ref["license"], r["id"])
        indexed.update(r["files"])
    check(covered == CATEGORIES.keys(), "分类缺少入口")
    actual = {p.relative_to(ROOT).as_posix() for p in (ROOT / "sources").rglob("*")
              if p.is_file() and "__pycache__" not in p.parts}
    check(actual == LOCK.keys(), f"原件集合不匹配 {actual ^ LOCK.keys()}")
    for f, meta in LOCK.items():
        check(meta["license"] and meta["notices"], f)
        indexed.update(meta["notices"])
        check(all(n.split("/")[:3] == f.split("/")[:3] for n in meta["notices"]), f)
        data = (ROOT / f).read_bytes()
        check(hashlib.sha256(data).hexdigest() == meta["sha256"], f)
        blob = f"blob {len(data)}\0".encode() + data
        check(hashlib.sha1(blob).hexdigest() == meta["gitBlob"], f)
        repo, subpath = "/".join(f.split("/")[1:3]), f.split("/", 3)[3]
        check(re.fullmatch("https://github.com/" + re.escape(repo) + "/blob/[0-9a-f]{40}/" +
                           re.escape(subpath), meta["url"]), f)
    check(indexed == actual, f"未挂接或缺失 {indexed ^ actual}")
    for folder, content in pages():
        path = ROOT / folder / "README.md"
        check(path.read_text(encoding="utf-8") == content, f"请运行 docs 更新 {folder}")
    return f"OK · {len(CATEGORIES)} 分类 · {len(ASSETS)} 条记录 · {len(LOCK)} 份原件"


def main():
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="action", required=True)
    search = sub.add_parser("find")
    search.add_argument("words", nargs="*")
    search.add_argument("--status", choices=STATUS)
    search.add_argument("--kind")
    search.add_argument("--json", action="store_true")
    design = sub.add_parser("ui")
    design.add_argument("domain", choices=DOMAINS)
    design.add_argument("query")
    design.add_argument("--limit", type=int, choices=range(1, 21), default=1)
    sub.add_parser("show").add_argument("id", choices=BY_ID)
    sub.add_parser("path").add_argument("id", choices=BY_ID)
    prompt = sub.add_parser("prompt")
    prompt.add_argument("input", type=Path)
    prompt.add_argument("--id", choices=[r["id"] for r in ASSETS if r["status"] == "bound"],
                        default="speech-cut")
    sub.add_parser("docs")
    sub.add_parser("verify")
    args = parser.parse_args()
    if args.action == "find":
        results = [{k: row[k] for k in ("id", "category", "topic", "title", "kind", "status")}
                   for row in find(args.words, args.status, args.kind)]
        if not args.json:
            for r in results:
                print(" · ".join(r.values()))
            return
    elif args.action == "ui":
        results = ui(args.domain, args.query, args.limit)
    elif args.action == "show":
        item = BY_ID[args.id]
        results = {**item, "upstream": {f: LOCK[f] for f in item["files"]}}
    elif args.action == "path":
        files = BY_ID[args.id]["files"]
        if not files:
            parser.error("无本地原件，请用 show 查看来源或缺项")
        print(ROOT / files[0])
        return
    elif args.action == "prompt":
        results = bind(json.loads(args.input.read_text(encoding="utf-8-sig")), args.id)
    elif args.action == "verify":
        print(verify())
        return
    else:
        for directory, text in pages():
            path = ROOT / directory / "README.md"
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding="utf-8", newline="\n")
        return
    print(json.dumps(results, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    try:
        main()
    except (OSError, ValueError) as exc:
        raise SystemExit(str(exc))
