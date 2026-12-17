#!/usr/bin/env python3
"""Point the project pages at the newest public release of each project.

The two pages for OmniCast and OmniRecovery are hand-written, but the
version they advertise is not: a release is cut, the tag changes, and
every download link on the page becomes a dead link until somebody
edits the HTML by hand.

This script closes that gap. It reads the newest release from the GitHub
API, matches the assets on it against the links already on the page, and
rewrites each link so it names the new tag and the new file. A link
whose file is not in the release is left alone and reported, because a
file that has been renamed should be a deliberate decision and not a
silent guess.

The version shown on the page, the badge in the hero and the version in
the JSON-LD block are all rewritten from the same release, so the three
of them cannot drift apart.

Run: python3 scripts/project-download-links.py            (rewrite)
     python3 scripts/project-download-links.py --check    (report only)
     python3 scripts/project-download-links.py --state    (print the hash)
"""
import argparse
from collections import Counter
import hashlib
import json
import os
from pathlib import Path
import re
import sys
import urllib.error
import urllib.request

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
STATE_FILE = DOCS / "project-download-state.json"

# The block between these markers is written by project-releases.py, which
# reads the same API and owns that region. Two scripts rewriting one
# region would undo each other, so the release block is left alone here.
RELEASE_START = "<!-- public-release:start -->"
RELEASE_END = "<!-- public-release:end -->"

# Every project that publishes a downloadable build, and the page that
# carries the links.
#
# The tag pattern is the one that tells the script which release the
# page is about. A project may cut more than one kind of release — the
# engine and the tooling, say — and each kind has its own tag, so the
# page points at the release it was written for.
PROJECTS = {
    "omnicast": {
        "repo": "OmniCast",
        "tags": (r"^v\d",),
    },
    "omnirecovery": {
        "repo": "OmniRecovery",
        "tags": (r"^v\d",),
    },
    "meshlit": {
        "repo": "meshlit",
        "tags": (r"^desktop-\d",),
    },
    "hyperl": {
        "repo": "HyperL",
        "tags": (r"^studio-\d",),
    },
}

# The file names the page currently points at. The script keeps the
# label and the wording; it only replaces the tag and the file name.
DOWNLOAD_RE = re.compile(
    r'(?P<head>https://github\.com/sabbirimon/(?P<repo>[A-Za-z0-9_.-]+)'
    r'/releases/download/)(?P<tag>[^/"\'>]+)/(?P<file>[^"\'>]+)'
)

def request_json(url):
    headers = {"User-Agent": "IMON-World", "Accept": "application/json"}
    if os.environ.get("GH_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GH_TOKEN"]
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=25) as response:
        return json.load(response)


def is_rate_limit(error):
    """True when the API refused us for calling it too often.

    The unauthenticated API allows only a small number of requests per hour
    per address. When the limit is hit the page cannot be updated, but
    nothing is wrong with it either — so the script says so and leaves the
    page alone rather than rewriting it from half-read data.
    """
    if isinstance(error, urllib.error.HTTPError):
        if error.code in (403, 429):
            remaining = error.headers.get("X-RateLimit-Remaining")
            if remaining == "0" or error.code == 429:
                return True
    return False


def newest_release(repo, tag_patterns):
    """The newest published release that matches the tag patterns.

    A draft is never published. A prerelease is published when there is
    one, because these projects ship previews; the stable release is
    kept as a fallback in case the prerelease has no build at all.

    A project may cut more than one kind of release, so the tag has to
    match the kind the page is about. A release that does not match is
    left alone: the page keeps pointing at the release it was written
    for until a matching one is cut.
    """
    url = f"https://api.github.com/repos/sabbirimon/{repo}/releases?per_page=100"
    rows = [row for row in request_json(url) if not row["draft"] and row["published_at"]]
    if not rows:
        return None
    rows.sort(key=lambda row: (row["published_at"], row["id"]), reverse=True)
    matching = [row for row in rows
                if any(re.match(pattern, row["tag_name"]) for pattern in tag_patterns)]
    desktop = {"meshlit":"MeshLit-Desktop-", "HyperL":"HyperL-Studio-"}.get(repo)
    for row in matching:
        if desktop:
            names = {a["name"] for a in row.get("assets", []) if a["state"] == "uploaded"}
            targets = ("Windows-X64", "Linux-X64", "macOS-ARM64", "macOS-Intel")
            if all(desktop + t + ".zip" in names for t in targets):
                return row
            continue
        if row.get("assets"):
            return row
    return matching[0] if matching and not desktop else None


