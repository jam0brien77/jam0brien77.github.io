/* Shared rendering logic used across pages. Safe to include everywhere —
   each function only touches elements that exist on the current page. */

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function renderFooterEmail() {
  const footerEmail = document.getElementById('footer-email');
  if (!footerEmail) return;
  footerEmail.href = 'mailto:' + SITE.hero.email;
  footerEmail.textContent = SITE.hero.email;
}

function renderHero() {
  if (!document.getElementById('hero-name')) return;
  document.getElementById('hero-tagline').textContent = SITE.hero.tagline;
  document.getElementById('hero-name').textContent = SITE.hero.name;
  document.getElementById('hero-intro').textContent = SITE.hero.intro;
  document.getElementById('hero-photo').src = SITE.hero.photo;
  document.getElementById('hero-cv').href = SITE.hero.cvFile;
  document.getElementById('hero-linkedin').href = SITE.hero.linkedin;

  const statsWrap = document.getElementById('hero-stats');
  SITE.hero.stats.forEach(s => {
    statsWrap.appendChild(el(`
      <div class="stat">
        <div class="stat-num">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `));
  });
}

function renderAbout() {
  if (!document.getElementById('about-text')) return;
  document.getElementById('about-photo').src = SITE.about.photo;
  document.getElementById('about-text').textContent = SITE.about.text;
}

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  PROJECTS.forEach((p, i) => {
    const card = el(`
      <div class="card-sm proj-card" data-index="${i}">
        <div class="proj-thumb"><img src="${p.thumb}" alt="${p.title}" onerror="this.parentElement.style.display='none'"></div>
        <div class="proj-tag mono">${p.tag}</div>
        <h4 style="font-size:16px;margin-top:6px;margin-bottom:8px">${p.title}</h4>
        <p style="margin:0;font-size:14px;line-height:1.55;color:var(--muted)">${p.summary}</p>
      </div>
    `);
    card.addEventListener('click', () => openModal(i));
    grid.appendChild(card);
  });

  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'modal-overlay') closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

function openModal(i) {
  const p = PROJECTS[i];
  document.getElementById('modal-tag').textContent = p.tag;
  document.getElementById('modal-title').textContent = p.title;
  document.getElementById('modal-role').textContent = p.role;
  document.getElementById('modal-detail').textContent = p.detail;
  const thumb = document.getElementById('modal-thumb');
  const thumbWrap = document.getElementById('modal-thumb-wrap');
  thumbWrap.style.display = '';
  thumb.src = p.thumb;

  const specsWrap = document.getElementById('modal-specs');
  specsWrap.innerHTML = '';
  p.specs.forEach(([k, v]) => {
    specsWrap.appendChild(el(`<div class="k">${k}</div>`));
    specsWrap.appendChild(el(`<div>${v}</div>`));
  });

  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  if (overlay) overlay.classList.remove('open');
}
