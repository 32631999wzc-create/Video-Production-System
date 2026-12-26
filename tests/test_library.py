import json
import os
import subprocess
import sys
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from unittest.mock import patch

import library as lib


class Catalog(unittest.TestCase):
    def test_snapshot(self):
        lib.verify()

    def test_reject_changed_content(self):
        path = next(iter(lib.LOCK))
        with patch.dict(lib.LOCK[path], sha256="0" * 64):
            with self.assertRaises(ValueError):
                lib.verify()

    def test_cross_reference(self):
        hits = list(lib.find(["UI/UX", "打字机"]))
        self.assertEqual(["typewriter"], [h["id"] for h in hits])
        self.assertEqual(hits[0]["category"], "动效库")
        self.assertFalse(list(lib.find(["打字机"], "decoded")))
        self.assertFalse(list(lib.find(["Skill"], "decoded")))
        self.assertIn("rough-preview", {r["id"] for r in lib.find([], kind="workflow")})

    def test_windows_pipe(self):
        env = dict(os.environ, PYTHONUTF8="0", PYTHONIOENCODING="gbk")
        data = subprocess.check_output([sys.executable, str(lib.ROOT / "library.py"),
                                        "show", "speech-cut"], env=env)
        self.assertEqual("粗剪策略", json.loads(data.decode("utf-8"))["category"])

    def test_extra_pairs(self):
        for key, name in [("group-shots", "shots.json"), ("music-pick", "tracks.json")]:
            data = json.loads(Path(__file__).with_name(name).read_text(encoding="utf-8"))
            pair = lib.bind(data, key)
            self.assertIn("system", pair)
            self.assertNotIn("{{", pair["user"])
            if key == "group-shots":
                data["clip_number"] += 1
            else:
                data["candidates"] = []
            with self.assertRaises(ValueError):
                lib.bind(data, key)

    def test_prompt(self):
        fixture = Path(__file__).with_name("sentence.json")
        data = json.loads(fixture.read_text(encoding="utf-8"))
        pair = lib.bind(data)
        self.assertIn("看这里", pair["user"])
        self.assertNotIn("{{", pair["user"])
        self.assertEqual(pair["system"], (lib.ROOT / lib.BY_ID["speech-cut"]["files"][0])
                         .read_text(encoding="utf-8"))
        data["asr_text"] = "{{user_request}}"
        self.assertIn("{{user_request}}", lib.bind(data)["user"])
        del data["pre_ctx"]
        with self.assertRaises(ValueError):
            lib.bind(data)

    def test_svg(self):
        svg = ET.parse(lib.ROOT / lib.BY_ID["plane"]["files"][0]).getroot()
        self.assertTrue(svg.tag.endswith("}svg"))
        self.assertTrue(svg.findall(".//{*}path"))
        self.assertEqual(svg.get("stroke"), "currentColor")


if __name__ == "__main__":
    unittest.main()
