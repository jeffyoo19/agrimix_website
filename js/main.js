:root {
  --field: #0A3556;      /* deep logo blue */
  --leaf: #277A43;       /* logo green, darkened for text */
  --wheat: #5BC266;      /* accent: bright leaf green */
  --paper: #F2F8F5;
  --sage: #DCEBE3;
  --soil: #14283A;
  --n: #6FB8F0; --p: #8EDB6E; --k: #2FC2B0; --m: #F2C14E;  /* nutrient colours */
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; scroll-padding-top: 5rem; }
body {
  margin: 0; color: var(--soil);
  background: var(--paper) radial-gradient(rgba(10,53,86,.09) 1px, transparent 1.5px) 0 0 / 24px 24px;
  font: 1.0625rem/1.65 'Nunito Sans', system-ui, sans-serif;
}
h1, h2, h3 { font-family: 'Archivo', system-ui, sans-serif; line-height: 1.1; letter-spacing: -.02em; margin: 0 0 .6em; }
h1 { font-size: clamp(2.2rem, 4.9vw, 3.8rem); font-weight: 800; }
h2 { font-size: clamp(1.9rem, 3.6vw, 2.8rem); font-weight: 800; color: var(--field); }
h3 { font-size: 1.25rem; font-weight: 600; color: var(--field); }
p { max-width: 62ch; margin: 0 0 1em; }
a { color: var(--leaf); }
img { max-width: 100%; height: auto; display: block; }
.wrap { width: min(1160px, 92%); margin-inline: auto; }
.section { padding-block: clamp(3.5rem, 8vw, 6rem); }
.band { background: var(--sage); }

.skip { position: absolute; left: -999px; }
.skip:focus { left: 1rem; top: 1rem; background: white; padding: .5rem; z-index: 30; }
:focus-visible { outline: 3px solid var(--wheat); outline-offset: 3px; }
.band :focus-visible, .section :focus-visible { outline-color: var(--field); }

/* Header */
.site-header {
  position: sticky; top: 0; z-index: 20; display: flex; flex-wrap: wrap;
  justify-content: space-between; align-items: center; padding: .8rem 4%;
  background: rgba(242,248,245,.85); backdrop-filter: blur(14px); transition: box-shadow .3s;
}
.site-header.scrolled { box-shadow: 0 6px 24px rgba(10,53,86,.14); }
.logo { display: flex; align-items: center; gap: .65rem; text-decoration: none; }
.logo img { height: 46px; width: auto; }
.logo span { font-family: 'Archivo', sans-serif; font-weight: 800; font-stretch: 125%; font-size: 1.35rem; letter-spacing: .01em; color: var(--leaf); }
nav { display: flex; align-items: center; gap: 1.75rem; }
nav a { color: var(--field); text-decoration: none; font-weight: 700; }
nav a:hover { text-decoration: underline; text-underline-offset: 6px; }
nav .nav-cta { background: var(--field); color: white; padding: .55rem 1.2rem; border-radius: 999px; }
nav .nav-cta:hover { background: var(--leaf); text-decoration: none; }
.menu-btn { display: none; }

/* Buttons */
button { font: inherit; cursor: pointer; min-height: 44px; }
button:disabled { opacity: .45; cursor: default; }
.btn {
  display: inline-block; background: var(--wheat); color: var(--field); border: 0; border-radius: 999px;
  padding: .9rem 1.9rem; font-weight: 700; text-decoration: none; transition: transform .2s, box-shadow .2s;
  box-shadow: 0 6px 0 #2F8F3E;
}
.btn:hover { transform: translateY(-2px); box-shadow: 0 8px 0 #2F8F3E; }
.btn:active { transform: translateY(4px); box-shadow: 0 2px 0 #2F8F3E; }
.link-light { color: white; font-weight: 700; margin-inline-start: 1.5rem; text-underline-offset: 5px; }

/* Hero */
.hero {
  position: relative; overflow: hidden; color: #E8F3F0;
  background:
    radial-gradient(55% 65% at 78% 45%, rgba(27,106,158,.8), transparent 72%),
    radial-gradient(40% 50% at 5% 100%, rgba(91,194,102,.18), transparent 70%),
    repeating-linear-gradient(115deg, transparent 0 46px, rgba(255,255,255,.035) 46px 48px),
    var(--field);
}
.hero-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 3rem; align-items: center; padding-block: clamp(2.5rem, 6vw, 5rem) clamp(3rem, 8vw, 6rem); }
.hero h1 { color: white; }
.hero p { font-size: 1.15rem; color: #CFE4E3; }

.chips { list-style: none; display: flex; flex-wrap: wrap; gap: .5rem; padding: 0; margin: 0 0 1.5rem; }
.chips li {
  display: flex; align-items: center; gap: .5rem; padding: .3rem .9rem .3rem .7rem; font-size: .9rem; font-weight: 700;
  border-radius: 999px; background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.18); backdrop-filter: blur(6px);
}
.chips li::before { content: ""; width: .7rem; height: .7rem; border-radius: 50%; background: var(--c); box-shadow: 0 0 10px var(--c); }
.chips .n, .hotspot[slot="hotspot-n"] { --c: var(--n); }
.chips .p, .hotspot[slot="hotspot-p"] { --c: var(--p); }
.chips .k, .hotspot[slot="hotspot-k"] { --c: var(--k); }
.chips .m, .hotspot[slot="hotspot-m"] { --c: var(--m); }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 0; margin-top: 2rem; }

