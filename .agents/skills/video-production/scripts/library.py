"""Local video resource lookup. Only explicit ui/preview commands run upstream code."""
import argparse
import hashlib
import json
import re
import runpy
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name):
    return json.loads((ROOT / "references" / (name + ".json")).read_text(encoding="utf-8"))


catalog = load("catalog")
CATEGORIES = catalog["categories"]
ASSETS = catalog["items"] + load("cases")
BY_ID = {r["id"]: r for r in ASSETS}
STATUS = {
    "queried": "已测查询", "theme-test": "已测换色",
    "read": "方法摘选", "study": "只供分析", "rendered": "已测帧",
    "decoded": "已解码", "audio-test": "音频测试", "parsed": "结构检查",
    "bound": "已测填参", "reference": "外部链接", "gap": "缺项或私有",
}
DOMAINS = ("style", "product", "color", "chart", "typography", "ux", "gsap")


def ui(domain, query, limit=1):
    """Pass an explicit domain to the pinned upstream search function."""
    script = BY_ID["ui-search"]["files"][0]
    check(hashlib.sha256((ROOT / script).read_bytes()).hexdigest() == load("upstream.lock")[script]["sha256"], script)
    search = runpy.run_path(str(ROOT / script))["search"]
    result = search(query, domain=domain, max_results=limit)
    if result.get("count") == 0:
        result["hint"] = "没有达到上游匹配条件，请尝试英文术语或具体产品类别。"
    return result


def find(words, status=None, kind=None):
    for item in ASSETS:
        if status and item["status"] != status:
            continue
        if kind and kind.casefold() != item["kind"].casefold():
            continue
        fields = [item[k] for k in ("id", "category", "title", "topic", "keywords", "kind")]
        names = [Path(f).name for f in item["files"] if not f.endswith("/SKILL.source.md")]
        corpus = " ".join(fields + item["also"] + names + [CATEGORIES[item["category"]]]).casefold()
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

    if key == "speech-cut":
        current = data["curr_asr_sentence_info"]
        if (not isinstance(current, dict) or not {"text", "start", "end", "timestamp"} <= current.keys()
                or not isinstance(current["text"], str) or not current["text"].strip()
                or not isinstance(current["timestamp"], list) or not current["timestamp"]):
            raise ValueError("当前句需要 text、start、end 和非空字级 timestamp，不能推测剪口")
        def valid(pair):
            return (isinstance(pair, list) and len(pair) == 2 and
                    all(type(t) is int and t >= 0 for t in pair) and pair[0] <= pair[1])
        bounds = [current["start"], current["end"]]
        if not valid(bounds) or any(not valid(pair) or not (bounds[0] <= pair[0] <= pair[1] <= bounds[1])
                                    for pair in current["timestamp"]):
            raise ValueError("核对句子与字级时间区间，单位为毫秒")

    def replace(m):
        v = data[m[1]]
        return v if isinstance(v, str) else json.dumps(v, ensure_ascii=False)

    pair["user"] = token.sub(replace, pair["user"])
    return pair


def check(ok, message):
    if not ok:
        raise ValueError(message)


