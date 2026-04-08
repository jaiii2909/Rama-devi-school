/* ============================================
   RAMA DEVI ENGLISH MEDIUM SCHOOL — JAVASCRIPT
   Est. 01 April 2001
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  const navbar = document.querySelector('.navbar');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelectorAll('.nav-inner a');

  /* ---- MOBILE NAVIGATION ---- */
  function closeMobileNav() {
    if (!navbar || !navToggle) return;
    navbar.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (navToggle && navbar) {
    navToggle.addEventListener('click', function () {
      const isOpen = navbar.classList.toggle('nav-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 600) {
        closeMobileNav();
      }
    });
  }

  /* ---- ACTIVE NAV LINK ON SCROLL ---- */
  const sections = document.querySelectorAll('section[id], div[id]');

  function setActiveNav() {
    let current = '';
    sections.forEach(sec => {
      const sectionTop = sec.offsetTop - 80;
      if (window.scrollY >= sectionTop) {
        current = sec.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActiveNav);
  setActiveNav();

  /* ---- BACK TO TOP BUTTON ---- */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  /* ---- SMOOTH SCROLL FOR ALL ANCHOR LINKS ---- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        closeMobileNav();
        const offset = 70;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ---- CONTACT FORM SUBMISSION ---- */
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('parentName').value.trim();
      const mobile = document.getElementById('mobile').value.trim();
      const student = document.getElementById('studentName').value.trim();
      const cls = document.getElementById('classApplying').value;

      if (!name || !mobile || !student || !cls) {
        alert('Please fill in all required fields marked with *');
        return;
      }

      if (mobile.replace(/\D/g, '').length < 10) {
        alert('Please enter a valid 10-digit mobile number.');
        return;
      }

      /* Show success (replace with real backend call if needed) */
      if (successMsg) {
        successMsg.style.display = 'block';
        form.reset();
        setTimeout(() => {
          successMsg.style.display = 'none';
        }, 5000);
      }
    });
  }

  /* ---- SCROLL-REVEAL ANIMATION ---- */
  const revealElements = document.querySelectorAll(
    '.fac-card, .class-card, .news-card, .act-card, .vm-card, .gal-item'
  );

  function revealOnScroll() {
    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 60) {
        el.style.opacity = '1';
        el.style.transform = el.style.transform.replace('translateY(24px)', '') || '';
      }
    });
  }

  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    el.style.transform = 'translateY(24px)';
  });

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  /* ---- ANIMATED STAT COUNTERS ---- */
  const stats = document.querySelectorAll('.stat-num');
  let counted = false;

  function animateCounters() {
    if (counted) return;
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      counted = true;
      stats.forEach(stat => {
        const target = stat.textContent;
        const num = parseInt(target.replace(/\D/g, ''));
        if (!isNaN(num) && num > 0) {
          const suffix = target.replace(/[\d]/g, '');
          let current = 0;
          const step = Math.ceil(num / 40);
          const timer = setInterval(() => {
            current = Math.min(current + step, num);
            stat.textContent = current + suffix;
            if (current >= num) clearInterval(timer);
          }, 40);
        }
      });
    }
  }

  window.addEventListener('scroll', animateCounters);
  animateCounters();

  /* ---- STICKY NAV SHRINK ON SCROLL ---- */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 100) {
      header.style.padding = '10px 24px';
    } else {
      header.style.padding = '14px 24px';
    }
  });

  /* ---- CURRENT YEAR IN FOOTER ---- */
  document.querySelectorAll('.footer-bottom span').forEach(el => {
    el.innerHTML = el.innerHTML.replace('2025', new Date().getFullYear());
  });

  console.log('Rama Devi English Medium School website loaded successfully.');
});