/* 3D stage: glowing sun with ripple rings behind the machine */
.stage { position: relative; min-width: 0; }
.halo {
  position: absolute; z-index: 0; width: min(92%, 540px); aspect-ratio: 1; left: 50%; top: 42%; translate: -50% -50%; border-radius: 50%;
  background: radial-gradient(circle, rgba(91,194,102,.45), rgba(91,194,102,.1) 45%, transparent 68%);
}
.halo::before {
  content: ""; position: absolute; inset: 4%; background: url(../images/logo-mark-white.png) center / contain no-repeat;
  opacity: .10; animation: turn 120s linear infinite;
}
@keyframes turn { to { rotate: 360deg; } }
model-viewer { position: relative; z-index: 1; width: 100%; height: clamp(340px, 58vh, 600px); --poster-color: transparent; background: transparent; }
.hotspot {
  min-height: 0; display: flex; align-items: center; gap: .45rem; background: white; color: var(--field);
  font-size: .85rem; font-weight: 700; border: 0; border-radius: 999px; padding: .3rem .9rem .3rem .6rem; box-shadow: 0 4px 16px rgba(0,0,0,.35);
}
.hotspot::before { content: ""; width: .65rem; height: .65rem; border-radius: 50%; background: var(--c); }
.hotspot:hover, .hotspot:focus-visible { background: var(--wheat); }
#part-info { position: relative; z-index: 1; min-height: 3.2em; margin: .75rem 0; font-size: 1rem; }
.controls { position: relative; z-index: 1; display: flex; flex-wrap: wrap; gap: .6rem; }
.controls button { border: 2px solid rgba(255,255,255,.5); color: white; border-radius: 999px; background: rgba(255,255,255,.06); padding-inline: 1.1rem; font-weight: 700; }
.controls button:hover:not(:disabled) { border-color: white; }
.controls [aria-pressed="true"] { background: var(--wheat); border-color: var(--wheat); color: var(--field); }

/* Hills divider */
.hills { background: var(--field); line-height: 0; margin-top: -1px; }
.hills svg { width: 100%; height: clamp(50px, 8vw, 110px); fill: var(--paper); }

/* Steps */
.steps { list-style: none; counter-reset: step; padding: 0; margin: 2.5rem 0 0; display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.steps li { counter-increment: step; position: relative; background: white; border-radius: 20px; padding: 3.6rem 1.5rem 1.5rem; box-shadow: 0 10px 30px rgba(10,53,86,.08); }
.steps li::before {
  content: counter(step); position: absolute; top: 1.2rem; left: 1.5rem; display: grid; place-items: center;
  width: 2.2rem; height: 2.2rem; border-radius: 50%; background: var(--wheat); color: var(--field); font: 800 1.1rem 'Archivo', sans-serif;
}
.steps li:nth-child(even) { translate: 0 1.2rem; }
.steps p { margin: 0; }

/* Field photo in an arch */
.field { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 5rem); align-items: center; }
.arch { width: 100%; aspect-ratio: 4/5; object-fit: cover; border-radius: 999px 999px 28px 28px; box-shadow: 18px 18px 0 var(--wheat); background: var(--sage); }

