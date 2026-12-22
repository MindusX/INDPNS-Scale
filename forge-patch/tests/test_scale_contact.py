"""
Tests du formulaire INDPNS Scale → e-mail (site « scale » du module studio_contact_routes).
python -m unittest tests.test_scale_contact -v      Sans réseau : le mailer est remplacé par un faux ; la base est facultative.
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from flask import Flask  # noqa: E402

import mailer  # noqa: E402
import studio_contact_routes as sc  # noqa: E402

ORIGIN = 'https://scale.indpns.com'
GOOD = {'name': 'Marie Lopez', 'email': 'marie@petite-entreprise.com', 'country': 'Dominican Republic',
        'company': 'Petite Entreprise SRL', 'company_url': 'https://petite-entreprise.com', 'stage': 'Launching',
        'models': 'Claude, Gemini', 'volume': '10k-100k',
        'description': 'Nous lançons un assistant client pour notre boutique et voulons tester plusieurs modèles.',
        'consent': True, 'lang': 'fr', 'page': '/', 'website': ''}


class ScaleContact(unittest.TestCase):
    def setUp(self):
        for k in list(os.environ):
            if k.startswith('FORMS_'):
                del os.environ[k]
        os.environ['FORMS_SCALE_TO'] = 'owner@indpns.com'
        os.environ['FORMS_STUDIO_TO'] = 'studio@indpns.com'
        sc._table_ready = False
        sc.limiter.reset()
        app = Flask(__name__)
        app.config.update(TESTING=True)
        app.register_blueprint(sc.studio_contact_bp)
        self.client = app.test_client()
        self.sent = []
        self._orig = mailer.send_mail
        mailer.send_mail = lambda to, subject, text, html='', reply_to='': (
            self.sent.append({'to': to, 'subject': subject, 'text': text, 'html': html, 'reply_to': reply_to}) or True)

    def tearDown(self):
        mailer.send_mail = self._orig

    def post(self, payload=None, origin=ORIGIN, site='scale'):
        return self.client.post(f'/api/forms/{site}/contact', json=GOOD if payload is None else payload,
                                headers={'Origin': origin} if origin else {})

    def test_valid_application_is_mailed_with_all_fields(self):
        r = self.post()
        self.assertEqual(r.status_code, 200); self.assertTrue(r.get_json()['ok'])
        self.assertEqual(r.headers['Access-Control-Allow-Origin'], ORIGIN)
        m = self.sent[0]
        self.assertEqual(m['to'], 'owner@indpns.com'); self.assertEqual(m['reply_to'], 'marie@petite-entreprise.com')
        self.assertIn('[INDPNS Scale] Petite Entreprise SRL — Marie Lopez', m['subject'])
        for needle in ('Company: Petite Entreprise SRL', 'Company website: https://petite-entreprise.com',
                       'Models of interest: Claude, Gemini', 'Estimated monthly API calls: 10k-100k', 'assistant client'):
            self.assertIn(needle, m['text'])
        self.assertNotIn('Budget', m['text'])          # champs de Studio non utilisés ici

    def test_company_is_required_and_url_checked(self):
        bad = dict(GOOD, company='')
        r = self.post(bad); self.assertEqual(r.status_code, 400); self.assertIn('company', r.get_json()['fields'])
        r = self.post(dict(GOOD, company_url='javascript:alert(1)')); self.assertIn('company_url', r.get_json()['fields'])
        r = self.post(dict(GOOD, company_url='')); self.assertEqual(r.status_code, 200)   # l'adresse est facultative
        self.assertEqual(self.sent and len(self.sent), 1)

    def test_consent_email_and_short_description(self):
        self.assertIn('consent', self.post(dict(GOOD, consent=False)).get_json()['fields'])
        self.assertIn('email', self.post(dict(GOOD, email='pas-un-email')).get_json()['fields'])
        self.assertIn('description', self.post(dict(GOOD, description='court')).get_json()['fields'])
        self.assertEqual(self.sent, [])

    def test_origin_rules(self):
        self.assertEqual(self.post(origin='https://evil.example').status_code, 403)
        self.assertEqual(self.post(origin='https://studio.indpns.com').status_code, 403)   # Studio ne peut pas écrire sur Scale
        self.assertEqual(self.post(origin=None).status_code, 403)
        os.environ['FORMS_SCALE_ORIGINS'] = 'https://scale.indpns.com,http://localhost:8080'
        self.assertEqual(self.post(origin='http://localhost:8080').status_code, 200)
        self.assertEqual(self.sent and len(self.sent), 1)

    def test_preflight(self):
        r = self.client.options('/api/forms/scale/contact', headers={'Origin': ORIGIN})
        self.assertIn(r.status_code, (200, 204)); self.assertEqual(r.headers['Access-Control-Allow-Origin'], ORIGIN)
        r = self.client.options('/api/forms/scale/contact', headers={'Origin': 'https://evil.example'})
        self.assertEqual(r.status_code, 403)

    def test_honeypot_sends_nothing(self):
        r = self.post(dict(GOOD, website='http://spam.example'))
        self.assertEqual(r.status_code, 200); self.assertEqual(self.sent, [])

    def test_rate_limits(self):
        for i in range(5):
            self.assertEqual(self.post(dict(GOOD, email=f'u{i}@ex.com')).status_code, 200)
        self.assertEqual(self.post(dict(GOOD, email='u9@ex.com')).status_code, 429)

    def test_same_email_limit(self):
        for _ in range(3):
            self.assertEqual(self.post().status_code, 200)
        self.assertEqual(self.post().status_code, 429)

    def test_html_in_fields_is_escaped_and_headers_safe(self):
        r = self.post(dict(GOOD, company='<script>alert(1)</script>', name='Bob\r\nBcc: x@evil.com'))
        self.assertEqual(r.status_code, 200)
        m = self.sent[0]
        self.assertNotIn('<script>', m['html']); self.assertIn('&lt;script&gt;', m['html'])
        self.assertNotIn('\n', m['subject']); self.assertNotIn('\r', m['subject'])

    def test_mail_failure_is_reported(self):
        mailer.send_mail = lambda *a, **k: False
        self.assertEqual(self.post().status_code, 502)

    def test_no_recipient_configured(self):
        del os.environ['FORMS_SCALE_TO']
        self.assertEqual(self.post().status_code, 503)

    def test_autoreply_optional(self):
        os.environ['FORMS_SCALE_AUTOREPLY'] = '1'
        self.assertEqual(self.post().status_code, 200)
        self.assertEqual([m['to'] for m in self.sent], ['owner@indpns.com', 'marie@petite-entreprise.com'])
        self.assertIn('INDPNS Scale', self.sent[1]['text'])

    def test_studio_behaviour_unchanged(self):
        studio = {'name': 'Jean', 'email': 'jean@example.com', 'service': 'Business website', 'budget': '$250-$600',
                  'description': 'Nous voulons un site vitrine pour notre restaurant.', 'consent': True, 'lang': 'fr'}
        r = self.post(studio, origin='https://studio.indpns.com', site='studio')
        self.assertEqual(r.status_code, 200)
        m = self.sent[0]
        self.assertEqual(m['to'], 'studio@indpns.com'); self.assertIn('[Studio INDPNS] Business website — Jean', m['subject'])
        self.assertIn('Budget: $250-$600', m['text']); self.assertNotIn('Company', m['text'])
        self.assertEqual(self.post(studio, origin='https://studio.indpns.com', site='studio').status_code, 200)


if __name__ == '__main__':
    unittest.main()
