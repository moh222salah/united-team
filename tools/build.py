import re, glob, json, subprocess, pathlib
from bs4 import BeautifulSoup

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ["index", "about", "inspection", "product-certification", "management-systems", "training", "industries", "contact", "verify"]
SERVICES = [("inspection", "Inspection"), ("product-certification", "Product Certification"), ("management-systems", "Management System Certification"), ("training", "Training")]
NAV = [("about", "About"), (None, "Services"), ("industries", "Industries"), ("accreditations", "Accreditations"), ("insights", "Insights"), ("contact", "Contact")]
LINKS = dict((t, s + ".html") for s, t in NAV + SERVICES if s)
LINKS.update({"Home": "index.html", "About UTIC": "about.html", "Request a Quotation": "contact.html", "Ask our team": "contact.html",
    "Verify a Certificate": "verify.html", "Impartiality Statement": "impartiality.html", "Fees & Pricing Policy": "fees.html",
    "Complaints & Appeals": "complaints.html", "Read our Impartiality Statement": "impartiality.html", "Read the statement →": "impartiality.html",
    "Read the policy →": "fees.html", "Submit a complaint or appeal →": "complaints.html", "Use the complaints & appeals form →": "complaints.html",
    "Product certification →": "product-certification.html"})
FIELDS = {"Full name": ("name", "text", "name"), "Company": ("company", "text", "organization"), "Work email": ("email", "email", "email"),
    "Phone": ("phone", "tel", "tel"), "Site location": ("site", "text", "off"), "Certificate number": ("cert", "text", "off"),
    "Certificate holder (optional)": ("holder", "text", "organization")}
SELECTS = {"Service": ("service", [t for _, t in SERVICES]), "Certificate type": ("type", ["Product certification", "Management system certification", "Inspection", "Training"])}
REQUIRED = {"name", "email", "service", "cert", "scope"}

AR_PAGES = PAGES + ["impartiality", "fees", "complaints", "accreditations", "insights", "privacy", "terms"]

def logo(tone):
    return f'<a class="logo" data-tone="{tone}" href="index.html"><span class="logo-mark" aria-hidden="true"></span><span class="logo-words"><span class="logo-name">UNITED TEAM</span><span class="logo-sub">for Inspection and Certification</span></span></a>'

def header(cur):
    items = []
    for slug, t in NAV:
        if slug:
            on = ' aria-current="page"' if slug == cur else ""
            items.append(f'<a href="{slug}.html"{on}>{t}</a>')
        else:
            sub = "".join(f'<a href="{s}.html">{n}</a>' for s, n in SERVICES)
            items.append(f'<div class="drop"><button type="button" aria-expanded="false">{t}</button><div class="drop-menu">{sub}</div></div>')
    return f'''<a class="skip" href="#main">Skip to content</a><div class="progress" aria-hidden="true"></div>
<header class="nav">{logo("color")}<button type="button" class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>
<div class="menu" id="menu"><nav class="nav-links">{"".join(items)}</nav><div class="nav-end"><a class="nav-lang" href="ar/{cur if cur in AR_PAGES else "index"}.html" lang="ar">العربية</a><a class="btn" data-variant="primary" href="contact.html">Request a Quotation</a></div></div></header>'''

def footer():
    col = lambda h, links: f'<div class="ft-col"><h2>{h}</h2>' + "".join(f'<a href="{u}">{t}</a>' for t, u in links) + "</div>"
    return f'''<footer class="ft"><div class="ft-top"><div>{logo("white")}<p class="ft-tag">Precision in Quality, Confidence in Results.</p></div>
{col("Services", [(n, s + ".html") for s, n in SERVICES])}
{col("Company", [(t, LINKS[t]) for t in ["About UTIC", "Impartiality Statement", "Fees & Pricing Policy", "Complaints & Appeals", "Verify a Certificate"]])}
<div class="ft-col"><h2>Contact</h2><a href="mailto:info@utic-sa.com">info@utic-sa.com</a><a href="mailto:quality@utic-sa.com">quality@utic-sa.com</a><a href="tel:+966597777724">+966 59 777 7724</a><span>Saudi Arabia · Egypt</span></div></div>
<div class="ft-bottom"><span>© 2026 United Team for Inspection and Certification Services</span><span><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a></span></div></footer>'''

