#!/usr/bin/env python3
"""Check this site against its sources. Run: python3 tools/check.py

1. Quotations. Every <q class="v2|v1|log|news"> must be word for word in its
   source: both versions of the constitution and the changelog come from
   Anthropic's repository; v1 quotes must also be on the live v1 page, which
   has small copy edits; "news" is the announcement. Other text in curly
   double quotes (5 words or more) is listed, so a quotation can't hide there.
2. Anchors. Every link to anthropic.com/constitution[/v1]#x must be an id on
   the live page.
3. Internal links, #sections, the v1 page addresses, and the shared scripts.

Stdlib only; needs the network. Exit 1 on any failure.
"""

import html
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW = "https://raw.githubusercontent.com/anthropics/claude-constitution/main/"
SITE = "https://www.anthropic.com/"
V1_PAGES = [f"parts/p{n:02}.html" for n in range(1, 19)] + [
    f"explore/{x}.html"
    for x in (
        "x1-priority-resolver",
        "x2-switchboard",
        "x3-honesty-dials",
        "x4-filter-then-weigh",
        "x5-disposition-dial",
        "x6-change-map",
    )
]
SCRIPTS = ("nav.js", "assets/terms.js", "assets/annotate.js", "assets/analytics.js")


def get(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8")


def norm(text: str) -> str:
    """Words only matter: drop markup, straighten quotes, collapse space."""
    text = re.sub(r"\]\([^)]*\)", "", text)
    text = text.translate(str.maketrans("’‘“”", "''\"\"", "*[]\\_"))
    return re.sub(r"\s+", " ", text).strip()


def page_text(page: str) -> str:
    page = re.sub(r"(?s)<(script|style).*?</\1>", "", page)
    page = re.sub(r"</(p|li|h\d|div|td)>", " ", page)
    return html.unescape(re.sub(r"<[^>]+>", "", page))


def main() -> int:
    live = {"v2": get(SITE + "constitution"), "v1": get(SITE + "constitution/v1")}
    ids = {v: set(re.findall(r'\bid="([^"]+)"', t)) for v, t in live.items()}
    src = {
        "v2": [norm(get(RAW + "20261221-constitution.md")), norm(page_text(live["v2"]))],
        "v1": [norm(get(RAW + "20260120-constitution.md")), norm(page_text(live["v1"]))],
        "log": [norm(get(RAW + "CHANGELOG.md"))],
        "news": [norm(page_text(get(SITE + "news/updating-claudes-constitution")))],
    }
    bad: list[str] = []
    counts = {"quotes": 0, "anchors": 0, "links": 0, "redirects": 0}
    loose: list[str] = []
    pages = {p.relative_to(ROOT).as_posix(): p.read_text() for p in sorted(ROOT.rglob("*.html"))
             if p.relative_to(ROOT).parts[0] not in ("read", ".worktrees")}  # read/ is the text itself

    for name, text in pages.items():
        for cls, q in re.findall(r'(?s)<q class="([^"]*)">(.*?)</q>', text):
            counts["quotes"] += 1
            want = norm(html.unescape(re.sub(r"<[^>]+>", "", q)))
            if cls not in src or not all(want in s for s in src[cls]):
                bad.append(f"{name}: not in {cls}: {want}")
        body = page_text(re.sub(r"(?s)<q\b.*?</q>", "", text.partition("<body>")[2]))
        loose += [f"{name}: {m}" for m in re.findall(r"“([^”]+)”", body) if len(m.split()) >= 5]

        for v1, frag in re.findall(r'https://www\.anthropic\.com/constitution(/v1)?#([^"\s]+)"', text):
            counts["anchors"] += 1
            if frag not in ids["v1" if v1 else "v2"]:
                bad.append(f"{name}: no #{frag} on the live {'v1' if v1 else 'v2'} page")

        for href in re.findall(r'(?:href|src)="([^"]+)"', text):
            if re.match(r"[a-z]+:", href) or "'" in href:  # "'": built by the page's own script
                continue
            counts["links"] += 1
            path, _, frag = href.partition("#")
            to = (ROOT / name).parent / path if path else ROOT / name
            to = to / "index.html" if to.is_dir() else to
            if not to.exists():
                bad.append(f"{name}: dead link {href}")
            elif frag and f'id="{frag}"' not in to.read_text():
                bad.append(f"{name}: no section {href}")

        if name in V1_PAGES:
            continue
        bad += [f"{name}: missing {s}" for s in SCRIPTS if f"{s}\" defer" not in text]

    for old in V1_PAGES:
        m = re.search(r'http-equiv="refresh" content="0; url=\.\./([^"#]+)#?([^"]*)"', pages.get(old, ""))
        if not m or m[1] not in pages or (m[2] and f'id="{m[2]}"' not in pages[m[1]]):
            bad.append(f"{old}: old address does not lead anywhere")
        else:
            counts["redirects"] += 1

    print("checked:", ", ".join(f"{n} {k}" for k, n in counts.items()), f"on {len(pages)} pages")
    for x in loose:
        print("in quotation marks but not marked as a quotation:", x)
    for b in bad:
        print("FAIL", b)
    return 1 if bad else 0


if __name__ == "__main__":
    sys.exit(main())
