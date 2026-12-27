(function () {
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var cfg = window.UTIC_CONFIG || {};
  var rtl = document.documentElement.dir === "rtl";
  var AR = {
    "Search equipment, e.g. crane": "ابحث عن معدة، مثل الرافعات",
    "Search the inspection scope": "ابحث في نطاق التفتيش",
    "No match in this list. Ask our team whether it is within scope.": "لا توجد نتيجة. اسأل فريقنا إن كانت ضمن النطاق.",
    "Online lookup is not connected yet. Send us the number and we will confirm it:": "البحث الإلكتروني غير متصل بعد. أرسل لنا الرقم وسنؤكده:",
    "Email verification request": "أرسل طلب التحقق",
    "Checking…": "جارٍ التحقق…",
    "The register could not be reached.": "تعذر الوصول إلى السجل.",
    "Email us instead": "راسلنا بالبريد",
    "Ask our team": "اسأل فريقنا",
    "Your email app should open with the message ready.": "سيفتح تطبيق البريد والرسالة جاهزة.",
    "Open it again": "افتحه مرة أخرى",
    "Sending…": "جارٍ الإرسال…",
    "Could not send. Please email us instead.": "تعذر الإرسال. يرجى مراسلتنا بالبريد.",
    "Sent. We will reply by email.": "تم الإرسال، وسنرد بالبريد."
  };
  var t = function (s) { return rtl && AR[s] || s; };
  var nav = $(".nav"), bar = $(".progress"), burger = $(".burger"), menu = $("#menu"), drop = $(".drop");

  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("stuck", scrollY > 8);
    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function toggle(btn, box) {
    btn.setAttribute("aria-expanded", box.classList.toggle("open"));
  }
  burger.addEventListener("click", function () { toggle(burger, menu); });
  $("button", drop).addEventListener("click", function () { toggle(this, drop); });
  addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    menu.classList.remove("open");
    drop.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    if (document.activeElement) document.activeElement.blur();
  });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (list) {
      list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.15 });
    $$(".st, .fs").forEach(function (el, i) { el.classList.add("rise"); el.style.transitionDelay = (i % 7) * 90 + "ms"; io.observe(el); });
  }

  if ($("[data-page=inspection]") && $("main .sc")) {
    var items = $$("main .sc"), grid = items.length && items[0].parentNode;
    var input = document.createElement("input");
    input.type = "search";
    input.className = "fd-input filter";
    input.placeholder = t("Search equipment, e.g. crane");
    input.setAttribute("aria-label", t("Search the inspection scope"));
    var none = document.createElement("p");
    none.className = "status";
    none.setAttribute("role", "status");
    grid.before(input, none);
    input.addEventListener("input", function () {
      var q = input.value.trim().toLowerCase(), shown = 0;
      items.forEach(function (el) {
        el.hidden = el.textContent.toLowerCase().indexOf(q) < 0;
        if (!el.hidden) shown++;
      });
      none.textContent = shown ? "" : t("No match in this list. Ask our team whether it is within scope.");
    });
  }

  var anim = $$("[data-anim]");
  if (anim.length) {
    if (!("IntersectionObserver" in window)) anim.forEach(function (e) { e.classList.add("go"); });
    else {
      var seen = new IntersectionObserver(function (list) {
        list.forEach(function (x) { if (x.isIntersecting) { x.target.classList.remove("pre"); x.target.classList.add("go"); seen.unobserve(x.target); } });
      }, { threshold: 0.15 });
      anim.forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) el.classList.add("pre"); seen.observe(el); });
    }
  }

  $$(".panel").forEach(function (p) {
    p.addEventListener("click", function (e) {
      if (matchMedia("(hover: none)").matches && !p.classList.contains("open")) {
        e.preventDefault();
        $$(".panel").forEach(function (x) { x.classList.toggle("open", x === p); });
      }
    });
  });

  var clip = $("video[data-src]");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.connection && navigator.connection.saveData);
  if (clip && !calm && matchMedia("(min-width: 1024px)").matches) {
    // Still image for 3 seconds, then the whole video, then the image again.
    var still = function () {
      clip.style.opacity = 0;
      setTimeout(function () {
        clip.currentTime = 0;
        clip.play().catch(function () {});
      }, 3000);
    };
    clip.loop = false;
    clip.muted = true;
    clip.preload = "auto";
    clip.style.transition = "opacity .6s";
    clip.addEventListener("playing", function () { clip.style.opacity = 1; });
    clip.addEventListener("ended", still);
    clip.src = clip.dataset.src;
    still();
  }

  var play = $(".play");
  if (play && clip) {
    play.addEventListener("click", function (e) {
      e.preventDefault();
      var box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = '<button type="button" aria-label="Close">×</button><video controls autoplay playsinline></video>';
      $("video", box).src = clip.dataset.src;
      box.addEventListener("click", function (ev) { if (ev.target !== $("video", box)) box.remove(); });
      document.body.appendChild(box);
    });
  }

  var certInput = $("input[name=cert]", $("form[data-form=verify]") || document);
  var asked = new URLSearchParams(location.search).get("cert");
  if (asked && $("form[data-form=verify]")) certInput.value = asked;

  var service = $("select[name=service]");
  var from = document.referrer.match(/\/(inspection|product-certification|management-systems|training)\.html/);
  if (service && !service.value && from) service.selectedIndex = ["inspection", "product-certification", "management-systems", "training"].indexOf(from[1]) + 1;

  var upload = $(".upload");
  if (upload) {
    var file = $("input", upload), label = $("span", upload), hint = label.textContent;
    var show = function () { label.textContent = file.files[0] ? file.files[0].name : hint; };
    file.addEventListener("change", show);
    ["dragover", "dragleave", "drop"].forEach(function (type) {
      upload.addEventListener(type, function (e) {
        e.preventDefault();
        upload.classList.toggle("over", type === "dragover");
        if (type === "drop") { file.files = e.dataTransfer.files; show(); }
      });
    });
  }

  function mail(to, subject, lines) {
    return "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
  }

  function say(box, text, href, label) {
    box.textContent = t(text) + " ";
    if (!href) return;
    var a = document.createElement("a");
    a.href = href;
    a.textContent = t(label);
    box.appendChild(a);
  }

  function api(form, kind, data, box) {
    var mailto = "mailto:" + (cfg.email || "quality@utic-sa.com");
    var fail = function () { say(box, kind === "verify" ? "The register could not be reached." : "Could not send. Please email us instead.", mailto, "Email us instead"); };
    if (kind === "verify") {
      var cert = String(data.get("cert")).trim();
      say(box, "Checking…");
      return fetch(cfg.api + "/certificates/verify/" + encodeURIComponent(cert))
        .then(function (r) { return r.status === 404 ? { valid: false } : r.ok ? r.json() : Promise.reject(r); })
        .then(function (r) {
          if (!r.valid) return say(box, rtl ? "لا توجد شهادة سارية بالرقم " + cert : "No valid certificate found for " + cert + ".", mailto, "Ask our team");
          var name = rtl && r.holder_name_ar || r.holder_name, scope = rtl && r.scope_ar || r.scope;
          say(box, [rtl ? "سارية" : "Valid", r.number, name, r.standard, scope, r.expires_at && (rtl ? "حتى " : "until ") + r.expires_at].filter(Boolean).join(" · "));
        }).catch(fail);
    }
    var message = String(data.get("scope") || "");
    if (kind === "complaint") message = "[" + data.get("type") + "] " + (data.get("cert") ? "Ref " + data.get("cert") + ". " : "") + message;
    var body = { name: data.get("name"), email: data.get("email"), phone: data.get("phone") || "", company: data.get("company") || "", message: message, service: data.get("service") || "", sites: data.get("site") || "", locale: rtl ? "ar" : "en", website: "" };
    say(box, "Sending…");
    return fetch(cfg.api + "/forms/" + (kind === "quote" ? "quotation" : "contact"), { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) })
      .then(function (r) {
        if (r.status === 422) return r.json().then(function (j) { say(box, Object.keys(j.errors || {}).map(function (k) { return j.errors[k][0]; }).join(" ")); });
        if (!r.ok) throw r;
        form.reset();
        say(box, "Sent. We will reply by email.");
      }).catch(fail);
  }

  $$("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var kind = form.dataset.form, data = new FormData(form), box = $(".status", form);
      if (cfg.api) return api(form, kind, data, box);
      var lines = [];
      data.forEach(function (v, k) { if (typeof v === "string" && v) lines.push(k + ": " + v); });

      if (kind === "verify") {
        var cert = String(data.get("cert")).trim();
        var ask = mail(cfg.email || "quality@utic-sa.com", "Certificate verification: " + cert, lines);
        if (!cfg.verifyEndpoint) return say(box, "Online lookup is not connected yet. Send us the number and we will confirm it:", ask, "Email verification request");
        say(box, "Checking…");
        fetch(cfg.verifyEndpoint + "?cert=" + encodeURIComponent(cert))
          .then(function (r) { if (!r.ok) throw r; return r.json(); })
          .then(function (r) { say(box, r.valid ? (rtl ? "الشهادة " + cert + " سارية." : "Certificate " + cert + " is valid.") : (rtl ? "لا توجد شهادة سارية بالرقم " + cert : "No valid certificate found for " + cert + "."), r.valid ? "" : ask, "Ask our team"); })
          .catch(function () { say(box, "The register could not be reached.", ask, "Email us instead"); });
        return;
      }

      var url = mail("info@utic-sa.com", kind === "quote" ? "Quotation request" : "Complaint or appeal", lines);
      var note = data.get("file") && data.get("file").name ? (rtl ? "أرفق الملف بالرسالة قبل الإرسال: " + data.get("file").name : "Attach " + data.get("file").name + " to the email before sending.") : "";
      var send = function () { location.href = url; say(box, t("Your email app should open with the message ready.") + " " + note, url, "Open it again"); };
      if (!cfg.formEndpoint) return send();
      say(box, "Sending…");
      fetch(cfg.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw r; form.reset(); say(box, "Sent. We will reply by email."); })
        .catch(send);
    });
  });
})();

