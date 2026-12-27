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
    if (e.key !== "Escape" || $(".lightbox")) return;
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

  if ($("[data-page=inspection]")) {
    var items = $$("main .sc"), grid = items[0].parentNode;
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
    clip.src = clip.dataset.src;
    clip.play().catch(function () {});
  }

  var play = $(".play");
  if (play && clip) {
    play.addEventListener("click", function (e) {
      e.preventDefault();
      var box = document.createElement("div");
      box.className = "lightbox";
      box.setAttribute("role", "dialog");
      box.setAttribute("aria-modal", "true");
      box.setAttribute("aria-label", rtl ? "فيديو التفتيش" : "Inspection video");
      box.innerHTML = '<button type="button"></button><video controls autoplay playsinline></video>';
      var close = $("button", box), video = $("video", box);
      close.textContent = "×";
      close.setAttribute("aria-label", rtl ? "إغلاق" : "Close");
      video.src = clip.dataset.src;
      var keys = function (ev) {
        if (ev.key === "Escape") shut();
        // Two controls only: Tab moves between them and stays inside the dialog.
        if (ev.key === "Tab") { ev.preventDefault(); (document.activeElement === close ? video : close).focus(); }
      };
      var shut = function () { box.remove(); removeEventListener("keydown", keys, true); play.focus(); };
      box.addEventListener("click", function (ev) { if (ev.target !== video) shut(); });
      addEventListener("keydown", keys, true);
      document.body.appendChild(box);
      close.focus();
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