def page(slug, title, desc, main):
    base = '<base href="/united-team/">' if slug == "404" else ""
    return f'''<!doctype html>
<html lang="en" dir="ltr">
<head>
<meta charset="utf-8">{base}
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} | United Team (UTIC)</title>
<meta name="description" content="{desc.replace('"', "&quot;")}">
<meta property="og:title" content="{title} | United Team">
<meta name="theme-color" content="#003366">
<link rel="icon" type="image/png" href="assets/img/favicon.png">
<link rel="preload" as="font" type="font/woff2" crossorigin href="assets/fonts/inter-latin-wght-normal.woff2">
<link rel="stylesheet" href="assets/css/site.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body data-page="{slug}">
{header(slug)}
<main id="main">
{main}
</main>
{footer()}
<script src="assets/js/config.js"></script>
<script src="assets/js/app.js" defer></script>
</body>
</html>
'''

styles = {}
def classify(soup):
    for el in soup.find_all(style=True):
        css = el["style"].strip().rstrip(";")
        css = css.replace("line-height:68px", "line-height:1.08").replace("line-height:56px", "line-height:1.17")
        name = styles.setdefault(css, f"u{len(styles)}")
        el["class"] = el.get("class", []) + [name]
        del el["style"]

def convert(path, slug):
    soup = BeautifulSoup(pathlib.Path(path).read_text(), "html.parser")
    body = soup.body
    for el in body.select('[style*="display: none"], [data-doop-hidden="true"]'):
        el.decompose()
    for el in body.find_all("div", class_="hero-std"):
        el.parent.decompose()
    for el in body.find_all(True):
        for a in [a for a in el.attrs if a.startswith("data-doop") or a in ("data-component", "data-link", "data-btn-link")]:
            del el[a]
    for el in body.select("header.nav, footer.ft"):
        el.decompose()
    for img in body.find_all("img"):
        hero = "32845694" in img["src"]
        img["src"] = "assets/img/hero.webp" if hero else "assets/img/hook.webp"
        img["alt"] = "Inspector in a hard hat at an industrial site" if hero else "Crane hook block rated 5 tonnes"
        img["class"] = ["hero-img"] if hero else ["hook-img"]
        if not hero:
            img["loading"] = "lazy"
    for lab in body.select("label.fd, label.fa"):
        text = lab.find("span").get_text(strip=True)
        box = lab.select_one(".fd-input, .fa-input")
        ph = box.get_text(strip=True)
        if text in SELECTS:
            key, opts = SELECTS[text]
            new = soup.new_tag("select", attrs={"class": "fd-input", "name": key})
            for value, label in [("", ph.replace("▾", "").strip())] + [(o, o) for o in opts]:
                o = soup.new_tag("option", value=value); o.string = label; new.append(o)
        elif lab["class"] == ["fa"]:
            key = "scope"
            new = soup.new_tag("textarea", attrs={"class": "fa-input", "name": key, "placeholder": ph, "rows": "5"})
        else:
            key, kind, auto = FIELDS[text]
            new = soup.new_tag("input", attrs={"class": "fd-input", "name": key, "type": kind, "autocomplete": auto, "placeholder": ph})
        if key in REQUIRED:
            new["required"] = ""
        box.replace_with(new)
    for a in body.find_all("a"):
        text = a.get_text(" ", strip=True)
        if a.get("href", "").startswith("mailto:"):
            if a.find("br"):
                box = soup.new_tag("div", attrs={k: v for k, v in a.attrs.items() if k != "href"})
                for m in ("info@utic-sa.com", "quality@utic-sa.com"):
                    x = soup.new_tag("a", href="mailto:" + m); x.string = m; box.append(x)
                box["class"] = box.get("class", []) + ["mails"]
                a.replace_with(box)
        elif text in ("Send enquiry", "Verify certificate"):
            a.name = "button"; del a["href"]; a["type"] = "submit"
        elif "svc" in a.get("class", []):
            a["href"] = LINKS[a.select_one(".svc-title").get_text(strip=True)]
        else:
            a["href"] = LINKS[text]
    upload = body.find(string=re.compile("^Attach an equipment list"))
    if upload:
        row = upload.find_parent("div")
        row.name = "label"; row["class"] = ["upload"]
        row.find_all("span")[-1].string = "Choose file"
        row.append(soup.new_tag("input", attrs={"type": "file", "name": "file"}))
    for h in body.find_all(string=re.compile("^(Your enquiry|Search the register)$")):
        card = h.find_parent("div"); card.name = "form"; card["data-form"] = "quote" if "enquiry" in h else "verify"
        status = soup.new_tag("p", attrs={"class": "status", "role": "status"})
        card.find("button").parent.insert_after(status)
    title = {"index": "Precision in Quality, Confidence in Results"}.get(slug)
    crumb = body.select_one(".ph-here")
    title = title or crumb.get_text(strip=True).split("/")[-1].strip()
    intro = body.select_one(".ph-intro") or body.find("h1").find_next("p")
    desc = intro.get_text(" ", strip=True)
    crumbs = body.select_one(".ph-crumb")
    if crumbs:
        first = crumbs.find("span"); first.name = "a"; first["href"] = "index.html"
    classify(body)
    return page(slug, title, desc, body.decode_contents())

