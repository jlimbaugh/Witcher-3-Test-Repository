#!/usr/bin/env python3
"""Check the local Phoenix startup files and the active GitHub review."""

import hashlib
import json
import os
from pathlib import Path
import re
import sys
from urllib.error import URLError
from urllib.parse import unquote, urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
REPO = "jlimbaugh/Witcher-3-Test-Repository"
STARTUP_FILES = (
    "AGENTS.md",
    "docs/PROJECT-STATUS.md",
    "docs/CANONICAL-TEMPLATE-DOCTRINE.md",
    "docs/SESSION-CALIBRATION.md",
    "docs/PAGE-TEMPLATE-INDEX.md",
    "docs/ART-CATALOG.md",
    "docs/PHOENIX-SESSION-START.md",
    "docs/NILF-V105-STANDARD.md",
    "docs/approved-art/frames/nilf-v105/nilf-integrated.css",
    "docs/approved-art/frames/nilf-v105/visual-art/nilf-ivy/set-06-crown.webp",
    "docs/approved-art/frames/nilf-v105/visual-art/nilf-ivy/set-06-footer.webp",
    "docs/approved-art/frames/nilf-v105/visual-art/nilf-ivy/set-06-scrollwork-06-left.webp",
    "docs/approved-art/frames/nilf-v105/visual-art/nilf-ivy/set-06-scrollwork-06-right.webp",
    "tools/check-startup.py",
)


def fetch_pull_request(number):
    headers = {"Accept": "application/vnd.github+json"}
    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"
    request = Request(f"https://api.github.com/repos/{REPO}/pulls/{number}", headers=headers)
    with urlopen(request, timeout=15) as response:
        return json.load(response)


def local_checks():
    problems = []
    manifest = dict(
        (path, digest)
        for digest, path in re.findall(
            r"^([0-9a-f]{64})  (.+)$",
            (ROOT / "docs/MANIFEST.sha256").read_text(encoding="utf-8"),
            re.MULTILINE,
        )
    )
    for name in STARTUP_FILES:
        file = ROOT / name
        if not file.is_file():
            problems.append(f"Missing startup file: {name}")
        elif hashlib.sha256(file.read_bytes()).hexdigest() != manifest.get(name):
            problems.append(f"Missing or mismatched startup checksum: {name}")

    status_path = ROOT / "docs/PROJECT-STATUS.md"
    status = status_path.read_text(encoding="utf-8").split("\n## Historical", 1)[0]
    agents_path = ROOT / "AGENTS.md"
    agents = agents_path.read_text(encoding="utf-8").split("\n## 2.", 1)[0]
    for source, content in ((status_path, status), (agents_path, agents)):
        for link in re.findall(r"(?<!!)\]\(([^)\s]+)\)", content):
            url = urlsplit(link)
            if not (url.scheme or url.netloc) and url.path:
                target = (source.parent / unquote(url.path)).resolve()
                if not target.is_relative_to(ROOT) or not target.exists():
                    problems.append(f"Broken startup link in {source.relative_to(ROOT)}: {link}")

    candidates = re.findall(
        rf"^\| Polish reference \| \[[^\]]+\]\(https://github\.com/{re.escape(REPO)}/pull/(\d+)\), head `([0-9a-f]{{40}})`\.",
        status,
        re.MULTILINE,
    )
    if len(candidates) != 1:
        problems.append("Project Status needs one Polish reference row with a PR and full head SHA.")
    return problems, candidates[0] if len(candidates) == 1 else None


def main():
    try:
        problems, candidate = local_checks()
        if candidate:
            number, recorded_head = candidate
            try:
                pr = fetch_pull_request(number)
                if pr["state"] != "open":
                    problems.append(f"PR #{number} is {pr['state']}.")
                if pr["base"]["ref"] != "canonical/phoenix":
                    problems.append(f"PR #{number} targets {pr['base']['ref']}.")
                if pr["head"]["sha"] != recorded_head:
                    problems.append(f"PR #{number} head is {pr['head']['sha']}, recorded as {recorded_head}.")
            except (URLError, TimeoutError, ValueError, KeyError) as error:
                problems.append(f"Could not verify PR #{number} with GitHub: {error}")
    except (OSError, ValueError) as error:
        problems = [f"Could not read startup files: {error}"]

    if problems:
        for problem in problems:
            print(problem, file=sys.stderr)
        return 1
    print("Startup links and checksums match, and the polish reference PR is open at the recorded head.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
