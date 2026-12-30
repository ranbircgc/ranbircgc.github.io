"""Validate local navigation, structure, and project asset references."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parents[1]
PAGES = sorted(ROOT.rglob("*.html"))
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.refs = []
        self.tags = {}
        self.resumes = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags[tag] = self.tags.get(tag, 0) + 1
        if tag == "a" and attrs.get("href", "").endswith("/Ranbir_Kalia_Resume.pdf"):
            self.resumes.append(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for name in ("href", "src"):
            if name in attrs:
                self.refs.append(attrs[name])
pages = {}
for file in PAGES:
    parser = Page()
    content = file.read_text()
    assert not any(c in content for c in ("–", "—")), file
    parser.feed(content)
    assert len(set(parser.ids)) == len(parser.ids), file
    for tag in ("h1", "title", "main"):
        assert parser.tags.get(tag) == 1, (file, tag)
    assert parser.resumes, (file, "missing resume link")
    for link in parser.resumes:
        assert link.get("target") == "_blank" and "download" not in link, (file, link)
        assert {"noopener", "noreferrer"} <= set(link.get("rel", "").split()), (file, link)
    pages[file.resolve()] = parser
for file, parser in pages.items():
    for ref in parser.refs:
        url = urlsplit(ref)
        if url.scheme or url.netloc:
            continue
        dest = unquote(url.path)
        target = (ROOT / dest.lstrip("/") if dest.startswith("/") else file.parent / dest) if dest else file
        if target.is_dir():
            target /= "index.html"
        target = target.resolve()
        assert target.is_relative_to(ROOT), (file, ref)
        assert target.is_file(), (file, ref)
        if url.fragment and target in pages:
            assert unquote(url.fragment) in pages[target].ids, (file, ref)
print(f"PASS: {len(pages)} HTML pages, structural landmarks, unique IDs, all local references, no long dashes, safe PDF new-tab links.")
