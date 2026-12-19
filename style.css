/* style.css — thème sombre industriel. Couleurs modifiables dans :root */
:root {
  --bg: #0a0d11;
  --panel: #10151b;
  --panel2: #151b23;
  --line: #222b36;
  --line2: #2f3a48;
  --text: #e7eaee;
  --muted: #8f9aa9;
  --accent: #f5a524;
  --cyan: #4cc9f0;
  --ok: #3ddc97;
  --bad: #ff6b6b;
  --radius: 14px;
  --font: "Inter", "Segoe UI", system-ui, -apple-system, Roboto, "Helvetica Neue", Arial, sans-serif;
  --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 76px; -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--bg); color: var(--text); font: 16px/1.65 var(--font); -webkit-font-smoothing: antialiased;
  background-image: linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px);
  background-size: 64px 64px; background-attachment: fixed; background-position: -1px -1px; }
body::before { content: ""; position: fixed; inset: 0; background: radial-gradient(ellipse at 20% 0%, rgba(10,13,17,.55), var(--bg) 70%); pointer-events: none; z-index: -1; }
img, svg { max-width: 100%; display: block; }
a { color: inherit; }
h1, h2, h3, h4 { line-height: 1.2; margin: 0 0 .6em; letter-spacing: -.01em; }
p { margin: 0 0 1em; }
ul, ol { margin: 0; padding: 0; }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; border-radius: 4px; }
.wrap { width: min(1120px, 100% - 40px); margin-inline: auto; }
.muted { color: var(--muted); }
.todo { background: rgba(245,165,36,.14); color: var(--accent); border: 1px dashed var(--accent); border-radius: 5px; padding: 0 .3em; }
noscript { display: block; padding: 40px 20px; text-align: center; }