for slug, path in zip(PAGES, sorted(glob.glob(str(ROOT / "design/*.html")))):
    (ROOT / f"{slug}.html").write_text(convert(path, slug))

def dynamic(slug, src, title, desc):
    soup = BeautifulSoup((ROOT / "tools" / src).read_text(), "html.parser")
    mq = soup.select_one(".marq")
    cells = "".join(f'<span class="mq">{t}</span><span class="dia">◆</span>' for t in mq["data-items"].split("|"))
    del mq["data-items"]
    mq.append(BeautifulSoup(cells + cells.replace('class="mq"', 'class="mq" aria-hidden="true"'), "html.parser"))
    classify(soup)
    (ROOT / f"{slug}.html").write_text(page(slug, title, desc, soup.decode()))

dynamic("index", "home.html", "Precision in Quality, Confidence in Results", "Independent third-party inspection, product certification and ISO management system certification for manufacturers, importers and project owners in Saudi Arabia and Egypt.")

def inner(slug, label, title, intro, blocks):
    cards = "".join(f'<div class="ic"><h2 class="ic-title">{h}</h2><p class="ic-text">{t}</p>' + (f'<a class="ic-link" href="{u}"{" target=_blank rel=noopener" if u.startswith("http") else ""}>{a}</a>' if u else "") + "</div>" for h, t, a, u in blocks)
    main = f'''<section class="ph"><div class="ph-in"><div class="ph-crumb"><a href="index.html">Home</a><span class="ph-sep">/</span><span class="ph-here">{label}</span></div>
<div class="ph-eyebrow"><span class="ph-rule"></span><span class="ph-label">{label}</span></div><h1 class="ph-title">{title}</h1><p class="ph-intro">{intro}</p></div></section>
<section class="band"><div class="wrap cards">{cards}</div></section>'''
    if slug == "complaints":
        main += '''<section class="band alt"><form class="wrap card-form" data-form="complaint">
<label class="fd"><span class="fd-label">Full name</span><input class="fd-input" name="name" required autocomplete="name"></label>
<label class="fd"><span class="fd-label">Email</span><input class="fd-input" name="email" type="email" required autocomplete="email"></label>
<label class="fd"><span class="fd-label">Type</span><select class="fd-input" name="type"><option>Complaint</option><option>Appeal</option></select></label>
<label class="fd"><span class="fd-label">Certificate or report number (optional)</span><input class="fd-input" name="cert"></label>
<label class="fa"><span class="fa-label">What happened</span><textarea class="fa-input" name="scope" rows="5" required></textarea></label>
<div><button class="btn" data-variant="primary" type="submit">Send</button></div><p class="status" role="status"></p></form></section>'''
    (ROOT / f"{slug}.html").write_text(page(slug, label, intro, main))

data = json.loads(subprocess.check_output(["node", "-e", "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.UTIC_DATA))", str(ROOT / "tools/data.js")]))
about = {a["id"]: a["p"]["en"] for a in data["about"]}
faq = [(f["q"]["en"], f["a"]["en"]) for f in data["faq"]]
ask = ("Questions?", "Write to quality@utic-sa.com and our team will reply.", "Email us", "mailto:quality@utic-sa.com")

inner("impartiality", "Impartiality Statement", "Impartiality <span class=ph-accent>Statement</span>", about["impartiality"], [
    ("Independence", "No commercial, financial or other pressure is allowed to compromise our results.", "", ""),
    ("Decisions", "Certification decisions depend only on the assessment findings. Fees have no influence on them.", "", ""), ask])
inner("fees", "Fees & Pricing Policy", "Fees &amp; Pricing <span class=ph-accent>Policy</span>", "Fees are fair, transparent and non-discriminatory. You receive a quotation before work starts.", [
    ("What sets the price", "Service type, scope, number of sites and the technical resources required.", "", ""),
    ("Quotation", about["fees"], "Request a Quotation →", "contact.html"), ask])
