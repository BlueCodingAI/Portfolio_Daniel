/* Daniel Johnson, portfolio scripts. No dependencies. */
{
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- The career shelf ----------
     One set of matching volumes per chapter, about one volume per year, in the order each began.
     c = binding colour, lab = label panel, nob = volume-number box, h = height relative to the tallest set. */
  const SETS = [
    { id: 'ut', org: 'The University of Texas at Austin', role: 'Bachelor of Science', when: 'August 2014 to December 2017', place: 'Austin, Texas', tag: 'Education', call: 'KF 2014 .T49', spine: 'University|of Texas', short: 'UT Austin', yr: '’14', vols: 3, c: '#8a4520', lab: 'rgba(30, 14, 8, .55)', nob: 'transparent', h: .9, href: '#education' },
    { id: 'gv', org: 'Gregg & Valby, LLP', role: 'Review Specialist', when: 'June 2015 to October 2020', place: 'Houston, Texas', tag: 'Experience', call: 'KF 2015 .G74', spine: 'Gregg & Valby', short: 'Gregg & Valby', yr: '’15', vols: 5, c: '#b89b69', lab: '#8e1f24', nob: '#1f1718', h: 1, href: '#exp-gv' },
    { id: 'dbp', org: 'Di Bonaventura Pictures', role: 'Intern', when: 'August to December 2016', place: 'Los Angeles, California', tag: 'Experience', call: 'KF 2016 .D5', spine: 'Di Bonaventura|Pictures', short: 'Di Bonaventura', yr: '’16', vols: 1, c: '#1f2b45', lab: 'rgba(0, 0, 0, .3)', nob: 'transparent', h: .86, href: '#exp-film' },
    { id: 'ccc', org: 'Carmen Cuba Casting', role: 'Intern', when: 'August to December 2016', place: 'Los Angeles, California', tag: 'Experience', call: 'KF 2016 .C83', spine: 'Carmen|Cuba', short: 'Carmen Cuba', yr: '’16', vols: 1, c: '#4b2a45', lab: 'rgba(0, 0, 0, .3)', nob: 'transparent', h: .83, href: '#exp-film' },
    { id: 'pbg1', org: 'Polunsky Beitel Green, LLP', role: 'Document Preparation Specialist', when: 'October 2020 to August 2022', place: 'Houston, Texas', tag: 'Experience', call: 'KF 2020 .P65', spine: 'Polunsky|Beitel Green', short: 'PBG', yr: '’20', vols: 2, c: '#7d1f2c', lab: 'rgba(0, 0, 0, .32)', nob: 'transparent', h: .95, href: '#exp-pbg-doc' },
    { id: 'uh', org: 'University of Houston Law Center', role: 'Juris Doctor', when: 'August 2022 to May 2025', place: 'Houston, Texas', tag: 'Education', call: 'KF 2022 .H68', spine: 'UH Law|Center', short: 'UH Law', yr: '’22', vols: 3, c: '#221c1d', lab: '#a3192e', nob: 'transparent', h: .97, href: '#education' },
    { id: 'nds', org: 'Neighborhood Defender Service', role: 'Legal Intern', when: 'May to August 2023', place: 'Houston, Texas', tag: 'Experience', call: 'KF 2023 .N44', spine: 'Neighborhood|Defender', short: 'NDS', yr: '’23', vols: 1, c: '#24463a', lab: 'rgba(0, 0, 0, .3)', nob: 'transparent', h: .9, href: '#exp-nds' },
    { id: 'cvr', org: 'CVR Energy, Inc.', role: 'Legal Intern, then Law Clerk', when: 'June 2024 to January 2026', place: 'Sugar Land, Texas', tag: 'Experience', call: 'KF 2024 .C87', spine: 'CVR|Energy', short: 'CVR Energy', yr: '’24', vols: 2, c: '#5b3a22', lab: 'rgba(0, 0, 0, .34)', nob: 'transparent', h: .88, href: '#exp-cvr' },
    { id: 'pbg2', org: 'Polunsky Beitel Green, LLP', role: 'Associate Attorney', when: 'June 2026 to present', place: 'Houston, Texas', tag: 'Current', call: 'KF 2026 .P65', spine: 'Polunsky|Beitel Green', short: 'PBG', yr: '’26', vols: 1, c: '#7d1f2c', lab: 'rgba(0, 0, 0, .32)', nob: 'transparent', h: .95, href: '#exp-pbg', current: true }
  ];
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
  const CURRENT = 'pbg2';
  const shelf = $('#shelf');
  const card = $('#catalog');
  let active = CURRENT;
  let lastKey = '';
  let pointerType = 'mouse';

  const scalesSVG = () => `
    <svg class="scales" viewBox="0 0 120 112" aria-hidden="true">
      <path d="M40 111h40l-5-7H45z"/><rect x="58" y="24" width="4" height="81" rx="1.2"/><circle cx="60" cy="19" r="5"/>
      <g class="beam">
        <rect x="13" y="25.6" width="94" height="3" rx="1.5"/><circle cx="15" cy="27" r="2.6"/><circle cx="105" cy="27" r="2.6"/>
        <path class="chain" d="M15 28 4 64M15 28l11 36M105 28 94 64M105 28l11 36"/>
        <path d="M1 64h28a14 8 0 0 1-28 0zM91 64h28a14 8 0 0 1-28 0z"/>
      </g>
    </svg>`;

  function renderShelf() {
    if (!shelf) return;
    const cs = getComputedStyle(shelf);
    const W = shelf.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const fullN = SETS.reduce((a, s) => a + s.vols, 0);
    const fullGaps = SETS.reduce((a, s) => a + (s.vols - 1) * 2, 0) + (SETS.length - 1) * 8;
    const compact = Math.floor((W - fullGaps) / fullN) < 40;
    const key = `${Math.round(W)}|${compact}`;
    if (key === lastKey) return;
    lastKey = key;

    const H = compact ? 214 : 276;
    const gin = compact ? 0 : 2;
    const gset = compact ? 5 : 8;
    const per = (s) => (compact ? 1 : s.vols);
    const n = compact ? SETS.length : fullN;
    const gaps = compact ? (SETS.length - 1) * gset : fullGaps;
    const w = Math.max(22, Math.min(compact ? 46 : 50, Math.floor((W - gaps) / n)));
    const rem = W - (n * w + gaps);
    const stackW = rem >= 140 ? Math.min(rem - 10, 240) : 0;

    shelf.style.setProperty('--sh', `${H + 40}px`);
    shelf.style.setProperty('--gin', `${gin}px`);
    shelf.style.setProperty('--gset', `${gset}px`);

    let i = 0;
    const sets = SETS.map((s) => {
      const label = compact ? esc(s.short) : s.spine.split('|').map(esc).join('<br>');
      const hh = Math.round(H * (compact ? 0.9 + 0.1 * s.h : s.h));
      const vols = Array.from({ length: per(s) }, (_, k) => `
        <span class="vol${s.current ? ' current' : ''}" style="--c:${s.c};--lab:${s.lab};--nob:${s.nob};--w:${w}px;--hh:${hh}px;--i:${i++}">
          <span class="rib"></span>
          <span class="lab"><span class="lab-t">${label}</span></span>
          ${compact ? '' : `<span class="rib"></span><span class="no">${ROMAN[k]}</span>`}
          <span class="rib rib-b"></span>
        </span>`).join('');
      return `<a class="set${s.id === active ? ' active' : ''}" href="${s.href}" data-id="${s.id}" aria-label="${esc(`${s.org}, ${s.role}, ${s.when}`)}">${vols}</a>`;
    }).join('');

    const stack = stackW ? `
      <div class="stack" style="--sw:${stackW}px" aria-hidden="true">
        ${scalesSVG()}
        <span class="flat" style="--c:#221c1d;--fw:88%"></span>
        <span class="flat" style="--c:#7d1f2c;--fw:100%"></span>
        <span class="flat" style="--c:#24463a;--fw:94%"></span>
      </div>` : '';

    shelf.innerHTML = sets + stack;
  }

  function showSet(id, animate = true) {
    const s = SETS.find((x) => x.id === id);
    if (!s || !card) return;
    active = id;
    $('.cat-call', card).textContent = s.call;
    $('.cat-tag', card).textContent = s.tag;
    $('.cat-org', card).textContent = s.org;
    $('.cat-role', card).textContent = s.role;
    $('.cat-when', card).textContent = `${s.when}, ${s.place}`;
    $$('.set', shelf).forEach((a) => a.classList.toggle('active', a.dataset.id === id));
    if (animate && !reduce) {
      card.classList.remove('flip');
      void card.offsetWidth;
      card.classList.add('flip');
    }
  }

  if (shelf) {
    renderShelf();
    const shelfObserver = new ResizeObserver(() => renderShelf());
    shelfObserver.observe(shelf);
    setTimeout(() => shelf.classList.add('settled'), reduce ? 0 : 3600);

    shelf.addEventListener('pointerdown', (e) => { pointerType = e.pointerType; });
    shelf.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch') return;
      const a = e.target.closest('.set');
      if (a && a.dataset.id !== active) showSet(a.dataset.id);
    });
    shelf.addEventListener('focusin', (e) => {
      const a = e.target.closest('.set');
      if (a && a.dataset.id !== active) showSet(a.dataset.id);
    });
    shelf.addEventListener('click', (e) => {
      const a = e.target.closest('.set');
      if (!a) return;
      // On touch, the first tap reads the card; a second tap opens the section.
      if (pointerType === 'touch' && a.dataset.id !== active) {
        e.preventDefault();
        showSet(a.dataset.id);
      }
    });
  }

  /* ---------- Header, progress bar, back-to-top, timeline, parallax ---------- */
  const head = $('.site-head');
  const progress = $('.progress');
  const toTop = $('.to-top');
  const timeline = $('#timeline');
  const tProgress = $('.t-progress');
  const tItems = $$('.t-item');
  const pBg = $('.principles-bg');
  let ticking = false;

  if (tProgress && !reduce) tProgress.style.setProperty('--p', '0');

  function updateTimeline() {
    if (!timeline) return;
    const r = timeline.getBoundingClientRect();
    const mark = window.innerHeight * 0.62;
    const p = Math.min(1, Math.max(0, (mark - r.top) / r.height));
    if (!reduce) tProgress.style.setProperty('--p', p.toFixed(4));
    tItems.forEach((it) => it.classList.toggle('on', it.getBoundingClientRect().top + 16 < mark));
  }

  function updateParallax() {
    if (!pBg || reduce) return;
    const r = pBg.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > window.innerHeight) return;
    const offset = r.top + r.height / 2 - window.innerHeight / 2;
    pBg.style.transform = `translate3d(0, ${(-offset * 0.14).toFixed(1)}px, 0)`;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      head.classList.toggle('scrolled', y > 40);
      progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      toTop.classList.toggle('show', y > window.innerHeight * 0.9);
      updateTimeline();
      updateParallax();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('.menu-btn');
  const nav = $('#nav');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Reveal on scroll, staggered within groups ---------- */
  $$('[data-stagger]').forEach((g) => {
    Array.from(g.children).forEach((c, i) => c.style.setProperty('--d', `${(i * 0.09).toFixed(2)}s`));
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('in');
      revealObserver.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  $$('.reveal').forEach((el) => revealObserver.observe(el));

  /* ---------- Counting figures ---------- */
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      countObserver.unobserve(en.target);
      const el = en.target;
      const end = Number(el.dataset.count);
      if (reduce) { el.textContent = String(end); return; }
      const t0 = performance.now();
      const dur = 1500;
      const step = (t) => {
        const k = Math.min(1, (t - t0) / dur);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => {
    if (!reduce) el.textContent = '0';
    countObserver.observe(el);
  });

  /* ---------- Active section in the navigation ---------- */
  const navLinks = $$('.nav a[href^="#"]');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${en.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['about', 'practice', 'experience', 'education', 'contact'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionObserver.observe(el);
  });

  /* ---------- Portrait: uses assets/images/portrait.jpg when it exists ---------- */
  const portrait = $('#portrait');
  if (portrait) {
    const probe = new Image();
    probe.onload = () => {
      portrait.src = probe.src;
      portrait.alt = 'Portrait of Daniel Johnson';
    };
    probe.src = 'assets/images/portrait.jpg';
  }

  /* ---------- Copy email address ---------- */
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        ok = true;
      } catch (e) {
        const t = document.createElement('textarea');
        t.value = btn.dataset.copy;
        document.body.appendChild(t);
        t.select();
        try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        document.body.removeChild(t);
      }
      btn.textContent = ok ? 'Copied' : 'Press Ctrl+C';
      setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
    });
  });

  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  window.__dj = true;
}
