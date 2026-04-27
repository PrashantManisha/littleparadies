// ============================================================
// Shree Little Paradise Basic Boarding School - Main Script
// Developed by GreenUnlock Tech Solutions
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('open');
      }
    });
  }

  // ---- ACTIVE NAV LINK ----
  const sections = document.querySelectorAll('section[id]');
  const navAs = document.querySelectorAll('.nav-links a[href^="#"]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAs.forEach(a => {
          a.classList.remove('active');
          if (a.getAttribute('href') === '#' + e.target.id) a.classList.add('active');
        });
      }
    });
  }, { threshold: 0.35 });
  sections.forEach(s => observer.observe(s));

  // ---- FADE UP ANIMATION ----
  const fadeEls = document.querySelectorAll('.fade-up');
  const fadeObs = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 80);
      }
    });
  }, { threshold: 0.12 });
  fadeEls.forEach(el => fadeObs.observe(el));

  // ---- NOTICE BOARD ----
  const notices = [
    {
      id: 1, lang: 'en',
      title: 'School Admission Open for Academic Year 2083 BS',
      date: { day: '01', month: 'Baisakh' },
      body: 'Shree Little Paradise Basic Boarding School is pleased to announce admissions are open for the academic year 2083 BS for classes PG to Class 8. Interested parents are requested to visit the school office with required documents.',
      hasImage: false
    },
    {
      id: 2, lang: 'np',
      title: 'विद्यालय खुल्ने सूचना — बि.सं. २०८३',
      date: { day: '28', month: 'Chaitra' },
      body: 'श्री लिटल प्याराडाइज आधारभूत बोर्डिङ्ग स्कूलमा शैक्षिक सत्र २०८३ का लागि भर्ना खुल्ला भएको जानकारी गराइन्छ। अभिभावकहरूलाई आवश्यक कागजपत्र सहित विद्यालयमा सम्पर्क गर्न अनुरोध गरिन्छ।',
      hasImage: false
    },
    {
      id: 3, lang: 'en',
      title: 'Annual Sports Day 2082 — Results & Highlights',
      date: { day: '15', month: 'Falgun' },
      body: 'The Annual Sports Day of our school was held successfully. Students from all classes participated enthusiastically. Congratulations to all winners and participants. Full results have been posted on the school notice board.',
      hasImage: false
    },
    {
      id: 4, lang: 'np',
      title: 'अभिभावक–शिक्षक भेटघाट कार्यक्रम',
      date: { day: '10', month: 'Poush' },
      body: 'आगामी मसान्तमा अभिभावक र शिक्षकबीच भेटघाट कार्यक्रम हुने भएकोले सबै अभिभावकहरूलाई समयमा उपस्थित हुन अनुरोध गरिन्छ।',
      hasImage: false
    },
    {
      id: 5, lang: 'en',
      title: 'Scholarship Program Announcement 2083',
      date: { day: '05', month: 'Magh' },
      body: 'The school is offering need-based and merit-based scholarships for the new academic year. Students from economically disadvantaged backgrounds are encouraged to apply. Last date for application: Baisakh 15, 2083.',
      hasImage: false
    }
  ];

  function renderNotices(filter = 'all') {
    const list = document.getElementById('noticesList');
    if (!list) return;
    const filtered = filter === 'all' ? notices : notices.filter(n => n.lang === filter);
    list.innerHTML = filtered.map(n => `
      <div class="notice-item fade-up" onclick="openNoticeModal(${n.id})">
        <div class="notice-date">
          <div class="day">${n.date.day}</div>
          <div class="month">${n.date.month}</div>
        </div>
        <div class="notice-body">
          <h4>${n.title}</h4>
          <p>${n.body.substring(0, 120)}…</p>
          <div class="notice-meta">
            <span class="notice-tag ${n.lang === 'np' ? 'np' : ''}">${n.lang === 'np' ? '🇳🇵 Nepali' : '🇬🇧 English'}</span>
            <span class="notice-tag">📋 Notice</span>
          </div>
          <div class="notice-actions">
            <button class="btn-view" onclick="event.stopPropagation(); openNoticeModal(${n.id})">👁 View</button>
            <button class="btn-dl" onclick="event.stopPropagation(); downloadNotice(${n.id})">⬇ Download</button>
          </div>
        </div>
      </div>
    `).join('');
    // re-observe fade-up
    list.querySelectorAll('.fade-up').forEach(el => fadeObs.observe(el));
  }
  renderNotices();

  // Notice filter buttons
  document.querySelectorAll('.notice-filter button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.notice-filter button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderNotices(btn.dataset.filter);
    });
  });

  // ---- NOTICE MODAL ----
  window.openNoticeModal = function(id) {
    const n = notices.find(x => x.id === id);
    if (!n) return;
    const modal = document.getElementById('noticeModal');
    document.getElementById('modalTitle').textContent = n.title;
    document.getElementById('modalDate').textContent = `${n.date.day} ${n.date.month}`;
    document.getElementById('modalBody').textContent = n.body;
    document.getElementById('modalLang').textContent = n.lang === 'np' ? '🇳🇵 Nepali' : '🇬🇧 English';
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeNoticeModal = function() {
    document.getElementById('noticeModal').classList.remove('open');
    document.body.style.overflow = '';
  };

  window.downloadNotice = function(id) {
    const n = notices.find(x => x.id === id);
    if (!n) return;
    const text = `NOTICE\n======\n\n${n.title}\nDate: ${n.date.day} ${n.date.month}\n\n${n.body}\n\n—\nShree Little Paradise Basic Boarding School\nAalital Rural Municipality-5, Gobas, Dadeldhura, Nepal`;
    const blob = new Blob([text], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `notice_${id}.txt`;
    a.click();
  };

  // Close modal on overlay click
  document.getElementById('noticeModal')?.addEventListener('click', function(e) {
    if (e.target === this) closeNoticeModal();
  });

  // ---- GALLERY LIGHTBOX ----
  window.openLightbox = function(src, caption) {
    const lb = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    lbImg.src = src;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeLightbox = function() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  };

  document.getElementById('lightbox')?.addEventListener('click', function(e) {
    if (e.target === this || e.target === document.getElementById('lightboxImg')) closeLightbox();
  });

  // Gallery filter
  document.querySelectorAll('.gallery-filter button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filter button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.gal-item').forEach(item => {
        item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
      });
    });
  });

  // ---- CONTACT FORM ----
  document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('.btn-submit');
    btn.textContent = '✅ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #4CAF82, #2E7D5A)';
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      this.reset();
    }, 3000);
  });

  // ---- COUNTER ANIMATION ----
  function animateCounter(el, target, suffix = '') {
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { start = target; clearInterval(timer); }
      el.textContent = start + suffix;
    }, 25);
  }

  const statObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const counters = e.target.querySelectorAll('[data-count]');
        counters.forEach(c => animateCounter(c, parseInt(c.dataset.count), c.dataset.suffix || ''));
        statObs.unobserve(e.target);
      }
    });
  });
  const statsSection = document.querySelector('.stats-section');
  if (statsSection) statObs.observe(statsSection);

  // ---- STICKY NAVBAR SHADOW ----
  window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    nav.style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(58,175,218,0.18)' : '';
  });

});