/* =========================================================
   LIKITHA V — DEVOPS PORTFOLIO
   script.js — modular vanilla JS
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initCustomCursor();
  initMouseGlow();
  initNavbar();
  initMobileNav();
  initScrollSpy();
  initScrollProgress();
  initBackToTop();
  initRevealOnScroll();
  initTypingEffect();
  initSkillTabs();
  initSkillBars();
  initCounters();
  initProjectFilter();
  initContactForm();
  initParticleBackground();
  initSmoothAnchors();
});

/* ---------------------------------------------------------
   Loading screen
--------------------------------------------------------- */
function initLoadingScreen(){
  const screen = document.getElementById('loading-screen');
  if(!screen) return;
  window.addEventListener('load', () => {
    setTimeout(() => screen.classList.add('hidden'), 500);
  });
  // Fallback in case load event already fired
  setTimeout(() => screen.classList.add('hidden'), 2500);
}

/* ---------------------------------------------------------
   Custom cursor + hover states
--------------------------------------------------------- */
function initCustomCursor(){
  if(window.matchMedia('(hover: none), (pointer: coarse)').matches) return;
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if(!dot || !ring) return;

  let ringX = 0, ringY = 0, targetX = 0, targetY = 0;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX; targetY = e.clientY;
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
  });

  function animateRing(){
    ringX += (targetX - ringX) * 0.18;
    ringY += (targetY - ringY) * 0.18;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const hoverTargets = 'a, button, .btn, .glass-card, input, textarea, .skills-tab, .filter-btn';
  document.addEventListener('mouseover', (e) => {
    if(e.target.closest(hoverTargets)) ring.classList.add('is-active');
  });
  document.addEventListener('mouseout', (e) => {
    if(e.target.closest(hoverTargets)) ring.classList.remove('is-active');
  });
}

