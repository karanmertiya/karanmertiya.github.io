import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { projects } from '../data/projects.ts';

const target = process.argv[2];
if (!target) throw new Error('Pass the output directory as the first argument');
const dir = resolve(target);
await mkdir(dir, { recursive: true });
const escape = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const card = (p) => `<article class="card">
  <p class="eyebrow">${escape(p.group)}</p><h3>${escape(p.title)}</h3>
  <p>${escape(p.description)}</p><p>${escape(p.solution)}</p>
  <div class="tags">${p.techStack.map(t => `<span>${escape(t)}</span>`).join('')}</div>
  <a href="${escape(p.repoUrl)}">View repository <span aria-hidden="true">↗</span></a>
  ${(p.additionalRepos || []).map(repo => `<a href="${escape(repo.url)}">${escape(repo.label)} ↗</a>`).join(' · ')}
  ${p.id === 'indra-npu' ? '<p><a href="ASIC_Case_Study.html">Read the RTL case study</a></p>' : ''}
</article>`;
const page = (title, body) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)} | Karan Singh Mertiya</title><link rel="stylesheet" href="styles.css"></head>
<body><header><nav><a class="brand" href="index.html">KSM</a>
<a href="index.html#projects">Projects</a><a href="enterprise_projects.html">Developer tools</a><a href="index.html#contact">Contact</a></nav></header>
<main>${body}</main><footer>Karan Singh Mertiya</footer></body></html>\n`;
const index = page('AI & Hardware Systems', `
<section class="hero"><p class="eyebrow">Electronics &amp; Computer Engineering</p>
<h1>AI &amp; hardware systems</h1>
<p class="lead">Independent work in quantization, RTL design and developer tools.</p>
<a class="button" href="#projects">Explore projects</a>
<a class="button secondary" href="https://github.com/karanmertiya">GitHub profile ↗</a></section>
<section id="projects"><p class="eyebrow">Selected work</p><h2>Projects</h2>
<div class="grid">${projects.map(card).join('\n')}</div></section>
<section id="contact"><h2>Contact</h2><a href="mailto:karanmertiya92@gmail.com">karanmertiya92@gmail.com</a></section>`);
const npu = projects.find(p => p.id === 'indra-npu');
const study = page('Indra NPU', `<section class="hero"><p class="eyebrow">RTL case study</p>
<h1>Indra NPU</h1><p class="lead">${escape(npu.description)}</p></section>
<section><h2>Architecture</h2><p>${escape(npu.solution)}</p>
<h2>Verification</h2><p>The local reference testbench checks signed matrix products, input gaps and output backpressure. Physical timing and LLM speedup remain unmeasured.</p>
<a href="${escape(npu.repoUrl)}">View RTL repository ↗</a></section>`);
const tools = page('Developer Tools', `<section><p class="eyebrow">Selected work</p><h1>Developer tools</h1>
<div class="grid">${projects.filter(p => p.group !== 'research').map(card).join('\n')}</div></section>`);
const css = `*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#101721;color:#e7edf5;font:16px/1.65 system-ui,sans-serif}
header,main,footer{max-width:1120px;margin:auto;padding:0 24px}nav{display:flex;align-items:center;gap:24px;padding:18px 0;border-bottom:1px solid #344051}
a{color:#91c9ff;text-decoration:none}a:hover{text-decoration:underline}.brand{font-weight:800;letter-spacing:.12em;margin-right:auto;color:#fff}
section{padding:42px 0}.hero{padding:80px 0 48px}.eyebrow{color:#8cbfff;text-transform:uppercase;letter-spacing:.13em;font-size:.75rem;font-weight:700}
h1,h2,h3{line-height:1.15;color:#fff}h1{font-size:clamp(2.5rem,7vw,5rem);margin:.2em 0}h2{font-size:2rem}h3{font-size:1.35rem}
p{color:#bdc9d7}.lead{font-size:1.3rem;max-width:650px}.button{display:inline-block;background:#91c9ff;color:#101721;padding:10px 18px;border-radius:8px;margin:8px 8px 0 0;font-weight:700}.secondary{background:transparent;color:#91c9ff;border:1px solid #496078}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,320px),1fr));gap:18px}.card{background:#192331;border:1px solid #344051;border-radius:14px;padding:24px}
.tags{display:flex;gap:6px;flex-wrap:wrap;margin:18px 0}.tags span{border:1px solid #415169;border-radius:20px;padding:3px 9px;font-size:.78rem;color:#c9d8e7}
footer{border-top:1px solid #344051;padding:24px;color:#a5b4c5}@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
`;
for (const [name, contents] of Object.entries({
    'index.html': index, 'ASIC_Case_Study.html': study, 'enterprise_projects.html': tools, 'styles.css': css,
})) await writeFile(resolve(dir, name), contents, 'utf8');
