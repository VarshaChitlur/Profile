/* Builds the page from window.PROFILE (content.js). You shouldn't need to edit this file. */
(() => {
  const P = window.PROFILE;
  const main = document.getElementById('top');
  if (!P) {
    main.innerHTML = '<section class="section"><h2>content.js could not be read.</h2><p>Check content.js for a missing comma, quote or bracket.</p></section>';
    return;
  }

  // Escape HTML, then allow **bold** and *italic*.
  const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
  const list = a => Array.isArray(a) ? a.filter(Boolean) : [];
  const url = u => /^(https?:|mailto:)/i.test(u || '') ? esc(u) : '';

  const sections = [];
  let n = 0;
  const head = (id, title) => `<div class="section-head"><span class="section-num">${String(++n).padStart(2, '0')}</span><h2 class="split">${esc(title)}</h2></div>`;
  const add = (id, label, title, body) => { sections.push({ id, label }); return `<section id="${id}" class="section">${head(id, title)}${body}</section>`; };

  const icons = {
    linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="M3 5h18v14H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" d="m3 6 9 7 9-7"/></svg>',
  };

  let html = '';

  /* Hero */
  const badges = list(P.badges).slice(0, 3);
  html += `
  <section class="hero">
    <div class="hero-text">
      <p class="eyebrow hero-anim">Hello, I'm</p>
      <h1 class="hero-name" aria-label="${esc(P.firstName)} ${esc(P.lastName)}">
        <span class="line"><span class="word">${esc(P.firstName)}</span></span>
        <span class="line"><span class="word gradient">${esc(P.lastName)}</span></span>
      </h1>
      <p class="hero-role hero-anim"><span id="typed" aria-live="polite">${esc(list(P.roles)[0] || '')}</span>${list(P.roles).length > 1 ? '<span class="caret" aria-hidden="true"></span>' : ''}${P.currentOrganisation ? `<span class="hero-org"> @ ${esc(P.currentOrganisation)}</span>` : ''}</p>
      <p class="hero-sub hero-anim">${fmt(P.intro)}</p>
      ${P.location ? `<p class="hero-loc hero-anim">📍 ${esc(P.location)}</p>` : ''}
      <div class="hero-cta hero-anim">
        <a href="#experience" class="btn btn-primary btn-shiny magnetic">See my work</a>
        ${url(P.linkedin) ? `<a href="${url(P.linkedin)}" target="_blank" rel="noopener" class="btn btn-ghost magnetic">LinkedIn ↗</a>` : ''}
      </div>
    </div>
    <div class="hero-photo hero-anim-photo">
      <div class="photo-ring"></div>
      <img src="${esc(P.photo)}" alt="Portrait of ${esc(P.firstName)} ${esc(P.lastName)}" width="800" height="800">
      ${badges.map((b, i) => `<div class="float-badge badge-${i + 1}">${i === 0 ? '<span class="dot"></span>' : ''}${esc(b)}</div>`).join('')}
    </div>
    <a href="#about" class="scroll-hint" aria-label="Scroll down"><span></span></a>
  </section>`;

  /* Ticker */
  const tick = list(P.ticker);
  if (tick.length) {
    const once = tick.map(t => `<span>${esc(t)}</span><span>✦</span>`).join('');
    html += `<div class="marquee" aria-hidden="true"><div class="marquee-track">${once}${once}</div></div>`;
  }

  /* About */
  if (P.aboutLead || list(P.about).length || list(P.aboutPoints).length || list(P.stats).length) {
    html += add('about', 'About', 'About me', `
      <div class="about-grid">
        <div class="about-text reveal">
          ${P.aboutLead ? `<p class="lead">${fmt(P.aboutLead).replace(/<strong>/g, '<strong class="hl">')}</p>` : ''}
          ${list(P.about).map(p => `<p>${fmt(p)}</p>`).join('')}
          ${list(P.aboutPoints).length ? `<ul class="about-points">${list(P.aboutPoints).map(p => `<li>${fmt(p)}</li>`).join('')}</ul>` : ''}
          ${P.aboutClose ? `<p class="about-close">${fmt(P.aboutClose)}</p>` : ''}
        </div>
        <div class="stats">
          ${list(P.stats).map(s => `<div class="stat reveal"><span class="stat-num" data-count="${+s.number || 0}" data-suffix="${esc(s.suffix)}">${+s.number || 0}${esc(s.suffix)}</span><span class="stat-label">${fmt(s.label)}</span></div>`).join('')}
        </div>
      </div>`);
  }

  /* Experience */
  if (list(P.experience).length) {
    html += add('experience', 'Experience', 'Experience', `
      <div class="timeline">
        <div class="timeline-line"><div class="timeline-fill"></div></div>
        ${list(P.experience).map(e => `
        <article class="tl-item reveal">
          <div class="tl-dot"></div>
          <div class="tl-card card">
            <span class="tl-when">${esc(e.when)}</span>
            <h3>${esc(e.title)}</h3>
            <p class="tl-org">${esc(e.organisation)}</p>
            <ul>${list(e.points).map(p => `<li>${fmt(p)}</li>`).join('')}</ul>
          </div>
        </article>`).join('')}
      </div>`);
  }

  /* Projects */
  const visual = pic => pic === 'agents'
    ? `<div class="project-visual v-emed" aria-hidden="true"><div class="agent a1">Triage</div><div class="agent a2">Coach</div><div class="agent a3">Scribe</div><div class="agent hub">Orchestrator</div><svg class="links" viewBox="0 0 300 180" preserveAspectRatio="none"><path d="M150 95 L60 40 M150 95 L240 40 M150 95 L150 160"/></svg></div>`
    : pic === 'mood'
      ? `<div class="project-visual v-mind" aria-hidden="true"><div class="wave w1"></div><div class="wave w2"></div><div class="wave w3"></div><div class="mood">${[40, 55, 35, 70, 62, 80, 74].map(h => `<span style="--h:${h}%"></span>`).join('')}</div></div>`
      : '';
  if (list(P.projects).length) {
    html += add('projects', 'Highlights', 'Highlights', `
      ${P.projectsIntro ? `<p class="section-intro reveal">${fmt(P.projectsIntro)}</p>` : ''}
      <div class="projects">
        ${list(P.projects).map(p => `
        <article class="project card reveal border-beam${p.picture ? '' : ' compact'}">
          ${visual(p.picture)}
          <div class="project-body">
            <div class="project-meta">${p.event ? `<span class="pill">${esc(p.event)}</span>` : ''}${p.date ? `<span class="pill pill-soft">${esc(p.date)}</span>` : ''}</div>
            <h3>${esc(p.title)}</h3>
            ${p.summary ? `<p>${fmt(p.summary)}</p>` : ''}
            ${list(p.points).length ? `<ul class="feature-list">${list(p.points).map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''}
            <div class="tags">${list(p.tags).map(t => `<span>${esc(t)}</span>`).join('')}</div>
            <div class="project-links">
              ${url(p.github) ? `<a class="project-link" href="${url(p.github)}" target="_blank" rel="noopener">GitHub repository ↗</a>` : ('github' in p ? `<span class="project-link pending">GitHub repository coming soon</span>` : '')}
              ${url(p.link) ? `<a class="project-link" href="${url(p.link)}" target="_blank" rel="noopener">View project ↗</a>` : ''}
            </div>
          </div>
        </article>`).join('')}
      </div>`);
  }

  /* AI builds */
  if (list(P.builds).length) {
    const soon = t => `<span class="project-link pending">${t} coming soon</span>`;
    html += add('builds', 'AI builds', 'AI builds', `
      ${P.buildsIntro ? `<p class="section-intro reveal">${fmt(P.buildsIntro)}</p>` : ''}
      <div class="builds">
        ${list(P.builds).map(b => `
        <article class="build card reveal border-beam">
          <div class="project-meta">${b.status ? `<span class="pill status-${esc(String(b.status).toLowerCase().replace(/\s+/g, '-'))}">${esc(b.status)}</span>` : ''}</div>
          <h3>${esc(b.name)}</h3>
          ${b.summary ? `<p class="build-summary">${fmt(b.summary)}</p>` : ''}
          ${list(b.points).length ? `<ul class="feature-list">${list(b.points).map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : ''}
          ${list(b.tools).length ? `<div class="build-label">Built with</div><div class="tags">${list(b.tools).map(t => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
          ${b.aiNote ? `<p class="build-note"><strong>Responsible AI:</strong> ${fmt(b.aiNote)}</p>` : ''}
          <div class="project-links">
            ${url(b.github) ? `<a class="project-link" href="${url(b.github)}" target="_blank" rel="noopener">GitHub repository ↗</a>` : soon('GitHub repository')}
            ${url(b.demo) ? `<a class="project-link" href="${url(b.demo)}" target="_blank" rel="noopener">Live demo ↗</a>` : soon('Live demo')}
          </div>
        </article>`).join('')}
      </div>`);
  }

  /* Skills */
  if (list(P.skills).length) {
    const odd = list(P.skills).length % 2 === 1;
    html += add('skills', 'Skills', 'Skills & tools', `
      <div class="skills-grid">
        ${list(P.skills).map((s, i, a) => `
        <div class="skill-group card reveal${odd && i === a.length - 1 ? ' skill-wide' : ''}">
          <div class="skill-icon">${esc(s.icon)}</div>
          <h3>${esc(s.title)}</h3>
          <div class="chips">${list(s.items).map(x => `<span>${esc(x)}</span>`).join('')}</div>
        </div>`).join('')}
      </div>`);
  }

  /* Education */
  if (list(P.education).length) {
    html += add('education', 'Education', 'Education', `
      <div class="edu-grid">
        ${list(P.education).map(e => `
        <div class="edu card reveal">
          <span class="tl-when">${esc(e.when)}</span>
          <h3>${esc(e.degree)}</h3>
          <p class="tl-org">${esc(e.school)}</p>
          <ul>${list(e.points).map(p => `<li>${fmt(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      </div>`);
  }

  /* Certifications + goals */
  const certs = list(P.certifications), goals = list(P.goals), towards = list(P.workingTowards);
  const certCard = c => `
          <div class="cert card reveal"><span class="goal-icon">${esc(c.icon)}</span><div><h4>${esc(c.name)}</h4>${c.issuer ? `<p>${esc(c.issuer)}</p>` : ''}</div></div>`;
  if (certs.length || goals.length || towards.length) {
    html += add('goals', 'Certifications', certs.length || towards.length ? 'Certifications' : 'Goals', `
      <div class="goals-grid${(certs.length || towards.length) && goals.length ? '' : ' single'}">
        ${certs.length || towards.length ? `<div class="cert-col">
          ${certs.length ? `<div class="cert-list">${certs.map(certCard).join('')}</div>` : ''}
          ${towards.length ? `<h3 class="sub-head reveal"><span class="tl-when">Working towards</span></h3><div class="cert-list towards">${towards.map(certCard).join('')}</div>` : ''}
        </div>` : ''}
        ${goals.length ? `<div class="goal-col">${goals.map(g => {
          const pct = Math.max(0, Math.min(100, +g.progress || 0));
          return `
          <div class="pmp card reveal">
            <div class="ring-wrap">
              <svg class="ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="ring-bg" cx="60" cy="60" r="52"/><circle class="ring-fg" cx="60" cy="60" r="52" data-progress="${pct}"/></svg>
              <div class="ring-label"><span class="ring-num" data-count="${pct}" data-suffix="%">${pct}%</span><small>complete</small></div>
            </div>
            <div>
              <span class="tl-when">Working towards</span>
              <h3>${esc(g.title)}</h3>
              <p>${fmt(g.text)}</p>
              <ol class="milestones">${list(g.milestones).map(m => `<li class="${m.done ? 'active' : ''}">${esc(m.text)}</li>`).join('')}</ol>
            </div>
          </div>`;
        }).join('')}</div>` : ''}
      </div>`);
  }

  /* Beyond work */
  const extra = list(P.extracurricular), langs = list(P.languages);
  if (extra.length || langs.length) {
    html += add('beyond', 'Beyond work', 'Beyond work', `
      <div class="beyond-grid${extra.length && langs.length ? '' : ' single'}">
        ${extra.length ? `<div class="card beyond reveal"><h3>Extracurricular activities</h3><ul class="feature-list">${extra.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div>` : ''}
        ${langs.length ? `<div class="card beyond reveal"><h3>Languages</h3><div class="langs">${langs.map(l => `
          <div class="lang"><span>${esc(l.name)}</span><small>${esc(l.level)}</small><i style="--w:${Math.max(0, Math.min(100, +l.percent || 0))}%"></i></div>`).join('')}</div></div>` : ''}
      </div>`);
  }

  /* Contact */
  sections.push({ id: 'contact', label: 'Contact' });
  html += `
  <section id="contact" class="section contact">
    <div class="contact-card card reveal border-beam">
      <div class="sweep" aria-hidden="true"></div>
      <h2 class="split">${esc(P.contactTitle || 'Get in touch')}</h2>
      ${P.contactNote ? `<p class="text-generate">${esc(P.contactNote)}</p>` : ''}
      <div class="contact-links">
        ${url(P.linkedin) ? `<a class="btn btn-primary btn-shiny magnetic" href="${url(P.linkedin)}" target="_blank" rel="noopener">${icons.linkedin}${esc(P.linkedinLabel || 'LinkedIn')}</a>` : ''}
        ${P.email ? `<a class="btn btn-ghost magnetic" href="mailto:${esc(P.email)}">${icons.mail}${esc(P.email)}</a>` : ''}
      </div>
    </div>
  </section>`;

  main.innerHTML = html;

  /* Nav links for the sections that exist */
  document.querySelector('.nav-links').innerHTML = sections.map(s => `<li><a href="#${s.id}">${esc(s.label)}</a></li>`).join('');

  /* Name in footer and tab title */
  document.getElementById('footer-name').textContent = `${P.firstName} ${P.lastName}`;

  /* Last updated: uses P.lastUpdated if set, otherwise the date the site was last published */
  const upd = document.getElementById('last-updated');
  if (upd) {
    const d = P.lastUpdated ? new Date(P.lastUpdated) : new Date(document.lastModified);
    const ok = !isNaN(d);
    upd.textContent = ok ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : String(P.lastUpdated || '');
    if (ok) upd.setAttribute('datetime', d.toISOString().slice(0, 10));
  }
  if (list(P.roles)[0]) document.title = `${P.firstName} ${P.lastName} · ${list(P.roles)[0]}`;
})();
