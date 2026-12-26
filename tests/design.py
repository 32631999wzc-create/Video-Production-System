"""Run the pinned Pro Max search and Baoyu theme CLIs on non-production inputs."""
import json
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from xml.etree import ElementTree

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from library import BY_ID, DOMAINS, ROOT, check, ui, verify


def main():
    print(verify())
    examples = {"style": "minimalism", "product": "Travel/Tourism Agency", "color": "travel",
                "chart": "comparison", "typography": "elegant", "ux": "navigation", "gsap": "hover"}
    check(set(examples) == set(DOMAINS), "missing search test")
    for domain, query in examples.items():
        results = ui(domain, query)
        check(results["domain"] == domain and len(results["results"]) == 1, domain)
        print(domain, results["file"], next(iter(results["results"][0].values())))
    switch, flatten, _, dark, light = (ROOT / f for f in BY_ID["svg-theme"]["files"])
    with TemporaryDirectory() as tmp:
        source = Path(tmp) / "test.svg"
        fixture = ('<svg xmlns="http://www.w3.org/2000/svg"><style>:root { --bg: #000; }</style>'
                   '<rect width="1" height="1" fill="var(--bg)"/></svg>')
        source.write_text(fixture, encoding="utf-8")
        for theme in [dark, light]:
            expected = json.loads(theme.read_text(encoding="utf-8"))["--bg"]
            out = source.with_name(theme.stem + ".svg")
            literal = source.with_name(theme.stem + "-flat.svg")
            arg = "--theme=" + theme.stem
            subprocess.run(["node", switch, source, arg, "--output=" + str(out), "--validate"],
                           check=True, stdout=subprocess.DEVNULL)
            content = out.read_text(encoding="utf-8")
            check(expected in content and "var(--bg)" in content, theme.stem)
            subprocess.run(["node", flatten, out, literal, arg], check=True, stdout=subprocess.DEVNULL)
            rect = ElementTree.parse(literal).find(".//{*}rect")
            check(rect.get("fill") == expected, "wrong output")
            print(theme.stem, expected)
        check(source.read_text(encoding="utf-8") == fixture, "input changed")


if __name__ == "__main__":
    main()
