import { mkdir, writeFile, readFile, copyFile, cp } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { Document, Page, Text, View, renderToFile } from '@react-pdf/renderer';
import { projects, groups } from '../data/projects.ts';
import { blogPosts } from '../data/blog.ts';

const target = process.argv[2];
if (!target) throw new Error('Pass the output directory as the first argument.');
const root = fileURLToPath(new URL('..', import.meta.url));
const dir = resolve(target);
await mkdir(resolve(dir, 'fonts'), { recursive: true });
const newsreader = resolve(root, 'node_modules/@fontsource-variable/newsreader');
const geist = resolve(root, 'node_modules/geist');
for (const [base, from, to] of [
    [newsreader, 'files/newsreader-latin-wght-normal.woff2', 'newsreader.woff2'],
    [newsreader, 'files/newsreader-latin-wght-italic.woff2', 'newsreader-italic.woff2'],
    [newsreader, 'LICENSE', 'NEWSREADER-LICENSE.txt'],
    [geist, 'dist/fonts/geist-sans/Geist-Variable.woff2', 'geist.woff2'],
    [geist, 'dist/fonts/geist-mono/GeistMono-Variable.woff2', 'geist-mono.woff2'],
    [geist, 'LICENSE.txt', 'GEIST-LICENSE.txt'],
]) await copyFile(resolve(base, from), resolve(dir, 'fonts', to));
await cp(resolve(root, 'public/notes'), resolve(dir, 'notes'), { recursive: true });
await copyFile(resolve(root, 'app/icon.svg'), resolve(dir, 'icon.svg'));
const css = (await readFile(resolve(root, 'app/globals.css'), 'utf8')).replace(/^@tailwind.*$/gm, '');
await writeFile(resolve(dir, 'styles.css'), `
@font-face{font-family:"Newsreader Variable";src:url('./fonts/newsreader.woff2') format('woff2');font-weight:200 800;font-style:normal;font-display:swap}
@font-face{font-family:"Newsreader Variable";src:url('./fonts/newsreader-italic.woff2') format('woff2');font-weight:200 800;font-style:italic;font-display:swap}
@font-face{font-family:Geist;src:url('./fonts/geist.woff2') format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:GeistMono;src:url('./fonts/geist-mono.woff2') format('woff2');font-weight:100 900;font-display:swap}
:root{--font-geist-sans:Geist;--font-geist-mono:GeistMono}
${css}
.static-menu{display:none}
.intro-index > a > span:last-child{margin-left:auto;color:var(--accent);font-size:15px}
@media(max-width:650px){.static-menu{display:block;position:relative}.static-menu summary{cursor:pointer;list-style:none;border:1px solid var(--rule);padding:8px 12px;border-radius:4px}.static-menu nav{position:absolute;right:0;top:43px;display:grid;gap:10px;min-width:145px;background:var(--paper);padding:14px;border:1px solid var(--rule)}}
`);
const esc = value => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const sections = ['Projects', 'Timeline', 'Notes', 'Profile'];
const nav = sections.map(s => '<a class="nav-link" href="index.html#' + s.toLowerCase() + '">' + s + '</a>').join('');
const header = '<header class="site-header"><div class="shell nav-inner"><a class="brand" href="index.html"><span class="brand-seal">KM</span><span>Karan Mertiya<small>Portfolio</small></span></a><nav class="site-nav" aria-label="Main navigation">' + nav + '</nav><details class="static-menu"><summary>Menu</summary><nav>' + nav + '</nav></details></div></header>';
const footer = '<footer class="site-footer"><div class="shell footer-inner"><a href="index.html">Karan Singh Mertiya</a><span>Engineering portfolio</span></div></footer>';
function page(title, body) {
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(title) + ' | Karan Singh Mertiya</title><link rel="icon" href="icon.svg"><link rel="stylesheet" href="styles.css"><script defer src="site.js"></script></head><body><a class="skip-link" href="#main-content">Skip to content</a>' + header + '<main id="main-content">' + body + '</main>' + footer + '</body></html>';
}
const heading = (n, title, desc = '') => '<header class="section-heading"><div class="section-label"><span>' + n + '</span><i></i> Portfolio</div><h2>' + title + '</h2>' + (desc ? '<p>' + desc + '</p>' : '') + '</header>';
const projectUrl = p => 'project-' + p.id + '.html';
const noteUrl = p => 'note-' + p.slug + '.html';
const projectRows = projects.map((p, i) => '<a class="project-row" href="' + projectUrl(p) + '"><span class="row-number">' + String(i + 1).padStart(2, '0') + '</span><div class="project-name"><span class="eyebrow">' + esc(groups[p.group].title) + '</span><h3>' + esc(p.title) + '</h3></div><div class="project-summary"><p>' + esc(p.description) + '</p><div class="tech-line">' + esc(p.techStack.join(' · ')) + '</div></div><span class="row-arrow">↗</span></a>').join('');
const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const dateKey = p => { const year = Number(p.timeline.semester.match(/\b\d{4}\b/)?.[0] || 0); return year ? year * 12 + Math.max(0, months.indexOf(p.timeline.month)) : 0; };
const timeline = [...projects].sort((a,b) => dateKey(b)-dateKey(a)).map(p => '<article class="timeline-row"><div class="timeline-date">' + esc(dateKey(p) ? (p.timeline.month + ' ' + p.timeline.semester.match(/\d{4}/)?.[0]).trim() : p.timeline.semester) + '</div><div><a href="' + projectUrl(p) + '"><h3>' + esc(p.title) + ' ↗</h3></a><p>' + esc(p.timeline.milestones.join(' · ')) + '</p></div></article>').join('');
const notes = blogPosts.map(p => '<article class="note-card"><a class="note-image-link" href="' + noteUrl(p) + '"><img src="' + esc(p.image.src.slice(1)) + '" alt="' + esc(p.image.alt) + '"></a><div class="note-meta"><span>' + esc(p.category) + '</span><span>' + esc(p.readTime) + '</span></div><h3><a href="' + noteUrl(p) + '">' + esc(p.title) + '</a></h3><p>' + esc(p.excerpt) + '</p><a class="text-link" href="' + noteUrl(p) + '">Read note ↗</a></article>').join('');
const profile = '<div class="profile-panel"><div><h3>Karan Singh Mertiya</h3><p>I’m an undergraduate and independent AI engineer exploring efficient LLM inference, hardware-aware machine learning and RTL design. I also build full-stack tools that bring these ideas into usable products.</p><div class="profile-links"><a href="mailto:karanmertiya92@gmail.com">Email ↗</a><a href="https://www.linkedin.com/in/karan-singh-mertiya/">LinkedIn ↗</a><a href="https://github.com/karanmertiya">GitHub ↗</a></div></div><div class="resume-box"><span class="eyebrow">Résumé</span><p>A downloadable overview of my engineering projects.</p><a class="button-primary" href="karan-mertiya-resume.pdf" download>Download résumé (PDF)</a></div></div>';
const intro = '<section class="shell introduction"><div class="intro-copy"><div class="eyebrow"><span class="short-rule"></span>Engineering portfolio</div><h1>Karan Singh Mertiya<span class="period">.</span></h1><p class="intro-role">Systems &amp; AI engineer</p><p class="intro-description">A collection of projects, milestones and notes on efficient computing and developer tools.</p><a class="text-link intro-link" href="#projects">Explore projects ↓</a></div><aside class="intro-index"><div class="eyebrow">In this portfolio</div>' + sections.map((s,i) => '<a href="#' + s.toLowerCase() + '"><span>0' + (i+1) + '</span>' + s + '<span>↗</span></a>').join('') + '</aside></section>';
const section = (id,n,title,desc,body) => '<section id="' + id + '" class="portfolio-section">' + heading(n,title,desc) + body + '</section>';
const body = intro + '<div class="shell">' +
    section('projects','01','Projects','Selected research and software projects.','<div class="project-list">' + projectRows + '</div>') +
    section('timeline','02','Timeline','Project milestones and the work behind them.','<div class="timeline-list">' + timeline + '</div>') +
    section('notes','03','Notes','Readable technical stories from the projects.','<div class="notes-grid">' + notes + '</div>') +
    section('profile','04','Profile','',profile) + '</div>';