inner("complaints", "Complaints & Appeals", "Complaints &amp; <span class=ph-accent>Appeals</span>", about["complaints"], [
    ("Complaint", "Raise a concern about our service, conduct or a certified client.", "", ""),
    ("Appeal", "Ask for a decision to be reviewed independently of the people involved.", "", ""), ask])
inner("accreditations", "Accreditations", "Registrations &amp; <span class=ph-accent>accreditations</span>", "What is published about UTIC, and how to check it yourself.", [
    ("SASO directory: INSP 0131", "UTIC appears in the Saudi Standards (SASO) directory of registered inspection and certification companies. The entry lists specific service classifications and is not blanket accreditation for every service.", "View official directory →", "https://saso.gov.sa/en/about/sectors/product-safety/Documents/Inspection-and-Examination-EN.pdf#page=44"),
    ("Confirm the current scope", "Check the exact scope you need with the relevant authority and with our team before relying on it.", "Ask our team →", "contact.html")])
inner("insights", "Insights", "Practical <span class=ph-accent>insights</span>", "Short answers to help you define what needs assessing.",
    [(q, a, "", "") for q, a in faq[:4]])
inner("privacy", "Privacy", "Privacy", "How this website handles information.", [
    ("No tracking", "This website sets no analytics or advertising cookies.", "", ""),
    ("Forms", "Unless stated otherwise, forms open your email application. Nothing is stored by this website; what you send reaches UTIC by email.", "", ""),
    ("Hosting", "The site is hosted on GitHub Pages, which may log technical data such as IP addresses.", "", "")])
inner("terms", "Terms", "Website <span class=ph-accent>terms</span>", "Terms for using this website.", [
    ("General information", "Content describes our services in general and is not a quotation or a certificate.", "", ""),
    ("Agreed service", "Scope, fees and conditions are those stated in your quotation and agreement.", "", ""),
    ("Certificates", "Confirm the status of any certificate with UTIC before relying on it.", "Verify a Certificate →", "verify.html")])
inner("404", "Page not found", "Page <span class=ph-accent>not found</span>", "The page may have moved.", [("Start again", "Go back to the home page.", "Home →", "index.html")])

en = json.loads((ROOT / "tools/en.json").read_text())
ar = {en[int(i)]: t for i, t in (l.split("|", 1) for l in (ROOT / "tools/ar.txt").read_text().splitlines())}
en2 = json.loads((ROOT / "tools/en2.json").read_text())
ar.update({en2[int(i)]: t for i, t in (l.split("|", 1) for l in (ROOT / "tools/ar2.txt").read_text().splitlines())})
for v in [a["p"] for a in data["about"]] + [f[k] for f in data["faq"] for k in ("q", "a")]:
    ar.setdefault(" ".join(v["en"].split()), v["ar"])
ar.update(dict(l.split("|", 1) for l in (ROOT / "tools/ar4.txt").read_text().splitlines()))
(ROOT / "ar").mkdir(exist_ok=True)
for slug in AR_PAGES:
    soup = BeautifulSoup((ROOT / f"{slug}.html").read_text(), "html.parser")
    soup.html["lang"], soup.html["dir"] = "ar", "rtl"
    for node in soup.find_all(string=True):
        key = " ".join(node.split())
        if key == "Certification" and slug == "management-systems":
            node.replace_with("الإدارة")
        elif key in ar and node.parent.name != "script":
            node.replace_with((" " if node[:1].isspace() else "") + ar[key] + (" " if node[-1:].isspace() else ""))
    if slug == "training":
        soup.h1.contents[0].replace_with("تدريب ")
        soup.h1.span.string = "ISO"
    for el in soup.select("[placeholder]"):
        el["placeholder"] = ar.get(el["placeholder"], el["placeholder"])
    soup.title.string = f"{soup.h1.get_text(' ', strip=True)} | الفريق المتحد"
    lead = soup.select_one(".ph-intro") or soup.h1.find_next("p")
    soup.find("meta", attrs={"name": "description"})["content"] = lead.get_text(" ", strip=True)
    if soup.select_one(".burger"):
        soup.select_one(".burger")["aria-label"] = "القائمة"
    switch = soup.select_one(".nav-lang")
    for a in soup.find_all("a", href=True):
        url = a["href"]
        if a is not switch and url.endswith(".html") and url[:-5] not in AR_PAGES:
            a["href"] = "../" + url
    switch["href"], switch["lang"], switch.string = f"../{slug}.html", "en", "English"
    for el in soup.select('a[href^="tel:"], input[type=tel], input[type=email]'):
        el["dir"] = "ltr"
    out = re.sub(r'((?:href|src)=")assets/', r"\1../assets/", str(soup))
    (ROOT / "ar" / f"{slug}.html").write_text(out)

