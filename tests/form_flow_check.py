"""Parcours formulaire dans Chromium avec un faux backend Forge. Necessite playwright (optionnel).
   python tests/form_flow_check.py"""
import json, os, sys, threading, http.server, functools
from playwright.sync_api import sync_playwright
SITE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
mode = {"v": "ok"}; got = []
class Fake(http.server.BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def _c(self):
        self.send_header("Access-Control-Allow-Origin", "*"); self.send_header("Access-Control-Allow-Headers", "Content-Type")
    def do_OPTIONS(self): self.send_response(204); self._c(); self.end_headers()
    def do_GET(self): self.send_response(200); self._c(); self.end_headers(); self.wfile.write(b'{"ok":true}')
    def do_POST(self):
        got.append(json.loads(self.rfile.read(int(self.headers["Content-Length"]))))
        code, body = {"ok": (200, {"ok": True}), "429": (429, {"ok": False, "error": "rate"}),
                      "400": (400, {"ok": False, "fields": ["company"]}), "500": (500, {"ok": False})}[mode["v"]]
        self.send_response(code); self._c(); self.send_header("Content-Type", "application/json"); self.end_headers()
        self.wfile.write(json.dumps(body).encode())
def serve(h, port):
    s = http.server.ThreadingHTTPServer(("127.0.0.1", port), h); threading.Thread(target=s.serve_forever, daemon=True).start()
serve(functools.partial(http.server.SimpleHTTPRequestHandler, directory=SITE), 8089); serve(Fake, 8099)
def fill(p, honey=""):
    p.fill("#name", "Ada"); p.fill("#email", "ada@acme.io"); p.fill("#company", "Acme"); p.fill("#company_url", "https://acme.io"); p.fill("#country", "DO"); p.select_option("#stage", "Launching"); p.select_option("#volume", index=2)
    p.fill("#description", "We build an invoicing tool and need AI APIs to launch."); p.check("#consent")
    if honey: p.evaluate("v=>document.getElementById('website').value=v", honey)
fails = []
def check(c, m):
    print(("OK  " if c else "FAIL"), m); (None if c else fails.append(m))
with sync_playwright() as pw:
    b = pw.chromium.launch(); p = b.new_page()
    p.add_init_script("window.SCALE_CONFIG_OVERRIDE=1")
    p.route("**/assets/js/config.js", lambda r: r.fulfill(content_type="application/javascript",
        body='window.SCALE_CONFIG={formEndpoint:"http://127.0.0.1:8099/api/forms/scale/contact",forgeUrl:"https://forge.indpns.com",legal:{}};'))
    errs = []; p.on("pageerror", lambda e: errs.append(str(e)))
    p.goto("http://127.0.0.1:8089/")
    p.click("#apply-form button[type=submit]"); check(len(got) == 0, "empty form not sent")
    fill(p); p.fill("#email", "bad"); p.click("#apply-form button[type=submit]"); check(len(got) == 0, "bad email blocked")
    p.fill("#email", "ada@acme.io"); p.click("#apply-form button[type=submit]"); p.wait_for_timeout(800)
    check(len(got) == 1 and got[0]["company"] == "Acme" and got[0]["consent"] is True and got[0]["website"] == "", "valid payload sent")
    check("name" in got[0] and "lang" in got[0] and "page" in got[0], "payload has name/lang/page")
    txt = p.inner_text("body"); check("Thank" in txt or "Merci" in txt or "received" in txt.lower(), "success message shown")
    for m in ("429", "500", "400"):
        mode["v"] = m; p.goto("http://127.0.0.1:8089/"); fill(p); n = len(got)
        p.click("#apply-form button[type=submit]"); p.wait_for_timeout(5500 if m == "500" else 900)
        check(len(got) > n, f"{m}: request made"); check(p.locator("#form-status.bad").count() == 1, f"{m}: handled")
    mode["v"] = "ok"; p.goto("http://127.0.0.1:8089/"); fill(p, honey="bot"); n = len(got)
    p.click("#apply-form button[type=submit]"); p.wait_for_timeout(800)
    check(len(got) == n or got[-1]["website"] == "bot", "honeypot value forwarded/blocked (server drops silently)")
    p.click("button[data-l=fr]"); check("Candidater" in p.inner_text("body") or "Postuler" in p.inner_text("body"), "FR switch works")
    check(not errs, f"no JS errors {errs}")
    b.close()
sys.exit(1 if fails else 0)
