// Interactions, mobile navigation, and GA4 conversion tracking for Pawsitive Hope
(function () {
  function currentPage() {
    const raw = (window.location.pathname || '').split('/').pop() || '';
    if (!raw || raw === 'index.html') return 'index';
    return raw.replace(/\.html$/i, '');
  }

  function sendEvent(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params || {});
    } else if (window.dataLayer) {
      window.dataLayer.push(Object.assign({ event: name }, params || {}));
    }
  }

  function donateDestination(href) {
    const value = href.toLowerCase();
    if (value.includes('paypal.me') || value.includes('paypal.com')) return 'PayPal';
    if (value.includes('amazon.com')) return 'Amazon';
    if (value.includes('chewy.com')) return 'Chewy';
    if (value.includes('shopraise.com')) return 'ShopRaise';
    if (value.includes('oplates.com')) return 'OPlates';
    return null;
  }

  function trackConversionClick(event) {
    const link = event.target.closest('a[href]');
    if (!link) return;

    const href = link.getAttribute('href') || '';
    const absolute = link.href || href;
    const page = currentPage();

    if (/petfinder\.com/i.test(absolute)) {
      sendEvent('petfinder_click', {
        link_url: absolute,
        transport_type: 'beacon'
      });
      return;
    }

    const destination = donateDestination(absolute);
    if (destination) {
      sendEvent('donate_click', {
        destination: destination,
        link_url: absolute,
        transport_type: 'beacon'
      });
      return;
    }

    if (/^mailto:/i.test(href)) {
      if (page === 'foster') {
        sendEvent('foster_interest_click', {
          link_url: href,
          transport_type: 'beacon'
        });
      } else if (page === 'volunteer') {
        sendEvent('volunteer_interest_click', {
          link_url: href,
          transport_type: 'beacon'
        });
      } else {
        sendEvent('contact_email_click', {
          link_url: href,
          transport_type: 'beacon'
        });
      }
    }
  }

  function setupMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const menu = document.getElementById('site-menu');
    if (!toggle || !menu) return;

    const setMenuOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };

    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      setMenuOpen(open);
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (toggle.contains(event.target) || menu.contains(event.target)) return;
      setMenuOpen(false);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        if (typeof target.focus === 'function') {
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
      });
    });

    setupMobileNav();
    document.addEventListener('click', trackConversionClick);
  });
})();
