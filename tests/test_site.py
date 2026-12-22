"""Tests d'integrite du site statique (stdlib uniquement) : python -m unittest discover -s tests"""
import json, os, re, unittest, pathlib
SITE = pathlib.Path(__file__).resolve().parent.parent / "site"
HTML = sorted(SITE.glob("*.html"))

def read(p): return pathlib.Path(p).read_text(encoding="utf-8")

class Site(unittest.TestCase):
    def test_pages_exist(self):
        self.assertEqual({p.name for p in HTML}, {"index.html","legal.html","privacy.html","terms.html","404.html","models.html","how-it-works.html","eligibility.html","faq.html","about.html"})

    def test_local_links_and_assets_exist(self):
        for p in HTML:
            for ref in re.findall(r'(?:href|src)="([^"#?]+)', read(p)):
                if re.match(r"(https?:|mailto:|data:|tel:)", ref): continue
                self.assertTrue((SITE / ref.lstrip("/")).exists(), f"{p.name}: {ref} introuvable")

    def test_anchors_exist(self):
        idx = read(SITE/"index.html")
        for p in HTML:
            for a in re.findall(r'href="/#([\w-]+)"', read(p)):
                self.assertIn(f'id="{a}"', idx, a)

    def test_i18n_parity(self):
        js = read(SITE/"assets/js/i18n.js")
        keys = set()
        for p in HTML: keys |= set(re.findall(r'data-i18n(?:-ph|-html)?="([^"]+)"', read(p)))
        missing = [k for k in keys if f'"{k}"' not in js]
        self.assertEqual(missing, [])

    def test_no_inline_script_style_or_handlers(self):
        for p in HTML:
            s = read(p)
            self.assertNotRegex(s, r"<script(?![^>]*\bsrc=)[^>]*>")
            self.assertNotIn("<style", s); self.assertNotRegex(s, r'\son\w+="'); self.assertNotIn(' style="', s)

    def test_no_secrets(self):
        pat = re.compile(r"(xkeysib-|re_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|api[_-]?key\s*[:=]\s*[\"'][^\"']{8,}|password\s*[:=]\s*[\"'][^\"']+)", re.I)
        for f in SITE.rglob("*"):
            if f.is_file() and f.suffix in {".html",".js",".css",".json",".svg",".txt",".xml",""}:
                self.assertIsNone(pat.search(read(f)), str(f))

    def test_form_fields_match_backend(self):
        idx = read(SITE/"index.html"); form = read(SITE/"assets/js/form.js")
        for f in ["name","email","company","company_url","country","stage","volume","description","consent","website"]:
            self.assertIn(f'id="{f}"', idx, f)
            self.assertIn(f, form)
        self.assertIn('name="models"', idx)
        self.assertIn("/api/forms/scale/contact", read(SITE/"assets/js/config.js"))

    def test_honeypot_hidden_and_consent_required(self):
        idx = read(SITE/"index.html")
        self.assertRegex(idx, r'id="website"[^>]*tabindex="-1"'); self.assertRegex(idx, r'id="consent"[^>]*required')

    def test_csp_allows_only_forge(self):
        h = read(SITE/"_headers")
        self.assertIn("connect-src 'self' https://forge.indpns.com", h); self.assertIn("script-src 'self'", h)
        self.assertNotIn("unsafe-inline", h)

    def test_meta_basics(self):
        for p in HTML:
            s = read(p); self.assertIn('name="viewport"', s); self.assertRegex(s, r"<html[^>]+lang=")
            self.assertRegex(s, r"<title[^>]*>[^<]+</title>")

if __name__ == "__main__": unittest.main()
