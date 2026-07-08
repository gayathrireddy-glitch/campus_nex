/* ==========================================================================
   Shared UI behaviour: theme toggle, app-shell layout injection (sidebar +
   topbar), toasts, scroll reveals, animated counters.
   ========================================================================== */

const THEME_KEY = 'cnai_theme_v1';

function initTheme(){
  const saved = localStorage.getItem(THEME_KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  syncThemeSwitches();
}
function toggleTheme(){
  const html = document.documentElement;
  const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem(THEME_KEY, next);
  syncThemeSwitches();
}
function syncThemeSwitches(){
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.querySelectorAll('#settings-theme-switch').forEach(sw => sw.classList.toggle('on', isDark));
}

/* ---------------- Toasts ---------------- */
function showToast(message, type){
  let wrap = document.querySelector('.toast-wrap');
  if(!wrap){
    wrap = document.createElement('div');
    wrap.className = 'toast-wrap';
    document.body.appendChild(wrap);
  }
  const el = document.createElement('div');
  el.className = 'toast glass ' + (type === 'error' ? '' : '');
  el.style.borderLeft = '3px solid ' + (type === 'error' ? 'var(--danger)' : 'var(--cyan)');
  el.textContent = message;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transform = 'translateX(20px)'; setTimeout(()=>el.remove(), 300); }, 3200);
}

/* ---------------- App shell layout (sidebar + topbar) ---------------- */
const NAV_ITEMS = [
  { id:'dashboard', label:'Dashboard', icon:'dashboard', href:'dashboard.html', section:'Workspace' },
  { id:'ai-workspace', label:'AI Workspace', icon:'bolt', href:'workspace.html', section:'Workspace' },
  { id:'projects', label:'Projects', icon:'projects', href:'projects.html', section:'Workspace' },
  { id:'communities', label:'Communities', icon:'team', href:'communities.html', section:'Workspace' },
  { id:'research', label:'Research Hub', icon:'research', href:'research.html', section:'Workspace' },
  { id:'profile', label:'Profile', icon:'profile', href:'profile.html', section:'Account' },
  { id:'settings', label:'Settings', icon:'settings', href:'settings.html', section:'Account' },
  { id:'admin', label:'Admin', icon:'admin', href:'admin.html', section:'Account' },
];

function renderSidebar(active){
  let html = `<div class="logo"><div class="logo-mark"></div>Nexus <span class="gradient-text">AI</span></div>`;
  let lastSection = null;
  NAV_ITEMS.forEach(item => {
    if(item.section !== lastSection){
      html += `<div class="side-section-label">${item.section}</div>`;
      lastSection = item.section;
    }
    html += `<a class="side-link ${item.id === active ? 'active' : ''}" href="${item.href}">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS[item.icon]}</svg>${item.label}
    </a>`;
  });
  html += `<div class="sidebar-footer">
    <a class="side-link" href="#" id="logout-link">
      <svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS.logout}</svg>Log out
    </a>
  </div>`;
  return html;
}

function renderTopbar(){
  const user = getCurrentUser();
  const initials = user ? user.initials : '?';
  return `
    <div style="display:flex; align-items:center; gap:14px;">
      <button class="icon-btn mobile-menu-btn" id="mobile-menu-btn" aria-label="Menu">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS.menu}</svg>
      </button>
      <div class="search-box glass-strong">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS.search}</svg>
        <input placeholder="Search notes, projects, people..." />
      </div>
    </div>
    <div class="topbar-right">
      <button class="theme-toggle" onclick="toggleTheme()" aria-label="Toggle theme"></button>
      <button class="icon-btn" aria-label="Notifications"><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS.bell}</svg><span class="badge"></span></button>
      <div class="avatar" title="${user ? user.name : ''}">${initials}</div>
    </div>
  `;
}

function mountLayout(active){
  const sidebarMount = document.getElementById('sidebar-mount');
  const topbarMount = document.getElementById('topbar-mount');
  if(sidebarMount) sidebarMount.innerHTML = renderSidebar(active);
  if(topbarMount) topbarMount.innerHTML = renderTopbar();

  const menuBtn = document.getElementById('mobile-menu-btn');
  if(menuBtn) menuBtn.addEventListener('click', () => sidebarMount.classList.toggle('open'));

  const logoutLink = document.getElementById('logout-link');
  if(logoutLink) logoutLink.addEventListener('click', (e) => { e.preventDefault(); logoutUser(); });
}

/* ---------------- Scroll reveal + counters (landing page) ---------------- */
function initRevealAndCounters(){
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('in'); });
  }, {threshold:0.15});
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        const el = e.target;
        const target = parseInt(el.dataset.target, 10);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const tick = () => {
          cur += step;
          if(cur >= target){ el.textContent = target.toLocaleString(); return; }
          el.textContent = cur.toLocaleString();
          requestAnimationFrame(tick);
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, {threshold:0.5});
  document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));
}

/* ---------------- Generic renderers reused across marketing pages ---------------- */
function renderFeatureGrid(targetId){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = FEATURES.map(f => `
    <div class="feature-card glass reveal">
      <span class="tag">${f.tag}</span>
      <div class="feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS[f.icon]}</svg></div>
      <h4>${f.title}</h4><p>${f.desc}</p>
    </div>`).join('');
}
function renderCollabGrid(targetId){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = COLLAB.map(c => `
    <div class="collab-card glass reveal">
      <div class="ico"><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS[c.icon]}</svg></div>
      <h4>${c.title}</h4><p>${c.desc}</p><span class="stat">${c.stat}</span>
    </div>`).join('');
}
function renderInnovationGrid(targetId){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = INNOVATION.map(i => `<div class="innovation-card glass reveal"><span class="num">${i.n}</span><h4>${i.title}</h4><p>${i.desc}</p></div>`).join('');
}
function renderPricingGrid(targetId){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = PRICING.map(p => `
    <div class="price-card glass reveal ${p.featured ? 'featured' : ''}">
      ${p.featured ? '<span class="price-badge">Most Popular</span>' : ''}
      <h3>${p.name}</h3>
      <div class="price-amount">${p.price}<span>${p.period}</span></div>
      <ul class="price-list">${p.items.map(i => `<li><svg viewBox="0 0 24 24" fill="none" stroke-width="2">${ICONS.check}</svg>${i}</li>`).join('')}</ul>
      <a class="btn ${p.featured ? 'btn-primary' : 'btn-ghost'} btn-block" href="signup.html">Choose ${p.name}</a>
    </div>`).join('');
}
function renderFaqList(targetId){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = FAQS.map(f => `
    <div class="faq-item">
      <div class="faq-q">${f.q}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg></div>
      <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
    </div>`).join('');
  el.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('.faq-q').addEventListener('click', () => item.classList.toggle('open'));
  });
}
function renderTestimonials(targetId, key){
  const el = document.getElementById(targetId);
  if(!el) return;
  el.innerHTML = TESTIMONIALS[key].map(t => `
    <div class="testimonial-card glass reveal in">
      <p>"${t.text}"</p>
      <div class="t-person"><div class="t-avatar">${t.name.split(' ').map(n=>n[0]).join('')}</div><div><b>${t.name}</b><span>${t.role}</span></div></div>
    </div>`).join('');
}
function wireTestimonialTabs(tabSelector, targetId){
  document.querySelectorAll(tabSelector).forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll(tabSelector).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderTestimonials(targetId, btn.dataset.t);
    });
  });
}