/* Quotation window: request-quotation links open over the current page. */
(function () {
  if (window.top !== window || window.uticQuote || !window.HTMLDialogElement) return;
  window.uticQuote = true;

  var css = "#quote-win{position:fixed;inset:auto;left:50%;top:50%;translate:-50% -50%;margin:0;width:1750px;height:928px;max-width:none;max-height:none;padding:0;border:0;border-top:4px solid #008080;background:#fff;box-shadow:0 40px 100px -20px #00244499;overflow:hidden}" +
    "#quote-win[open]{display:flex;flex-direction:column;animation:quote-in .3s}#quote-win::backdrop{background:#002444b3;backdrop-filter:blur(4px)}" +
    "#quote-win header{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 24px;background:#002444;color:#fff;font-weight:700}" +
    "#quote-win button{width:40px;height:40px;border:0;background:none;color:#fff;font-size:28px;cursor:pointer}#quote-win button:focus-visible{outline:3px solid #33a1a1}" +
    "#quote-win iframe{flex:1;width:100%;border:0}html.quote-open{overflow:hidden}@keyframes quote-in{from{opacity:0}}" +
    "@media(max-width:768px){#quote-win{width:96vw;height:90vh;scale:none!important}}@media(prefers-reduced-motion:reduce){#quote-win[open]{animation:none}}";
  // Inside the window only the form and contact details are shown.
  var embed = ".skip,header,footer,main section:first-of-type{display:none!important}main section+section{margin-top:0!important;padding-block:24px!important}";

  function add(doc, text) {
    var style = doc.createElement("style");
    style.textContent = text;
    doc.head.appendChild(style);
  }

  function open(url) {
    var ar = url.pathname.indexOf("/ar/") === 0;
    var title = ar ? "اطلب عرض سعر" : "Request a Quotation";
    var win = document.createElement("dialog");
    win.id = "quote-win";
    win.dir = ar ? "rtl" : "ltr";
    win.setAttribute("aria-label", title);
    win.innerHTML = "<header><span>" + title + "</span><button type=\"button\" aria-label=\"" + (ar ? "إغلاق" : "Close") + "\">×</button></header><iframe title=\"" + title + "\"></iframe>";
    var close = function () { win.close(); };
    var frame = win.querySelector("iframe");
    frame.style.visibility = "hidden";
    frame.addEventListener("load", function () {
      var doc = frame.contentDocument;
      var base = doc.createElement("base");
      base.target = "_top";
      doc.head.appendChild(base);
      add(doc, embed);
      doc.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      frame.style.visibility = "";
    });
    frame.src = url.pathname + url.search;
    // One fixed layout, scaled to the screen, so it looks the same at every size and zoom.
    var fit = function () { win.style.scale = Math.min(innerWidth * 0.73 / 1750, innerHeight * 0.715 / 928); };
    fit();
    addEventListener("resize", fit);
    win.addEventListener("close", function () { removeEventListener("resize", fit); });
    win.querySelector("button").addEventListener("click", close);
    win.addEventListener("click", function (e) { if (e.target === win) close(); });
    win.addEventListener("close", function () {
      document.documentElement.classList.remove("quote-open");
      win.remove();
    });
    document.body.appendChild(win);
    document.documentElement.classList.add("quote-open");
    win.showModal();
  }

  add(document, css);
  document.addEventListener("click", function (e) {
    var link = e.target.closest && e.target.closest("a[href]");
    if (!link || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var url = new URL(link.href);
    if (url.origin !== location.origin || !/^\/(en|ar)\/request-quotation\/?$/.test(url.pathname)) return;
    e.preventDefault();
    e.stopPropagation();
    open(url);
  }, true);
})();
