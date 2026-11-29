// Static copy of Keel's walkthroughs for tackpath.com/learn: same content (web/src/learn/walkthroughs.ts) and screenshots.
// Usage: node tools/build-learn.cjs learn   (reads a tackpath-keel checkout at /home/user/tackpath-keel; set KEEL to change)
const fs = require('fs'), path = require('path');
const KEEL = process.env.KEEL || '/home/user/tackpath-keel', OUT = process.argv[2];
const ts = require(KEEL + '/node_modules/typescript');
const src = fs.readFileSync(KEEL + '/web/src/learn/walkthroughs.ts', 'utf8');
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const m = { exports: {} }; new Function('module', 'exports', 'require', js)(m, m.exports, () => ({}));
const W = m.exports.WALKTHROUGHS;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const AUD = { office: 'In the office', floor: 'On the handheld', client: 'For clients' };
const css = `:root{--navy:#0b2545;--blue:#1f6fd6;--ink:#1d2b3a;--muted:#5b6b7d;--line:#e3e9f0;--bg:#ffffff;--card:#f6f8fb;--warn:#b45309}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--navy:#e8eef6;--blue:#6aa8ff;--ink:#e8eef6;--muted:#9fb0c3;--line:#26364a;--bg:#0d1724;--card:#132233;--warn:#f59e0b}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:'Segoe UI',system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif;line-height:1.55;-webkit-font-smoothing:antialiased}
header{max-width:900px;margin:0 auto;padding:24px 16px 8px;display:flex;align-items:center;gap:12px}header img{height:28px}header a.brand{display:flex;gap:12px;align-items:center;text-decoration:none}
header span{font-weight:600;letter-spacing:.32em;color:var(--navy);font-size:15px}header .all{margin-left:auto;color:var(--blue);text-decoration:none;font-weight:600;font-size:14px}
main{max-width:900px;margin:0 auto;padding:8px 16px 56px}h1{font-size:clamp(26px,3.4vw,36px);margin:10px 0 4px;color:var(--navy)}h2{font-size:21px;margin:30px 0 10px;color:var(--navy)}
.lead{color:var(--muted);margin:0 0 20px;font-size:17px}a{color:var(--blue)}
.index{list-style:none;padding:0;margin:0;display:grid;gap:10px}.index a{display:block;padding:14px 16px;border:1px solid var(--line);border-radius:12px;background:var(--card);text-decoration:none;color:var(--ink)}
.index b{display:block;color:var(--navy);font-size:17px}.index small{color:var(--muted)}
.tabs{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px}.tabs a{padding:7px 14px;border-radius:999px;border:1px solid var(--line);text-decoration:none;color:var(--ink);font-weight:600;font-size:14px}
.view{scroll-margin-top:12px;border-top:1px solid var(--line);margin-top:26px;padding-top:6px}.who{color:var(--muted);margin:4px 0 0}.view h2.aud{margin-top:16px}
ol.steps{padding-left:22px}ol.steps li{margin:0 0 22px}ol.steps p{margin:0 0 8px}.note{color:var(--muted);font-size:14px}
ol.steps img{display:block;max-width:100%;height:auto;border:1px solid var(--line);border-radius:10px}ol.steps img.hh{max-width:300px}
.edge{border:1px solid var(--line);border-left:4px solid var(--warn);border-radius:10px;padding:12px 14px;margin:0 0 10px;background:var(--card)}.edge p{margin:4px 0 0}.edge span{font-weight:600}
video{width:100%;border-radius:12px;border:1px solid var(--line);margin:8px 0 4px;background:#000}.fine{color:var(--muted);font-size:13px;margin-top:30px}`;
const page = (title, desc, body, root) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Keel Walkthroughs</title><meta name="description" content="${esc(desc)}"><meta name="robots" content="noindex">
<link rel="icon" href="${root}logo.svg"><style>${css}</style></head><body>
<header><a class="brand" href="${root}learn/"><img src="${root}logo.svg" alt=""><span>TACKPATH</span></a><a class="all" href="${root}learn/">All walkthroughs</a></header>
<main>${body}</main><script src="/v.js" defer></script></body></html>\n`;
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });
const idx = `<h1>Keel walkthroughs</h1><p class="lead">How each part of Keel works, step by step, for the warehouse office, the handheld and the 3PL's clients, with what can go wrong and what to do about it. Screens are from the demo company, Harbor Fulfillment.</p>
<ol class="index">${W.map((w) => `<li><a href="${w.slug}/"><b>${esc(w.title)}</b>${esc(w.summary)}<br><small>${w.views.map((v) => AUD[v.audience]).join(' · ')}${w.video ? ' · video' : ''}</small></a></li>`).join('')}</ol>
<p class="fine">Signed in to Keel, each page has a Learn link to its walkthrough.</p>`;
fs.writeFileSync(path.join(OUT, 'index.html'), page('Walkthroughs', 'Keel walkthroughs, step by step', idx, '../'));
let imgs = 0;
for (const w of W) {
  const dir = path.join(OUT, w.slug); fs.mkdirSync(dir, { recursive: true });
  const views = w.views.map((v) => `<section class="view" id="${v.audience}"><h2 class="aud">${AUD[v.audience]}</h2><p class="who"><b>${esc(v.who)}</b> · ${esc(v.where)}</p>
<h2>Step by step</h2><ol class="steps">${v.steps.map((s) => {
      if (s.shot) { fs.copyFileSync(path.join(KEEL, 'web/public/learn-media', w.slug, s.shot + '.jpg'), path.join(dir, s.shot + '.jpg')); imgs++; }
      return `<li><p>${esc(s.text)}</p>${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}${s.shot ? `<a href="${s.shot}.jpg"><img loading="lazy" ${v.audience === 'floor' ? 'class="hh" ' : ''}src="${s.shot}.jpg" alt="${esc(s.text)}"></a>` : ''}</li>`; }).join('')}</ol>
${v.edges.length ? `<h2>What can go wrong</h2>${v.edges.map((e) => `<div class="edge"><b>${esc(e.when)}</b><p><span>Keel:</span> ${esc(e.keel)}</p><p><span>You:</span> ${esc(e.you)}</p></div>`).join('')}` : ''}</section>`).join('');
  const video = w.video ? `<video controls playsinline preload="metadata" src="../../f2d/${path.basename(w.video)}"></video>` : '';
  const rel = (w.related || []).map((r) => W.find((x) => x.slug === r)).filter(Boolean).map((x) => `<a href="../${x.slug}/">${esc(x.title)}</a>`).join(', ');
  const body = `<h1>${esc(w.title)}</h1><p class="lead">${esc(w.summary)}</p>
${w.views.length > 1 ? `<nav class="tabs">${w.views.map((v) => `<a href="#${v.audience}">${AUD[v.audience]}</a>`).join('')}</nav>` : ''}${video}${views}
${rel ? `<p>Next: ${rel}</p>` : ''}<p class="fine">Screens are from the demo company (Harbor Fulfillment and its clients). Your own company shows your warehouses, clients and items.</p>`;
  fs.writeFileSync(path.join(dir, 'index.html'), page(w.title, w.summary, body, '../../'));
}
console.log(`learn: ${W.length} walkthroughs, ${imgs} screenshots -> ${OUT}`);
