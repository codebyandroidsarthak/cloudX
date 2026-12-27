(function () {
      'use strict';

      // Set current year
      const yearEl = document.getElementById('year');
      if (yearEl) yearEl.textContent = new Date().getFullYear();

      // Sticky Navbar background on scroll
      const navbar = document.getElementById('navbar');
      window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
          navbar.classList.add('bg-[#070b14]/85', 'backdrop-blur-xl', 'border-slate-800/80');
        } else {
          navbar.classList.remove('bg-[#070b14]/85', 'backdrop-blur-xl', 'border-slate-800/80');
        }
      }, { passive: true });

      // Mobile Navigation Drawer
      const menuBtn = document.getElementById('menu-btn');
      const closeMenuBtn = document.getElementById('close-menu-btn');
      const drawer = document.getElementById('mobile-drawer');
      const overlay = document.getElementById('mobile-overlay');
      const mobileLinks = document.querySelectorAll('.mobile-link');

      function openDrawer() {
        overlay.classList.remove('hidden');
        requestAnimationFrame(() => overlay.classList.remove('opacity-0'));
        drawer.classList.remove('translate-x-full');
        menuBtn.setAttribute('aria-expanded', 'true');
      }

      function closeDrawer() {
        overlay.classList.add('opacity-0');
        drawer.classList.add('translate-x-full');
        menuBtn.setAttribute('aria-expanded', 'false');
        setTimeout(() => overlay.classList.add('hidden'), 300);
      }

      menuBtn.addEventListener('click', openDrawer);
      closeMenuBtn.addEventListener('click', closeDrawer);
      overlay.addEventListener('click', closeDrawer);
      mobileLinks.forEach((link) => link.addEventListener('click', closeDrawer));

      // Typing Animation in Hero
      const roles = [
        'Python Developer',
        'Backend Developer',
        'AWS Cloud Enthusiast',
        'Software Developer',
      ];
      const typedEl = document.getElementById('typed-role');
      let roleIdx = 0;
      let charIdx = 0;
      let isDeleting = false;

      function typeLoop() {
        const current = roles[roleIdx];
        if (isDeleting) {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
        } else {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
        }

        let delay = isDeleting ? 45 : 85;
        if (!isDeleting && charIdx === current.length) {
          delay = 1800;
          isDeleting = true;
        } else if (isDeleting && charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          delay = 350;
        }
        setTimeout(typeLoop, delay);
      }
      typedEl.textContent = '';
      setTimeout(typeLoop, 350);

      // Scroll Reveal via IntersectionObserver
      const reveals = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        reveals.forEach((el) => observer.observe(el));

        const sections = document.querySelectorAll('main section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        const sectionObserver = new IntersectionObserver((entries) => {
          const visibleEntry = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

          if (!visibleEntry) return;
          navLinks.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${visibleEntry.target.id}`;
            link.classList.toggle('active', isActive);
            if (isActive) link.setAttribute('aria-current', 'page');
            else link.removeAttribute('aria-current');
          });
        }, { rootMargin: '-20% 0px -65%', threshold: [0.05, 0.25, 0.5] });

        sections.forEach((section) => sectionObserver.observe(section));
      } else {
        reveals.forEach((el) => el.classList.add('visible'));
      }

      // Case Study Modal
      const modal = document.getElementById('case-study-modal');
      const openModalBtn = document.getElementById('open-case-study');
      const closeModalBtn = document.getElementById('close-modal-btn');

      function openModal() {
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      }
      function closeModal() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
      openModalBtn.addEventListener('click', openModal);
      closeModalBtn.addEventListener('click', closeModal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
      });

      // Resume download status
      const toast = document.getElementById('toast');
      let toastTimer;
      document.querySelectorAll('.resume-btn').forEach((btn) => {
        btn.addEventListener('click', (event) => {
          event.preventDefault();
          clearTimeout(toastTimer);

          fetch(btn.getAttribute('href'), { method: 'HEAD' })
            .then((response) => {
              if (response.ok) {
                const downloadLink = document.createElement('a');
                downloadLink.href = btn.getAttribute('href');
                downloadLink.download = 'SarthakCV.pdf';
                document.body.appendChild(downloadLink);
                downloadLink.click();
                downloadLink.remove();
                return;
              }

              toast.classList.remove('hidden');
              toastTimer = setTimeout(() => toast.classList.add('hidden'), 5000);
            })
            .catch(() => {
              toast.classList.remove('hidden');
              toastTimer = setTimeout(() => toast.classList.add('hidden'), 5000);
            });
        });
      });

      // Contact Form Validation + Honest mailto handoff
      const form = document.getElementById('contact-form');
      const notice = document.getElementById('form-notice');
      const mailtoLink = document.getElementById('mailto-link');

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');

        let valid = true;
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const checks = [
          { el: nameInput, ok: nameInput.value.trim().length > 0 },
          { el: emailInput, ok: emailPattern.test(emailInput.value.trim()) },
          { el: subjectInput, ok: subjectInput.value.trim().length > 0 },
          { el: messageInput, ok: messageInput.value.trim().length >= 10 },
        ];

        checks.forEach(({ el, ok }) => {
          const msg = el.parentElement.querySelector('.error-msg');
          if (!ok) {
            valid = false;
            el.classList.add('border-rose-500');
            if (msg) msg.classList.remove('hidden');
          } else {
            el.classList.remove('border-rose-500');
            if (msg) msg.classList.add('hidden');
          }
        });

        if (!valid) {
          notice.classList.add('hidden');
          return;
        }

        const subject = encodeURIComponent(subjectInput.value.trim());
        const body = encodeURIComponent(
          `Hi Sarthak,\n\n${messageInput.value.trim()}\n\nBest regards,\n${nameInput.value.trim()} (${emailInput.value.trim()})`
        );
        mailtoLink.href = `mailto:sarthakmalusare91@gmail.com?subject=${subject}&body=${body}`;
        notice.classList.remove('hidden');
      });
    })();
