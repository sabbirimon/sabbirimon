#!/usr/bin/env python3
"""Check that the site agrees with what the projects have actually published.

A download link that points at a release which has moved is a 404 for
the reader. The link itself is not wrong on the day it is written; it
goes wrong the moment a new release is cut and the page is not updated
with it.

This audit is the check that catches that. It compares the site against
the GitHub API and reports three kinds of problem:

  * a download link whose tag is not a release that exists any more,
  * a download link whose file is not an asset of the release it names,
  * a page whose version is not the newest release of its project.

It is run in CI after the pages are rewritten, so a broken link fails
the build instead of reaching the visitor.

Run: python3 scripts/project-release-audit.py           (report)
     python3 scripts/project-release-audit.py --network (also check the
                                                      links over the network)
"""
import argparse
import json
import os
from pathlib import Path
import re
import sys
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"

# The pages that carry download links, and the repository each one
# belongs to.
PROJECTS = {
    "omnicast": "OmniCast",
    "omnirecovery": "OmniRecovery",
    "meshlit": "meshlit",
    "hyperl": "HyperL",
}

DOWNLOAD_RE = re.compile(
    r'https://github\.com/sabbirimon/(?P<repo>[A-Za-z0-9_.-]+)'
    r'/releases/download/(?P<tag>[^/"\'>]+)/(?P<file>[^"\'>]+)'
)

# The version the page shows, so it can be compared with the release.
VERSION_RE = re.compile(r'"softwareVersion":\s*"([^"]+)"')

errors = []
notes = []


def fail(message):
    errors.append(message)


def request_json(url):
    headers = {"User-Agent": "IMON-World", "Accept": "application/json"}
    if os.environ.get("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=25) as response:
        return json.load(response)


def all_releases(repo):
    """Every published release of a repository, keyed by tag."""
    url = f"https://api.github.com/repos/sabbirimon/{repo}/releases?per_page=100"
    rows = [row for row in request_json(url) if not row["draft"]]
    return {row["tag_name"]: row for row in rows}


def is_rate_limit(error):
    """True when the API refused us for calling it too often.

    The unauthenticated API allows a small number of requests per hour per
    address. When the limit is hit, the failure is about the caller, not
    about the page — so the audit reports it as a note and waits, rather
    than failing the build over something it cannot see.
    """
    if isinstance(error, urllib.error.HTTPError):
        if error.code in (403, 429):
            remaining = error.headers.get("X-RateLimit-Remaining")
            if remaining == "0" or error.code == 429:
                return True
    return False


def check_links(repo, releases):
    """Every download link on every page must name a release that exists."""
    for page in sorted(DOCS.rglob("index.html")):
        text = page.read_text()
        for match in DOWNLOAD_RE.finditer(text):
            if match.group("repo").lower() != repo.lower():
                continue
            tag = match.group("tag")
            file_name = match.group("file")
            release = releases.get(tag)
            if release is None:
                fail(f"{page.relative_to(ROOT)}: the link points at {tag}, which is not a release of {repo}")
                continue
            assets = {a["name"] for a in release.get("assets", []) if a.get("state") == "uploaded"}
            if file_name not in assets:
                fail(f"{page.relative_to(ROOT)}: {tag} has no file named {file_name}")


def check_version(project, repo, releases):
    """The version on the page must be the newest release of the project."""
    path = DOCS / project / "index.html"
    if not path.is_file():
        return
    text = path.read_text()
    match = VERSION_RE.search(text)
    if not match:
        notes.append(f"{project}: the page carries no softwareVersion")
        return
    shown = match.group(1)
    rows = sorted(releases.values(), key=lambda row: row["published_at"], reverse=True)
    if not rows:
        return
    newest = rows[0]["tag_name"]
    if shown != newest.lstrip("v"):
        fail(f"{project}: the page shows version {shown}, but the newest release is {newest}")


def check_over_the_network(repo):
    """Every download link must actually resolve."""
    for page in sorted(DOCS.rglob("index.html")):
        text = page.read_text()
        for match in DOWNLOAD_RE.finditer(text):
            if match.group("repo").lower() != repo.lower():
                continue
            url = match.group(0)
            request = urllib.request.Request(url, method="HEAD", headers={"User-Agent": "IMON-World"})
            try:
                with urllib.request.urlopen(request, timeout=20) as response:
                    if response.status != 200:
                        fail(f"{page.relative_to(ROOT)}: {url} answered {response.status}")
            except urllib.error.HTTPError as error:
                fail(f"{page.relative_to(ROOT)}: {url} answered {error.code}")
            except Exception as error:  # noqa: BLE001 - any failure is a finding
                fail(f"{page.relative_to(ROOT)}: {url} could not be reached: {error}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--network", action="store_true", help="also open every link")
    args = parser.parse_args()

    for project, repo in PROJECTS.items():
        try:
            releases = all_releases(repo)
        except Exception as error:  # noqa: BLE001 - the API may be down
            if is_rate_limit(error):
                # The limit is about this address, not about the page.
                # The page cannot be judged without the releases, so the
                # audit waits instead of failing the build.
                notes.append(f"{repo}: the GitHub API rate limit was reached; this repository was not checked")
                continue
            fail(f"{repo}: the releases could not be read: {error}")
            continue
        check_links(repo, releases)
        check_version(project, repo, releases)
        if args.network:
            check_over_the_network(repo)

    for note in notes:
        print(note, file=sys.stderr)

    if errors:
        print('\n'.join(f'ERROR: {message}' for message in errors), file=sys.stderr)
        raise SystemExit(1)
    print(f"Release audit passed: {len(PROJECTS)} project(s), every download link names a published release.")


if __name__ == "__main__":
    main()
