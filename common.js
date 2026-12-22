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
  document.getElementById('hero-cv').href = SITE.hero.cvFile;
  document.getElementById('hero-linkedin').href = SITE.hero.linkedin;
  renderHeroPhotos();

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

/* Builds a stack of hero photos inside #hero-photo-frame and crossfades
   between them on a timer. Images that fail to load (not uploaded yet)
   quietly drop out of the rotation; if every one fails, the frame's
   existing placeholder is shown instead — same "nothing looks broken
   while filling it in" behaviour as the project galleries. */
function renderHeroPhotos() {
  const frame = document.getElementById('hero-photo-frame');
  if (!frame) return;
  const placeholder = frame.querySelector('.photo-placeholder');
  const sources = SITE.hero.photos || [];

  const slots = sources.map((src, i) => {
    const img = document.createElement('img');
    img.className = 'crossfade-img' + (i === 0 ? ' active' : '');
    img.alt = SITE.hero.name + ' — photo ' + (i + 1);
    frame.insertBefore(img, placeholder);
    return img;
  });

  let failed = 0;
  slots.forEach((img, i) => {
    img.onerror = () => {
      img.remove();
      slots[i] = null;
      failed++;
      if (failed === slots.length && placeholder) placeholder.style.display = 'flex';
    };
    img.src = sources[i];
  });

  if (slots.length <= 1) return;

  let current = 0;
  setInterval(() => {
    const live = slots.filter(Boolean);
    if (live.length < 2) return;
    let next = current;
    for (let step = 0; step < slots.length; step++) {
      next = (next + 1) % slots.length;
      if (slots[next]) break;
    }
    if (slots[current]) slots[current].classList.remove('active');
    slots[next].classList.add('active');
    current = next;
  }, 4000);
}

function renderAbout() {
  if (!document.getElementById('about-text')) return;
  const aboutImg = document.getElementById('about-photo');
  aboutImg.style.display = '';
  if (aboutImg.nextElementSibling) aboutImg.nextElementSibling.style.display = '';
  aboutImg.src = SITE.about.photo;
  document.getElementById('about-text').textContent = SITE.about.text;
  document.getElementById('about-more-title').textContent = SITE.about.moreTitle;
  document.getElementById('about-more-text').textContent = SITE.about.moreText;
}

/* Flat list of completed modules, rendered as small tags. */
function renderAboutLinks() {
  const set = (id, url) => { const a = document.getElementById(id); if (a) a.href = url; };
  set('links-cv', SITE.hero.cvFile);
  set('links-linkedin', SITE.hero.linkedin);
  set('links-github', SITE.hero.github);
}

function renderModules() {
  const wrap = document.getElementById('modules-chips');
  if (!wrap) return;
  MODULES.forEach(m => {
    wrap.appendChild(el(`<div class="chip">${m}</div>`));
  });
}

/* Projects grid — each card links to its own dedicated page. */
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  PROJECTS.forEach((p) => {
    const card = el(`
      <a href="project.html?id=${encodeURIComponent(p.id)}" class="card-sm proj-card">
        <div class="proj-thumb"><img src="${p.thumb}?v=${IMAGE_VERSION}" alt="${p.title}" onerror="this.parentElement.style.display='none'"></div>
        <div class="proj-tag mono">${p.tag}</div>
        <h4 style="font-size:16px;margin-top:6px;margin-bottom:8px">${p.title}</h4>
        <p style="margin:0;font-size:14px;line-height:1.55;color:var(--muted)">${p.summary}</p>
      </a>
    `);
    grid.appendChild(card);
  });
}

/* Individual project page — reads ?id=<slug> from the URL, looks the
   project up in PROJECTS, and renders header, image gallery, detail
   text, specs, and (if the file exists) an embedded scrollable PDF of
   the project's report. */
function renderProjectPage() {
  const root = document.getElementById('project-root');
  if (!root) return;

  const id = new URLSearchParams(window.location.search).get('id');
  const p = PROJECTS.find(proj => proj.id === id);

  if (!p) {
    root.innerHTML = `
      <p class="mono" style="color:var(--muted)">Project not found.</p>
      <a href="projects.html" class="back-link">All projects</a>
    `;
    return;
  }

  document.title = p.title + ' — James O\'Brien';

  document.getElementById('proj-tag').textContent = p.tag;
  document.getElementById('proj-title').textContent = p.title;
  document.getElementById('proj-role').textContent = p.role;
  document.getElementById('proj-detail').textContent = p.detail;

  const gallery = document.getElementById('proj-gallery');
  const count = p.galleryCount || 0;
  if (p.galleryWidth) gallery.style.maxWidth = p.galleryWidth + 'px';
  if (p.video) {
    gallery.appendChild(el(`
      <div class="gallery-shot tall double video">
        <video src="${p.video}" poster="${p.videoPoster || ''}" aria-label="${p.title} video"
               autoplay muted loop playsinline controls preload="metadata"></video>
      </div>
    `));
  }
  for (let n = 1; n <= count; n++) {
    const path = `images/projects/${p.id}/${n}.jpg`;
    gallery.appendChild(el(`
      <div class="gallery-shot${n <= (p.wideCount || 0) ? ' wide' : ''}${(p.tallShots || []).includes(n) ? ' tall' : ''}${(p.doubleShots || []).includes(n) ? ' tall double' : ''}${(p.fullShots || []).includes(n) ? ' tall full' : ''}">
        <img src="${path}?v=${IMAGE_VERSION}" alt="${p.title} photo ${n}"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
        <div class="photo-placeholder">Photo ${n} —<br>${path}</div>
      </div>
    `));
  }

  const specsWrap = document.getElementById('proj-specs');
  p.specs.forEach(([k, v]) => {
    specsWrap.appendChild(el(`<div class="k">${k}</div>`));
    specsWrap.appendChild(el(`<div>${v}</div>`));
  });

  renderProjectReport(p);
}

/* Checks whether the report PDF exists (same-origin HEAD request — no
   CORS issue on GitHub Pages) and embeds a scrollable in-browser
   viewer if so, otherwise shows a placeholder naming the expected path. */
async function renderProjectReport(p) {
  const wrap = document.getElementById('proj-report');
  if (!wrap) return;
  if (!p.report) {
    wrap.closest('.report-section').remove();
    return;
  }

  let exists = false;
  try {
    const res = await fetch(p.report, { method: 'HEAD', cache: 'no-store' });
    exists = res.ok;
  } catch (e) {
    exists = false;
  }

  if (exists) {
    wrap.innerHTML = `
      <iframe class="report-frame" src="${p.report}#view=FitH" title="${p.title} report"></iframe>
      <a class="report-download mono" href="${p.report}" target="_blank" rel="noopener">Open full report ↗</a>
    `;
  } else {
    wrap.innerHTML = `
      <div class="report-placeholder mono">REPORT NOT YET ADDED — ${p.report}</div>
    `;
  }
}