def verify():
    check(len(BY_ID) == len(ASSETS), "重复 ID")
    lock = load("upstream.lock")
    indexed = set()
    covered = set()
    for r in ASSETS:
        names = [r["category"], *r["also"]]
        check(len(names) == len(set(names)) and set(names) <= CATEGORIES.keys(), r["id"])
        covered.update(names)
        check(r["status"] in STATUS and r["usage"] and r["topic"] and r["kind"], r["id"])
        check(bool(r["files"]) == (r["status"] not in {"gap", "reference", "study"}), r["id"])
        check(r["status"] not in {"reference", "study"} or r.get("source"), r["id"])
        for ref in r.get("source", []):
            check(ref["url"].startswith("https://") and ref["license"], r["id"])
        if r["status"] == "study":
            check(r["kind"] == "案例" and r.get("evidence") and r.get("limit") and
                  r.get("related") and set(r["related"]) <= BY_ID.keys(), r["id"])
        indexed.update(r["files"])
    check(covered == CATEGORIES.keys(), "分类缺少入口")
    actual = {p.relative_to(ROOT).as_posix() for p in (ROOT / "assets").rglob("*")
              if p.is_file() and "__pycache__" not in p.parts}
    check(actual == lock.keys(), f"原件集合不匹配 {actual ^ lock.keys()}")
    for f, meta in lock.items():
        check(meta["license"] and meta["notices"], f)
        indexed.update(meta["notices"])
        check(all(n.split("/")[:3] == f.split("/")[:3] for n in meta["notices"]), f)
        data = (ROOT / f).read_bytes()
        check(hashlib.sha256(data).hexdigest() == meta["sha256"], f)
        blob = f"blob {len(data)}\0".encode() + data
        check(hashlib.sha1(blob).hexdigest() == meta["gitBlob"], f)
        repo, subpath = "/".join(f.split("/")[1:3]), f.split("/", 3)[3]
        check(re.fullmatch("https://github.com/" + re.escape(repo) + "/blob/[0-9a-f]{40}/" +
                           re.escape(subpath.replace("SKILL.source.md", "SKILL.md")), meta["url"]), f)
    check(indexed == actual, f"未挂接或缺失 {indexed ^ actual}")
    return f"OK · {len(CATEGORIES)} 分类 · {len(ASSETS)} 条记录 · {len(lock)} 份原件"


def detail(item, brief=False):
    if brief:
        out = {k: v for k, v in item.items() if k not in {"keywords", "also", "category", "topic"}}
        if item["files"]:
            lock = load("upstream.lock")
            out["licenses"] = list(dict.fromkeys(lock[f]["license"] for f in item["files"]))
        return out
    lock = load("upstream.lock")
    return {**item, "upstream": {f: lock[f] for f in item["files"]}}


def main():
    parser = argparse.ArgumentParser()
    sub = parser.add_subparsers(dest="action", required=True)
    search = sub.add_parser("find")
    search.add_argument("words", nargs="*", help="空格分隔，同时匹配。可用 --kind 案例 筛选复盘")
    search.add_argument("--status", choices=STATUS)
    search.add_argument("--kind")
    search.add_argument("--limit", type=int)
    search.add_argument("--json", action="store_true")
    design = sub.add_parser("ui")
    design.add_argument("domain", choices=DOMAINS)
    design.add_argument("query")
    design.add_argument("--limit", type=int, choices=range(1, 21), default=1)
    show = sub.add_parser("show")
    show.add_argument("id")
    show.add_argument("--brief", action="store_true")
    sub.add_parser("path").add_argument("id")
    prompt = sub.add_parser("prompt")
    prompt.add_argument("input", type=Path)
    prompt.add_argument("--id", choices=[r["id"] for r in ASSETS if r["status"] == "bound"],
                        default="speech-cut")
    sub.add_parser("categories")
    sub.add_parser("verify")
    args = parser.parse_args()
    if args.action in {"path", "show"} and args.id not in BY_ID:
        parser.error("未找到该 ID，请先用 find 查名称")
    if args.action == "categories":
        results = CATEGORIES
    elif args.action == "find":
        results = [{k: row[k] for k in ("id", "category", "topic", "title", "kind", "status")}
                   for row in find(args.words, args.status, args.kind)]
        if args.limit is not None:
            if args.limit < 1:
                parser.error("--limit 需大于零")
            results = results[:args.limit]
        if not args.json:
            if not results:
                print("无匹配，请减少关键词或用 categories 查看分类")
            for r in results:
                print(" · ".join(r.values()))
            return
    elif args.action == "ui":
        results = ui(args.domain, args.query, args.limit)
    elif args.action == "show":
        results = detail(BY_ID[args.id], args.brief)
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
    print(json.dumps(results, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stderr.reconfigure(encoding="utf-8")
    try:
        main()
    except (OSError, ValueError, ImportError) as exc:
        raise SystemExit(str(exc))