/* ---------------------------------------------------------
   Mouse glow ambient effect
--------------------------------------------------------- */
function initMouseGlow(){
  const glow = document.querySelector('.mouse-glow');
  if(!glow) return;
  window.addEventListener('mousemove', (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%,-50%)`;
  });
}

/* ---------------------------------------------------------
   Navbar background on scroll
--------------------------------------------------------- */
function initNavbar(){
  const nav = document.querySelector('.navbar');
  if(!nav) return;
  const toggle = () => {
    if(window.scrollY > 40) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  };
  toggle();
  window.addEventListener('scroll', toggle, { passive:true });
}

/* ---------------------------------------------------------
   Mobile nav menu
--------------------------------------------------------- */
function initMobileNav(){
  const btn = document.querySelector('.nav-toggle');
  const menu = document.querySelector('.nav-mobile');
  if(!btn || !menu) return;
  btn.addEventListener('click', () => {
    btn.classList.toggle('is-open');
    menu.classList.toggle('is-open');
  });
  menu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      btn.classList.remove('is-open');
      menu.classList.remove('is-open');
    });
  });
}

/* ---------------------------------------------------------
   Scroll-spy navigation
--------------------------------------------------------- */
function initScrollSpy(){
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-links a, .nav-mobile a');
  if(!sections.length || !navLinks.length) return;

  const spy = () => {
    let currentId = sections[0].id;
    const scrollPos = window.scrollY + window.innerHeight * 0.32;
    sections.forEach(sec => {
      if(scrollPos >= sec.offsetTop) currentId = sec.id;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };
  spy();
  window.addEventListener('scroll', spy, { passive:true });
}

/* ---------------------------------------------------------
   Scroll progress bar
--------------------------------------------------------- */
function initScrollProgress(){
  const bar = document.getElementById('scroll-progress');
  if(!bar) return;
  const update = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const height = h.scrollHeight - h.clientHeight;
    bar.style.width = `${height > 0 ? (scrolled/height)*100 : 0}%`;
  };
  update();
  window.addEventListener('scroll', update, { passive:true });
  window.addEventListener('resize', update);
}

/* ---------------------------------------------------------
   Back to top button
--------------------------------------------------------- */
function initBackToTop(){
  const btn = document.getElementById('back-to-top');
  if(!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 600);
  }, { passive:true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top:0, behavior:'smooth' });
  });
}

/* ---------------------------------------------------------
   Reveal-on-scroll (fade / slide / scale)
--------------------------------------------------------- */
function initRevealOnScroll(){
  const items = document.querySelectorAll('[data-reveal]');
  if(!items.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.15, rootMargin:'0px 0px -60px 0px' });

  items.forEach((item, i) => {
    item.style.transitionDelay = `${(i % 6) * 70}ms`;
    io.observe(item);
  });
}

/* ---------------------------------------------------------
   Hero typing effect (role + terminal commands)
--------------------------------------------------------- */
function initTypingEffect(){
  const el = document.getElementById('typed-role');
  if(!el) return;
  const roles = [
    'Junior Software Engineer',
    'DevOps Enthusiast',
    'Cloud & Automation Explorer',
    'CI/CD Pipeline Builder'
  ];
  let roleIndex = 0, charIndex = 0, deleting = false;

  function tick(){
    const current = roles[roleIndex];
    if(!deleting){
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === current.length){
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if(charIndex === 0){
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(tick, deleting ? 40 : 70);
  }
  tick();

  typeTerminal();
}

function typeTerminal(){
  const body = document.getElementById('term-body');
  if(!body) return;
  const lines = [
    { prompt:'$ ', text:'kubectl get pods', cls:'' },
    { prompt:'', text:'devops-pipeline-7f9c   Running', cls:'ok' },
    { prompt:'$ ', text:'docker build -t portfolio .', cls:'' },
    { prompt:'', text:'Build successful ✓', cls:'ok' },
    { prompt:'$ ', text:'git push origin main', cls:'' },
    { prompt:'', text:'Deployed to production ✓', cls:'ok' }
  ];
  body.innerHTML = '';
  let li = 0;

  function typeLine(){
    if(li >= lines.length){ return; }
    const line = lines[li];
    const p = document.createElement('div');
    const promptSpan = document.createElement('span');
    promptSpan.className = 'prompt';
    promptSpan.textContent = line.prompt;
    const textSpan = document.createElement('span');
    if(line.cls) textSpan.className = line.cls;
    p.appendChild(promptSpan);
    p.appendChild(textSpan);
    body.appendChild(p);

    let ci = 0;
    const iv = setInterval(() => {
      textSpan.textContent = line.text.slice(0, ci);
      ci++;
      if(ci > line.text.length){
        clearInterval(iv);
        li++;
        setTimeout(typeLine, 260);
      }
    }, 22);
  }
  typeLine();
}

/* ---------------------------------------------------------
   Skills tabs (category switch)
--------------------------------------------------------- */
function initSkillTabs(){
  const tabs = document.querySelectorAll('.skills-tab');
  const panels = document.querySelectorAll('.skills-panel');
  if(!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(tab.dataset.target);
      if(panel){
        panel.classList.add('active');
        animateVisibleBars(panel);
      }
    });
  });
}

/* ---------------------------------------------------------
   Animated skill bars (on scroll into view)
--------------------------------------------------------- */
function animateVisibleBars(scope){
  scope.querySelectorAll('.skill-bar-fill').forEach(fill => {
    const pct = fill.dataset.pct || 0;
    requestAnimationFrame(() => { fill.style.width = `${pct}%`; });
  });
}

function initSkillBars(){
  const firstPanel = document.querySelector('.skills-panel.active');
  const bars = document.querySelectorAll('.skill-bar-fill');
  if(!bars.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        const panel = entry.target.closest('.skills-panel');
        if(panel && panel.classList.contains('active')){
          entry.target.style.width = `${entry.target.dataset.pct}%`;
        }
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.4 });

  bars.forEach(bar => io.observe(bar));
  if(firstPanel) setTimeout(() => animateVisibleBars(firstPanel), 400);
}

/* ---------------------------------------------------------
   Counter animation (achievements)
--------------------------------------------------------- */
function initCounters(){
  const counters = document.querySelectorAll('.counter');
  if(!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        animateCounter(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold:0.6 });

  counters.forEach(c => io.observe(c));
}

function animateCounter(el){
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1400;
  const start = performance.now();

  function step(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    el.textContent = (Number.isInteger(target) ? Math.round(value) : value.toFixed(1)) + suffix;
    if(progress < 1) requestAnimationFrame(step);
    else el.textContent = target + suffix;
  }
  requestAnimationFrame(step);
}

/* ---------------------------------------------------------
   Project filter
--------------------------------------------------------- */
function initProjectFilter(){
  const filters = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if(!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.dataset.filter;

      cards.forEach(card => {
        const tags = card.dataset.tags || '';
        const show = key === 'all' || tags.includes(key);
        if(show){
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(14px) scale(.96)';
          setTimeout(() => { if(card.style.opacity === '0') card.style.display = 'none'; }, 350);
        }
      });
    });
  });
}

/* ---------------------------------------------------------
   Contact form validation (client-side only)
--------------------------------------------------------- */
function initContactForm(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const note = form.querySelector('.form-note');

  const validators = {
    name: v => v.trim().length >= 2 || 'Please enter your full name.',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || 'Enter a valid email address.',
    subject: v => v.trim().length >= 2 || 'Please add a subject.',
    message: v => v.trim().length >= 10 || 'Message should be at least 10 characters.'
  };

  function validateField(input){
    const rule = validators[input.name];
    if(!rule) return true;
    const result = rule(input.value);
    const field = input.closest('.field');
    if(result === true){
      field.classList.remove('has-error');
      return true;
    } else {
      field.classList.add('has-error');
      field.querySelector('.field-error').textContent = result;
      return false;
    }
  }

  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if(input.closest('.field').classList.contains('has-error')) validateField(input);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input, textarea').forEach(input => {
      if(!validateField(input)) valid = false;
    });

    if(valid){
      note.textContent = 'Message ready — thank you! (Connect a backend or mailto to actually send it.)';
      note.classList.add('show', 'success');
      form.reset();
      setTimeout(() => note.classList.remove('show','success'), 6000);
    } else {
      note.textContent = 'Please fix the highlighted fields.';
      note.classList.remove('success');
      note.classList.add('show');
    }
  });
}

/* ---------------------------------------------------------
   Particle / network background (Kubernetes-node inspired)
--------------------------------------------------------- */
function initParticleBackground(){
  const canvas = document.getElementById('particle-canvas');
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize(){
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.floor((w * h) / 22000));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.6
    }));
  }

  function draw(){
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if(p.x < 0 || p.x > w) p.vx *= -1;
      if(p.y < 0 || p.y > h) p.vy *= -1;
    });

    for(let i = 0; i < particles.length; i++){
      for(let j = i + 1; j < particles.length; j++){
        const a = particles[i], b = particles[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if(dist < 140){
          ctx.strokeStyle = `rgba(56,189,248,${0.14 * (1 - dist/140)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    particles.forEach(p => {
      ctx.fillStyle = 'rgba(148,163,184,0.55)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    if(!reduceMotion) requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
}

/* ---------------------------------------------------------
   Smooth anchor navigation (offset for fixed navbar)
--------------------------------------------------------- */
function initSmoothAnchors(){
  const navHeight = 90;
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      if(targetId.length <= 1) return;
      const target = document.querySelector(targetId);
      if(!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior:'smooth' });
    });
  });
}
