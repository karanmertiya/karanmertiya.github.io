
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