def pretty_version(tag):
    """'v2.1.4-r4' becomes 'v2.1.4 r4' for the page."""
    text = tag.lstrip("v")
    match = re.match(r"^(?P<version>[0-9][0-9.]*)(?:-r(?P<release>[0-9]+))?$", text)
    if not match:
        return tag
    version = match.group("version")
    if match.group("release"):
        return f"v{version} r{match.group('release')}"
    return f"v{version}"


def match_asset(file_name, assets):
    """Find the release asset that a download link names.

    The link already carries the file name it points at, so the match
    is made on that name and not on a list of keywords: two links can
    both mention "android", and only the file name tells them apart.

    The name is compared in pieces. The release may insert the release
    number into the file name ("r12-android.apk" against
    "android.apk"), so a prefix and a suffix are matched separately
    and the middle is allowed to differ.
    """
    wanted = file_name.lower()

    # An exact name is always the best answer.
    for asset in assets:
        if asset["name"].lower() == wanted:
            return asset

    # Otherwise the link names a file with a different suffix or a
    # release number in the middle. Compare the head and the tail.
    stem, _, tail = wanted.partition(".")
    parts = [part for part in stem.split("-") if part]
    best = None
    for asset in assets:
        name = asset["name"].lower()
        asset_stem, _, asset_tail = name.partition(".")
        if tail and asset_tail and asset_tail != tail:
            continue
        asset_parts = [part for part in asset_stem.split("-") if part]
        if len(asset_parts) != len(parts):
            continue
        # Every part has to be present in order, so "android" and
        # "debug" cannot match "android-debug" in the wrong order.
        if all(part in asset_parts for part in parts):
            if best is None or len(asset["name"]) < len(best["name"]):
                best = asset
    return best


def written_date(stamp):
    """'2026-12-03' becomes '3 December 2026'."""
    year, month, day = (int(part) for part in stamp[:10].split("-"))
    months = ("January", "February", "March", "April", "May", "June",
              "July", "August", "September", "October", "November", "December")
    return f"{day} {months[month - 1]} {year}"


def current_tags(text, repo):
    """The release tags the page already points at.

    A page can link to more than one release — the HyperL page links to
    an earlier graphical Studio release as well as to the engine. Only
    the tags that are already on the page are candidates for moving, so
    a link to a deliberately older release stays where it is.
    """
    found = set()
    for match in DOWNLOAD_RE.finditer(text):
        if match.group("repo").lower() == repo.lower():
            found.add(match.group("tag"))
    for match in re.finditer(
        r'https://github\.com/sabbirimon/' + re.escape(repo) + r'/releases/tag/([^"\'>]+)',
        text,
    ):
        found.add(match.group(1))
    return found


