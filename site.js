/* Accliv Group: shared behaviour for every page.
   ---------------------------------------------------------------
   TRACKING SLOT. HubSpot is set (Dec 2026); Meta stays empty until launch. When they are set,
   visitors see a consent prompt first, and the scripts load only
   after they choose "Accept".
     HUBSPOT_ID:   the number from HubSpot > Settings > Tracking code
     META_PIXEL_ID: the ID from Meta Events Manager
   --------------------------------------------------------------- */
const ACCLIV = { HUBSPOT_ID: '344016084', HUBSPOT_HOST: 'js-na3.hs-scripts.com', META_PIXEL_ID: '' };

{
const $ = id => document.getElementById(id);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(pointer: fine)').matches;

const yr = $('yr');
if (yr) yr.textContent = new Date().getFullYear();

/* header + mobile menu */
const hd = document.querySelector('header');
const menu = $('menu');
if (menu) menu.addEventListener('click', () => {
  const open = hd.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? '×' : '☰';
});

/* dropdown menus: click or tap, hover on desktop (CSS), keyboard and Esc */
const dds = [...document.querySelectorAll('.nv .dd')];
const closeAll = except => dds.forEach(d => { if (d !== except) { d.classList.remove('open'); d.querySelector('button').setAttribute('aria-expanded', 'false'); } });
dds.forEach(d => {
  const b = d.querySelector('button');
  b.addEventListener('click', e => { e.stopPropagation(); const o = !d.classList.contains('open'); closeAll(d); d.classList.toggle('open', o); b.setAttribute('aria-expanded', o); });
  d.addEventListener('keydown', e => {
    if (e.key === 'Escape') { d.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.focus(); }
    if (e.key === 'ArrowDown' && document.activeElement === b) { e.preventDefault(); d.classList.add('open'); b.setAttribute('aria-expanded', 'true'); const f = d.querySelector('.ddp a'); if (f) f.focus(); }
  });
  d.addEventListener('focusout', e => { if (!d.contains(e.relatedTarget)) { d.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); } });
});
document.addEventListener('click', e => { if (!e.target.closest('.nv')) closeAll(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && hd.classList.contains('open')) { hd.classList.remove('open'); menu.setAttribute('aria-expanded', false); menu.textContent = '☰'; menu.focus(); } });

/* scroll-linked: solid header, ascent line, parallax layers, step path */
const bar = document.querySelector('.ascent i');
const layers = [...document.querySelectorAll('[data-depth]')];
const stepsBox = document.querySelector('.steps');
const stepFill = stepsBox && stepsBox.querySelector('.fill');
let mx = 0, my = 0, ticking = false;
const frame = () => {
  ticking = false;
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  hd.classList.toggle('solid', y > 40);
  if (bar) bar.style.transform = 'scaleY(' + (h > 0 ? y / h : 0) + ')';
  if (!still && innerWidth > 760) for (const el of layers) {
    const d = +el.dataset.depth;
    el.style.transform = 'translate3d(' + (mx * d * 18) + 'px,' + (y * d * .35 + my * d * 10) + 'px,0)';
  }
  if (stepFill) {
    const r = stepsBox.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .6 - r.top) / r.height));
    stepFill.style.height = (p * 100) + '%';
  }
};
const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
addEventListener('scroll', ask, { passive: true });
addEventListener('resize', ask);
if (fine && !still) addEventListener('pointermove', e => {
  mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; ask();
}, { passive: true });
frame();