/* Features */
.features { display: grid; grid-template-columns: repeat(6, 1fr); gap: 1.25rem; margin-top: 2.5rem; }
.features article { position: relative; overflow: hidden; grid-column: span 2; background: white; border-radius: 16px; padding: 1.8rem 1.6rem 1.6rem; border-top: 6px solid var(--c, var(--leaf)); }
.features article:nth-child(2) { --c: var(--p); }
.features article:nth-child(3) { --c: var(--k); }
.features article p { margin: 0; }
.features .f-big { grid-column: span 4; --c: var(--n); color: #CFE4E3; border-radius: 28px; padding: 2.4rem; background: linear-gradient(135deg, var(--field), var(--leaf)); }
.features .f-big::after { content: ""; position: absolute; right: -60px; bottom: -80px; width: 260px; height: 260px; border-radius: 50%; border: 36px solid rgba(91,194,102,.2); }
.features .f-big h3 { color: white; font-size: 1.9rem; }
.features .f-wide { grid-column: span 6; --c: var(--m); background: var(--wheat); border-radius: 16px 16px 48px 16px; }

/* Founders */
.founders { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 2rem; margin-top: 2.5rem; }
.founders figure { margin: 0; }
.founders img { width: 100%; aspect-ratio: 4/5; object-fit: cover; background: var(--sage); border-radius: 999px 999px 24px 24px; transition: transform .3s; }
.founders figure:hover img { transform: translateY(-6px); }
.founders figcaption { margin-top: 1rem; line-height: 1.3; text-align: center; }
.founders figcaption strong { display: block; font: 600 1.25rem 'Archivo', sans-serif; color: var(--field); }

.quote { margin: 1.5rem 0; border-inline-start: 6px solid var(--wheat); padding-inline-start: 1.5rem; }

/* Contact */
.contact { position: relative; overflow: hidden; color: #CFE4E3; background: linear-gradient(160deg, var(--field), #061F36); }
.contact::before { content: ""; position: absolute; right: -120px; top: -120px; width: 420px; height: 420px; border-radius: 50%; border: 48px solid rgba(91,194,102,.12); }
.contact h2 { color: white; }
.contact a { color: var(--wheat); }
.contact :focus-visible { outline-color: var(--wheat); }
.contact-grid { position: relative; display: grid; grid-template-columns: 1fr 1.1fr; gap: 3rem; align-items: start; }
form { display: grid; gap: .5rem; background: white; color: var(--soil); padding: 2rem; border-radius: 28px; box-shadow: 0 30px 60px rgba(0,0,0,.35); }
form a { color: var(--leaf); }
label { font-weight: 700; }
input:not([type="checkbox"]), textarea { font: inherit; padding: .75rem .9rem; border: 2px solid var(--sage); border-radius: 12px; background: var(--paper); }
input:not([type="checkbox"]):focus, textarea:focus { border-color: var(--leaf); outline: none; }
.check { font-weight: 400; }
.check input { margin-inline-end: .5rem; }
.hp { display: none; }
form .btn { background: var(--field); color: white; justify-self: start; box-shadow: 0 6px 0 #061a10; }
#form-status { margin: 0; font-weight: 700; }
#form-status.error { color: #B3261E; }
#form-status.ok { color: var(--leaf); }

table { border-collapse: collapse; margin-block: 1rem; }
th, td { text-align: start; padding: .5rem 1rem .5rem 0; border-bottom: 1px solid var(--sage); }

.site-footer { background: #061F36; color: #BFD9DD; }
.site-footer .wrap { display: flex; flex-wrap: wrap; align-items: center; gap: .5rem 1.5rem; padding-block: 2rem; }
.site-footer p { margin: 0 auto 0 0; }
.foot-logo { display: flex; align-items: center; gap: .6rem; margin-right: auto; }
.foot-logo img { height: 40px; width: auto; }
.foot-logo span { font: 800 1.15rem 'Archivo', sans-serif; font-stretch: 125%; color: white; }
.site-footer a { color: #BFD9DD; }
.site-footer :focus-visible { outline-color: var(--wheat); }

@media (max-width: 860px) {
  .hero-grid, .contact-grid, .field { grid-template-columns: 1fr; }
  .features article, .features .f-big, .features .f-wide { grid-column: span 6; }
  .steps li:nth-child(even) { translate: 0; }
  .arch { max-width: 420px; }
}
@media (max-width: 760px) {
  .menu-btn { display: block; background: var(--field); color: white; border: 0; border-radius: 999px; padding-inline: 1.2rem; }
  nav { display: none; width: 100%; flex-direction: column; align-items: stretch; gap: 0; padding-block: .5rem; }
  nav.open { display: flex; }
  nav a { padding: .8rem 0; }
  nav .nav-cta { text-align: center; margin-top: .5rem; }
}
@media (prefers-reduced-motion: reduce) {
  .halo::before { animation: none; }
  html { scroll-behavior: auto; }
  * { transition: none !important; }
}

/* ===== DARK BLUE THEME (overrides the light styles above) ===== */
:root {
  --field: #04182B;   /* deepest navy */
  --paper: #071F38;   /* page */
  --sage: #0D2F55;    /* bands and cards */
  --soil: #E4EEF7;    /* text */
  --leaf: #5BC266;    /* links and logo text */
  --sky: #38BDF8;
}
body { background: var(--paper) radial-gradient(rgba(255,255,255,.05) 1px, transparent 1.5px) 0 0 / 24px 24px; }
h2, h3, .founders figcaption strong { color: #fff; }
a { color: var(--sky); }
.site-header { background: rgba(7,31,56,.85); }
.site-header.scrolled { box-shadow: 0 6px 24px rgba(0,0,0,.5); }
nav a { color: #E4EEF7; }
nav .nav-cta { background: var(--wheat); color: var(--field); }
nav .nav-cta:hover { background: #7BD584; }
.menu-btn { background: var(--wheat) !important; color: var(--field) !important; }
.band :focus-visible, .section :focus-visible { outline-color: var(--wheat); }

/* Hero: vivid blue fading into the page */
.hero {
  background:
    radial-gradient(50% 60% at 78% 42%, rgba(56,189,248,.35), transparent 70%),
    repeating-linear-gradient(115deg, transparent 0 46px, rgba(255,255,255,.04) 46px 48px),
    linear-gradient(180deg, #0B64B0 0%, #0A3C6B 55%, #04182B 100%);
}
.halo { background: radial-gradient(circle, rgba(56,189,248,.45), rgba(56,189,248,.1) 45%, transparent 68%); }
.chips li { background: rgba(4,24,43,.45); }

/* Cards */
.steps li { background: var(--sage); box-shadow: 0 12px 30px rgba(0,0,0,.35); border: 1px solid rgba(255,255,255,.08); }
.features article { background: var(--sage); border-left: 1px solid rgba(255,255,255,.08); border-right: 1px solid rgba(255,255,255,.08); }
.features .f-big { background: linear-gradient(135deg, #0B64B0, #1E8F4E); }
.features .f-wide { background: var(--wheat); color: var(--field); }
.features .f-wide h3 { color: var(--field); }
.band { background: #0B2A4A; }

/* Contact: bright blue panel, dark form card */
.contact { background: linear-gradient(160deg, #0B64B0, #082F55); }
.contact a { color: #fff; }
form { background: #071F38; border: 1px solid rgba(255,255,255,.14); }
form a { color: var(--sky); }
input:not([type="checkbox"]), textarea { background: #0D2F55; border-color: #1B4A7C; color: #fff; }
input:not([type="checkbox"]):focus, textarea:focus { border-color: var(--sky); }
form .btn { background: var(--wheat); color: var(--field); box-shadow: 0 6px 0 #2F8F3E; }
#form-status.error { color: #FF8A80; }
.contact-grid p { color: #E4EEF7; }
th, td { border-bottom-color: #1B4A7C; }

/* ===== Photo turntable ===== */
.turntable {
  position: relative; z-index: 1; display: grid; place-items: center; perspective: 1200px;
  height: clamp(340px, 58vh, 600px); cursor: grab; touch-action: pan-y; user-select: none; border-radius: 24px;
}
.turntable.grabbing { cursor: grabbing; }
.turntable img {
  max-width: 94%; max-height: 100%; width: auto; height: auto; border-radius: 24px;
  transform-style: preserve-3d; will-change: transform; -webkit-user-drag: none;
  filter: drop-shadow(0 30px 30px rgba(0,0,0,.45));
}

/* ===== Media slideshow (video + photos) ===== */
.media { position: relative; z-index: 1; }
.frame {
  position: relative; width: 100%; aspect-ratio: 16 / 10; overflow: hidden; border-radius: 28px; background: #04182B;
  box-shadow: 0 30px 60px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.14);
}
.slide { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border-radius: 0; opacity: 0; transition: opacity .8s; }
video.slide { object-fit: contain; }        /* shows the whole recording; change to cover to fill the frame */
.slide.is-active { opacity: 1; }
.media-bar { display: flex; justify-content: space-between; align-items: center; margin-top: .8rem; }
.dots { display: flex; }
.dots button { width: 36px; display: grid; place-items: center; background: none; border: 0; }
.dots button::before { content: ""; width: .7rem; height: .7rem; border-radius: 99px; background: rgba(255,255,255,.35); transition: width .3s, background .3s; }
.dots button[aria-current="true"]::before { width: 1.8rem; background: var(--wheat); }
#toggle { border: 2px solid rgba(255,255,255,.5); color: #fff; background: rgba(255,255,255,.06); border-radius: 999px; padding-inline: 1.2rem; font-weight: 700; }
#toggle:hover { border-color: #fff; }