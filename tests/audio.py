"""Explicit integration test. Runs pinned upstream audio tools on synthetic fixtures only."""
import json
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from library import ROOT, BY_ID, verify, check


def source(name):
    return ROOT / BY_ID[name]["files"][0]


def run(*args):
    subprocess.run(args, check=True, stdout=subprocess.DEVNULL)


def main():
    print(verify())
    for row in BY_ID.values():
        if row["status"] == "decoded":
            run("ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", source(row["id"]),
                "-map", "0:a:0", "-f", "null", "-")
            print("Decoded", row["id"])
    with TemporaryDirectory() as tmp:
        out = Path(tmp)
        audio = out / "test.wav"
        run(sys.executable, source("score-render"), "--score", source("score-map"),
            "--cues", ROOT / "tests/cues.json", "--out", audio, "--json", out / "score.json")
        run(sys.executable, source("audio-qa"), audio, "--report-dir", out, "--json", "--report-only")
        score = json.loads((out / "score.json").read_text(encoding="utf-8"))
        qa = json.loads((out / "test.audio.json").read_text(encoding="utf-8"))
        for message in score["warnings"]:
            print("WARNING", message)
        print({k: qa[k] for k in ("codec", "duration", "lufs", "true_peak", "clipped")})
        check(score["pass"] and qa["passed"] and qa["clipped"] == 0, "Review audio reports")
        check((qa["sample_rate"], qa["channels"], qa["duration"]) == (48000, 2, 10),
              "Unexpected output format")


if __name__ == "__main__":
    main()
