(() => {
  const nav = document.getElementById('mainNav');
  const navMenu = document.getElementById('navMenu');
  const backToTop = document.getElementById('backToTop');
  const year = document.getElementById('year');
  const form = document.getElementById('contactForm');
  const toastEl = document.getElementById('toast');
  const toastBody = document.getElementById('toastBody');

  if (year) year.textContent = String(new Date().getFullYear());

  // Close mobile menu after clicking a nav link + smooth scroll with offset.
  document.querySelectorAll('#mainNav a.nav-link, .scroll-hint').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#')) return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const navHeight = nav ? nav.getBoundingClientRect().height : 80;
      const top = window.scrollY + target.getBoundingClientRect().top - navHeight + 8;
      window.scrollTo({ top, behavior: 'smooth' });

      const bsCollapse = window.bootstrap?.Collapse?.getInstance(navMenu);
      if (bsCollapse) bsCollapse.hide();
    });
  });

  // Back-to-top visibility
  const updateBackToTop = () => {
    if (!backToTop) return;
    const show = window.scrollY > 500;
    backToTop.classList.toggle('opacity-0', !show);
    backToTop.classList.toggle('pe-none', !show);
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  updateBackToTop();

  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Refresh scrollspy after images load (layout changes)
  window.addEventListener('load', () => {
    const spy = window.bootstrap?.ScrollSpy?.getOrCreateInstance(document.body, { target: '#mainNav' });
    spy?.refresh?.();
  });

  // Contact form (demo): simple validation + toast
  const showToast = (message) => {
    if (toastBody) toastBody.textContent = message;
    const toast = window.bootstrap?.Toast?.getOrCreateInstance(toastEl, { delay: 2600 });
    toast?.show?.();
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      showToast('Please fill the form correctly.');
      return;
    }

    const name = (form.querySelector('#name')?.value || '').trim();
    form.reset();
    form.classList.remove('was-validated');
    showToast(name ? `Thanks, ${name}! Your message was sent.` : 'Message sent!');
  });
})();