/* reveal on scroll, with count-up numbers */
const count = el => {
  const to = +el.dataset.to, pre = el.dataset.pre || '', t0 = performance.now();
  if (still) { el.textContent = pre + to.toLocaleString('en-CA'); return; }
  const step = t => {
    const k = Math.min(1, (t - t0) / 1400), e = 1 - Math.pow(1 - k, 3);
    el.textContent = pre + Math.round(to * e).toLocaleString('en-CA');
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-to]').forEach(count);
  if (e.target.dataset.to) count(e.target);
  io.unobserve(e.target);
}), { threshold: 0, rootMargin: '0px 0px -6% 0px' });
document.querySelectorAll('.reveal,.spark,.step,.tiers').forEach(el => io.observe(el));
/* safety net: never leave content hidden (tall blocks, fast scrolls, print, old browsers) */
const showAll = () => document.querySelectorAll('.reveal:not(.in),.spark:not(.in),.step:not(.in),.tiers:not(.in)').forEach(el => {
  if (el.getBoundingClientRect().top < innerHeight * 1.2) { el.classList.add('in'); el.querySelectorAll('[data-to]').forEach(count); io.unobserve(el); }
});
if (location.hash) showAll();
addEventListener('scroll', () => requestAnimationFrame(showAll), { passive: true });
setTimeout(showAll, 1200);

/* cards: soft light follows the pointer, slight tilt */
if (fine && !still) document.querySelectorAll('.card').forEach(c => {
  c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
    c.style.setProperty('--rx', (.5 - y) * 4 + 'deg'); c.style.setProperty('--ry', (x - .5) * 5 + 'deg');
  });
  c.addEventListener('pointerleave', () => { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); });
});

/* horizontal scroller arrows */
document.querySelectorAll('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
  const s = $(btn.dataset.scroll);
  s.scrollBy({ left: (btn.dataset.dir === 'next' ? 1 : -1) * Math.min(340, s.clientWidth * .9), behavior: still ? 'auto' : 'smooth' });
}));
document.querySelectorAll('.scroller').forEach(s => s.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') s.scrollBy({ left: 320 });
  if (e.key === 'ArrowLeft') s.scrollBy({ left: -320 });
}));

/* consent, then tracking (only when IDs are set) */
const load = () => {
  if (ACCLIV.HUBSPOT_ID) {
    const s = document.createElement('script');
    s.id = 'hs-script-loader'; s.async = s.defer = true;
    s.src = 'https://' + (ACCLIV.HUBSPOT_HOST || 'js.hs-scripts.com') + '/' + encodeURIComponent(ACCLIV.HUBSPOT_ID) + '.js';
    document.head.appendChild(s);
  }
  if (ACCLIV.META_PIXEL_ID) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', ACCLIV.META_PIXEL_ID); fbq('track', 'PageView');
  }
};
if (ACCLIV.HUBSPOT_ID || ACCLIV.META_PIXEL_ID) {
  let choice = null;
  try { choice = localStorage.getItem('accliv-consent'); } catch (e) {}
  if (choice === 'yes') load();
  else if (choice !== 'no') {
    const root = document.querySelector('script[src*="site.js"]').getAttribute('src').replace(/site\.js.*$/, '');
    const box = document.createElement('div');
    box.className = 'consent';
    box.innerHTML = '<p>With your OK, this site uses HubSpot cookies to see which pages people visit. Nothing loads unless you accept. See the <a href="' + root + 'privacy.html">privacy policy</a>.</p><div class="row2"><button class="btn plain" data-c="yes">Accept</button><button class="btn plain ghostd" data-c="no">No thanks</button></div>';
    document.body.appendChild(box);
    box.addEventListener('click', e => {
      const c = e.target.dataset.c; if (!c) return;
      try { localStorage.setItem('accliv-consent', c); } catch (err) {}
      box.remove(); if (c === 'yes') load();
    });
  }
}
}

/* Print results: date the page, open hidden assumptions, finish bar widths */
window.addEventListener('beforeprint', () => {
  const d = new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' });
  document.querySelectorAll('.pdate').forEach(e => { e.textContent = 'Prepared ' + d; });
  document.querySelectorAll('.tool details').forEach(e => { e.open = true; });
  document.querySelectorAll('[data-w]').forEach(e => { e.style.width = e.dataset.w + '%'; });
});
