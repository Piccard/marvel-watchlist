#!/usr/bin/env python3
"""Download and validate upcoming Marvel poster assets, then point index.html to local files."""
import json
import pathlib
import re
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
manifest = json.loads((ROOT / "posters" / "upcoming-sources.json").read_text(encoding="utf-8"))
index_path = ROOT / "index.html"
html = index_path.read_text(encoding="utf-8")

SIGNATURES = {
    "jpg": (b"\xff\xd8\xff",),
    "png": (b"\x89PNG\r\n\x1a\n",),
    "webp": (b"RIFF",),
}

for item in manifest:
    title, url, relative = item["title"], item["url"], item["file"]
    destination = ROOT / relative
    destination.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; MarvelWatchlistPosterBot/1.0)"})
    with urllib.request.urlopen(request, timeout=45) as response:
        data = response.read(15 * 1024 * 1024 + 1)
        if response.status != 200:
            raise RuntimeError(f"{title}: HTTP {response.status}")
    if not data or len(data) > 15 * 1024 * 1024:
        raise RuntimeError(f"{title}: Bilddatei leer oder groesser als 15 MB")
    ext = destination.suffix.lower().lstrip(".")
    valid = any(data.startswith(sig) for sig in SIGNATURES.get(ext, ()))
    if ext == "webp":
        valid = valid and data[8:12] == b"WEBP"
    if not valid:
        raise RuntimeError(f"{title}: Antwort ist keine gueltige {ext.upper()}-Bilddatei")
    destination.write_bytes(data)
    poster_start = html.index("const POSTER_FILES={")
    poster_end = html.index(";", poster_start)
    poster_map = html[poster_start:poster_end]
    old = re.search(r'("' + re.escape(title) + r'"\\s*:\\s*")([^"]+)(")', poster_map)
    if not old:
        raise RuntimeError(f"{title}: Eintrag in POSTER_FILES nicht gefunden")
    html = html[:old.start(2)] + relative + html[old.end(2):]
    print(f"OK {title}: {relative} ({len(data)} bytes)")

index_path.write_text(html, encoding="utf-8")
