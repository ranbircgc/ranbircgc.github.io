"""Validate local navigation, structure, and project asset references."""
import base64
import hashlib
import re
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
        if tag == "a" and urlsplit(attrs.get("href", "")).path.endswith("/Ranbir_Kalia_Resume.pdf"):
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
    policies = re.findall(r'<meta http-equiv="Content-Security-Policy" content="([^"]+)">', content)
    assert len(policies) == 1, (file, "CSP missing or duplicated")
    policy = policies[0]
    assert "script-src-attr 'none'" in policy and "object-src 'none'" in policy, (file, policy)
    script_policy = next(x for x in policy.split(";") if x.strip().startswith("script-src "))
    assert "unsafe-inline" not in script_policy and "unsafe-eval" not in script_policy, (file, script_policy)
    for match in re.finditer(r'<script\b([^>]*)>(.*?)</script>', content, re.S):
        if "src=" not in match[1]:
            digest = base64.b64encode(hashlib.sha256(match[2].encode()).digest()).decode()
            assert f"'sha256-{digest}'" in script_policy, (file, "unapproved inline script")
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
print(f"PASS: {len(pages)} HTML pages, structural landmarks, unique IDs, all local references, no long dashes, safe PDF new-tab links and verified CSP inline-script hashes.")
