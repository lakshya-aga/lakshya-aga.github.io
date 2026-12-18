/* Shared site interactions: theme toggle, mobile menu, active nav link. */
(function () {
  const root = document.documentElement;

  document.querySelectorAll('.theme-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = root.classList.contains('light') ? 'dark' : 'light';
      root.classList.toggle('light', next === 'light');
      try { localStorage.setItem('theme', next); } catch (e) {}
      document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: next } }));
    });
  });

  const side = document.getElementById('side');
  const menuBtn = document.querySelector('.menu-btn');
  if (side && menuBtn) {
    menuBtn.addEventListener('click', () => {
      const open = side.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    side.querySelectorAll('.side-nav a').forEach((a) => {
      a.addEventListener('click', () => {
        side.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.side-nav a').forEach((a) => {
    if ((a.getAttribute('href') || '').toLowerCase() === path) a.classList.add('active');
  });
})();
