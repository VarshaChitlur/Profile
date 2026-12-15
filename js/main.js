(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- Theme toggle ---------- */
  const themeBtn = document.getElementById('theme-toggle');
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    readParticleColour();
    if (hasGsap && !reduceMotion) gsap.fromTo(themeBtn, { rotate: -90, scale: .6 }, { rotate: 0, scale: 1, duration: .6, ease: 'back.out(2)' });
  });

  /* ---------- Mobile menu ---------- */
  const nav = document.querySelector('.nav');
  const menuBtn = document.getElementById('menu-toggle');
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }));

  /* ---------- Typewriter roles ---------- */
  const roles = (window.PROFILE && window.PROFILE.roles && window.PROFILE.roles.length) ? window.PROFILE.roles : [document.getElementById('typed').textContent];
  const typed = document.getElementById('typed');
  if (!reduceMotion && roles.length > 1) {
    let r = 0, i = roles[0].length, deleting = true;
    const tick = () => {
      const word = roles[r];
      i += deleting ? -1 : 1;
      typed.textContent = word.slice(0, i);
      let delay = deleting ? 35 : 70;
      if (!deleting && i === word.length) { deleting = true; delay = 2200; }
      else if (deleting && i === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 3200);
  }

  /* ---------- Particle network background ---------- */
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [], w, h, dpr, rgb = '45, 212, 191';
  const mouse = { x: -9999, y: -9999 };
  function readParticleColour() {
    rgb = getComputedStyle(root).getPropertyValue('--particle').trim() || rgb;
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = innerWidth * dpr;
    h = canvas.height = innerHeight * dpr;
    const count = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - .5) * .35 * dpr, vy: (Math.random() - .5) * .35 * dpr,
      r: (Math.random() * 1.6 + .6) * dpr,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, w, h);
    const link = 130 * dpr;
    for (let a = 0; a < particles.length; a++) {
      const p = particles[a];
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      // gentle repulsion from the cursor
      const mx = p.x - mouse.x * dpr, my = p.y - mouse.y * dpr, md = Math.hypot(mx, my);
      if (md < 120 * dpr) { p.x += mx / md; p.y += my / md; }
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, .55)`; ctx.fill();
      for (let b = a + 1; b < particles.length; b++) {
        const q = particles[b], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < link) {
          ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / link) * .22})`;
          ctx.lineWidth = dpr * .8;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  readParticleColour();
  resize();
  addEventListener('resize', resize);
  if (!reduceMotion) draw();

  /* ---------- Cursor glow + card spotlight ---------- */
  const glow = document.querySelector('.cursor-glow');
  addEventListener('pointermove', e => {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (finePointer && hasGsap) gsap.to(glow, { left: e.clientX, top: e.clientY, duration: .6, ease: 'power3.out' });
  });
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  if (!hasGsap) return; // page stays fully readable without GSAP
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Scroll progress + nav state ---------- */
  gsap.to('.scroll-progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });
  ScrollTrigger.create({ start: 40, onToggle: s => nav.classList.toggle('scrolled', s.isActive) });
  document.querySelectorAll('main section[id]').forEach(sec => {
    const link = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
    if (!link) return;
    ScrollTrigger.create({
      trigger: sec, start: 'top 50%', end: 'bottom 50%',
      onToggle: s => link.classList.toggle('active', s.isActive),
    });
  });

  if (reduceMotion) {
    // Show final values without motion.
    document.querySelectorAll('[data-count]').forEach(el => el.textContent = el.dataset.count + (el.dataset.suffix || ''));
    document.querySelectorAll('.ring-fg').forEach(ring => ring.style.strokeDashoffset = 326.73 * (1 - ring.dataset.progress / 100));
    gsap.set('.timeline-fill', { scaleY: 1 });
    document.querySelectorAll('.langs').forEach(l => l.classList.add('in'));
    return;
  }

  /* ---------- Magnetic buttons ---------- */
  if (finePointer) {
    document.querySelectorAll('.magnetic').forEach(btn => {
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        gsap.to(btn, { x: (e.clientX - r.left - r.width / 2) * .3, y: (e.clientY - r.top - r.height / 2) * .4, duration: .4, ease: 'power3.out' });
      });
      btn.addEventListener('pointerleave', () => gsap.to(btn, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1, .4)' }));
    });
  }

  /* ---------- Hero intro ---------- */
  gsap.timeline({ defaults: { ease: 'power4.out' } })
    .from('.nav', { y: -80, opacity: 0, duration: 1 })
    .from('.hero-name .word', { yPercent: 110, duration: 1.1, stagger: .12 }, '-=.6')
    .from('.hero-anim', { y: 30, opacity: 0, duration: .9, stagger: .12 }, '-=.7')
    .from('.hero-anim-photo', { scale: .7, opacity: 0, rotate: -8, duration: 1.3, ease: 'expo.out' }, '-=1.1')
    .from('.float-badge', { scale: 0, opacity: 0, duration: .7, stagger: .15, ease: 'back.out(2.2)' }, '-=.6');

  // Floating badges drift; photo parallax on scroll
  gsap.utils.toArray('.float-badge').forEach((b, i) => {
    gsap.to(b, { y: i % 2 ? 12 : -12, duration: 2.4 + i * .4, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 });
  });
  gsap.to('.hero-photo', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-text', { yPercent: -10, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'center center', end: 'bottom top', scrub: true } });

  /* ---------- Heading character reveal ---------- */
  document.querySelectorAll('.split').forEach(el => {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.innerHTML = text.split(' ').map(word =>
      `<span style="display:inline-block;white-space:nowrap" aria-hidden="true">${[...word].map(c => `<span class="char">${c}</span>`).join('')}</span>`
    ).join(' ');
    gsap.from(el.querySelectorAll('.char'), {
      yPercent: 120, rotate: 12, opacity: 0, duration: .8, ease: 'back.out(1.6)', stagger: .025,
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  /* ---------- Text generate (blur-in words) ---------- */
  document.querySelectorAll('.text-generate').forEach(el => {
    el.innerHTML = el.textContent.split(' ').map(w => `<span class="blur-word">${w}</span>`).join(' ');
    gsap.from(el.querySelectorAll('.blur-word'), {
      opacity: 0, filter: 'blur(8px)', y: 6, duration: .6, stagger: .04, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  /* ---------- Generic reveals ---------- */
  gsap.set('.reveal', { y: 50, opacity: 0 });
  ScrollTrigger.batch('.reveal', {
    start: 'top 88%',
    onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: .12, overwrite: true }),
  });

  /* ---------- Timeline line draws as you scroll ---------- */
  if (document.querySelector('.timeline')) gsap.to('.timeline-fill', {
    scaleY: 1, ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: .5 },
  });
  gsap.utils.toArray('.tl-dot').forEach(dot => {
    gsap.from(dot, { scale: 0, duration: .6, ease: 'back.out(3)', scrollTrigger: { trigger: dot, start: 'top 80%' } });
  });

  /* ---------- Counters ---------- */
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = +el.dataset.count, suffix = el.dataset.suffix || '';
    const obj = { v: 0 };
    gsap.to(obj, {
      v: end, duration: 1.8, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
      onUpdate: () => { el.textContent = Math.round(obj.v) + suffix; },
    });
  });

  /* ---------- PMP progress ring ---------- */
  document.querySelectorAll('.ring-fg').forEach(ring => gsap.to(ring, {
    strokeDashoffset: 326.73 * (1 - ring.dataset.progress / 100), duration: 2, ease: 'power3.out',
    scrollTrigger: { trigger: ring, start: 'top 85%' },
  }));
  document.querySelectorAll('.milestones').forEach(m => gsap.from(m.children, { x: -20, opacity: 0, stagger: .15, duration: .6, scrollTrigger: { trigger: m, start: 'top 88%' } }));

  /* ---------- Project visuals ---------- */
  if (document.querySelector('.v-mind')) gsap.from('.mood span', {
    scaleY: 0, duration: 1, stagger: .08, ease: 'elastic.out(1, .6)',
    scrollTrigger: { trigger: '.v-mind', start: 'top 80%' },
  });
  if (document.querySelector('.v-emed .agent')) gsap.from('.v-emed .agent', {
    scale: 0, opacity: 0, duration: .7, stagger: .15, ease: 'back.out(2)',
    scrollTrigger: { trigger: '.v-emed', start: 'top 80%' },
  });

  // 3D tilt on project cards
  if (finePointer) {
    document.querySelectorAll('.project').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        gsap.to(card, { rotateY: px * 5, rotateX: -py * 5, transformPerspective: 1200, duration: .5, ease: 'power2.out' });
      });
      card.addEventListener('pointerleave', () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: .8, ease: 'power3.out' }));
    });
  }

  /* ---------- Language bars fill ---------- */
  document.querySelectorAll('.langs').forEach(l => ScrollTrigger.create({ trigger: l, start: 'top 85%', once: true, onEnter: () => l.classList.add('in') }));

  /* ---------- Skill chips pop in ---------- */
  gsap.utils.toArray('.skill-group').forEach(group => {
    gsap.from(group.querySelectorAll('.chips span'), {
      scale: .6, opacity: 0, duration: .5, stagger: .04, ease: 'back.out(2)',
      scrollTrigger: { trigger: group, start: 'top 82%' },
    });
  });
})();