/* Header */
.site-header { position: sticky; top: 0; z-index: 50; background: rgba(10,13,17,.82); backdrop-filter: blur(10px); border-bottom: 1px solid var(--line); }
.bar { display: flex; align-items: center; gap: 20px; height: 64px; }
.brand { font-weight: 650; text-decoration: none; display: flex; align-items: center; gap: 10px; margin-right: auto; }
.logo { width: 18px; height: 18px; border: 2px solid var(--accent); border-radius: 4px; position: relative; transform: rotate(45deg); }
.logo::after { content: ""; position: absolute; inset: 3px; background: var(--accent); border-radius: 1px; }
.nav { display: flex; gap: 4px; }
.nav a { text-decoration: none; color: var(--muted); padding: 8px 12px; border-radius: 8px; font-size: .92rem; transition: color .2s, background .2s; }
.nav a:hover, .nav a.active { color: var(--text); background: var(--panel2); }
.langs { display: flex; border: 1px solid var(--line2); border-radius: 8px; overflow: hidden; }
.langs button { background: none; border: 0; color: var(--muted); padding: 6px 10px; font: 600 .78rem var(--mono); cursor: pointer; }
.langs button[aria-pressed="true"] { background: var(--accent); color: #111; }
.burger { display: none; background: none; border: 1px solid var(--line2); border-radius: 8px; width: 40px; height: 40px; cursor: pointer; padding: 0; position: relative; }
.burger span { position: absolute; left: 10px; right: 10px; height: 2px; background: var(--text); transition: transform .25s; }
.burger span:first-child { top: 15px; } .burger span:last-child { top: 23px; }
.burger[aria-expanded="true"] span:first-child { transform: translateY(4px) rotate(45deg); }
.burger[aria-expanded="true"] span:last-child { transform: translateY(-4px) rotate(-45deg); }

/* Hero */
.hero { padding: clamp(48px, 9vw, 110px) 0 clamp(40px, 7vw, 80px); }
.hero-grid { display: grid; grid-template-columns: 1.15fr 1fr; gap: 48px; align-items: center; }
.eyebrow, .kicker { font: 600 .78rem var(--mono); letter-spacing: .14em; text-transform: uppercase; color: var(--accent); margin-bottom: 16px; }
.hero h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 700; margin-bottom: 20px; }
.pitch { font-size: 1.12rem; color: var(--muted); max-width: 56ch; }
.cta { display: flex; flex-wrap: wrap; gap: 12px; margin: 28px 0; }
.btn { display: inline-flex; align-items: center; padding: 12px 22px; border-radius: 10px; border: 1px solid var(--line2); text-decoration: none; font-weight: 600; font-size: .95rem; transition: transform .2s, border-color .2s, background .2s; }
.btn:hover { border-color: var(--accent); transform: translateY(-1px); }
.btn.primary { background: var(--accent); color: #111; border-color: var(--accent); }
.tags { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; }
.tags li, .chips li { border: 1px solid var(--line2); border-radius: 999px; padding: 4px 12px; font-size: .82rem; color: var(--muted); background: var(--panel); }
.hero-vis { border: 1px solid var(--line); border-radius: 18px; background: linear-gradient(160deg, var(--panel2), var(--panel)); padding: 14px; position: relative; }
.photo { position: absolute; top: -18px; right: -10px; width: 84px; height: 84px; object-fit: cover; border-radius: 50%; border: 3px solid var(--accent); }
.hv-c { fill: var(--text); font: 600 14px var(--font); } .hv-n { fill: var(--muted); font: 500 12px var(--font); }
.flow-line { animation: dash 14s linear infinite; } @keyframes dash { to { stroke-dashoffset: -180; } }

/* Sections */
.section { padding: clamp(56px, 8vw, 100px) 0; }
.section.alt { background: rgba(16,21,27,.7); border-block: 1px solid var(--line); }
.s-head { max-width: 720px; margin-bottom: 44px; }
.s-head h2 { font-size: clamp(1.7rem, 3.4vw, 2.4rem); margin-bottom: 10px; }
.kicker { margin-bottom: 8px; }
.lead { font-size: 1.25rem; color: var(--text); font-weight: 500; } .lead.sm { font-size: 1.05rem; color: var(--muted); font-weight: 400; }
.two { display: grid; grid-template-columns: 1.1fr 1fr; gap: 56px; }
.two p { color: var(--muted); } .two .lead { color: var(--text); }
h3 { font-size: 1.15rem; }
.steps { list-style: none; display: grid; gap: 14px; }
.steps li { display: flex; gap: 14px; align-items: flex-start; }
.steps strong { display: block; } .steps span:not(.n) { color: var(--muted); font-size: .94rem; }
.n { flex: none; width: 30px; height: 30px; border-radius: 8px; border: 1px solid var(--accent); color: var(--accent); display: grid; place-items: center; font: 600 .85rem var(--mono); }
.journey { margin-top: 48px; }
.timeline { list-style: none; border-left: 1px solid var(--line2); margin-left: 6px; }
.tl-item { display: grid; grid-template-columns: 150px 1fr; gap: 20px; padding: 0 0 26px 22px; position: relative; }
.tl-item::before { content: ""; position: absolute; left: -5px; top: 8px; width: 9px; height: 9px; border-radius: 50%; background: var(--accent); }
.tl-date { font: .82rem var(--mono); color: var(--muted); padding-top: 3px; }
.tl-item h4 { margin-bottom: 2px; } .tl-item p { margin-bottom: .3em; }

.grid.skills { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; }
.card { background: var(--panel); border: 1px solid var(--line); border-radius: var(--radius); padding: 24px; transition: border-color .25s, transform .25s; }
.skills .card:hover { border-color: var(--line2); transform: translateY(-2px); }
.chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; }
.skills .chips li { color: var(--text); }

