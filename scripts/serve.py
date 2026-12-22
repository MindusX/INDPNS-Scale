#!/usr/bin/env python3
"""Serveur statique local : python scripts/serve.py  ->  http://localhost:8080"""
import functools, http.server, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "site")
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
print(f"INDPNS Scale -> http://localhost:{port}  (Ctrl+C pour arreter)")
http.server.ThreadingHTTPServer(("127.0.0.1", port), h).serve_forever()
