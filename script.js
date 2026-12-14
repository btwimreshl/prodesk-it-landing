(function () {
  'use strict';

  var body = document.body;

  function initTheme() {
    var toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    toggle.addEventListener('click', function () {
      var isDark = body.classList.toggle('theme-dark');
      toggle.setAttribute('aria-pressed', String(isDark));
      toggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    });
  }

  function initNav() {
    var hamburger = document.getElementById('hamburger');
    var nav = document.getElementById('primaryNav');
    if (!hamburger || !nav) return;

    function isOpen() {
      return body.classList.contains('nav-open');
    }

    function setOpen(open) {
      body.classList.toggle('nav-open', open);
      hamburger.setAttribute('aria-expanded', String(open));
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    hamburger.addEventListener('click', function () {
      setOpen(!isOpen());
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a') && isOpen()) setOpen(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        hamburger.focus();
      }
    });

    var desktop = window.matchMedia('(min-width: 861px)');
    function clearOnDesktop(event) {
      if (event.matches && isOpen()) setOpen(false);
    }
    if (typeof desktop.addEventListener === 'function') {
      desktop.addEventListener('change', clearOnDesktop);
    } else {
      desktop.addListener(clearOnDesktop);
    }
  }

  initTheme();
  initNav();
})();
