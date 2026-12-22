#!/usr/bin/env python3
"""Teste la route e-mail (Mindus Forge) avec un exemple de candidature.

  python scripts/test_mail.py                          # vers https://forge.indpns.com
  python scripts/test_mail.py http://localhost:5000     # Forge en local
Origine envoyee : https://scale.indpns.com (ou --origin http://localhost:8080,
a autoriser alors cote Forge via FORMS_SCALE_ORIGINS).
Aucun secret requis : la cle e-mail (Brevo) reste cote Forge.
"""
import json, sys, urllib.request, urllib.error
args = [a for a in sys.argv[1:] if not a.startswith("--")]
base = (args[0] if args else "https://forge.indpns.com").rstrip("/")
origin = "https://scale.indpns.com"
if "--origin" in sys.argv:
    origin = sys.argv[sys.argv.index("--origin") + 1]
payload = {"name": "Test Scale", "email": "test@example.com", "company": "Test SARL",
           "company_url": "https://example.com", "country": "DO", "stage": "launching",
           "volume": "10k-100k", "models": "Claude, Gemini",
           "description": "Test automatique de la route e-mail INDPNS Scale.",
           "consent": True, "website": "", "lang": "fr", "page": "/scripts/test_mail.py"}
req = urllib.request.Request(base + "/api/forms/scale/contact", json.dumps(payload).encode(),
      {"Content-Type": "application/json", "Origin": origin})
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print(r.status, r.read().decode())
except urllib.error.HTTPError as e:
    print(e.code, e.read().decode()); sys.exit(1)
