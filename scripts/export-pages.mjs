import { mkdir, writeFile, readFile, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, groups } from '../data/projects.ts';
import { blogPosts } from '../data/blog.ts';

const target = process.argv[2];
if (!target) throw new Error('Pass the output directory as the first argument.');
const root = fileURLToPath(new URL('..', import.meta.url));
const dir = resolve(target);
await mkdir(dir, { recursive: true });
await mkdir(resolve(dir, 'fonts'), { recursive: true });
const geist = resolve(root, 'node_modules/geist');
for (const [from, to] of [
    ['dist/fonts/geist-sans/Geist-Variable.woff2', 'geist.woff2'],
    ['dist/fonts/geist-mono/GeistMono-Variable.woff2', 'geist-mono.woff2'],
    ['LICENSE.txt', 'LICENSE.txt'],
]) await copyFile(resolve(geist, from), resolve(dir, 'fonts', to));
const css = (await readFile(resolve(root, 'app/globals.css'), 'utf8')).replace(/^@tailwind.*$/gm, '');
await writeFile(resolve(dir, 'styles.css'), `
@font-face{font-family:Geist;src:url('./fonts/geist.woff2') format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:GeistMono;src:url('./fonts/geist-mono.woff2') format('woff2');font-weight:100 900;font-display:swap}
:root{--font-geist-sans:Geist;--font-geist-mono:GeistMono}
${css}
.static-menu{display:none}
@media(max-width:700px){.static-menu{display:block;position:relative}.static-menu summary{cursor:pointer;list-style:none;border:1px solid var(--line);border-radius:7px;padding:8px 12px}.static-menu nav{position:absolute;right:0;top:44px;display:grid;gap:14px;min-width:150px;padding:18px;background:var(--surface);border:1px solid var(--line);border-radius:8px}}
@media print{.site-header,.site-footer,.info-panel,.back-link{display:none}.detail-layout{display:block}}
`, 'utf8');

