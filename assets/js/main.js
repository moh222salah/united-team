/* UTIC site behaviour: i18n (EN/AR + RTL), day/night theme, rendered collections, mega menu, dialogs, forms. No dependencies. */
(function () {
  "use strict";
  var D = window.UTIC_DATA, AR = window.UTIC_AR || {}, MSG = window.UTIC_MSG, CFG = window.UTIC_CONFIG || {};
  AR["nav"] = AR["nav"] || "التنقل الرئيسي";
  AR["prev"] = "السابق"; AR["next"] = "التالي";
  AR["cm.k"] = "التزاماتنا"; AR["cm.h"] = "حياد بالتصميم، وشفافية بالممارسة";
  AR["vb.k"] = "التحقق من الشهادات"; AR["vb.h"] = "ثق، ولكن تحقّق."; AR["vb.p"] = "تحقق من رقم أي شهادة صادرة عن UTIC خلال ثوانٍ. وإن تعذّر التأكيد عبر الإنترنت فسيتحقق فريقنا لك.";
  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  var lang = root.getAttribute("lang") === "ar" ? "ar" : "en";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("js");

  var ic = function (id, cls) { return '<svg class="ic' + (cls ? " " + cls : "") + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; };
  var tx = function (o) { return o && (o[lang] || o.en) || ""; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ui = function (k) { return lang === "ar" && AR[k] != null ? AR[k] : (en[k] != null ? en[k] : k); };
  var en = {};

  /* ---------- static strings: cache English from the DOM ---------- */
  $$("[data-t]").forEach(function (el) { en[el.getAttribute("data-t")] = el.textContent; });
  $$("[data-ta]").forEach(function (el) {
    el.getAttribute("data-ta").split(";").forEach(function (p) {
      var a = p.split(":"); if (!(a[1] in en)) en[a[1]] = el.getAttribute(a[0]) || en[a[1]];
    });
  });
  en["vm.t"] = "Certificate verification"; en["vm.s1"] = "Number"; en["vm.s2"] = "Checking"; en["vm.s3"] = "Result"; en["vm.lab"] = "Certificate number"; en["vm.go"] = "Verify now";
  en["vm.hint0"] = "Type the number exactly as printed on the certificate."; en["vm.hintbad"] = "Use letters, digits and dashes (at least 6 characters)."; en["vm.hintok"] = "Looks right. Press Enter to verify.";
  en["vm.c1"] = "Checking number format"; en["vm.c2"] = "Searching the UTIC record"; en["vm.c3"] = "Preparing your result";
  en["vm.badt"] = "That number doesn't look right"; en["vm.badp"] = "A certificate number uses letters, digits and dashes and has at least 6 characters. Please check it and try again.";
  en["vm.mant"] = "Manual confirmation needed"; en["vm.manp"] = "This website has no live certificate registry connected, so it can't confirm validity itself. Send the number to our team and they will confirm it for you.";
  en["vm.validt"] = "Certificate confirmed"; en["vm.invt"] = "No match found"; en["vm.failt"] = "Service unavailable";
  en["vm.mail"] = "Email verification request"; en["vm.copy"] = "Copy number"; en["vm.copied"] = "Copied"; en["vm.again"] = "Check another"; en["vm.close"] = "Close";
  en["cta.contact"] = "Contact UTIC"; en["close"] = "Close";
  en["foot.services"] = "Services"; en["foot.industries"] = "Industries"; en["foot.company"] = "Company"; en["foot.trust"] = "Trust"; en["foot.insights"] = "Insights"; en["foot.contact"] = "Contact";
  en["foot.about"] = "About Us"; en["foot.why"] = "Why UTIC"; en["foot.how"] = "How we work"; en["foot.careers"] = "Careers"; en["foot.partner"] = "Partner";
  en["foot.acc"] = "SASO directory reference"; en["foot.imp"] = "Impartiality Statement"; en["foot.fees"] = "Fees & Pricing"; en["foot.compl"] = "Complaints & Appeals";
  en["nav"] = "Primary"; en["prev"] = "Previous"; en["next"] = "Next"; en["menu"] = "Menu"; en["theme"] = "Dark mode"; en["totop"] = "Back to top"; en["toc"] = "Page sections";
  en["svc.more"] = "Details"; en["svc.all"] = "All sub-services"; en["f.other"] = "Other";
  en["ver.ph"] = "UTIC-0000-0000"; en["meta.title"] = document.title;
  var md = $('meta[name="description"]'); en["meta.desc"] = md ? md.getAttribute("content") : "";

  function applyStatic() {
    $$("[data-t]").forEach(function (el) { el.textContent = ui(el.getAttribute("data-t")); });
    $$("[data-ta]").forEach(function (el) {
      el.getAttribute("data-ta").split(";").forEach(function (p) { var a = p.split(":"); el.setAttribute(a[0], ui(a[1])); });
    });
    document.title = ui("meta.title");
    if (md) md.setAttribute("content", ui("meta.desc"));
    var sk = $(".skip"); if (sk && AR.skip && lang === "ar") sk.textContent = AR.skip;
  }

  /* ---------- collections ---------- */
  var svcById = {}; D.services.forEach(function (s) { svcById[s.id] = s; });

  function renderMenu() {
    $("#menu").innerHTML = D.nav.map(function (n) {
      return n.mega
        ? '<button type="button" class="mi-b" data-mega="' + n.mega + '" aria-expanded="false" aria-controls="mega">' + esc(tx(n.t)) + ic("i-chev") + "</button>"
        : '<a class="mi-a" href="' + n.href + '" data-nav="' + n.id + '">' + esc(tx(n.t)) + "</a>";
    }).join("");
  }
  function megaData(key) {
    var n = D.nav.filter(function (x) { return x.mega === key; })[0];
    var side = { k: tx(n.t), h: tx(n.t), p: n.blurb ? tx(n.blurb) : "", href: n.href, tab: key === "contact" ? "quote" : "" };
    var cols = [];
    if (key === "about") cols = [{ h: tx(n.t), l: D.about.map(function (a) { return { t: tx(a.t), act: "about:" + a.id }; }) }];
    if (key === "services") {
      side.p = tx(D.services[0].p); side.h = tx(n.t);
      cols = D.services.slice(0, 3).map(function (s) { return { h: tx(s.t), l: s.subs.slice(0, 6).map(function (u) { return { t: tx(u), act: "svc:" + s.id }; }) }; })
        .concat([{ h: ui("svc.all"), l: D.services.slice(3).map(function (s) { return { t: tx(s.t), act: "svc:" + s.id }; }) }]);
      side.p = lang === "ar" ? "ست خطوط خدمة تغطي التفتيش والاعتماد والمعايرة والاختبار والتدريب." : "Six service lines covering inspection, certification, calibration, testing and training.";
    }
    if (key === "industries") {
      side.p = lang === "ar" ? "عمق فني في القطاعات التي تبني الاقتصاد." : "Technical depth across the sectors that build the economy.";
      cols = [{ h: tx(n.t), l: D.industries.map(function (i) { return { t: tx(i.t), act: "ind:" + i.id }; }) }];
    }
    if (key === "contact") cols = [{ h: tx(n.t), l: D.contactItems.map(function (c) { return { t: tx(c.t), act: "tab:" + c.tab }; }) }];
    return { side: side, cols: cols };
  }
  var megaEl = $("#mega"), megaKey = null;
  function openMega(key) {
    var m = megaData(key);
    megaEl.innerHTML = '<div class="mega-in"><div class="mega-side"><span class="k">' + esc(m.side.k) + "</span><h3>" + esc(m.side.h) + "</h3>" +
      (m.side.p ? "<p>" + esc(m.side.p) + "</p>" : "") +
      '<a class="btn lime" href="' + m.side.href + '"' + (m.side.tab ? ' data-tab-go="' + m.side.tab + '"' : "") + "><span>" + esc(ui("cta.contact") && key === "contact" ? ui("cta.quote") : ui("svc.more")) + "</span>" + ic("i-arrow", "arr") + "</a></div>" +
      '<div class="mega-cols">' + m.cols.map(function (c) {
        return '<div class="mg"><h4>' + esc(c.h) + "</h4>" + c.l.map(function (l) { return '<a href="#" data-act="' + l.act + '"><span>' + esc(l.t) + "</span>" + ic("i-arrow") + "</a>"; }).join("") + "</div>";
      }).join("") + "</div></div>";
    megaEl.hidden = false; megaKey = key;
    $$(".mi-b").forEach(function (b) { b.setAttribute("aria-expanded", b.getAttribute("data-mega") === key ? "true" : "false"); });
  }
  function closeMega() {
    if (megaEl.hidden) return;
    megaEl.hidden = true; megaKey = null;
    $$(".mi-b").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
  }

  function renderSheet() {
    var h = D.nav.map(function (n) {
      if (!n.mega) return '<a href="' + n.href + '" data-close>' + esc(tx(n.t)) + "</a>";
      var m = megaData(n.mega);
      var links = m.cols.reduce(function (a, c) { return a.concat(c.l); }, []).slice(0, 12);
      return "<details><summary>" + esc(tx(n.t)) + ic("i-chev") + '</summary><div class="sub-l"><a href="' + n.href + '" data-close>' + esc(tx(n.t)) + "</a>" +
        links.map(function (l) { return '<a href="#" data-act="' + l.act + '" data-close>' + esc(l.t) + "</a>"; }).join("") + "</div></details>";
    }).join("");
    $("#sheet").innerHTML = h + '<a class="btn solid" href="#contact" data-tab-go="quote" data-close><span>' + esc(ui("cta.quote")) + "</span>" + ic("i-arrow", "arr") + "</a>";
  }

  var aboutSel = "vision";
  function renderAbout() {
    $("#aboutTabs").innerHTML = D.about.map(function (a, i) {
      return '<button type="button" role="tab" class="at" data-act="about:' + a.id + '" aria-selected="' + (a.id === aboutSel) + '"><span class="num">' + String(i + 1).padStart(2, "0") + "</span>" + esc(tx(a.t)) + ic("i-arrow") + "</button>";
    }).join("");
    var a = D.about.filter(function (x) { return x.id === aboutSel; })[0], i = D.about.indexOf(a);
    $("#aboutPanel").innerHTML = '<span class="big" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span><h3>" + esc(tx(a.t)) + "</h3><p>" + esc(tx(a.p)) + "</p>" +
      '<a class="btn solid" href="#contact" data-tab-go="contact"><span>' + esc(ui("cta.contact")) + "</span>" + ic("i-arrow", "arr") + "</a>";
  }

  function renderBento() {
    $("#bento").innerHTML = D.services.map(function (s, i) {
      var shown = s.subs.slice(0, 3), rest = s.subs.length - shown.length;
      return '<article class="tile" style="--i:' + i + '" tabindex="0" role="button" data-act="svc:' + s.id + '" aria-label="' + esc(tx(s.t)) + '">' +
        '<header><span class="num">' + s.n + '</span><span class="std" dir="ltr">' + esc(s.std) + "</span></header>" + ic(s.icon, "ico") +
        "<h3>" + esc(tx(s.t)) + "</h3><p>" + esc(tx(s.p)) + "</p>" +
        '<ul class="chips">' + shown.map(function (u) { return "<li>" + esc(tx(u)) + "</li>"; }).join("") + (rest > 0 ? '<li class="more">+' + rest + "</li>" : "") + "</ul></article>";
    }).join("");
    observe($$("#bento .tile"));
  }

  var indSel = "chemical";
  function renderStrips() {
    var cur = D.industries.filter(function (x) { return x.id === indSel; })[0] || D.industries[0];
    $("#strips").innerHTML = '<div class="ind-list" role="tablist">' + D.industries.map(function (x) {
      return '<button type="button" role="tab" class="ind-b" data-act="ind:' + x.id + '" aria-selected="' + (x.id === cur.id) + '">' + ic(x.icon) + "<span>" + esc(tx(x.t)) + "</span></button>";
    }).join("") + '</div><div class="ind-panel" role="tabpanel" aria-live="polite">' + ic(cur.icon, "ghost") + "<h3>" + esc(tx(cur.t)) + "</h3><p>" + esc(tx(cur.p)) + '</p><ul class="chips">' +
      cur.c.map(function (c) { return "<li>" + esc(tx(c)) + "</li>"; }).join("") + '</ul><a class="btn gold" href="#contact" data-tab-go="quote" data-sector="' + cur.id + '"><span>' + esc(ui("cta.quote")) + "</span>" + ic("i-arrow", "arr") + "</a></div>";
  }

  function renderWhy() {
    $("#whyGrid").innerHTML = D.principles.map(function (p, i) {
      return '<article class="pr" style="--i:' + i + '">' + ic(p.icon) + '<span class="big" aria-hidden="true">0' + (i + 1) + "</span><h3>" + esc(tx(p.t)) + "</h3><p>" + esc(tx(p.p)) + "</p></article>";
    }).join("");
    observe($$("#whyGrid .pr"));
  }
  function renderSteps() {
    $("#steps").innerHTML = D.steps.map(function (s, i) {
      return '<li class="st" style="--i:' + i + '"><span class="sn">' + String(i + 1).padStart(2, "0") + "</span><h3>" + esc(tx(s.t)) + "</h3><p>" + esc(tx(s.p)) + "</p></li>";
    }).join("");
    observe($$("#steps .st"));
  }
  function renderInsights() {
    $("#insightRows").innerHTML = D.insights.map(function (x, i) {
      return '<li style="display:contents"><a class="row" style="--i:' + i + '" href="' + esc(x.href || "#contact") + '"><span class="mono">' + String(i + 1).padStart(2, "0") + '</span><span class="tg">' + esc(tx(x.tag)) + "</span><div><h3>" + esc(tx(x.t)) + "</h3><p>" + esc(tx(x.p)) + "</p></div>" + ic("i-arrow-ur") + "</a></li>";
    }).join("");
    observe($$("#insightRows .row"));
  }
  function renderCapabilities() {
    var el = $("#capList"); if (!el) return;
    el.innerHTML = D.capabilities.map(function (c, i) {
      return '<li class="cp" style="--i:' + i + '"><span class="cn">' + esc(c.n) + "</span><h3>" + esc(tx(c.t)) + "</h3><p>" + esc(tx(c.p)) + "</p>" + ic("i-arrow-ur") + "</li>";
    }).join("");
    observe($$("#capList .cp"));
  }
  var fwI = 0, fwT = null;
  function fwSet(i) {
    fwI = i;
    $$("#fwBox .fw-b").forEach(function (b, j) { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
    var st = $("#fwBox .fw-stage"); if (st) st.setAttribute("data-i", i);
    $$("#fwBox .fw-p").forEach(function (b, j) { b.classList.toggle("on", j === i); });
  }
  function fwAuto() {
    clearInterval(fwT);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    fwT = setInterval(function () { fwSet((fwI + 1) % D.framework.length); }, 4200);
  }
  function renderFramework() {
    var box = $("#fwBox"); if (!box) return;
    var n = D.framework.length;
    box.innerHTML = '<div class="fw-list" role="tablist">' + D.framework.map(function (f, i) {
      return '<button type="button" role="tab" class="fw-b" data-fw="' + i + '"><span class="fk">' + String(i + 1).padStart(2, "0") + "</span><span><b>" + esc(tx(f.k)) + "</b><small>" + esc(tx(f.t)) + "</small></span></button>";
    }).join("") + '</div><div class="fw-stage" data-i="0"><svg class="fw-ring" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86"/><circle cx="100" cy="100" r="58" class="d"/><circle cx="100" cy="100" r="30"/>' +
      D.framework.map(function (f, i) { var a = (i / n) * Math.PI * 2 - Math.PI / 2; return '<circle class="nd" data-n="' + i + '" cx="' + (100 + 86 * Math.cos(a)).toFixed(1) + '" cy="' + (100 + 86 * Math.sin(a)).toFixed(1) + '" r="5"/>'; }).join("") +
      '</svg><div class="fw-pn">' + D.framework.map(function (f) {
        return '<div class="fw-p">' + ic(f.icon) + "<h3>" + esc(tx(f.t)) + "</h3><p>" + esc(tx(f.p)) + "</p></div>";
      }).join("") + "</div></div>";
    $$("#fwBox .fw-b").forEach(function (b) {
      b.addEventListener("click", function () { fwSet(+b.getAttribute("data-fw")); fwAuto(); });
    });
    fwSet(Math.min(fwI, n - 1)); fwAuto();
  }
  function renderCommit() {
    var ids = ["impartiality", "fees", "complaints"];
    $("#commitGrid").innerHTML = ids.map(function (id, i) {
      var a = D.about.filter(function (x) { return x.id === id; })[0];
      return '<article class="cm" style="--i:' + i + '"><span class="no">0' + (i + 1) + "</span><h3>" + esc(tx(a.t)) + "</h3><p>" + esc(tx(a.p)) + "</p></article>";
    }).join("");
    observe($$("#commitGrid .cm"));
  }
  function renderDock() {
    $("#dock").innerHTML = D.services.map(function (s) {
      return '<button type="button" class="dk" data-act="svc:' + s.id + '">' + ic(s.icon) + "<span>" + esc(tx(s.t)) + "</span></button>";
    }).join("");
  }
  function renderFaq() {
    $("#faqList").innerHTML = D.faq.map(function (f, i) {
      return "<details" + (i === 0 ? " open" : "") + "><summary><span>" + esc(tx(f.q)) + '</span><i aria-hidden="true"></i></summary><p class="a">' + esc(tx(f.a)) + "</p></details>";
    }).join("");
  }
  function renderFooter() {
    var col = function (h, items) { return "<div><h4>" + esc(h) + "</h4><ul>" + items.map(function (i) { return '<li><a href="' + i.href + '"' + (i.act ? ' data-act="' + i.act + '"' : "") + ">" + esc(i.t) + "</a></li>"; }).join("") + "</ul></div>"; };
    $("#footCols").innerHTML =
      col(ui("foot.services"), D.services.map(function (s) { return { t: tx(s.t), href: "#services", act: "svc:" + s.id }; })) +
      col(ui("foot.industries"), D.industries.slice(0, 5).map(function (s) { return { t: tx(s.t), href: "#industries", act: "ind:" + s.id }; })) +
      col(ui("foot.company"), [{ t: ui("foot.about"), href: "#about" }, { t: ui("foot.why"), href: "#why" }, { t: ui("foot.how"), href: "#process" }, { t: ui("foot.careers"), href: "#contact", act: "tab:career" }, { t: ui("foot.partner"), href: "#contact", act: "tab:partner" }]) +
      col(ui("foot.trust"), [{ t: ui("foot.acc"), href: "#accreditation" }, { t: ui("foot.imp"), href: "#about", act: "about:impartiality" }, { t: ui("foot.fees"), href: "#about", act: "about:fees" }, { t: ui("foot.compl"), href: "#about", act: "about:complaints" }]) +
      col(ui("foot.insights"), D.insights.map(function (x) { return { t: tx(x.tag), href: "#insights" }; })) +
      col(ui("foot.contact"), [{ t: ui("cta.quote"), href: "#contact", act: "tab:quote" }, { t: ui("tab.contact"), href: "#contact", act: "tab:contact" }, { t: CFG.email || "", href: "mailto:" + (CFG.email || "") }]);
  }
  function renderSelects() {
    var fs = $("#fService"), fc = $("#fSector"), a = fs.value, b = fc.value;
    fs.innerHTML = D.services.map(function (s) { return '<option value="' + s.id + '">' + esc(tx(s.t)) + "</option>"; }).join("") + '<option value="other">' + esc(ui("f.other")) + "</option>";
    fc.innerHTML = D.industries.map(function (s) { return '<option value="' + s.id + '">' + esc(tx(s.t)) + "</option>"; }).join("") + '<option value="other">' + esc(ui("f.other")) + "</option>";
    if (a) fs.value = a; if (b) fc.value = b;
  }

  /* ---------- rail + reveal + counters ---------- */
  var railLinks = [];
  function renderRail() { onScroll(); }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .12, rootMargin: "0px 0px -6% 0px" }) : null;
  function observe(list) { list.forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); }); }
  observe($$("[data-rv]")); $$(".plate").forEach(function (el, i) { el.style.setProperty("--i", i); }); observe($$(".plate"));

  var counted = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      counted.unobserve(e.target);
      var el = e.target, to = +el.getAttribute("data-count");
      if (reduce) { el.textContent = to; return; }
      var t0 = performance.now();
      (function step(t) { var p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); })(t0);
    });
  }, { threshold: .5 }) : null;
  $$("[data-count]").forEach(function (el) { if (counted) counted.observe(el); else el.textContent = el.getAttribute("data-count"); });

  /* ---------- scroll ---------- */
  var barEl = $("#bar"), isle = $("#isle");
  function onScroll() {
    var h = root.scrollHeight - innerHeight, y = scrollY;
    isle.classList.toggle("solid", y > 40);
    barEl.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
    var cur = null;
    $$("[data-sec]").forEach(function (s) { if (s.id && s.getBoundingClientRect().top <= innerHeight * .4) cur = s.id; });
    railLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + cur); });
    $$(".mi-a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-nav") === cur); });
    var st = $("#steps");
    if (st) { var r = st.getBoundingClientRect(), f = Math.max(0, Math.min(1, (innerHeight * .75 - r.top) / (r.height + innerHeight * .25))); st.style.setProperty("--fill", f.toFixed(3));
      $$(".st", st).forEach(function (s) { s.classList.toggle("on", s.getBoundingClientRect().top < innerHeight * .6); }); }
  }
  addEventListener("scroll", onScroll, { passive: true }); addEventListener("resize", onScroll);

  /* ---------- contact tabs ---------- */
  var tab = "quote";
  function setTab(id) {
    tab = id;
    $$("#cTabs [data-tab]").forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-tab") === id); });
    $$("[data-for]").forEach(function (g) { g.hidden = g.getAttribute("data-for") !== id; });
  }
  function goContact(id, svc, sector) {
    setTab(id);
    if (svc) $("#fService").value = svc;
    if (sector) $("#fSector").value = sector;
    $("#contact").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }

  /* ---------- dialog ---------- */
  var dlg = $("#svcDlg");
  function openSvc(id) {
    var s = svcById[id]; if (!s) return;
    $("#svcDlgBody").innerHTML = '<div class="dlg-h"><span dir="ltr">' + s.n + " · " + esc(s.std) + '</span><button type="button" class="dlg-x" data-dlg-close aria-label="' + esc(ui("close")) + '">' + ic("i-x") + "</button></div>" +
      '<h3 id="svcDlgT">' + esc(tx(s.t)) + "</h3><p>" + esc(tx(s.p)) + '</p><div class="dl-list">' +
      s.subs.map(function (u, i) { return '<button type="button" data-act="quote:' + s.id + ":" + i + '"><span>' + esc(tx(u)) + "</span>" + ic("i-arrow") + "</button>"; }).join("") + "</div>";
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  function closeDlg() { if (dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } }
  dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest("[data-dlg-close]")) closeDlg(); });

  /* ---------- actions ---------- */
  function selectAbout(id) { aboutSel = id; renderAbout(); $("#about").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-tab-go]");
    if (go) {
      e.preventDefault(); closeDrawer(); closeMega();
      var sec = go.getAttribute("data-sector");
      goContact(go.getAttribute("data-tab-go"), null, sec);
      return;
    }
    var f = e.target.closest("[data-focus]");
    if (f) { e.preventDefault(); var t = document.getElementById(f.getAttribute("data-focus")); if (t) { t.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" }); setTimeout(function () { t.focus(); }, 400); } return; }
    var a = e.target.closest("[data-act]");
    if (a) {
      var p = a.getAttribute("data-act").split(":"), kind = p[0];
      if (a.tagName === "A") e.preventDefault();
      if (a.hasAttribute("data-close")) closeDrawer();
      closeMega();
      if (kind === "svc") { if (a.closest(".foot-cols,.sheet,.mega")) { closeDrawer(); $("#services").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); setTimeout(function () { openSvc(p[1]); }, reduce ? 0 : 500); } else openSvc(p[1]); }
      else if (kind === "about") selectAbout(p[1]);
      else if (kind === "ind") { indSel = p[1]; renderStrips(); if (a.closest(".foot-cols,.sheet,.mega")) $("#industries").scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); }
      else if (kind === "tab") goContact(p[1]);
      else if (kind === "quote") { closeDlg(); var s = svcById[p[1]]; goContact("quote", p[1]); var m = $("#quoteForm [name=message]"); if (s && !m.value) m.value = tx(s.subs[+p[2]]) + " — "; }
      return;
    }
    var tb = e.target.closest("#cTabs [data-tab]"); if (tb) { setTab(tb.getAttribute("data-tab")); return; }
    var mb = e.target.closest(".mi-b");
    if (mb) { var k = mb.getAttribute("data-mega"); megaKey === k ? closeMega() : openMega(k); return; }
    if (!e.target.closest("#mega")) closeMega();
    if (e.target.closest("#sheet a[href^='#']")) closeDrawer();
    if (e.target.closest("#toTop")) scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeMega(); closeDrawer(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches(".tile[data-act]")) { e.preventDefault(); openSvc(e.target.getAttribute("data-act").split(":")[1]); }
    
  });
  isle.addEventListener("mouseleave", closeMega);

  /* ---------- drawer ---------- */
  var burger = $("#burger"), sheet = $("#sheet");
  function openDrawer() { sheet.classList.add("open"); sheet.setAttribute("aria-hidden", "false"); burger.setAttribute("aria-expanded", "true"); burger.innerHTML = ic("i-x"); document.body.style.overflow = "hidden"; }
  function closeDrawer() { if (!sheet.classList.contains("open")) return; sheet.classList.remove("open"); sheet.setAttribute("aria-hidden", "true"); burger.setAttribute("aria-expanded", "false"); burger.innerHTML = ic("i-menu"); document.body.style.overflow = ""; }
  burger.addEventListener("click", function () { sheet.classList.contains("open") ? closeDrawer() : openDrawer(); });
  matchMedia("(min-width:1181px)").addListener && matchMedia("(min-width:1181px)").addListener(function (m) { if (m.matches) closeDrawer(); });

  /* ---------- theme ---------- */
  var themeBtn = $("#themeBtn"), themeMeta = $('meta[name="theme-color"]');
  function setTheme(t, save) {
    root.setAttribute("data-theme", t);
    themeBtn.setAttribute("aria-checked", t === "dark");
    if (themeMeta) themeMeta.setAttribute("content", t === "dark" ? "#090d0c" : "#f1eee7");
    if (save) store.set("utic-theme", t);
  }
  themeBtn.addEventListener("click", function () { setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true); });
  setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  /* ---------- language ---------- */
  function renderAll() {
    renderMenu(); renderSheet(); renderAbout(); renderBento(); renderStrips(); renderCapabilities(); renderWhy(); renderFramework(); renderSteps();
    renderInsights(); renderCommit(); renderDock(); renderFaq(); renderFooter(); renderSelects(); applyStatic(); renderRail(); applyConfig();
    $$("[data-count]").forEach(function () {});
    if (megaKey) openMega(megaKey);
  }
  function setLang(l, save) {
    lang = l === "ar" ? "ar" : "en";
    root.setAttribute("lang", lang); root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang); });
    if (save) store.set("utic-lang", lang);
    renderAll();
  }
  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); }); });

  /* ---------- config (phone, email, social) ---------- */
  function applyConfig() {
    var ph = (CFG.phone || ""), em = (CFG.email || "");
    $$("[data-cfg=phone]").forEach(function (a) { a.hidden = !ph; a.setAttribute("href", "tel:" + ph.replace(/[^+\d]/g, "")); var s = $("span", a); if (s) s.textContent = ph; });
    $$("[data-cfg-text=phone]").forEach(function (el) { el.textContent = ph; });
    $$("[data-cfg-text=email]").forEach(function (el) { el.textContent = em; });
    $$("[data-net]").forEach(function (a) { var u = (CFG.social || {})[a.getAttribute("data-net")]; if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer"; a.hidden = false; } else a.hidden = true; });
    $$("[data-social]").forEach(function (w) { w.hidden = !$$("[data-net]", w).some(function (a) { return !a.hidden; }); });
  }

  /* ---------- forms ---------- */
  var say = function (el, kind, text) { el.className = "msg show " + kind; el.textContent = text; };
  var m = function (k) { return MSG[lang][k]; };
  /* ---------- certificate verification dialog ---------- */
  var vm = null, vmLast = null, vmSrc = null, vmBusy = 0;
  var CERT_RE = /^[A-Z0-9][A-Z0-9\-\/ ]{5,39}$/i;
  function vmBuild() {
    var d = document.createElement("div"); d.className = "vm"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true"); d.setAttribute("aria-labelledby", "vmT");
    d.innerHTML = '<div class="vm-card"><button type="button" class="vm-x" data-vm="close"></button><h2 class="vm-h" id="vmT">' + ic("i-fingerprint") + '<span data-v="vm.t"></span></h2>' +
      '<ol class="vm-steps"><li data-s="1" data-v="vm.s1"></li><li data-s="2" data-v="vm.s2"></li><li data-s="3" data-v="vm.s3"></li></ol>' +
      '<div class="vm-st" data-st="1"><label class="vm-lab" for="vmIn" data-v="vm.lab"></label><input id="vmIn" class="vm-in" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="40" placeholder="UTIC-0000-0000"><p class="vm-hint" aria-live="polite"></p><button type="button" class="btn gold lg vm-go" data-vm="go" data-v="vm.go"></button></div>' +
      '<div class="vm-st" data-st="2"><ul class="vm-chk"><li><i class="dot2"></i><span data-v="vm.c1"></span></li><li><i class="dot2"></i><span data-v="vm.c2"></span></li><li><i class="dot2"></i><span data-v="vm.c3"></span></li></ul></div>' +
      '<div class="vm-st" data-st="3"><div class="vm-res"></div></div></div>';
    document.body.appendChild(d);
    d.addEventListener("mousedown", function (e) { if (e.target === d) vmClose(); });
    d.addEventListener("click", function (e) {
      var b = e.target.closest("[data-vm]"); if (!b) return; var a = b.getAttribute("data-vm");
      if (a === "close") vmClose(); else if (a === "go") vmRun(); else if (a === "again") { $("#vmIn").value = ""; vmStage(1); vmHint(); $("#vmIn").focus(); }
      else if (a === "copy") { var n = $(".vm-num", d); try { navigator.clipboard.writeText(n.textContent); b.textContent = ui("vm.copied"); } catch (x) {} }
    });
    $("#vmIn", d).addEventListener("input", function () { this.value = this.value.toUpperCase(); vmHint(); });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.id === "vmIn") { e.preventDefault(); vmRun(); }
      else if (e.key === "Tab") { var f = $$("button:not([disabled]),input", d).filter(function (x) { return x.offsetParent; }); if (!f.length) return; var a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    return d;
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && vm && vm.classList.contains("open")) vmClose(); });
  function vmText() {
    $$("[data-v]", vm).forEach(function (el) { el.textContent = ui(el.getAttribute("data-v")); });
    $(".vm-x", vm).textContent = "×"; $(".vm-x", vm).setAttribute("aria-label", ui("close"));
  }
  function vmHint() {
    var v = $("#vmIn", vm).value.trim(), h = $(".vm-hint", vm);
    if (!v) { h.className = "vm-hint"; h.textContent = ui("vm.hint0"); return; }
    var ok = CERT_RE.test(v); h.className = "vm-hint " + (ok ? "ok" : (v.length > 5 ? "bad" : "")); h.textContent = ok ? ui("vm.hintok") : (v.length > 5 ? ui("vm.hintbad") : ui("vm.hint0"));
  }
  function vmStage(n) {
    $$(".vm-st", vm).forEach(function (el) { el.classList.toggle("on", el.getAttribute("data-st") == n); });
    $$(".vm-steps li", vm).forEach(function (li) { var k = +li.getAttribute("data-s"); li.classList.toggle("on", k === n); li.classList.toggle("done", k < n); });
  }
  function vmOpen(src, val) {
    if (!vm) vm = vmBuild();
    vmSrc = src; vmLast = document.activeElement; vmBusy++; vmText();
    $("#vmIn", vm).value = (val || "").toUpperCase(); vmStage(1); vmHint();
    var r = src.getBoundingClientRect(), card = $(".vm-card", vm);
    card.style.transformOrigin = (r.left + r.width / 2) + "px " + (r.top + r.height / 2 - card.getBoundingClientRect().top) + "px";
    document.body.classList.add("vm-lock"); vm.classList.add("open");
    var i = $("#vmIn", vm); i.focus(); var L = i.value.length; try { i.setSelectionRange(L, L); } catch (x) {}
  }
  function vmClose() {
    if (!vm) return; vmBusy++; vm.classList.remove("open"); document.body.classList.remove("vm-lock");
    if (vmSrc) { var i = $("input[name=cert]", vmSrc); if (i) i.value = ""; var o = $(".msg", vmSrc); if (o) o.className = "msg"; }
    if (vmLast && vmLast.focus) vmLast.focus();
  }
  function vmResult(kind, title, text, num) {
    var res = $(".vm-res", vm), mailBody = encodeURIComponent((lang === "ar" ? "طلب تأكيد صحة شهادة\nرقم الشهادة: " : "Certificate verification request\nCertificate number: ") + num);
    var em = (CFG.email || "quality@utic-sa.com");
    res.className = "vm-res " + kind;
    res.innerHTML = '<div class="vm-badge">' + (kind === "ok" ? "✓" : kind === "bad" ? "!" : "✉") + "</div><h3>" + esc(title) + "</h3><p>" + esc(text) + '</p><div class="vm-num">' + esc(num) + '</div><div class="vm-act">' +
      (kind === "man" ? '<a class="btn gold" href="mailto:' + em + "?subject=" + encodeURIComponent(lang === "ar" ? "طلب تأكيد شهادة" : "Certificate verification request") + "&body=" + mailBody + '">' + esc(ui("vm.mail")) + "</a>" : "") +
      '<button type="button" class="btn glass" data-vm="copy">' + esc(ui("vm.copy")) + '</button><button type="button" class="btn glass" data-vm="again">' + esc(ui("vm.again")) + "</button></div>";
    vmStage(3);
  }
  function vmRun() {
    var v = $("#vmIn", vm).value.trim(), my = ++vmBusy;
    if (!CERT_RE.test(v)) { vmHint(); $("#vmIn", vm).focus(); return; }
    vmStage(2);
    var li = $$(".vm-chk li", vm); li.forEach(function (x) { x.className = ""; });
    var reducedT = reduce ? 0 : 1, gap = 320 * reducedT, remote = null, done = false;
    function tick(i) {
      if (my !== vmBusy) return;
      if (i > 0) li[i - 1].className = "ok";
      if (i === 3) {
        if (!CFG.verifyEndpoint) return vmResult("man", ui("vm.mant"), ui("vm.manp"), v);
        if (remote) return remote.then(finish); return;
      }
      li[i].className = "run"; setTimeout(function () { tick(i + 1); }, gap);
    }
    function finish(j) {
      if (my !== vmBusy) return;
      if (j === "err") vmResult("bad", ui("vm.failt"), MSG[lang].failed, v);
      else if (j && j.valid) vmResult("ok", ui("vm.validt"), MSG[lang].certValid, v);
      else vmResult("bad", ui("vm.invt"), MSG[lang].certInvalid, v);
    }
    if (CFG.verifyEndpoint) remote = fetch(CFG.verifyEndpoint + (CFG.verifyEndpoint.indexOf("?") > -1 ? "&" : "?") + "cert=" + encodeURIComponent(v), { headers: { Accept: "application/json" } }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return "err"; });
    tick(0);
  }
  $$(".verify-form").forEach(function (f) {
    var inp = $("input[name=cert]", f);
    inp.addEventListener("input", function () { if (inp.value.trim()) vmOpen(f, inp.value.trim()); });
    f.addEventListener("submit", function (e) { e.preventDefault(); vmOpen(f, inp.value.trim()); });
  });
  var qf = $("#quoteForm"), qm = $("#formMsg");
  qf.addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(qf), g = function (k) { return String(fd.get(k) || "").trim(); };
    if (g("website")) return;
    if (!g("name") || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g("email")) || !g("message")) { say(qm, "err", m("required")); return; }
    var data = { type: tab }, keys = ["name", "company", "email", "phone", "message"].concat(tab === "quote" ? ["service", "sector"] : tab === "career" ? ["position", "cv"] : tab === "partner" ? ["partnership"] : []);
    keys.forEach(function (k) { data[k] = g(k); });
    if (CFG.formEndpoint) {
      say(qm, "info", m("sending"));
      fetch(CFG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { if (!r.ok) throw 0; say(qm, "ok", m("sent")); qf.reset(); setTab(tab); })
        .catch(function () { say(qm, "err", m("failed")); });
    } else {
      var body = keys.map(function (k) { return k + ": " + data[k]; }).join("\n");
      location.href = "mailto:" + (CFG.email || "") + "?subject=" + encodeURIComponent("UTIC · " + tab + " · " + data.name) + "&body=" + encodeURIComponent(body);
      say(qm, "info", m("mailto"));
    }
  });

  /* ---------- hero slider (3 full-bleed scenes, auto every 3 s) ---------- */
  var SLIDE_MS = 3000, slides = $$("#slides .slide"), dotsEl = $("#dots"), cur = 0, timer = null, busy = false;
  dotsEl.innerHTML = slides.map(function (_, i) { return '<button type="button" class="dot' + (i === 0 ? " on" : "") + '" role="tab" aria-label="' + (i + 1) + '"><i></i></button>'; }).join("");
  dotsEl.style.setProperty("--dur", SLIDE_MS + "ms");
  var dots = $$(".dot", dotsEl);
  function go(n) {
    n = (n + slides.length) % slides.length;
    if (n === cur) return;
    var prev = slides[cur], next = slides[n];
    slides.forEach(function (x) { x.classList.remove("out"); });
    prev.classList.remove("on"); prev.classList.add("out");
    var img = $("img", next); if (img) img.removeAttribute("loading");
    next.classList.remove("on"); void next.offsetWidth; next.classList.add("on");
    setTimeout(function () { prev.classList.remove("out"); }, 1200);
    dots.forEach(function (d, i) { d.classList.remove("on"); void d.offsetWidth; d.classList.toggle("on", i === n); d.setAttribute("aria-selected", i === n); });
    cur = n; schedule();
  }
  function schedule() { clearTimeout(timer); timer = setTimeout(function () { if (!document.hidden) go(cur + 1); else schedule(); }, SLIDE_MS); }
  dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
  $("#prevS").addEventListener("click", function () { go(cur - 1); });
  $("#nextS").addEventListener("click", function () { go(cur + 1); });
  slides.forEach(function (x, i) { var im = $("img", x); if (i > 0 && im) { var pre = new Image(); pre.src = im.getAttribute("src"); } });
  schedule();
  var heroEl = $("#home");
  heroEl.addEventListener("mousemove", function (e) {
    var r = heroEl.getBoundingClientRect();
    heroEl.style.setProperty("--px", ((e.clientX - r.left) / r.width - .5).toFixed(3));
    heroEl.style.setProperty("--py", ((e.clientY - r.top) / r.height - .5).toFixed(3));
  });
  heroEl.addEventListener("mouseleave", function () { heroEl.style.setProperty("--px", 0); heroEl.style.setProperty("--py", 0); });

  /* golden dust */
  (function () {
    var cv = $("#dust"); if (!cv || reduce) return;
    var cx = cv.getContext("2d"), W = 0, H = 0, ps = [], vis = true, dpr = innerWidth < 760 ? 1 : Math.min(devicePixelRatio || 1, 1.5);
    function size() { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function mk() { return { x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .4, v: Math.random() * .35 + .1, d: Math.random() * 2 - 1, a: Math.random() * .6 + .2, t: Math.random() * 6.28 }; }
    size(); for (var i = 0; i < Math.min(innerWidth < 760 ? 22 : 46, Math.round(innerWidth / 26)); i++) ps.push(mk());
    addEventListener("resize", size);
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { vis = e[0].isIntersecting; }).observe(cv);
    (function loop() {
      if (vis && !document.hidden) {
        cx.clearRect(0, 0, W, H);
        ps.forEach(function (p) {
          p.y -= p.v; p.x += Math.sin(p.t += .01) * .3 + p.d * .1;
          if (p.y < -5) { p.y = H + 5; p.x = Math.random() * W; }
          cx.fillStyle = "rgba(255,226,150," + (p.a * .35).toFixed(2) + ")"; cx.beginPath(); cx.arc(p.x, p.y, p.r * 3, 0, 6.283); cx.fill();
          cx.fillStyle = "rgba(255,236,190," + p.a.toFixed(2) + ")"; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 6.283); cx.fill();
        });
      }
      requestAnimationFrame(loop);
    })();
  })();

  /* card spotlight */
  document.addEventListener("pointermove", function (e) {
    var t = e.target.closest && e.target.closest(".tile"); if (!t) return;
    var r = t.getBoundingClientRect();
    t.style.setProperty("--mx", (e.clientX - r.left) + "px"); t.style.setProperty("--my", (e.clientY - r.top) + "px");
  });

  /* ---------- boot ---------- */
  $("#year").textContent = new Date().getFullYear();
  setTab("quote");
  setLang(lang, false);
  onScroll();
})();
