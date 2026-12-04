"""Check the generated homepage rather than Jekyll's input templates."""
from html.parser import HTMLParser
from pathlib import Path
from sys import argv
from urllib.parse import unquote, urlsplit


class Homepage(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.urls = []
        self.alts = []
        self.papers = []
        self.tags = []
        self.headings = []
        self.footprints = {"visit": 0, "home": 0, "talk": 0}

    def handle_starttag(self, tag, attrs):
        attr = dict(attrs)
        self.tags.append(tag)
        if tag in ("h1", "h2", "h3"):
            self.headings.append(tag)
        if "id" in attr:
            self.ids.append(attr["id"])
        if tag == "img":
            self.alts.append(attr.get("alt"))
        if "data-location" in attr:
            kind = attr["data-kind"]
            self.footprints[kind] += 1
            assert -90 <= float(attr["data-lat"]) <= 90
            assert -180 <= float(attr["data-lon"]) <= 180
        if "data-tags" in attr:
            self.papers.append(attr["data-tags"])
        for name in ("href", "src"):
            if name in attr:
                self.urls.append(attr[name])


root = Path(argv[1])
html = (root / "index.html").read_text()
page = Homepage()
page.feed(html)
base = argv[2].rstrip("/") if len(argv) > 2 else ""
assert "{{" not in html and "{%" not in html, "Unrendered Liquid"
assert all(page.tags.count(tag) == 1 for tag in ("html", "head", "body", "main", "h1"))
assert len(page.ids) == len(set(page.ids)), "Duplicate section IDs"
assert all(alt is not None for alt in page.alts), "Image without alt attribute"
assert "--publications" not in page.ids and "-publications" in page.ids
assert page.papers, "Publication filter has no input"
assert not any("Comment" in p for p in page.papers), "Unexpected separate Comment tag"
assert "First student author" in html
assert html.count("s41592-024-02334-2") == 1, "Nature Methods entry should have one publisher link"
assert all(page.footprints[k] >= n for k, n in {"visit": 17, "home": 7, "talk": 10}.items()), "Missing footprint data"
assert 'href="#paper-nature-methods"' not in html, "Intro should not add a Nature Methods footnote"
for anchor in ("footprints", "about-me", "-news", "-educations", "-talks", "-services", "-interships", "-internships", "-interests", "-bond"):
    assert anchor in page.ids, f"Missing existing anchor: {anchor}"
for url in page.urls:
    parts = urlsplit(url)
    if parts.scheme or parts.netloc:
        continue
    path = unquote(parts.path)
    if base and path.startswith(base + "/"):
        path = path[len(base):]
    if path:
        target = root / path.lstrip("/")
        assert target.exists(), f"Broken local URL: {url}"
    if parts.fragment and path in ("", "/", "/index.html"):
        assert unquote(parts.fragment) in page.ids, f"Broken homepage anchor: {url}"
print(f"Homepage verified: {len(page.papers)} publications, {len(page.ids)} unique IDs and local links checked.")
