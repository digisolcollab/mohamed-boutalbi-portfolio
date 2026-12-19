/* main.js — génère le site à partir de content.js (aucune modification nécessaire ici) */
(function () {
  "use strict";
  var S = window.SITE;
  var LANGS = S.settings.languages.filter(function (l) { return S.text[l]; });
  var lang = initialLang();

  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Texte sûr ; les valeurs entre crochets sont signalées comme "à compléter" */
  function f(s) {
    s = String(s == null ? "" : s);
    return s.charAt(0) === "[" ? '<span class="todo">' + esc(s) + "</span>" : esc(s);
  }
  function initialLang() {
    try { var l = localStorage.getItem("pf_lang"); if (l && S.text[l] && S.settings.languages.indexOf(l) > -1) return l; } catch (e) {}
    var n = (navigator.language || "").slice(0, 2);
    if (S.settings.detectBrowserLanguage && S.settings.languages.indexOf(n) > -1 && S.text[n]) return n;
    return S.settings.defaultLang;
  }

  /* ------------------------------ VISUELS SVG ------------------------------ */
  function R(x, y, w, h, fill, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" ' + (extra || "") + "/>";
  }
  var C = { panel: "var(--panel2)", line: "var(--line)", acc: "var(--accent)", cyan: "var(--cyan)", mute: "var(--line2)", ok: "var(--ok)", bad: "var(--bad)" };
  function svg(inner, label) {
    return '<svg viewBox="0 0 480 300" role="img" aria-label="' + esc(label) + '" xmlns="http://www.w3.org/2000/svg">' +
      R(0, 0, 480, 300, "var(--panel)", 12) + inner + "</svg>";
  }
  var VIS = {
    dashboard: function () {
      var s = R(16, 16, 448, 268, C.panel, 12, 'stroke="' + C.line + '"');
      s += R(32, 30, 90, 8, C.mute, 4) + '<circle cx="436" cy="34" r="5" fill="' + C.ok + '"><animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/></circle>';
      for (var i = 0; i < 3; i++) {
        var x = 32 + i * 142;
        s += R(x, 54, 130, 54, "var(--panel)", 8, 'stroke="' + C.line + '"') + R(x + 12, 66, 50, 6, C.mute, 3) + R(x + 12, 82, 70, 14, i === 1 ? C.acc : C.cyan, 4, 'opacity=".85"');
      }
      var hs = [40, 62, 48, 80, 66, 92, 58, 74];
      for (var j = 0; j < hs.length; j++) s += R(40 + j * 24, 220 - hs[j], 14, hs[j], C.cyan, 3, 'opacity="' + (0.35 + j * 0.08) + '"');
      s += '<line x1="32" y1="222" x2="236" y2="222" stroke="' + C.line + '"/>';
      for (var k = 0; k < 4; k++) {
        var y = 126 + k * 38;
        s += R(262, y, 186, 30, "var(--panel)", 6, 'stroke="' + C.line + '"') + '<circle cx="278" cy="' + (y + 15) + '" r="5" fill="' + (k === 2 ? C.bad : C.ok) + '"/>' + R(292, y + 9, 60, 6, C.mute, 3) + R(384, y + 9, 52, 6, C.mute, 3);
      }
      return svg(s, "Production tracking mock-up");
    },
    gmao: function () {
      var s = R(16, 16, 448, 268, C.panel, 12, 'stroke="' + C.line + '"');
      s += R(32, 30, 110, 8, C.mute, 4);
      for (var r = 0; r < 5; r++) {
        var y = 54 + r * 34;
        s += R(32, y, 250, 26, "var(--panel)", 6, 'stroke="' + C.line + '"') + R(44, y + 10, 70, 6, C.mute, 3) + R(150, y + 10, 50, 6, C.mute, 3) +
          R(222, y + 6, 50, 14, r % 2 ? C.acc : C.cyan, 7, 'opacity=".8"');
      }
      s += R(300, 54, 148, 164, "var(--panel)", 8, 'stroke="' + C.line + '"');
      for (var c = 0; c < 7; c++) for (var d = 0; d < 5; d++) {
        var on = (c * 3 + d * 5) % 11 === 0;
        s += R(310 + c * 19, 66 + d * 28, 14, 20, on ? C.acc : C.mute, 3, 'opacity="' + (on ? 0.9 : 0.5) + '"');
      }
      s += R(32, 232, 416, 36, "var(--panel)", 8, 'stroke="' + C.line + '"');
      for (var b = 0; b < 4; b++) s += R(48 + b * 100, 244, 70, 12, b === 1 ? C.acc : C.cyan, 4, 'opacity=".75"');
      return svg(s, "Maintenance management mock-up");
    },
    vision: function () {
      var s = R(16, 16, 448, 268, C.panel, 12, 'stroke="' + C.line + '"');
      s += R(56, 60, 368, 150, "var(--panel)", 8, 'stroke="' + C.line + '"');
      s += '<polygon points="120,60 360,60 372,210 108,210" fill="var(--cyan)" opacity=".16" stroke="' + C.cyan + '" stroke-dasharray="4 3"/>';
      s += '<line x1="120" y1="236" x2="360" y2="236" stroke="' + C.acc + '" stroke-width="2"/><line x1="120" y1="226" x2="120" y2="246" stroke="' + C.acc + '" stroke-width="2"/><line x1="360" y1="226" x2="360" y2="246" stroke="' + C.acc + '" stroke-width="2"/>';
      s += R(210, 252, 60, 10, C.acc, 4, 'opacity=".9"');
      s += '<rect x="106" y="96" width="268" height="84" rx="4" fill="none" stroke="' + C.ok + '" stroke-width="1.5"><animate attributeName="opacity" values="1;.4;1" dur="2.4s" repeatCount="indefinite"/></rect>';
      s += R(34, 30, 70, 8, C.mute, 4) + R(380, 30, 66, 8, C.mute, 4);
      return svg(s, "Vision measurement mock-up");
    },
    pareto: function () {
      var s = R(16, 16, 448, 268, C.panel, 12, 'stroke="' + C.line + '"');
      var hs = [140, 92, 60, 40, 28, 20, 14, 10], x0 = 52, base = 244, tot = 404, cum = 0, pts = [];
      for (var i = 0; i < hs.length; i++) {
        var x = x0 + i * 46;
        s += R(x, base - hs[i], 32, hs[i], i < 3 ? C.acc : C.cyan, 3, 'opacity="' + (i < 3 ? 0.9 : 0.45) + '"');
        cum += hs[i]; pts.push((x + 16) + "," + (base - (cum / tot) * 190));
      }
      s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + C.ok + '" stroke-width="2"/>';
      s += '<line x1="40" y1="' + (base - 0.8 * 190) + '" x2="440" y2="' + (base - 0.8 * 190) + '" stroke="' + C.bad + '" stroke-dasharray="5 4" opacity=".7"/>';
      s += '<line x1="40" y1="' + base + '" x2="440" y2="' + base + '" stroke="' + C.line + '"/>';
      s += R(34, 30, 100, 8, C.mute, 4);
      return svg(s, "Pareto chart mock-up");
    }
  };

  function heroVisual(t) {
    var n = t.hero.nodes, pos = [[90, 60], [390, 60], [90, 240], [390, 240]], s = "";
    pos.forEach(function (p, i) {
      s += '<line x1="240" y1="150" x2="' + p[0] + '" y2="' + p[1] + '" stroke="var(--line2)" stroke-width="1.5" stroke-dasharray="4 5" class="flow-line"/>';
    });
    s += '<circle cx="240" cy="150" r="52" fill="var(--panel2)" stroke="var(--accent)" stroke-width="1.5"/>';
    s += '<text x="240" y="146" text-anchor="middle" class="hv-c">' + esc(t.hero.center.split(" ")[0]) + '</text><text x="240" y="164" text-anchor="middle" class="hv-c">' + esc(t.hero.center.split(" ").slice(1).join(" ")) + "</text>";
    pos.forEach(function (p, i) {
      s += '<g><rect x="' + (p[0] - 66) + '" y="' + (p[1] - 18) + '" width="132" height="36" rx="18" fill="var(--panel)" stroke="var(--line2)"/>' +
        '<text x="' + p[0] + '" y="' + (p[1] + 4) + '" text-anchor="middle" class="hv-n">' + esc(n[i]) + "</text></g>";
    });
    return '<svg viewBox="0 0 480 300" role="img" aria-label="' + esc(t.hero.center) + '" xmlns="http://www.w3.org/2000/svg">' + s + "</svg>";
  }

  /* ------------------------------ SECTIONS ------------------------------ */
  function li(arr) { return "<ul>" + arr.map(function (x) { return "<li>" + f(x) + "</li>"; }).join("") + "</ul>"; }

  function header(t) {
    var secs = ["about", "skills", "projects", "approach", "contact"].filter(function (k) { return S.settings.sections[k]; });
    var nav = secs.map(function (k) { return '<a href="#' + k + '" data-nav="' + k + '">' + esc(t.nav[k]) + "</a>"; }).join("");
    var sw = LANGS.length > 1 ? '<div class="langs" role="group" aria-label="' + esc(t.ui.langLabel) + '">' +
      LANGS.map(function (l) { return '<button type="button" data-lang="' + l + '"' + (l === lang ? ' aria-pressed="true"' : ' aria-pressed="false"') + ">" + l.toUpperCase() + "</button>"; }).join("") + "</div>" : "";
    return '<header class="site-header"><div class="wrap bar"><a class="brand" href="#top"><span class="logo" aria-hidden="true"></span>' + f(S.person.name) + "</a>" +
      '<nav id="nav" class="nav" aria-label="Navigation">' + nav + "</nav>" + sw +
      '<button class="burger" type="button" aria-expanded="false" aria-controls="nav" aria-label="' + esc(t.ui.menu) + '"><span></span><span></span></button></div></header>';
  }

  function hero(t) {
    var photo = S.person.photo ? '<img class="photo" src="' + esc(S.person.photo) + '" alt="' + esc(S.person.name) + '">' : "";
    return '<section id="top" class="hero"><div class="wrap hero-grid"><div class="hero-text reveal">' +
      '<p class="eyebrow">' + esc(t.hero.eyebrow) + "</p><h1>" + esc(t.hero.title) + "</h1><p class=\"pitch\">" + esc(t.hero.pitch) + "</p>" +
      '<div class="cta"><a class="btn primary" href="#' + (S.settings.sections.projects ? "projects" : "contact") + '">' + esc(t.hero.cta1) + '</a><a class="btn" href="#contact">' + esc(t.hero.cta2) + "</a></div>" +
      '<ul class="tags">' + t.hero.tags.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
      '<div class="hero-vis reveal">' + photo + heroVisual(t) + "</div></div></section>";
  }

  function about(t) {
    var a = t.about;
    var exp = (S.experience || []).filter(function (e) { return e.enabled !== false; }).map(function (e) {
      var x = e[lang] || e[S.settings.defaultLang] || {};
      return '<li class="tl-item"><span class="tl-date">' + f(e.period) + "</span><div><h4>" + f(x.role) + '</h4><p class="muted">' + f(x.org) + "</p><p>" + f(x.desc) + "</p></div></li>";
    }).join("");
    return '<section id="about" class="section"><div class="wrap"><div class="s-head reveal"><p class="kicker">01</p><h2>' + esc(a.title) + '</h2></div>' +
      '<div class="two"><div class="reveal"><p class="lead">' + esc(a.lead) + "</p>" + a.paragraphs.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<div class="reveal"><h3>' + esc(a.philosophyTitle) + '</h3><ol class="steps">' + a.philosophy.map(function (p, i) {
        return "<li><span class=\"n\">" + (i + 1) + "</span><div><strong>" + esc(p.t) + "</strong><span>" + esc(p.d) + "</span></div></li>";
      }).join("") + "</ol></div></div>" +
      (exp ? '<div class="reveal journey"><h3>' + esc(a.journeyTitle) + '</h3><ul class="timeline">' + exp + "</ul></div>" : "") + "</div></section>";
  }

  function skills(t) {
    var k = t.skills;
    return '<section id="skills" class="section alt"><div class="wrap"><div class="s-head reveal"><p class="kicker">02</p><h2>' + esc(k.title) + '</h2><p class="muted">' + esc(k.intro) + "</p></div>" +
      '<div class="grid skills">' + k.groups.map(function (g) {
        return '<article class="card reveal"><h3>' + esc(g.title) + '</h3><ul class="chips">' + g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></article>";
      }).join("") + "</div></div></section>";
  }

  function projects(t) {
    var P = t.projects, L = P.labels;
    var items = (S.projects || []).filter(function (p) { return p.enabled !== false; }).map(function (p, idx) {
      var x = p[lang] || p[S.settings.defaultLang]; if (!x) return "";
      var vis = p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(x.title) + '" loading="lazy">' : (VIS[p.visual] ? VIS[p.visual]() : "");
      var flow = (x.flow || []).map(function (s) { return "<li>" + f(s) + "</li>"; }).join("");
      return '<article class="case reveal" id="p-' + esc(p.id) + '"><div class="case-vis"><figure>' + vis + "<figcaption>" + esc(t.ui.fictive) + "</figcaption></figure></div>" +
        '<div class="case-body"><p class="kicker">' + ("0" + (idx + 1)).slice(-2) + ' · <span class="status">' + esc(x.status) + "</span></p><h3>" + f(x.title) + '</h3><p class="lead sm">' + f(x.tagline) + "</p>" +
        "<h4>" + esc(L.problem) + "</h4><p>" + f(x.problem) + "</p><h4>" + esc(L.solution) + "</h4><p>" + f(x.solution) + "</p>" +
        '<details><summary><span class="more">' + esc(L.more) + '</span><span class="less">' + esc(L.less) + "</span></summary>" +
        "<h4>" + esc(L.features) + "</h4>" + li(x.features) +
        (flow ? "<h4>" + esc(L.flow) + '</h4><ol class="flow">' + flow + "</ol>" : "") +
        (x.architecture ? "<h4>" + esc(L.architecture) + '</h4><p class="callout">' + f(x.architecture) + "</p>" : "") +
        (x.metrics && x.metrics.length ? "<h4>" + esc(L.metrics) + "</h4>" + li(x.metrics) : "") +
        (x.note ? "<h4>" + esc(L.results) + "</h4><p>" + f(x.note) + "</p>" : "") +
        "</details>" +
        '<ul class="chips tech" aria-label="' + esc(L.tech) + '">' + (p.tech || []).map(function (s) { return "<li>" + f(s) + "</li>"; }).join("") + "</ul></div></article>";
    }).join("");
    return '<section id="projects" class="section"><div class="wrap"><div class="s-head reveal"><p class="kicker">03</p><h2>' + esc(P.title) + '</h2><p class="muted">' + esc(P.intro) + "</p></div>" + items + "</div></section>";
  }

  function approach(t) {
    var a = t.approach;
    return '<section id="approach" class="section alt"><div class="wrap"><div class="s-head reveal"><p class="kicker">04</p><h2>' + esc(a.title) + '</h2><p class="muted">' + esc(a.intro) + "</p></div>" +
      '<ol class="cycle">' + a.steps.map(function (s, i) {
        return '<li class="reveal"><span class="n">' + (i + 1) + "</span><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p></li>";
      }).join("") + "</ol></div></section>";
  }

  function contact(t) {
    var c = t.contact, L = c.labels, d = S.contact, rows = "";
    function row(label, html) { return "<li><span>" + esc(label) + "</span><div>" + html + "</div></li>"; }
    if (d.email) rows += row(L.email, d.email.charAt(0) === "[" ? f(d.email) : '<a href="mailto:' + esc(d.email) + '">' + esc(d.email) + "</a>");
    if (d.phone) rows += row(L.phone, d.phone.charAt(0) === "[" ? f(d.phone) : '<a href="tel:' + esc(d.phone.replace(/[^\d+]/g, "")) + '">' + esc(d.phone) + "</a>");
    if (d.location) rows += row(L.location, f(d.location));
    var links = (d.links || []).filter(function (l) { return l.url; }).map(function (l) { return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + "</a>"; }).join("");
    if (links) rows += row(L.links, '<span class="links">' + links + "</span>");
    var mail = d.email && d.email.charAt(0) !== "[" ? '<a class="btn primary" href="mailto:' + esc(d.email) + '">' + esc(c.cta) + "</a>" : "";
    var cv = d.cv ? '<a class="btn" href="' + esc(d.cv) + '" download>' + esc(L.cv) + "</a>" : "";
    return '<section id="contact" class="section"><div class="wrap"><div class="s-head reveal"><p class="kicker">05</p><h2>' + esc(c.title) + '</h2><p class="muted">' + esc(c.intro) + "</p></div>" +
      '<div class="card contact reveal"><ul class="rows">' + rows + '</ul><div class="cta">' + mail + cv + "</div></div></div></section>";
  }

  function footer(t) {
    return '<footer class="site-footer"><div class="wrap"><p>© ' + new Date().getFullYear() + " " + f(S.person.name) + '</p><p class="muted">' + esc(t.footer.note) + '</p><a href="#top">' + esc(t.ui.top) + " ↑</a></div></footer>";
  }

  /* ------------------------------ RENDU ------------------------------ */
  function render() {
    var t = S.text[lang], sec = S.settings.sections, out = header(t) + "<main>" + hero(t);
    if (sec.about) out += about(t);
    if (sec.skills) out += skills(t);
    if (sec.projects) out += projects(t);
    if (sec.approach) out += approach(t);
    if (sec.contact) out += contact(t);
    out += "</main>" + footer(t);
    $("#app").innerHTML = out;
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    var m = $('meta[name="description"]'); if (m) m.setAttribute("content", t.meta.description);
    if (S.settings.accent) document.documentElement.style.setProperty("--accent", S.settings.accent);
    bind();
  }

  var io, spy;
  function bind() {
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.getAttribute("data-lang");
        try { localStorage.setItem("pf_lang", lang); } catch (e) {}
        var y = window.scrollY; render(); window.scrollTo(0, y);
      });
    });
    var burger = $(".burger"), nav = $("#nav");
    if (burger) {
      burger.addEventListener("click", function () {
        var o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o ? "true" : "false");
      });
      nav.addEventListener("click", function (e) { if (e.target.tagName === "A") { nav.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); } });
    }
    var els = document.querySelectorAll(".reveal");
    if (io) io.disconnect();
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { threshold: 0.08 });
      els.forEach(function (el) { io.observe(el); });
    } else els.forEach(function (el) { el.classList.add("in"); });
    if (spy) spy.disconnect();
    if ("IntersectionObserver" in window) {
      spy = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (e.isIntersecting) document.querySelectorAll("[data-nav]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-nav") === e.target.id); });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
    }
  }

  render();
})();
