(function () {
  "use strict";

  var doc = document.documentElement;
  var cfg = window.UTIC_CONFIG || {};
  var AR = window.UTIC_AR || {};
  var MSG = window.UTIC_MSG || { en: {}, ar: {} };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage can be blocked */ } }
  };

  /* ---------- i18n: English is cached from the DOM, Arabic comes from UTIC_AR ---------- */
  var enMeta = { title: document.title, desc: $('meta[name="description"]').content };
  $$("[data-i18n]").forEach(function (el) { el._en = el.textContent; });
  $$("[data-i18n-attr]").forEach(function (el) {
    el._enAttr = {};
    el.dataset.i18nAttr.split(";").forEach(function (pair) {
      var p = pair.split(":"); el._enAttr[p[0]] = el.getAttribute(p[0]);
    });
  });

  function lang() { return doc.lang === "ar" ? "ar" : "en"; }
  function t(key) { return (MSG[lang()] || MSG.en)[key] || MSG.en[key] || key; }

  function applyLang(l) {
    doc.lang = l; doc.dir = l === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) {
      var k = el.dataset.i18n;
      el.textContent = l === "ar" && AR[k] ? AR[k] : el._en;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      el.dataset.i18nAttr.split(";").forEach(function (pair) {
        var p = pair.split(":");
        el.setAttribute(p[0], l === "ar" && AR[p[1]] ? AR[p[1]] : el._enAttr[p[0]]);
      });
    });
    document.title = l === "ar" ? AR["meta.title"] : enMeta.title;
    $('meta[name="description"]').content = l === "ar" ? AR["meta.desc"] : enMeta.desc;
    $("#langBtn").textContent = l === "ar" ? "EN" : "ع";
    $("#langBtn").setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    $("#themeBtn").setAttribute("aria-pressed", String(doc.dataset.theme === "dark"));
    $$(".msg.show").forEach(function (m) { m.classList.remove("show"); });
  }

  $("#langBtn").addEventListener("click", function () {
    var next = lang() === "ar" ? "en" : "ar";
    store.set("utic-lang", next); applyLang(next);
  });
  if (lang() === "ar") applyLang("ar"); else applyLang("en");

  /* ---------- Theme ---------- */
  function setTheme(th) {
    doc.dataset.theme = th; store.set("utic-theme", th);
    $("#themeBtn").setAttribute("aria-pressed", String(th === "dark"));
    var m = $('meta[name="theme-color"]'); if (m) m.content = th === "dark" ? "#07142a" : "#0A2342";
  }
  $("#themeBtn").addEventListener("click", function () { setTheme(doc.dataset.theme === "dark" ? "light" : "dark"); });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function (e) {
    if (!store.get("utic-theme")) { doc.dataset.theme = e.matches ? "dark" : "light"; }
  });
  $("#themeBtn").setAttribute("aria-pressed", String(doc.dataset.theme === "dark"));

  /* ---------- Config: contact + social ---------- */
  if (cfg.phone) {
    $$("[data-cfg='phone']").forEach(function (a) { a.href = "tel:" + cfg.phone.replace(/[^\d+]/g, ""); $("span", a).textContent = cfg.phone; });
    $$("[data-cfg-text='phone']").forEach(function (n) { n.textContent = cfg.phone; });
  }
  if (cfg.email) $$("[data-cfg-text='email']").forEach(function (n) { n.textContent = cfg.email; });
  $$("[data-social] a").forEach(function (a) {
    var url = (cfg.social || {})[a.dataset.net];
    if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; } else { a.hidden = true; }
  });
  $$("[data-social]").forEach(function (g) { if (!$$("a:not([hidden])", g).length) g.hidden = true; });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Header, progress, back to top, active link ---------- */
  var header = $("#header"), bar = $("#progress"), toTop = $("#toTop");
  function onScroll() {
    var y = window.scrollY, h = doc.scrollHeight - window.innerHeight;
    header.classList.toggle("scrolled", y > 10);
    bar.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
    toTop.classList.toggle("show", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); });

  var links = $$(".nav > a, .nav .has-mega > button");
  var map = { home: "#home", about: "#about", services: "#services", industries: "#industries", accreditation: "#accreditation", insights: "#insights", contact: "#contact" };
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting || !map[e.target.id]) return;
        $$(".nav > a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === map[e.target.id]); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  /* ---------- Mobile drawer ---------- */
  var burger = $("#burger"), drawer = $("#drawer");
  function drawerSet(open) {
    burger.setAttribute("aria-expanded", String(open));
    drawer.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function () { drawerSet(burger.getAttribute("aria-expanded") !== "true"); });
  $$("a", drawer).forEach(function (a) { a.addEventListener("click", function () { drawerSet(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") drawerSet(false); });
  window.matchMedia("(min-width: 1101px)").addEventListener("change", function (e) { if (e.matches) drawerSet(false); });

  /* ---------- Reveal + count up ---------- */
  var revealEls = $$("[data-reveal]");
  if (calm || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
    $$("[data-count]").forEach(function (el) { el.textContent = el.dataset.count; });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in"); io.unobserve(e.target);
        var c = $("[data-count]", e.target) || (e.target.hasAttribute("data-count") ? e.target : null);
        if (c) countUp(c);
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  }
  function countUp(el) {
    var target = +el.dataset.count, start = performance.now(), dur = 1200;
    (function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  /* ---------- Card spotlight ---------- */
  $$("[data-spot]").forEach(function (c) {
    c.addEventListener("pointermove", function (e) {
      var r = c.getBoundingClientRect();
      c.style.setProperty("--mx", (e.clientX - r.left) + "px");
      c.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
  });

  /* ---------- Hero 3D tilt ---------- */
  var art = $("#heroArt");
  if (art && !calm && matchMedia("(hover: hover)").matches) {
    var hero = $("#home");
    hero.addEventListener("pointermove", function (e) {
      var r = art.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      var y = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      art.style.setProperty("--ry", (x * 16).toFixed(2) + "deg");
      art.style.setProperty("--rx", (-y * 16).toFixed(2) + "deg");
    });
    hero.addEventListener("pointerleave", function () { art.style.setProperty("--ry", "0deg"); art.style.setProperty("--rx", "0deg"); });
  }

  /* ---------- Industry tabs (arrow-key navigable) ---------- */
  var tabs = $$("#indTabs [role=tab]");
  function selectTab(i, focus) {
    tabs.forEach(function (b, n) {
      var on = n === i, p = document.getElementById(b.getAttribute("aria-controls"));
      b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1;
      p.classList.toggle("on", on); p.hidden = !on;
    });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (b, i) {
    b.tabIndex = i === 0 ? 0 : -1;
    b.addEventListener("click", function () { selectTab(i); });
    b.addEventListener("keydown", function (e) {
      var next = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (e.key === "Home") next = -i; if (e.key === "End") next = tabs.length - 1 - i;
      if (next === undefined) return;
      e.preventDefault(); selectTab((i + next + tabs.length) % tabs.length, true);
    });
  });
  $$("#faq details").forEach(function (d) {
    d.addEventListener("toggle", function () {
      if (d.open) $$("#faq details").forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* ---------- Forms ---------- */
  function say(el, kind, text) { el.className = "msg show " + kind; el.textContent = text; }

  $("#verifyForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var out = $("#verifyMsg"), no = $("#certNo").value.trim();
    if (!no) { say(out, "err", t("certEmpty")); return; }
    if (!cfg.verifyEndpoint) { say(out, "info", t("certOffline")); return; }
    say(out, "info", t("certChecking"));
    fetch(cfg.verifyEndpoint + (cfg.verifyEndpoint.indexOf("?") > -1 ? "&" : "?") + "cert=" + encodeURIComponent(no), { headers: { Accept: "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) { say(out, d && d.valid ? "ok" : "err", d && d.valid ? t("certValid") : t("certInvalid")); })
      .catch(function () { say(out, "err", t("failed")); });
  });

  $("#quoteForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = e.target, out = $("#formMsg");
    if (f.website.value) return; /* honeypot */
    var data = {};
    ["name", "company", "email", "phone", "service", "sector", "message"].forEach(function (k) { data[k] = (f[k].value || "").trim(); });
    if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { say(out, "err", t("required")); return; }
    if (cfg.formEndpoint) {
      say(out, "info", t("sending"));
      fetch(cfg.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw new Error(r.status); f.reset(); say(out, "ok", t("sent")); })
        .catch(function () { say(out, "err", t("failed")); });
      return;
    }
    var body = ["Name: " + data.name, "Company: " + data.company, "Email: " + data.email, "Phone: " + data.phone, "Service: " + data.service, "Sector: " + data.sector, "", data.message].join("\n");
    window.location.href = "mailto:" + (cfg.email || "") + "?subject=" + encodeURIComponent("Quotation request: " + data.service) + "&body=" + encodeURIComponent(body);
    say(out, "ok", t("mailto"));
  });
})();