const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const mark = '<svg viewBox="0 0 40 40" fill="currentColor" class="brand-mark" aria-hidden="true"><path d="M5 9.5 17 3v10.5L29 7v10.5L17 24v12L5 29.5v-20Z"/><path d="m20 26 12-6.5v10L20 36V26Z"/><path d="m32 7 5-2.7v10.5l-5 2.7V7Z" opacity=".55"/></svg>';
const nav = '<a href="projects.html">Work</a><a href="notes.html">Notes</a><a href="about.html">About</a><a href="#contact">Get in touch ↗</a>';
const footer = `<footer class="site-footer" id="contact"><div class="shell"><div class="contact-panel"><div><div class="eyebrow"><span class="eyebrow-line"></span> CONTACT</div><h2>Have a project in mind?</h2><p>Let’s talk systems, AI engineering or developer tools.</p></div><a class="button button-accent" href="mailto:karanmertiya92@gmail.com">Email me ↗</a></div><div class="footer-bottom"><a class="footer-brand" href="index.html">${mark} Karan Mertiya</a><span>Independent engineering portfolio</span><a href="https://github.com/karanmertiya">GitHub ↗</a></div></div></footer>`;
function page(title, body) {
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Karan Singh Mertiya</title><link rel="stylesheet" href="styles.css"></head><body>
<header class="site-header"><div class="shell nav-inner"><a class="brand" href="index.html"><span class="brand-icon">${mark}</span><span class="brand-name">Karan Mertiya<span class="brand-sub">Engineering portfolio</span></span></a>
<nav class="site-nav" aria-label="Main navigation"><a class="nav-link" href="projects.html">Work</a><a class="nav-link" href="notes.html">Notes</a><a class="nav-link" href="about.html">About</a><a class="nav-contact" href="#contact">Get in touch ↗</a></nav>
<details class="static-menu"><summary>Menu</summary><nav>${nav}</nav></details></div></header><main>${body}</main>${footer}</body></html>\n`;
}
function heading(label, title, description) {
    return `<header class="page-heading"><div class="eyebrow"><span class="eyebrow-line"></span>${esc(label)}</div><h1>${esc(title)}<span class="accent">.</span></h1><p>${esc(description)}</p></header>`;
}
function chip() {
    const point = (i, j, z) => [280 + (i-j)*18, 216 + (i+j)*8.5-z*38];
    const layers = [];
    for (let z = 0; z < 4; z++) {
        const cells = [];
        for (let i = -5; i < 5; i++) for (let j = -5; j < 5; j++) cells.push({i,j});
        cells.sort((a,b) => a.i+a.j-b.i-b.j);
        for (const {i,j} of cells) {
            const gap = .045;
            const pts = [point(i+gap,j+gap,z),point(i+1-gap,j+gap,z),point(i+1-gap,j+1-gap,z),point(i+gap,j+1-gap,z)].map(p=>p.join(',')).join(' ');
            const core = z===3 && i>=-3 && i<=2 && j>=-3 && j<=2;
            const color = core ? ['#9cb83d','#bdd84c','#d5f45c','#b5d447','#e0ff72','#a5c443','#c8e652'][((i+6)*17+(j+6)*11)%7] : ['#30382b','#39452e','#485637','#53633c'][z];
            layers.push(`<polygon points="${pts}" fill="${color}"/>`);
        }
    }
    return `<div class="study-panel"><div class="study-top"><span><span class="tiny-cross">✳</span> COMPUTE STUDY</span><span>FIG. 01</span></div><div class="study-visual"><svg viewBox="0 0 560 340" role="img" aria-label="Illustrative layered compute array"><ellipse cx="280" cy="303" rx="155" ry="20" fill="#080a07" opacity=".6"/>${layers.join('')}</svg></div><div class="study-bottom"><span>ARRAY TOPOLOGY</span><span>ILLUSTRATIVE MODEL</span></div></div>`;
}
function art(project) {
    const id = project.id;
    const colors = {'indra-bit':'#c9ef61','indra-npu':'#9bbbf1',gitchat:'#c2a1ed',finpilot:'#79d7bd',extractify:'#e9b780'};
    const color = colors[id] || '#c9ef61';
    let drawing = '';
    if (id === 'indra-bit') {
        drawing = Array.from({length:28},(_,i)=>{const h=34+(i*19+13)%61;return `<rect x="${58+i*13}" y="${132-h}" width="8" height="${h}" rx="1.5" fill="${i%6===0?color:'#526536'}"/>`;}).join('');
    } else if (id === 'indra-npu') {
        drawing = Array.from({length:8},(_,r)=>Array.from({length:16},(_,c)=>`<rect x="${92+c*18.5}" y="${35+r*13}" width="15" height="9.5" rx="1" fill="${color}" opacity="${.18+((r*7+c*3)%8)*.105}"/>`).join('')).join('');
    } else if (id === 'gitchat') {
        drawing = `<path d="M72 87h118c35 0 37-45 72-45h130M190 87c35 0 37 44 72 44h130M190 87h202" fill="none" stroke="${color}" stroke-width="2"/>` + [[72,87],[190,87],[292,42],[292,87],[292,131],[392,42],[392,87],[392,131]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5" fill="#251d2d" stroke="${color}" stroke-width="2"/>`).join('');
    } else if (id === 'finpilot') {
        drawing = `<path d="M55 126 105 112 143 116 185 91 221 96 262 72 300 79 341 53 380 58 425 34" fill="none" stroke="${color}" stroke-width="3"/>`;
    } else {
        drawing = Array.from({length:6},(_,i)=>`<g fill="${color}" opacity=".7"><rect x="65" y="${37+i*17}" width="65" height="5"/><rect x="165" y="${37+i*17}" width="125" height="5" opacity=".5"/><rect x="342" y="${37+i*17}" width="55" height="5"/></g>`).join('');
    }
    return `<div class="project-art art-${esc(id)}" aria-hidden="true"><svg viewBox="0 0 480 170">${drawing}</svg></div>`;
}
function card(project, index) {
    return `<a class="project-card" href="project-${esc(project.id)}.html"><div class="card-art-wrap">${art(project)}<span class="art-index">FIG. ${String(index+1).padStart(2,'0')}</span><span class="card-arrow">↗</span></div><div class="card-content"><div class="card-category"><span class="category-dot"></span>${esc(groups[project.group].title)}</div><h3>${esc(project.title)}</h3><p>${esc(project.description)}</p><div class="tag-list">${project.techStack.map(t=>`<span>${esc(t)}</span>`).join('')}</div></div></a>`;
}
const selected = projects.filter(p=>['indra-bit','indra-npu','gitchat','finpilot'].includes(p.id));
const home = `<section class="shell hero"><div class="hero-copy"><div class="eyebrow"><span class="eyebrow-line"></span> KARAN SINGH MERTIYA</div><h1>Engineering<br>intelligence<span class="accent">.</span></h1><p>Independent AI engineer and systems researcher building efficient inference, RTL hardware and full-stack developer tools.</p><div class="hero-actions"><a class="button button-accent" href="#selected-work">Explore work →</a><a class="button button-outline" href="https://github.com/karanmertiya">GitHub ↗</a></div></div>${chip()}</section>
<div class="shell"><div class="focus-rail"><div><span>01 / DISCIPLINE</span><strong>AI & systems engineering</strong></div><div><span>02 / FOCUS</span><strong>Efficient inference · RTL</strong></div><div><span>03 / TOOLKIT</span><strong>Python · C++ · Verilog</strong></div></div>
<section class="work-section" id="selected-work"><div class="section-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> PORTFOLIO / 01</div><h2>Selected work</h2></div><a class="text-link" href="projects.html">All projects ↗</a></div><div class="project-grid">${selected.map(card).join('')}</div></section>
<section class="notes-callout"><div><div class="eyebrow"><span class="eyebrow-line"></span> FIELD NOTES</div><h2>Ideas behind the work</h2><p>Technical notes on quantization, RTL and document extraction.</p></div><a class="button button-outline" href="notes.html">Read notes →</a></section></div>`;
const files = {
    'index.html': page('Systems & AI Engineer', home),
    'projects.html': page('Project library', `<div class="shell page-shell">${heading('PORTFOLIO / WORK','Project library','Systems research, AI applications and developer tools.')}<div class="filter-row"><a class="filter-chip" href="timeline.html">Project timeline ↗</a></div><div class="project-grid">${projects.map(card).join('')}</div></div>`),
    'notes.html': page('Field notes', `<div class="shell page-shell">${heading('PORTFOLIO / NOTES','Field notes','Technical notes behind the work.')}<div class="notes-grid">${blogPosts.map((p,i)=>`<a class="note-card" href="note-${esc(p.slug)}.html"><div class="meta-label">NOTE / ${String(i+1).padStart(2,'0')}</div><div class="card-category"><span class="category-dot"></span>${esc(p.category)}</div><h2>${esc(p.title)}</h2><p>${esc(p.excerpt)}</p><span class="text-link">Read note ↗</span></a>`).join('')}</div></div>`),
    'about.html': page('About', `<div class="shell page-shell">${heading('PORTFOLIO / ABOUT','Karan Singh Mertiya','Independent AI engineer and systems researcher.')}<div class="about-grid"><section class="prose-panel"><h2>About me</h2><p>I’m an undergraduate exploring efficient LLM inference, quantization and hardware-aware machine learning. My work spans Python and C++ implementations, RTL prototypes and full-stack tools.</p></section><aside class="info-panel"><div class="meta-label">TOOLKIT</div><h2>Technologies</h2><div class="tag-list">${['Python','C++','CUDA','PyTorch','Verilog','TypeScript','React','Node.js'].map(t=>`<span>${t}</span>`).join('')}</div><a class="btn-secondary" href="timeline.html">Project timeline ↗</a></aside></div></div>`),
    'timeline.html': page('Timeline', `<div class="shell page-shell">${heading('PORTFOLIO / TIMELINE','Project timeline','Milestones across systems research and developer tools.')}<div class="timeline-list">${projects.map(p=>`<article class="timeline-item"><div class="meta-label">${esc(p.timeline.month)} ${esc(p.timeline.semester)}</div><div><h2>${esc(p.title)}</h2><p>${esc(p.description)}</p></div><a class="text-link" href="project-${esc(p.id)}.html">View ↗</a></article>`).join('')}</div></div>`),
};
for (const p of projects) files[`project-${p.id}.html`] = page(p.title, `<div class="shell page-shell"><a class="back-link" href="projects.html">← Project library</a><div class="detail-layout"><article><div class="eyebrow"><span class="eyebrow-line"></span> PROJECT / CASE STUDY</div><h1 class="detail-title">${esc(p.title)}<span class="accent">.</span></h1><p class="detail-lead">${esc(p.description)}</p><div class="detail-hero" style="margin-top:26px">${art(p)}</div><section class="detail-section"><h2>The problem</h2><p>${esc(p.problem)}</p></section><section class="detail-section"><h2>The approach</h2><p>${esc(p.solution)}</p></section>${p.architecture?`<section class="detail-section"><h2>Architecture</h2><p>${esc(p.architecture.description)}</p></section>`:''}</article><aside class="info-panel"><div class="meta-label">PROJECT DETAILS</div><h2>${esc(groups[p.group].title)}</h2><div class="tag-list">${p.techStack.map(t=>`<span>${esc(t)}</span>`).join('')}</div><a class="btn-primary" href="${esc(p.repoUrl)}">View repository ↗</a><button class="btn-secondary" onclick="window.print()">Print case study</button></aside></div></div>`);
for (const p of blogPosts) files[`note-${p.slug}.html`] = page(p.title, `<div class="shell page-shell"><a class="back-link" href="notes.html">← All notes</a>${heading('FIELD NOTES / '+p.category.toUpperCase(),p.title,p.excerpt)}<article class="prose-panel">${p.content}</article></div>`);
files['ASIC_Case_Study.html'] = files['project-indra-npu.html'];
files['enterprise_projects.html'] = files['projects.html'];
for (const [name, html] of Object.entries(files)) await writeFile(resolve(dir, name), html, 'utf8');
