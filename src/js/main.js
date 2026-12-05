/* 郭晓磊 · 专业档案 —— 渲染与交互
   唯一数据源：src/data/content.json。页面不写死任何文案。 */
import DATA from '../data/content.json';

const $ = (id) => document.getElementById(id);
const t = (obj) => (obj && typeof obj === 'object' && 'zh' in obj) ? (obj[lang] || obj.zh || '') : (obj || '');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let lang = 'zh';
let activeFilter = 'all';
let revealObserver = null;

/* ---------- 语言 ---------- */
function initLang() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const stored = localStorage.getItem('resume-lang');
  lang = (fromUrl === 'en' || fromUrl === 'zh') ? fromUrl : (stored === 'en' ? 'en' : 'zh');
}
function applyLang() {
  localStorage.setItem('resume-lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = `${t(DATA.meta.name)} · ${t(DATA.meta.title)}`;
  document.querySelector('meta[name="description"]').setAttribute('content', t(DATA.meta.description));
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.set('lang', 'en'); else url.searchParams.delete('lang');
  history.replaceState(null, '', url);
  document.querySelectorAll('.lang-switch button').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.lang === lang);
  });
  document.querySelectorAll('.lang-switch button').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
  let alt = document.getElementById('hreflang-en');
  if (!alt) {
    alt = document.createElement('link');
    alt.id = 'hreflang-en'; alt.rel = 'alternate'; alt.hreflang = 'en';
    document.head.appendChild(alt);
  }
  alt.href = `${location.origin}${location.pathname}?lang=en`;
}

/* ---------- 渲染 ---------- */
function renderChrome() {
  $('brandName').textContent = t(DATA.meta.name);
  $('brandSub').textContent = t(DATA.meta.tagline);
  $('siteNav').innerHTML = DATA.nav.map((n) =>
    `<a href="#${n.id}" data-nav="${n.id}">${esc(t(n.label))}</a>`).join('');

  $('heroEyebrow').textContent = t(DATA.i18n.heroEyebrow);
  $('heroTitle').textContent = t(DATA.meta.name);
  $('heroRole').textContent = t(DATA.meta.title);
  $('heroLead').textContent = t(DATA.hero.lead);
  $('heroCurrentLabel').textContent = t(DATA.i18n.heroCurrent);
  $('heroCurrentText').textContent = t(DATA.hero.current);
  $('heroCtaPrimary').textContent = t(DATA.i18n.heroCtaPrimary);
  $('heroCtaSecondary').textContent = t(DATA.i18n.heroCtaSecondary);
  $('scrollHint').textContent = t(DATA.i18n.scrollHint);
  $('heroPortrait').alt = t(DATA.i18n.heroPortraitAlt);
  $('heroVisualCaption').textContent = t(DATA.i18n.heroVisualCaption);

  $('heroStats').innerHTML = DATA.stats.map((s) => `
    <div class="stat reveal">
      <div class="stat-value">${esc(s.value)}<span class="suffix">${esc(s.suffix)}</span></div>
      <span class="stat-label">${esc(t(s.label))}</span>
    </div>`).join('');

  $('footerName').textContent = t(DATA.meta.name);
  $('footerName2').textContent = t(DATA.meta.name);
  $('footerRights').textContent = t(DATA.i18n.footerRights);
  $('footerYear').textContent = new Date().getFullYear();
}

function renderAbout() {
  $('aboutKicker').textContent = t(DATA.i18n.aboutKicker);
  $('aboutTitle').textContent = t(DATA.i18n.aboutLabel);
  $('aboutProse').innerHTML = DATA.about.paragraphs.map((p) => `<p class="reveal">${esc(t(p))}</p>`).join('');
  $('aboutFocusLabel').textContent = t(DATA.i18n.focusLabel);
  $('aboutFocus').innerHTML = DATA.about.focus.map((f) => `<li class="reveal">${esc(t(f))}</li>`).join('');
}

function renderTimeline() {
  $('timelineKicker').textContent = t(DATA.i18n.timelineKicker);
  $('timelineTitle').textContent = t(DATA.i18n.timelineLabel);
  $('educationLabel').textContent = t(DATA.i18n.educationLabel);
  $('careerLabel').textContent = t(DATA.i18n.careerLabel);

  $('educationList').innerHTML = DATA.education.map((e) => `
    <li class="tl-item reveal">
      <span class="tl-period">${esc(e.period)}</span>
      <span class="tl-role">${esc(t(e.degree))}</span>
      <span class="tl-org">${esc(t(e.org))}</span>
    </li>`).join('');

  $('careerList').innerHTML = DATA.career.map((c) => `
    <li class="tl-item reveal ${c.current ? 'is-current' : ''}">
      <span class="tl-period">${esc(c.period)}</span>
      <span class="tl-role">${esc(t(c.role))}${c.current ? `<span class="tl-current-tag">${esc(t(DATA.i18n.currentTag))}</span>` : ''}</span>
      <span class="tl-org">${esc(t(c.org))}</span>
      <span class="tl-note">${esc(t(c.note))}</span>
    </li>`).join('');
}

function renderFilters() {
  const cats = [{ id: 'all', label: DATA.i18n.filterAll }, ...DATA.portfolio.categories];
  $('filterBar').innerHTML = cats.map((c) => `
    <button type="button" class="filter-pill ${activeFilter === c.id ? 'is-active' : ''}" data-filter="${c.id}" aria-pressed="${activeFilter === c.id}">
      ${esc(t(c.label))}
    </button>`).join('');
}

