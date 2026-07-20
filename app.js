/* ==========================================================================
   KWM AUTO — Link in Bio
   Vanilla JavaScript. No frameworks, no external libraries.
   Handles: loading screen, sticky header, scroll reveal, ripple effect,
   and the scroll-to-top control.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ------------------------------------------------------------------
     1) LOADING SCREEN
     Hide the loader once the page (including images) has fully loaded,
     with a small minimum delay so the animation does not just flash.
     ------------------------------------------------------------------ */
  var loader = document.getElementById('loader');

  function hideLoader() {
    if (loader) {
      loader.classList.add('is-hidden');
    }
  }

  var loaderMinDelay = 500; // ms, keeps the loading screen from flashing
  var loaderStart = Date.now();

  window.addEventListener('load', function () {
    var elapsed = Date.now() - loaderStart;
    var remaining = Math.max(0, loaderMinDelay - elapsed);
    setTimeout(hideLoader, remaining);
  });

  // Fallback: never let the loader stay stuck if 'load' fires unusually late
  setTimeout(hideLoader, 4000);

  /* ------------------------------------------------------------------
     2) STICKY MINI HEADER
     Appears once the visitor scrolls past the hero, gains a background
     border once scrolled further, for a lightweight sense of orientation.
     ------------------------------------------------------------------ */
  var topbar = document.getElementById('topbar');
  var heroHeight = window.innerHeight;

  function updateTopbar() {
    var scrollY = window.scrollY || window.pageYOffset;
    if (!topbar) return;

    if (scrollY > heroHeight * 0.6) {
      topbar.classList.add('is-visible');
    } else {
      topbar.classList.remove('is-visible');
    }

    if (scrollY > 40) {
      topbar.classList.add('is-scrolled');
    } else {
      topbar.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateTopbar, { passive: true });
  updateTopbar();

  /* ------------------------------------------------------------------
     3) SCROLL REVEAL (Intersection Observer)
     Sections and cards fade and rise into place as they enter the
     viewport. Runs once per element, then unobserves for performance.
     ------------------------------------------------------------------ */
  var revealTargets = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealTargets.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver support
    revealTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ------------------------------------------------------------------
     4) RIPPLE EFFECT
     Adds a soft expanding circle at the point of contact for every
     element marked with [data-ripple], reinforcing the "tap" feedback
     expected from a link-in-bio button.
     ------------------------------------------------------------------ */
  var rippleTargets = document.querySelectorAll('[data-ripple]');

  rippleTargets.forEach(function (el) {
    el.style.position = el.style.position || 'relative';

    el.addEventListener('click', function (event) {
      var rect = el.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height) * 1.6;

      var x = (event.clientX ? event.clientX - rect.left : rect.width / 2) - size / 2;
      var y = (event.clientY ? event.clientY - rect.top : rect.height / 2) - size / 2;

      var ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.width = size + 'px';
      ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      el.appendChild(ripple);

      window.setTimeout(function () {
        ripple.remove();
      }, 700);
    });
  });

  /* ------------------------------------------------------------------
     5) SCROLL TO TOP
     Appears after the visitor scrolls down a full viewport height,
     scrolls smoothly back to the top of the page when pressed.
     ------------------------------------------------------------------ */
  var scrollTopBtn = document.getElementById('scrolltop');

  function updateScrollTopVisibility() {
    if (!scrollTopBtn) return;
    var scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > window.innerHeight) {
      scrollTopBtn.classList.add('is-visible');
    } else {
      scrollTopBtn.classList.remove('is-visible');
    }
  }

  window.addEventListener('scroll', updateScrollTopVisibility, { passive: true });
  updateScrollTopVisibility();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     6) RECALCULATE ON RESIZE
     Keeps the hero-height based header trigger accurate if the
     viewport is resized (e.g. mobile orientation change).
     ------------------------------------------------------------------ */
  window.addEventListener('resize', function () {
    heroHeight = window.innerHeight;
    updateTopbar();
    updateScrollTopVisibility();
  });

});
