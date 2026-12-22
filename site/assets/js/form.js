(function () {
  "use strict";
  var form = document.getElementById("apply-form");
  if (!form) return;
  var cfg = window.SCALE_CONFIG || {}, t = window.scaleT;
  var status = document.getElementById("form-status"), button = form.querySelector("[type=submit]");
  /* Sending goes to the Mindus Forge mail backend. http is accepted for localhost only (local tests). */
  var endpoint = /^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:\/])/.test(cfg.formEndpoint || "") ? cfg.formEndpoint : "";
  var api = ""; try { api = endpoint ? new URL(endpoint).origin : ""; } catch (err) { api = ""; }
  var awake = false;
  /* The backend can be idle (free hosting): wake it up when the visitor starts typing. */
  function wake() { if (!api || awake) return; awake = true; try { fetch(api + "/api/forms/ping", { mode: "cors", cache: "no-store" }).catch(function () {}); } catch (e) { /* ignore */ } }
  form.addEventListener("focusin", wake, { once: true });
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  function models() { return Array.prototype.map.call(form.querySelectorAll('input[name="models"]:checked'), function (c) { return c.value; }).join(", "); }
  function payload() {
    var o = {};
    ["name", "email", "company", "company_url", "country", "stage", "volume", "description"].forEach(function (n) { o[n] = form.elements[n].value.trim(); });
    o.models = models();
    o.consent = form.elements.consent.checked; o.website = ""; o.lang = window.scaleLang(); o.page = location.pathname;
    return o;
  }
  /* One automatic retry on network errors and 5xx (backend waking up). 4xx answers are final. */
  function send(body, retry) {
    var ctl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 25000);
    return fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body), signal: ctl ? ctl.signal : undefined })
      .then(function (r) {
        clearTimeout(timer);
        if (r.ok) return;
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (r.status >= 500 && retry) return wait(3500).then(function () { return send(body, false); });
          var e = new Error(String(r.status)); e.status = r.status; e.fields = d && d.fields; throw e;
        });
      }, function (err) {
        clearTimeout(timer);
        if (retry) return wait(3500).then(function () { return send(body, false); });
        throw err;
      });
  }

  function key(field) {
    var v = field.type === "checkbox" ? field.checked : field.value.trim();
    if (field.required && !v) return field.type === "checkbox" ? "consent" : "required";
    if (field.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return "email";
    if (field.name === "company_url" && v && !/^https?:\/\/[^\s<>"]+\.[^\s<>"]{2,}$/.test(v)) return "url";
    if (field.name === "description" && v.length < 30) return "short";
    return "";
  }
  function mark(field, k) {
    var out = document.getElementById(field.id + "-err");
    if (out) { out.dataset.key = k; out.textContent = k ? t(k) : ""; }
    field.setAttribute("aria-invalid", String(!!k));
    return !k;
  }
  function check(field) { return mark(field, key(field)); }
  var fields = Array.prototype.filter.call(form.elements, function (f) { return f.id && f.type !== "submit" && f.name !== "website" && f.name !== "models"; });
  fields.forEach(function (f) {
    ["input", "change"].forEach(function (ev) { f.addEventListener(ev, function () { if (f.getAttribute("aria-invalid") === "true") check(f); }); });
    f.addEventListener("blur", function () { if (f.value || f.type === "checkbox") check(f); });
  });

  var state = null;
  function render() {
    form.querySelectorAll(".err[data-key]").forEach(function (e) { e.textContent = e.dataset.key ? t(e.dataset.key) : ""; });
    status.textContent = ""; status.className = "status";
    if (!state) return;
    var p = document.createElement("p"); p.textContent = t(state.key); status.appendChild(p);
    status.classList.add(state.ok ? "ok" : state.bad ? "bad" : "wait");
    if (state.ok && cfg.forgeUrl) {
      var a = document.createElement("a"); a.href = cfg.forgeUrl; a.target = "_blank"; a.rel = "noopener"; a.textContent = t("forge") + " →";
      var q = document.createElement("p"); q.appendChild(a); status.appendChild(q);
    }
  }
  function show(s) { state = s; render(); if (s.key !== "sending") status.focus(); }
  document.addEventListener("scale:lang", render);

  function serverErrors(names) {
    var first = null;
    names.forEach(function (n) {
      var f = form.elements[n]; if (!f || !f.id) return;
      mark(f, key(f) || "required");
      if (!first) first = f;
    });
    show({ key: "fix", bad: true });
    if (first) first.focus();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = fields.filter(function (f) { return !check(f); });
    if (bad.length) { show({ key: "fix", bad: true }); bad[0].focus(); return; }
    if (form.elements.website.value) return;                    /* spam trap: a human never fills this field */
    if (!endpoint) { show({ key: "noconfig", bad: true }); return; }
    button.disabled = true; button.setAttribute("aria-busy", "true");
    show({ key: "sending" });
    send(payload(), true)
      .then(function () { form.reset(); fields.forEach(function (f) { f.removeAttribute("aria-invalid"); }); show({ key: "sent", ok: true }); })
      .catch(function (err) {
        if (err && err.status === 400 && err.fields && err.fields.length) { serverErrors(err.fields); return; }
        show({ key: err && err.status === 429 ? "rate" : "failed", bad: true });
      })
      .then(function () { button.disabled = false; button.removeAttribute("aria-busy"); });
  });
})();
