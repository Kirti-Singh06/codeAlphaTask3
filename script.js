document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     Footer year
  ---------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ----------------------------------------------------------
     Mobile nav toggle
  ---------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----------------------------------------------------------
     Scroll-spy: highlight the nav link for the visible section
  ---------------------------------------------------------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('[data-nav]');

  if (sections.length && navAnchors.length && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navAnchors.forEach(a => {
              a.classList.toggle('is-active', a.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    sections.forEach(section => spy.observe(section));
  }

  /* ----------------------------------------------------------
     Scroll reveal animations
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll('[data-reveal]');

  // stagger project cards slightly for a nicer cascade
  document.querySelectorAll('.projects .project-card').forEach((card, i) => {
    card.style.setProperty('--reveal-delay', `${i * 0.08}s`);
  });

  if ('IntersectionObserver' in window) {
    const reveal = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(el => reveal.observe(el));
  } else {
    // fallback: show everything immediately
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ----------------------------------------------------------
     Nav background strengthens after scrolling past the hero
  ---------------------------------------------------------- */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => {
      nav.style.boxShadow = window.scrollY > 40 ? '0 1px 0 rgba(26,43,60,0.06)' : 'none';
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ----------------------------------------------------------
     Contact form
     NOTE: There's no backend wired up here. This just gives the
     user feedback locally. To actually receive messages, point
     the form at a service like Formspree or Netlify Forms —
     see README.md for the two-line change that requires.
  ---------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');

  if (form && formNote) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('#name').value.trim();
      if (!form.checkValidity()) {
        formNote.textContent = 'Please fill in every field with a valid value.';
        return;
      }
      formNote.textContent = `Thanks${name ? ', ' + name.split(' ')[0] : ''} — this demo form isn't connected to anything yet. See README.md to wire it up.`;
      form.reset();
    });
  }

});