function renderWorks() {
  $('portfolioKicker').textContent = t(DATA.i18n.portfolioKicker);
  $('portfolioTitle').textContent = t(DATA.i18n.portfolioLabel);
  const catMap = Object.fromEntries(DATA.portfolio.categories.map((c) => [c.id, c.label]));
  const items = DATA.portfolio.items.filter((i) => activeFilter === 'all' || i.cat === activeFilter);
  $('workGrid').innerHTML = items.map((i) => `
    <article class="work-card reveal ${i.highlight ? 'is-highlight' : ''}">
      <span class="work-cat">${esc(t(catMap[i.cat]))}</span>
      <span class="work-tag">${esc(t(i.tag))}</span>
      <h3 class="work-title">${esc(t(i.title))}</h3>
      <p class="work-sub">${esc(t(i.subtitle))}</p>
      ${i.meta ? `<p class="work-meta">${esc(t(i.meta))}</p>` : ''}
    </article>`).join('');
  observeReveals();
}

function renderAI() {
  $('aiKicker').textContent = t(DATA.i18n.aiKicker);
  $('aiTitle').textContent = t(DATA.i18n.aiLabel);
  $('aiLead').textContent = t(DATA.ai.lead);
  $('aiPublicLabel').textContent = t(DATA.i18n.aiPublicLabel);
  $('aiResearchLabel').textContent = t(DATA.i18n.aiResearchLabel);

  $('aiOutputs').innerHTML = DATA.ai.outputs.map((p, idx) => `
    <li class="reveal">
      <span class="ai-num">${String(idx + 1).padStart(2, '0')}</span>
      <div><span class="ai-title">${esc(t(p.title))}</span><span class="ai-note">${esc(t(p.note))}</span></div>
    </li>`).join('');

  $('aiResearch').innerHTML = DATA.ai.research.map((r) => `
    <li class="rs-item reveal">
      <span class="rs-name">${esc(r.name)}</span>
      <span class="rs-desc">${esc(t(r.desc))}</span>
    </li>`).join('');
  syncAIRows();
}

/* AI 两列逐行等高：项目介绍加长后，静态 min-height 无法保证两列分隔线对齐，
   按行取左右两侧自然高度的最大值；语言切换、字体就绪与窗口缩放时重算。 */
function syncAIRows() {
  const left = Array.from($('aiOutputs').children);
  const right = Array.from($('aiResearch').children);
  [...left, ...right].forEach((li) => { li.style.minHeight = ''; });
  if (window.matchMedia('(max-width: 1000px)').matches) return; // 单列布局无需同步
  for (let i = 0; i < Math.min(left.length, right.length); i++) {
    const h = Math.max(left[i].offsetHeight, right[i].offsetHeight);
    left[i].style.minHeight = right[i].style.minHeight = `${h}px`;
  }
}

function renderCredentials() {
  $('credentialsKicker').textContent = t(DATA.i18n.credentialsKicker);
  $('credentialsTitle').textContent = t(DATA.i18n.credentialsLabel);
  $('credGrid').innerHTML = DATA.credentials.map((c, idx) => `
    <div class="cred-item reveal">
      <span class="cred-num">${String(idx + 1).padStart(2, '0')}</span>
      <div class="cred-body">
        <div class="cred-head">
          <span class="cred-title">${esc(t(c.title))}</span>
          ${c.kind ? `<span class="cred-kind">${esc(t(c.kind))}</span>` : ''}
        </div>
        <span class="cred-meta">${esc(t(c.meta))}</span>
      </div>
    </div>`).join('');
}

function renderContact() {
  $('contactKicker').textContent = t(DATA.i18n.contactKicker);
  $('contactTitle').textContent = t(DATA.i18n.contactLabel);
  $('contactNote').textContent = t(DATA.i18n.contactNote);
  const mail = $('contactEmail');
  mail.textContent = DATA.meta.email;
  mail.href = `mailto:${DATA.meta.email}`;
  const gh = $('contactGithub');
  gh.textContent = `${t(DATA.i18n.githubLabel)} · ${DATA.meta.github.replace(/^https?:\/\//, '')}`;
  gh.href = DATA.meta.github;
}

function renderAll() {
  renderChrome();
  renderAbout();
  renderTimeline();
  renderFilters();
  renderWorks();
  renderAI();
  renderCredentials();
  renderContact();
  observeReveals();
}

/* ---------- 滚动入场 ---------- */
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  const els = document.querySelectorAll('.reveal:not(.is-in)');
  if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-in'); revealObserver.unobserve(entry.target); }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  els.forEach((e) => revealObserver.observe(e));
}

/* ---------- 交互 ---------- */
function bindEvents() {
  document.querySelectorAll('.lang-switch button').forEach((b) => {
    b.addEventListener('click', () => { lang = b.dataset.lang; applyLang(); renderAll(); });
  });

  $('filterBar').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    renderFilters();
    renderWorks();
  });

  $('siteNav').addEventListener('click', (e) => {
    if (e.target.closest('a')) { $('siteNav').classList.remove('is-open'); $('menuToggle').classList.remove('is-open'); $('menuToggle').setAttribute('aria-expanded', 'false'); }
  });

  $('menuToggle').addEventListener('click', () => {
    const open = $('siteNav').classList.toggle('is-open');
    $('menuToggle').classList.toggle('is-open', open);
    $('menuToggle').setAttribute('aria-expanded', String(open));
  });

  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    $('scrollProgress').style.width = `${h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  let syncTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncAIRows, 120);
  }, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncAIRows);

  if ('IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll('[data-nav]').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === entry.target.id));
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    ['about', 'timeline', 'portfolio', 'ai', 'credentials', 'contact'].forEach((id) => {
      const el = $(id); if (el) navObserver.observe(el);
    });
  }
}

initLang();
applyLang();
renderAll();
bindEvents();