fonts = '''@font-face{font-family:Inter;src:url(../fonts/inter-latin-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"Noto Kufi Arabic";src:url(../fonts/noto-kufi-arabic-arabic-wght-normal.woff2) format("woff2");font-weight:100 900;font-display:swap;unicode-range:U+0600-06FF}
'''
tokens = re.search(r":root\{[^}]*\}", next(iter(sorted((ROOT / "design").glob("01*")))).read_text()).group(0)
tokens = tokens[:-1] + ";--text-h4:36px;--color-primary-soft:#336699}"
design = (ROOT / "tools/design.css").read_text().replace("https://doop.design/a/iilx44joh4.png", "../img/shield.png").replace("h5 {", "h2 {")
mobile_t, mobile_s = [], []
for css, name in styles.items():
    cols = re.search(r"grid-template-columns:([^;]+)", css)
    if cols:
        many = re.search(r"repeat\(([3-7])", cols[1])
        mobile_t.append(f".{name}.{name}{{grid-template-columns:{'repeat(2,1fr)' if many else '1fr'};gap:32px}}")
        mobile_s.append(f".{name}.{name}{{grid-template-columns:1fr;gap:24px}}")
    if "display:flex" in css and "flex-direction" not in css:
        mobile_s.append(f".{name}.{name}{{flex-wrap:wrap}}")
    if re.search(r"padding:\d+px \d{2}px \d+px \d{2}px", css):
        mobile_t.append(f".{name}.{name}{{padding:64px 24px}}")
rules = "".join(f".{n}{{{c}}}\n" for c, n in styles.items())
(ROOT / "assets/css/site.css").write_text("\n".join([fonts, tokens, design, rules, (ROOT / "tools/extra.css").read_text(),
    "@media(max-width:1024px){" + "".join(mobile_t) + "}", "@media(max-width:600px){" + "".join(mobile_s) + "}"]))

ROUTES = {"index": "", "about": "/about", "inspection": "/services/inspection", "product-certification": "/services/product-certification",
    "management-systems": "/services/iso-certification-management-system", "training": "/services/training", "industries": "/industries",
    "contact": "/request-quotation", "verify": "/verify", "impartiality": "/about/impartiality-statement", "fees": "/about/fees-pricing-policy",
    "complaints": "/about/complaints-and-appeals-process", "accreditations": "/accreditations", "insights": "/insights", "privacy": "/privacy", "terms": "/terms"}

def portable(html, loc):
    def fix(m):
        attr, url = m.groups()
        if re.match(r"(\.\./)?assets/", url):
            return f'{attr}="/site/assets/' + re.sub(r"^(\.\./)?assets/", "", url) + '"'
        hit = re.fullmatch(r"(ar/|\.\./)?(\w[\w-]*)\.html", url)
        if not hit:
            return m.group(0)
        to = {"ar/": "ar", "../": "en"}.get(hit[1], loc)
        return f'{attr}="/{to}{ROUTES[hit[2]]}"'
    return re.sub(r'(href|src|action)="([^"]+)"', fix, html)

export = {}
for loc in ("en", "ar"):
    export[loc] = {}
    for slug in ROUTES:
        soup = BeautifulSoup((ROOT / ("ar" if loc == "ar" else "") / f"{slug}.html").read_text(), "html.parser")
        for tag in soup.body.find_all("script"):
            tag.decompose()
        body = portable(f'<div data-page="{slug}">' + soup.body.decode_contents() + "</div>", loc)
        export[loc][slug] = {"title": soup.title.get_text(), "description": soup.find("meta", attrs={"name": "description"})["content"], "html": body}
gen = ROOT / "apps/web/src/generated"
gen.mkdir(exist_ok=True)
(gen / "pages.ts").write_text("export const routes: Record<string, string> = " + json.dumps(ROUTES) + ";\nexport const pages: Record<string, Record<string, { title: string; description: string; html: string }>> = " + json.dumps(export, ensure_ascii=False) + ";\n")
pub = ROOT / "apps/web/public/site"
subprocess.check_call(["rm", "-rf", str(pub)])
subprocess.check_call(["mkdir", "-p", str(pub)])
subprocess.check_call(["cp", "-r", str(ROOT / "assets"), str(pub / "assets")])
subprocess.check_call(["rm", "-f", str(pub / "assets/js/config.js")])