const save = (name, content) => writeFile(resolve(dir, name), content, 'utf8');
await save('index.html', page('Engineering portfolio', body));
for (const p of projects) {
    const details = '<article class="shell inner-page"><a class="back-link" href="index.html#projects">← All projects</a><header class="article-heading"><div class="eyebrow">' + esc(groups[p.group].title) + '</div><h1>' + esc(p.title) + '</h1><p>' + esc(p.description) + '</p></header><div class="article-layout"><div class="prose"><h2>The problem</h2><p>' + esc(p.problem) + '</p><h2>The approach</h2><p>' + esc(p.solution) + '</p>' + (p.architecture ? '<h2>Architecture</h2><p>' + esc(p.architecture.description) + '</p>' : '') + '<h2>Milestones</h2><ul>' + p.timeline.milestones.map(m => '<li>' + esc(m) + '</li>').join('') + '</ul></div><aside class="article-aside"><span class="eyebrow">Project details</span><p>' + esc(p.techStack.join(' · ')) + '</p><a class="text-link" href="' + esc(p.repoUrl) + '">Repository ↗</a>' + (p.additionalRepos || []).map(r => '<a class="text-link" href="' + esc(r.url) + '">' + esc(r.label) + ' ↗</a>').join('') + '</aside></div></article>';
    await save(projectUrl(p), page(p.title, details));
}
for (const p of blogPosts) {
    const article = '<article class="shell inner-page"><a class="back-link" href="index.html#notes">← All notes</a><header class="article-heading"><div class="eyebrow">' + esc(p.category + ' · ' + p.readTime) + '</div><h1>' + esc(p.title) + '</h1><p>' + esc(p.excerpt) + '</p></header><figure class="article-image"><img src="' + esc(p.image.src.slice(1)) + '" alt="' + esc(p.image.alt) + '"><figcaption>Illustrative photograph · <a href="' + esc(p.image.source) + '">' + esc(p.image.credit) + '</a></figcaption></figure><div class="prose">' + p.content + '</div><a class="back-link" href="index.html#notes">← All notes</a></article>';
    await save(noteUrl(p), page(p.title, article));
}
for (const [name, title] of [['projects.html','Projects'],['timeline.html','Timeline'],['notes.html','Notes'],['about.html','Profile']])
    await save(name, page(title, '<div class="shell inner-page"><a class="back-link" href="index.html#' + title.toLowerCase() + '">← Portfolio</a>' + (title === 'Projects' ? '<div class="portfolio-section">' + heading('01',title) + '<div class="project-list">' + projectRows + '</div></div>' : title === 'Timeline' ? '<div class="portfolio-section">' + heading('02',title) + '<div class="timeline-list">' + timeline + '</div></div>' : title === 'Notes' ? '<div class="portfolio-section">' + heading('03',title) + '<div class="notes-grid">' + notes + '</div></div>' : '<div class="portfolio-section">' + heading('04',title) + profile + '</div>') + '</div>'));