/* Case studies */
.case { display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; padding: 36px 0; border-top: 1px solid var(--line); align-items: start; }
.case:nth-child(even) .case-vis { order: 2; }
.case-vis { position: sticky; top: 88px; }
figure { margin: 0; } figcaption { font: .72rem var(--mono); color: var(--muted); margin-top: 8px; text-align: center; }
.case-vis svg, .case-vis img { border: 1px solid var(--line); border-radius: 12px; width: 100%; }
.case h3 { font-size: 1.55rem; }
.case h4 { font: 600 .78rem var(--mono); text-transform: uppercase; letter-spacing: .1em; color: var(--accent); margin: 22px 0 6px; }
.case p, .case li { color: var(--muted); }
.case ul:not(.chips) { padding-left: 18px; display: grid; gap: 4px; }
.status { color: var(--cyan); }
.callout { border-left: 3px solid var(--accent); background: var(--panel); padding: 12px 16px; border-radius: 0 10px 10px 0; }
.flow { list-style: none; display: grid; gap: 6px; counter-reset: s; }
.flow li { position: relative; background: var(--panel); border: 1px solid var(--line); border-radius: 10px; padding: 10px 14px; font-size: .92rem; color: var(--text); }
.flow li:not(:last-child)::after { content: "↓"; position: absolute; left: 50%; bottom: -17px; color: var(--accent); font-size: .9rem; z-index: 1; background: var(--bg); line-height: 1; }
.flow li { margin-bottom: 10px; }
details { margin-top: 14px; }
summary { cursor: pointer; font-weight: 600; color: var(--accent); list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::after { content: " +"; } details[open] summary::after { content: " −"; }
summary .less, details[open] summary .more { display: none; } details[open] summary .less { display: inline; }
.tech { margin-top: 22px; } .tech li { font-family: var(--mono); font-size: .76rem; }

.cycle { list-style: none; display: grid; grid-template-columns: repeat(5, 1fr); gap: 14px; counter-reset: c; }
.cycle li { background: var(--panel); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px; }
.cycle .n { margin-bottom: 14px; } .cycle h3 { font-size: 1.05rem; } .cycle p { color: var(--muted); font-size: .92rem; margin: 0; }

.contact { max-width: 720px; }
.rows { list-style: none; display: grid; gap: 14px; margin-bottom: 8px; }
.rows li { display: grid; grid-template-columns: 130px 1fr; gap: 14px; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
.rows span:first-child { font: .8rem var(--mono); color: var(--muted); text-transform: uppercase; letter-spacing: .08em; padding-top: 3px; }
.rows a { color: var(--accent); text-underline-offset: 3px; } .links { display: flex; flex-wrap: wrap; gap: 16px; }

.site-footer { border-top: 1px solid var(--line); padding: 32px 0; font-size: .88rem; }
.site-footer .wrap { display: flex; flex-wrap: wrap; gap: 12px 28px; align-items: center; justify-content: space-between; }
.site-footer p { margin: 0; } .site-footer a { color: var(--muted); }

/* Animations discrètes */
.reveal { opacity: 0; transform: translateY(14px); transition: opacity .6s ease, transform .6s ease; }
.reveal.in { opacity: 1; transform: none; }
@media (prefers-reduced-motion: reduce) { .reveal { opacity: 1; transform: none; transition: none; } html { scroll-behavior: auto; } .flow-line { animation: none; } }

/* Responsive */
@media (max-width: 980px) {
  .cycle { grid-template-columns: 1fr 1fr; }
  .case { grid-template-columns: 1fr; gap: 24px; } .case:nth-child(even) .case-vis { order: 0; } .case-vis { position: static; }
}
@media (max-width: 820px) {
  .hero-grid, .two { grid-template-columns: 1fr; gap: 36px; }
  .burger { display: block; }
  .nav { display: none; position: absolute; top: 64px; left: 0; right: 0; flex-direction: column; background: var(--bg); border-bottom: 1px solid var(--line); padding: 10px 20px 16px; }
  .nav.open { display: flex; } .nav a { padding: 12px; }
}
@media (max-width: 560px) {
  .cycle { grid-template-columns: 1fr; } .tl-item { grid-template-columns: 1fr; gap: 4px; }
  .rows li { grid-template-columns: 1fr; gap: 2px; } .wrap { width: calc(100% - 32px); } .card { padding: 18px; }
  .btn { flex: 1 1 100%; justify-content: center; }
}
