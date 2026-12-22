/* Language switch EN/FR. English is the text written in the HTML; French lives here. No external request. */
(function () {
  "use strict";
  var FR = {
    "nav.models": "Modèles", "nav.how": "Fonctionnement", "nav.criteria": "Critères", "nav.faq": "FAQ", "nav.apply": "Candidater",
    "hero.eyebrow": "Programme de lancement pour petites entreprises",
    "hero.h1a": "Tous les grands modèles d'IA. Un seul accès. ", "hero.h1b": "Gratuit", "hero.h1c": " pendant votre lancement.",
    "hero.lead": "INDPNS Scale offre aux petites entreprises en phase de lancement un accès gratuit et illimité à Claude, ChatGPT, Gemini, Groq et d'autres modèles, activé depuis Mindus Forge.",
    "hero.cta1": "Candidater maintenant", "hero.cta2": "Voir comment ça marche",
    "flow.title": "Comment l'accès est organisé", "flow.you": "Votre projet", "flow.you2": "Votre application, votre assistant, votre automatisation",
    "flow.forge": "Mindus Forge", "flow.forge2": "Un seul compte, votre offre de lancement", "flow.note": "Illustration. La disponibilité des modèles peut évoluer.",
    "models.h": "Les modèles dont vous avez besoin, au même endroit",
    "models.p": "Comparez, changez et combinez les modèles selon votre cas d'usage, sans gérer un compte et une facture par fournisseur.",
    "m.claude": "Raisonnement rigoureux, longs documents, très bonne rédaction et programmation.", "m.chatgpt": "Assistant polyvalent pour le contenu, l'analyse, le support client et l'utilisation d'outils.",
    "m.gemini": "Compréhension multimodale et très long contexte pour documents et données.", "m.groq": "Inférence ultra-rapide de modèles ouverts : des expériences instantanées.",
    "m.deepseek": "Modèles de raisonnement et de code efficaces, à faible coût d'exploitation.", "m.more": "Une passerelle vers de nombreux autres modèles pour comparer et changer facilement.",
    "tag.reason": "Raisonnement", "tag.general": "Polyvalent", "tag.multi": "Multimodal", "tag.speed": "Vitesse", "tag.code": "Code", "tag.choice": "Choix",
    "models.legal": "Les noms et logos de produits appartiennent à leurs propriétaires. INDPNS est un programme indépendant, sans affiliation ni parrainage d'Anthropic, OpenAI, Google, Groq, DeepSeek ou OpenRouter.",
    "how.h": "Comment ça marche", "how.p": "Trois étapes, de la candidature à l'activation dans Mindus Forge.",
    "s1.h": "Candidatez", "s1.p": "Remplissez le court formulaire : qui vous êtes, ce que vous construisez et les modèles dont vous avez besoin.",
    "s2.h": "Qualification", "s2.p": "Nous étudions votre candidature selon les critères et répondons par e-mail. Nous pouvons vérifier votre projet via votre compte Mindus Forge.",
    "s3.h": "Activation dans Mindus Forge", "s3.p": "Une fois approuvé, vous recevez un lien d'activation ou un code VIP pour débloquer votre offre dans Mindus Forge. Déjà un compte ? Utilisez la même adresse e-mail.",
    "crit.h": "Critères de qualification", "crit.p": "L'accès est gratuit et illimité pour les projets qualifiés, dans le cadre d'une politique d'usage raisonnable qui protège le programme contre les abus.",
    "crit.yes": "Qui est éligible", "crit.no": "Ce qui n'est pas couvert",
    "y1": "Une vraie petite entreprise ou un vrai projet en phase de lancement (de l'idée aux premiers revenus)", "y2": "Un cas d'usage clair que vous pouvez décrire en quelques phrases",
    "y3": "Un responsable identifiable, avec une adresse e-mail professionnelle de préférence", "y4": "Un usage conforme aux politiques d'utilisation des fournisseurs d'IA",
    "n1": "La revente ou le partage de l'accès avec des tiers", "n2": "Les usages abusifs, illégaux ou d'extraction automatisée en masse",
    "n3": "Les grandes entreprises et les sociétés établies", "n4": "Les candidatures anonymes ou invérifiables",
    "form.h": "Candidater au programme de lancement", "form.p": "Parlez-nous de votre projet. Cela prend environ deux minutes.",
    "form.l1": "Nous répondons par e-mail", "form.l2": "Pas de carte bancaire, aucun engagement", "form.l3": "Vos données servent uniquement à étudier votre candidature",
    "f.name": "Nom complet", "f.email": "E-mail professionnel", "f.emailh": "Utilisez votre adresse d'entreprise si vous en avez une.", "f.company": "Entreprise ou projet",
    "f.url": "Site web de l'entreprise", "f.opt": "(facultatif)", "f.country": "Pays", "f.stage": "Stade du projet",
    "st.idea": "Idée", "st.proto": "Prototype", "st.launch": "Lancement", "st.rev": "Premiers revenus (moins de 24 mois)", "f.choose": "Choisir…",
    "f.models": "Modèles qui vous intéressent", "m.other": "Autres", "f.volume": "Appels API estimés par mois",
    "v1": "Moins de 10 000", "v2": "10 000 – 100 000", "v3": "100 000 – 1 000 000", "v4": "Plus de 1 000 000", "v5": "Je ne sais pas encore",
    "f.desc": "Décrivez votre projet", "f.desch": "Minimum 30 caractères : le produit, vos clients, comment l'IA y sera utilisée.",
    "f.consent": "J'accepte qu'INDPNS traite ces informations pour étudier ma candidature, comme décrit dans la politique de confidentialité.", "f.submit": "Envoyer ma candidature",
    "faq.h": "Questions fréquentes",
    "q1": "Est-ce vraiment gratuit et illimité ?", "a1": "Oui pour les projets qualifiés : aucun frais pendant le programme de lancement. « Illimité » signifie aucun quota compté pour un usage professionnel normal ; une politique d'usage raisonnable protège le programme contre les abus, la revente et l'usage automatisé en masse.",
    "q2": "Combien de temps dure l'accès ?", "a2": "L'accès est accordé pour la phase de lancement de votre entreprise et revu périodiquement. Nous vous prévenons par e-mail avant tout changement.",
    "q3": "Mes données sont-elles protégées ?", "a3": "Votre candidature est envoyée en HTTPS au serveur Mindus Forge et sert uniquement à l'étudier. Ce site ne contient aucune clé secrète. Voir la politique de confidentialité.",
    "q4": "Comment me connecter à Mindus Forge ?", "a4": "Après approbation, connectez-vous ou créez un compte sur forge.indpns.com avec l'adresse e-mail de votre candidature, puis activez votre offre de lancement avec le lien ou le code que nous vous envoyons.",
    "q5": "Quels modèles puis-je utiliser ?", "a5": "Claude, ChatGPT, Gemini, Groq, DeepSeek et d'autres modèles disponibles dans Mindus Forge. Le catalogue évolue ; la disponibilité peut changer.",
    "q6": "Puis-je l'utiliser dans mon produit ?", "a6": "Oui, pour votre propre produit et dans le respect des conditions. La revente ou le partage de l'accès brut n'est pas autorisé.",
    "band.h": "Prêt à lancer votre entreprise avec l'IA ?", "band.cta": "Candidater maintenant",
    "ftr.blurb": "INDPNS Scale : programme d'accès à l'IA pour les entreprises en lancement, propulsé par Mindus Forge.", "ftr.program": "Programme", "ftr.legal": "Informations légales",
    "ftr.l1": "Mentions légales", "ftr.l2": "Confidentialité", "ftr.l3": "Conditions d'utilisation", "ftr.eco": "Écosystème",
    "ftr.small": "Les noms de produits tels que Claude, ChatGPT, Gemini, Groq et DeepSeek sont des marques de leurs propriétaires respectifs.",
    "skip": "Aller au contenu", "back": "Retour à l'accueil", "x404": "Cette page n'existe pas."
  };
  var MSG = {
    en: {
      sending: "Sending your application…", sent: "Application received. We will reply by e-mail. Meanwhile, create your Mindus Forge account with the same e-mail address.",
      forge: "Open Mindus Forge", fix: "Please correct the highlighted fields.", required: "This field is required.", email: "Enter a valid e-mail address.",
      short: "Please write at least 30 characters.", consent: "Please accept to continue.", url: "Enter a full address starting with https://",
      failed: "We could not send your application. Please try again in a minute.", rate: "Too many attempts. Please wait a few minutes and try again.",
      noconfig: "The form is not available right now.", copy: "Copy my message", copied: "Copied", yours: "Your message"
    },
    fr: {
      sending: "Envoi de votre candidature…", sent: "Candidature reçue. Nous vous répondrons par e-mail. En attendant, créez votre compte Mindus Forge avec la même adresse e-mail.",
      forge: "Ouvrir Mindus Forge", fix: "Merci de corriger les champs signalés.", required: "Ce champ est obligatoire.", email: "Saisissez une adresse e-mail valide.",
      short: "Veuillez écrire au moins 30 caractères.", consent: "Veuillez accepter pour continuer.", url: "Saisissez une adresse complète commençant par https://",
      failed: "Nous n'avons pas pu envoyer votre candidature. Réessayez dans une minute.", rate: "Trop de tentatives. Patientez quelques minutes puis réessayez.",
      noconfig: "Le formulaire n'est pas disponible pour le moment.", copy: "Copier mon message", copied: "Copié", yours: "Votre message"
    }
  };
  var html = document.documentElement, lang = "en";
  function stored() { try { return localStorage.getItem("scale.lang"); } catch (e) { return null; } }
  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "fr" || q === "en") return q;
    var s = stored(); if (s === "fr" || s === "en") return s;
    return /^fr/i.test(navigator.language || "") ? "fr" : "en";
  }
  function apply(l) {
    lang = l; html.lang = l;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (el.dataset.en === undefined) el.dataset.en = el.textContent;
      el.textContent = l === "fr" && FR[k] !== undefined ? FR[k] : el.dataset.en;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-ph");
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute("placeholder") || "";
      el.setAttribute("placeholder", l === "fr" && FR[k] !== undefined ? FR[k] : el.dataset.enPh);
    });
    var ti = document.querySelector("title");
    if (ti) { if (!ti.dataset.en) ti.dataset.en = ti.textContent; ti.textContent = l === "fr" && ti.dataset.fr ? ti.dataset.fr : ti.dataset.en; }
    var d = document.querySelector('meta[name="description"]');
    if (d) { if (!d.dataset.en) d.dataset.en = d.content; d.content = l === "fr" && d.dataset.fr ? d.dataset.fr : d.dataset.en; }
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.l === l)); });
    document.dispatchEvent(new CustomEvent("scale:lang", { detail: l }));
  }
  window.scaleT = function (k) { return (MSG[lang] || MSG.en)[k] || MSG.en[k] || k; };
  window.scaleLang = function () { return lang; };
  window.SCALE_I18N_FR = FR;
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { try { localStorage.setItem("scale.lang", b.dataset.l); } catch (e) { /* private mode */ } apply(b.dataset.l); });
  });
  apply(pick());
})();