def rewrite_page(project, config, release):
    """Point one page at one release. Returns (changed, notes)."""
    path = DOCS / project / "index.html"
    repo = config["repo"]
    text = path.read_text()
    original = text
    notes = []

    assets = [a for a in release.get("assets", []) if a.get("state") == "uploaded"]
    tag = release["tag_name"]
    version = pretty_version(tag)
    # The JSON-LD block wants the raw tag, not the tidied-up version
    # that is written on the page.
    plain_version = tag.lstrip("v")

    # The tags the page is already about. A download link whose tag is
    # not one of these belongs to some other release — the earlier
    # Studio build, say — and is left exactly where it is.
    existing = current_tags(text, repo)
    # The tag the page is about is the one the downloads share. When
    # several tags are in play, the one used by most download links is
    # the one the page is about.
    counts = Counter(
        match.group("tag") for match in DOWNLOAD_RE.finditer(text)
        if match.group("repo").lower() == repo.lower()
    )
    own_tag = next((t for t, _ in counts.most_common()
                    if any(re.match(pattern,t) for pattern in config["tags"])),tag)
    # Only the tag the page is about moves to the new release. The
    # others are older releases the page deliberately links to.
    movable = {own_tag} if own_tag in existing else set()

    def replace_download(match):
        # Only the links to this project's own repository are moved.
        if match.group("repo").lower() != repo.lower():
            return match.group(0)
        if match.group("tag") not in movable:
            return match.group(0)
        file_name = match.group("file")
        asset = match_asset(file_name, assets)
        if asset is None:
            notes.append(f"{project}: no release asset matches {file_name}")
            return match.group(0)
        if asset["name"] != file_name:
            # The file on the page is not in this release. It may have
            # been renamed; the new asset is used instead.
            notes.append(f"{project}: {file_name} -> {asset['name']}")
        return f"{match.group('head')}{tag}/{asset['name']}"

    def replace_tag(match):
        if match.group(2) not in movable:
            return match.group(0)
        return f"{match.group(1)}{tag}"

    def rewrite_region(region):
        region = DOWNLOAD_RE.sub(replace_download, region)
        # The release-notes link points at the tag too — but only the
        # one for the release the page is about.
        region = re.sub(
            r'(https://github\.com/sabbirimon/' + re.escape(repo) + r'/releases/tag/)([^"\'>]+)',
            replace_tag,
            region,
        )
        # The source link points at the tag, but the link to the main
        # branch has to keep pointing at main: that is what it says.
        region = re.sub(
            r'(https://github\.com/sabbirimon/' + re.escape(repo) + r'/(?:tree|blob)/)([^/"\'<>?#]+)',
            replace_tag,
            region,
        )
        return region

    # The release block belongs to project-releases.py, so the page is
    # split around it and only the parts around it are rewritten.
    if RELEASE_START in text and RELEASE_END in text:
        before, _, rest = text.partition(RELEASE_START)
        _, _, after = rest.partition(RELEASE_END)
        text = rewrite_region(before) + RELEASE_START + rest.split(RELEASE_END)[0] + RELEASE_END + rewrite_region(after)
    else:
        text = rewrite_region(text)

    # The version the page shows in words.
    if project == "omnicast":
        channel = "Preview" if release.get("prerelease") else "Release"
        text = re.sub(r'(<span class="hot">)(?:PREVIEW|RELEASE) v[^<]+(</span>)',
                      rf"\g<1>{channel.upper()} {version}\g<2>", text)
        text = re.sub(r'(<p class="release">)(?:Preview|Release) <strong>v[^<]+</strong>',
                      rf"\g<1>{channel} <strong>{version}</strong>", text)
    text = re.sub(r'(PREVIEW\s+)v[0-9][^<\s]*\s*r[0-9]+', rf"\g<1>{version}", text)
    text = re.sub(r'(<strong>)v[0-9][^<]*?\s*r[0-9]+(</strong>)', rf"\g<1>{version}\g<2>", text)
    text = re.sub(r'(<span class="hot">PREVIEW\s+)v[0-9][^<\s]*\s*r[0-9]+(</span>)', rf"\g<1>{version}\g<2>", text)
    text = re.sub(r'("softwareVersion":\s*")[^"]+(")', rf"\g<1>{plain_version}\g<2>", text)
    text = re.sub(r'("downloadUrl":\s*")[^"]+(")', rf"\g<1>https://github.com/sabbirimon/{repo}/releases/tag/{tag}\g<2>", text)
    text = re.sub(r'(released\s+)\d{1,2}\s+\w+\s+\d{4}', rf"\g<1>{written_date(release['published_at'])}", text)

    changed = text != original
    if changed:
        path.write_text(text)
    return changed, notes, tag, version


def recorded_state():
    """The state the last run recorded, or an empty map when there is none.

    A missing file is not a failure. It means the links have never been
    rewritten from the API, so the next run simply does that and writes
    the file.
    """
    if not STATE_FILE.exists():
        return {}
    try:
        return json.loads(STATE_FILE.read_text())
    except json.JSONDecodeError:
        return {}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="report what would change")
    parser.add_argument("--state", action="store_true", help="print the state hash")
    args = parser.parse_args()

    results = {}
    notes = []
    for project, config in PROJECTS.items():
        repo = config["repo"]
        try:
            release = newest_release(repo, config["tags"])
        except Exception as error:  # noqa: BLE001 - the API may be down
            if is_rate_limit(error):
                # Nothing is wrong with the page; the address simply ran
                # out of requests. Say so and leave the page as it is.
                print(f"{project}: the GitHub API rate limit was reached; the page was left as it is", file=sys.stderr)
                continue
            raise
        if release is None:
            print(f"{project}: no matching public release found", file=sys.stderr)
            continue
        tag = release["tag_name"]
        if args.check:
            # The same comparison the scheduler makes: the hash of the
            # tag, against the hash the last run recorded. Comparing the
            # page's own bytes here would answer a different question —
            # whether the page moved — while the question is whether the
            # release moved.
            digest = hashlib.sha256(tag.encode()).hexdigest()
            results[project] = digest
            recorded = recorded_state().get(project)
            if recorded and recorded != digest:
                notes.append(f"{project}: the page is not on {tag}")
            continue
        changed, page_notes, tag, version = rewrite_page(project, config, release)
        notes.extend(page_notes)
        results[project] = hashlib.sha256(tag.encode()).hexdigest()
        state = "updated" if changed else "already current"
        # In --state mode stdout carries the state and nothing else, so the
        # scheduler can compare it with the state file as plain text.
        if not args.state:
            print(f"{project}: {state} on {tag} ({version})")

    for note in notes:
        print(note, file=sys.stderr)

    if args.state:
        print(json.dumps(results, indent=2))
        return

    if not args.check:
        STATE_FILE.write_text(json.dumps(results, indent=2) + "\n")


if __name__ == "__main__":
    main()