const e = React.createElement;
const resume = e(Document, {title:'Karan Singh Mertiya — Project Résumé'}, e(Page, {size:'A4',style:{padding:40,fontSize:11,color:'#292722',lineHeight:1.4}},
    e(Text,{style:{fontSize:24,color:'#713d35',marginBottom:6}},'Karan Singh Mertiya'),
    e(Text,{},'AI engineering, systems research and developer tools'),
    e(Text,{},'karanmertiya92@gmail.com · github.com/karanmertiya'),
    ...projects.map(p => e(View,{key:p.id,style:{marginTop:14},wrap:false},
        e(Text,{style:{fontSize:14,color:'#713d35',marginBottom:4}},p.title),
        e(Text,{},p.resumeBullet),e(Text,{},p.techStack.join(' · ')),e(Text,{},p.repoUrl)))));
await renderToFile(resume, resolve(dir, 'karan-mertiya-resume.pdf'));
await save('ASIC_Case_Study.html', await readFile(resolve(dir, projectUrl(projects.find(p => p.id === 'indra-npu'))), 'utf8'));
await save('enterprise_projects.html', await readFile(resolve(dir, 'projects.html'), 'utf8'));
await save('site.js', `
const sections = ['projects','timeline','notes','profile'];
const file = location.pathname.split('/').pop() || 'index.html';
const home = file === 'index.html';
let active = file.startsWith('note') ? 'notes' : file === 'timeline.html' ? 'timeline' : file === 'about.html' ? 'profile' : 'projects';
function mark() {
  if (home) {
    active = 'projects';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 150) active = id;
    }
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) active = 'profile';
  }
  for (const link of document.querySelectorAll('.site-nav a')) {
    const selected = link.hash === '#' + active;
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
let pending = false;
addEventListener('scroll', () => {
  if (!pending) { pending = true; requestAnimationFrame(() => { pending = false; mark(); }); }
}, {passive:true});
for (const link of document.querySelectorAll('.static-menu a'))
  link.addEventListener('click', () => { link.closest('details').open = false; });
addEventListener('hashchange', mark);
mark();
`);
await save('.nojekyll', '');
console.log('Exported portfolio to ' + dir);
