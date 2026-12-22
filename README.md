# INDPNS Scale — scale.indpns.com

Site **100 % statique** (HTML/CSS/JS, aucune dépendance, aucun build) : programme d'accès IA pour petites entreprises en lancement
(Claude, ChatGPT, Gemini, Groq, DeepSeek, OpenRouter…), relié à **Mindus Forge**. Design blanc + bleu, bilingue EN/FR, accessible, responsive.

## Arborescence
```
indpns-scale/
├─ render.yaml            Blueprint Render (Static Site + en-têtes de sécurité)
├─ .env.example           Variables (à mettre côté Mindus Forge, pas sur ce site)
├─ README.md
├─ site/                  ← dossier publié
│  ├─ index.html  legal.html  privacy.html  terms.html  404.html
│  ├─ _headers  robots.txt  sitemap.xml
│  └─ assets/
│     ├─ css/main.css
│     ├─ js/  config.js  i18n.js  main.js  form.js
│     ├─ fonts/dmsans.woff            (auto-hébergée, reprise de Studio INDPNS)
│     └─ brand/ mark.svg favicon.svg og.png
├─ scripts/  serve.py  test_mail.py
├─ tests/    test_site.py  form_flow_check.py
├─ forge-patch/           Patch Mindus Forge (route e-mail "scale")
└─ marketing/             Logo + 2 images + fiche produit
```

## Système e-mail : identique à Studio INDPNS
Studio n'envoie pas d'e-mail depuis le site : le formulaire poste en JSON vers **Mindus Forge**, qui valide, limite le débit, enregistre et envoie via `mailer.send_mail` (Brevo). Scale fait **exactement pareil** :

`site/assets/js/config.js` → `formEndpoint: https://forge.indpns.com/api/forms/scale/contact` → `studio_contact_routes.py` (Forge) → Brevo → ta boîte (`FORMS_SCALE_TO`).

Aucune clé n'est dans le site : le bundle front ne contient ni Brevo, ni SMTP, ni token.

### Fichiers réutilisés / adaptés depuis Studio INDPNS
| Fichier Studio | Dans Scale | Statut |
|---|---|---|
| `site/assets/js/config.js` (`window.STUDIO_CONFIG.formEndpoint`) | `assets/js/config.js` (`SCALE_CONFIG`) | adapté (même structure, endpoint `/scale/`) |
| `site/assets/js/forms.js` (POST JSON, honeypot `website`, ping de réveil, 1 retry sur 5xx/réseau, timeout 25 s) | `assets/js/form.js` | adapté (mêmes règles, champs Scale) |
| `site/_headers` (CSP, nosniff, HSTS…) | `site/_headers` + `render.yaml` | repris, `connect-src 'self' https://forge.indpns.com` |
| `assets/fonts/dmsans.woff` | idem | copié |
| Forge `studio_contact_routes.py` | `forge-patch/studio_contact_routes.py` | **étendu** : site `scale` ajouté (champs entreprise, URL, stade, modèles, volume) ; comportement Studio inchangé (testé) |
| Forge `mailer.py`, `models_forms.py` | — | inchangés |

**Incompatibilité** : aucune avec l'hébergement statique (pas de fonction serveur requise). Une seule action côté Forge : appliquer le patch (1 fichier) et ajouter 2–3 variables.

## Déploiement
### 1. Mindus Forge (une fois)
1. Copier `forge-patch/studio_contact_routes.py` dans le dépôt MindusAI (remplace le fichier) et `forge-patch/tests/test_scale_contact.py` dans `tests/`.
2. Variables Render du service Forge : `FORMS_SCALE_TO`, `FORMS_SCALE_ORIGINS=https://scale.indpns.com`, `FORMS_SCALE_AUTOREPLY=1` (voir `.env.example`). `BREVO_API_KEY` et `MAIL_FROM` sont déjà là (Studio).
3. Push → Render redéploie Forge.

### 2. Render — Static Site
- New → **Static Site** (ou *Blueprint* avec `render.yaml`)
- **Build Command** : `echo "static"` (ou vide)
- **Publish Directory** : `site`
- **Variables d'environnement** : aucune
- Custom Domain : `scale.indpns.com` → ajouter le CNAME indiqué par Render chez ton DNS.
- Si tu n'utilises pas `render.yaml`, ajoute les en-têtes de `site/_headers` dans *Settings → Headers* (Render ne lit pas `_headers`).

## Tester en local
```bash
python scripts/serve.py            # http://localhost:8080
python -m unittest discover -s tests   # intégrité statique, i18n, secrets, CSP
python tests/form_flow_check.py     # parcours formulaire dans Chromium avec faux backend (playwright requis)
```
**Test e-mail réel** : sur Forge mets `FORMS_SCALE_ORIGINS=https://scale.indpns.com,http://localhost:8080`, puis
```bash
python scripts/test_mail.py https://forge.indpns.com --origin http://localhost:8080
```
Réponse attendue : `200 {"ok": true}` et un e-mail « [INDPNS Scale] Test SARL — Test Scale » dans `FORMS_SCALE_TO`. (Ou ouvre le site local et remplis le formulaire ; pour viser Forge local, change `formEndpoint` dans `config.js`, `http://localhost` est accepté.)

## À compléter avant la mise en ligne
- `config.js` → bloc `legal` (raison sociale, adresse, immatriculation, directeur, e-mail de contact, juridiction) : sinon les pages légales affichent « [à compléter] ».
- Relire les critères d'éligibilité, la politique « fair use » et les textes légaux (propositions à valider, pas un avis juridique).
- Les offres « gratuit / illimité » dépendent des conditions des fournisseurs (Anthropic, OpenAI, Google…) : le site précise qu'aucune affiliation n'existe et que l'accès est soumis à une politique d'usage équitable.
- Tu peux révoquer/faire tourner toute clé collée dans un chat.
