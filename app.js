/* Hash Router & Application Entry Point */
(function () {
  var appRoot = document.getElementById('app');

  function parseRoute() {
    var raw = window.location.hash || '#/';
    // Allow smooth anchor links on landing page (#overview, #about, etc.)
    if (raw.charAt(0) === '#' && raw.charAt(1) !== '/') {
      return { path: '/', anchor: raw.slice(1), params: new URLSearchParams() };
    }
    var cleaned = raw.slice(1) || '/';
    var parts = cleaned.split('?');
    return {
      path: parts[0] || '/',
      anchor: null,
      params: new URLSearchParams(parts[1] || '')
    };
  }

  function route() {
    var parsed = parseRoute();
    var p = parsed.path;
    Machala.UI.closeModal();

    if (p === '/' || p === '') {
      Machala.Pages.Landing.render(appRoot);
      if (parsed.anchor) {
        setTimeout(function () {
          var target = document.getElementById(parsed.anchor);
          if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      } else {
        window.scrollTo(0, 0);
      }
      return;
    }

    if (p === '/loads') {
      Machala.Pages.Landing.renderPublicLoads(appRoot);
      window.scrollTo(0, 0);
      return;
    }

    if (p === '/login') {
      Machala.Pages.Auth.renderLogin(appRoot);
      window.scrollTo(0, 0);
      return;
    }

    if (p === '/register') {
      Machala.Pages.Auth.renderRegister(appRoot, parsed.params);
      window.scrollTo(0, 0);
      return;
    }

    if (p === '/shipper') {
      Machala.Pages.Shipper.render(appRoot, parsed.params);
      window.scrollTo(0, 0);
      return;
    }

    if (p === '/carrier') {
      Machala.Pages.Carrier.render(appRoot, parsed.params);
      window.scrollTo(0, 0);
      return;
    }

    // Fallback to home
    window.location.hash = '#/';
  }

  window.addEventListener('hashchange', route);
  document.addEventListener('DOMContentLoaded', route);
  if (document.readyState !== 'loading') route();
})();
