"""Publish the newest public release and preview from each project's GitHub Releases."""
import argparse
import hashlib
import html
import json
import os
from pathlib import Path
import re
import urllib.request

DOCS = Path(__file__).resolve().parents[1] / "docs"
PROJECTS = {"hyperl": "HyperL", "meshlit": "meshlit"}
START, END = "<!-- public-release:start -->", "<!-- public-release:end -->"
escape = html.escape


def request_json(url, github=False):
    headers = {"User-Agent": "IMON-project-pages", "Accept": "application/json"}
    if github and os.environ.get("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    with urllib.request.urlopen(urllib.request.Request(url, headers=headers), timeout=25) as response:
        return json.load(response)


def releases(repo):
    base = f"https://api.github.com/repos/sabbirimon/{repo}/releases"
    rows = []
    page = 1
    while True:
        batch = request_json(f"{base}?per_page=100&page={page}", github=True)
        rows.extend(r for r in batch if not r["draft"] and r["published_at"])
        if len(batch) < 100:
            break
        page += 1
    rows.sort(key=lambda r: (r["published_at"], r["id"]), reverse=True)
    if not rows:
        return [], '<p>No public release has been published yet.</p>'
    featured = [rows[0]]
    if rows[0]["prerelease"]:
        stable = next((row for row in rows if not row["prerelease"]), None)
        if stable:
            featured.append(stable)
    return featured, "\n".join(release_html(r) for r in featured)


def release_html(row):
    tag = escape(row["tag_name"])
    title = escape(row["name"] or row["tag_name"])
    date = escape(row["published_at"][:10])
    channel = "Preview" if row["prerelease"] else "Release"
    # Treat release notes as text. Link to GitHub for full Markdown rendering.
    paragraphs = re.split(r"\n\s*\n", (row["body"] or "").strip())
    intro = next((p for p in paragraphs if p and not p.startswith(("#", "<", "!["))), "")
    intro = re.sub(r"\[([^]]+)\]\(https?://[^)]+\)", r"\1", intro)
    intro = re.sub(r"\s+", " ", intro.replace("**", "").replace("`", "")).strip()
    if len(intro) > 450:
        intro = intro[:447].rsplit(" ", 1)[0] + "…"
    assets = [a for a in row["assets"] if a["state"] == "uploaded"]
    items = "".join(f'<li><a href="{escape(a["browser_download_url"])}">{escape(a["name"])}</a></li>' for a in assets)
    files = f'<details><summary>Release files ({len(assets)})</summary><ul>{items}</ul></details>' if assets else ""
    return (f'<article class="release-entry"><p class="label">{channel} · <time>{date}</time></p>'
            f'<h3>{title}</h3><p>{escape(intro)}</p><p><a href="{escape(row["html_url"])}">'
            f'Full release notes for {tag}</a></p>{files}</article>')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check-live", action="store_true")
    args = parser.parse_args()
    blocks = {key: releases(repo) for key, repo in PROJECTS.items()}
    versions = {key: hashlib.sha256(block.encode()).hexdigest() for key, (_, block) in blocks.items()}
    if args.check_live:
        live = request_json("https://imon.com.bd/project-release-state.json")
        print("current" if live == versions else "changed")
        return
    for key, (featured, block) in blocks.items():
        path = DOCS / key / "index.html"
        before, start, rest = path.read_text().partition(START)
        _, end, after = rest.partition(END)
        if not start or not end:
            raise ValueError(f"Release section missing in {key}")
        if featured:
            def update_schema(match):
                data=json.loads(match.group(1))
                if data.get("@type") != "SoftwareApplication":
                    return match.group(0)
                data["softwareVersion"] = featured[0]["tag_name"].lstrip("v")
                data["releaseNotes"] = featured[0]["html_url"]
                encoded = json.dumps(data, ensure_ascii=False).replace("<", r"\u003c")
                return '<script type="application/ld+json">' + encoded + '</script>'
            before = re.sub(r'<script type="application/ld\+json">(.*?)</script>', update_schema, before, flags=re.S)
        path.write_text(before + start + "\n" + block + "\n" + end + after)
    (DOCS / "project-release-state.json").write_text(json.dumps(versions, indent=2) + "\n")


if __name__ == "__main__":
    main()
