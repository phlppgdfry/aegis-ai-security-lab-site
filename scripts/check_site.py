"""Validate the explicitly public publication directory and local links, without executing source."""
from html.parser import HTMLParser
from pathlib import Path
import json
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1] / "site"
ALLOWED = {"index.html", "onderzoek.html", "presentatie.html", "rondleiding.html", "over.html", "404.html", "style.css", "demo.js", "slides.js", "favicon.svg", "aegis-presentatie.pdf", "aegis-demo.mp4", "aegis-demo-nl.vtt"}

class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        assert not any(key.startswith("on") for key in attrs), "Inline event handler"
        for key in ("href", "src"):
            value = attrs.get(key)
            if not value:
                continue
            uri = urlsplit(value)
            if uri.scheme or uri.netloc:
                assert key == "href" and uri.scheme == "https", "External asset or unsafe URL"
                continue
            name = unquote(uri.path)
            if name and name != "./":
                target = (ROOT / name).resolve()
                assert target.is_relative_to(ROOT.resolve()) and target.is_file(), f"Missing local target: {name}"

files = {p.name for p in ROOT.iterdir()}
assert files == ALLOWED, f"Unexpected or missing publication files: {files ^ ALLOWED}"
assert all(p.is_file() and not p.is_symlink() for p in ROOT.iterdir())
for path in ROOT.glob("*.html"):
    text = path.read_text()
    assert 'lang="nl"' in text and 'Content-Security-Policy' in text and 'connect-src \'none\'' in text
    Links().feed(text)
for path in ROOT.glob("*.js"):
    text = path.read_text()
    assert not any(word in text for word in ("fetch(", "XMLHttpRequest", "eval(", "new Function", "localStorage", "document.cookie")), "Unexpected execution/data boundary"
print(json.dumps({"public_files": len(files), "local_links": "passed", "no_api_or_provider_calls": True}))
