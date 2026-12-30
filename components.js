/* Reusable UI Helpers, Modals, Toasts & Brand Components */
window.Machala = window.Machala || {};

Machala.UI = (function () {
  var esc = function (str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  var formatPkr = function (amount) {
    var num = Number(amount) || 0;
    return 'PKR ' + num.toLocaleString('en-PK');
  };

  var formatDate = function (isoOrDate) {
    if (!isoOrDate) return '—';
    var d = new Date(isoOrDate.length === 10 ? isoOrDate + 'T00:00:00' : isoOrDate);
    if (isNaN(d.getTime())) return String(isoOrDate);
    return d.toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  var formatDateTime = function (iso) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('en-PK', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  var timeAgo = function (iso) {
    if (!iso) return '';
    var diffMs = Date.now() - new Date(iso).getTime();
    var mins = Math.floor(diffMs / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return mins + 'm ago';
    var hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + 'h ago';
    var days = Math.floor(hrs / 24);
    return days + 'd ago';
  };

  var statusBadge = function (status) {
    var map = {
      'Open': 'badge-blue',
      'Pending': 'badge-amber',
      'Booked': 'badge-teal',
      'Accepted': 'badge-green',
      'Confirmed': 'badge-blue',
      'Driver Assigned': 'badge-blue',
      'Picked Up': 'badge-teal',
      'In Transit': 'badge-teal',
      'Delivered': 'badge-green',
      'Completed': 'badge-green',
      'Rejected': 'badge-red',
      'Cancelled': 'badge-red',
      'Withdrawn': 'badge-slate'
    };
    var cls = map[status] || 'badge-slate';
    return '<span class="badge ' + cls + '"><span class="badge-dot"></span>' + esc(status) + '</span>';
  };

  var brandLogo = function (onClickAttr) {
    return (
      '<a href="#/" class="brand-logo" ' + (onClickAttr || '') + '>' +
        '<span class="brand-mark">' + Machala.Icons.logoMark(24) + '</span>' +
        '<span class="brand-text">' +
          '<span class="brand-name">MACHALA <span>CARGO</span></span>' +
          '<span class="brand-sub">B2B FREIGHT MARKETPLACE</span>' +
        '</span>' +
      '</a>'
    );
  };

  var initials = function (name) {
    return String(name || 'MC')
      .replace(/\(.*?\)/g, '')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(function (p) { return p.charAt(0).toUpperCase(); })
      .join('') || 'MC';
  };

  var toast = function (title, message, type) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    var kind = type || 'info';
    var icon = kind === 'success' ? Machala.Icons.checkCircle
      : kind === 'error' ? Machala.Icons.alert
      : kind === 'warning' ? Machala.Icons.alert
      : Machala.Icons.info;
    var color = kind === 'success' ? '#4ade80'
      : kind === 'error' ? '#f87171'
      : kind === 'warning' ? '#fbbf24'
      : '#38bdf8';

    var el = document.createElement('div');
    el.className = 'toast toast-' + kind;
    el.innerHTML =
      '<div class="toast-icon" style="width:19px;height:19px;color:' + color + '">' + icon + '</div>' +
      '<div>' +
        '<div class="toast-title">' + esc(title) + '</div>' +
        (message ? '<div class="toast-msg">' + esc(message) + '</div>' : '') +
      '</div>';
    root.appendChild(el);
    setTimeout(function () {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(function () { el.remove(); }, 220);
    }, 3600);
  };

  var openModal = function (opts) {
    var root = document.getElementById('modal-root');
    if (!root) return;
    var sizeClass = opts.size === 'xl' ? 'modal-xl' : opts.size === 'lg' ? 'modal-lg' : '';
    root.innerHTML =
      '<div class="modal-backdrop" id="active-modal-backdrop">' +
        '<div class="modal-dialog ' + sizeClass + '" role="dialog" aria-modal="true" aria-labelledby="modal-title-el">' +
          '<div class="modal-header">' +
            '<div>' +
              '<h3 class="modal-title" id="modal-title-el">' + esc(opts.title || '') + '</h3>' +
              (opts.subtitle ? '<p class="modal-subtitle">' + esc(opts.subtitle) + '</p>' : '') +
            '</div>' +
            '<button type="button" class="modal-close" id="modal-close-btn" aria-label="Close">' +
              '<span style="width:18px;height:18px;display:block">' + Machala.Icons.x + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="modal-body" id="modal-body-slot">' + (opts.bodyHtml || '') + '</div>' +
          (opts.footerHtml !== undefined ? '<div class="modal-footer">' + opts.footerHtml + '</div>' : '') +
        '</div>' +
      '</div>';

    var close = function () { root.innerHTML = ''; };
    document.getElementById('modal-close-btn').onclick = close;
    document.getElementById('active-modal-backdrop').onclick = function (e) {
      if (e.target.id === 'active-modal-backdrop') close();
    };
    if (opts.onMount) opts.onMount(root, close);
    return close;
  };

  var closeModal = function () {
    var root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  };

  var confirmDialog = function (opts) {
    var btnCls = opts.danger ? 'btn-danger' : 'btn-primary';
    openModal({
      title: opts.title || 'Confirm Action',
      subtitle: opts.subtitle || '',
      bodyHtml: '<p class="text-light" style="font-size:0.94rem;line-height:1.65;">' + esc(opts.message) + '</p>',
      footerHtml:
        '<button type="button" class="btn btn-secondary" id="cfm-cancel">Cancel</button>' +
        '<button type="button" class="btn ' + btnCls + '" id="cfm-ok">' + esc(opts.confirmLabel || 'Confirm') + '</button>',
      onMount: function (_root, close) {
        document.getElementById('cfm-cancel').onclick = close;
        document.getElementById('cfm-ok').onclick = function () {
          close();
          if (opts.onConfirm) opts.onConfirm();
        };
      }
    });
  };

  var pakistanCorridorSvg = function () {
    return (
      '<div class="corridor-map-card">' +
        '<div class="flex items-center justify-between gap-2 mb-2 flex-wrap">' +
          '<div>' +
            '<div class="text-xs text-teal fw-600" style="letter-spacing:0.08em;text-transform:uppercase;">National Freight Corridors</div>' +
            '<div class="text-white fw-700" style="font-size:1.05rem;">Connecting Major Pakistani Trade Hubs</div>' +
          '</div>' +
          '<span class="badge badge-demo">Illustrative Network</span>' +
        '</div>' +
        '<svg class="corridor-svg" viewBox="0 0 600 340" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrative diagram of major freight routes connecting Pakistani cities">' +
          '<defs>' +
            '<linearGradient id="routeGrad" x1="180" y1="300" x2="430" y2="55" gradientUnits="userSpaceOnUse">' +
              '<stop stop-color="#2589FF"/>' +
              '<stop offset="1" stop-color="#19A7A1"/>' +
            '</linearGradient>' +
            '<pattern id="miniGrid" width="30" height="30" patternUnits="userSpaceOnUse">' +
              '<path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(76,161,255,0.08)" stroke-width="1"/>' +
            '</pattern>' +
          '</defs>' +
          '<rect width="600" height="340" rx="14" fill="url(#miniGrid)"/>' +
          '<!-- Stylized corridor outline -->' +
          '<path d="M125 268 L178 292 L248 265 L322 212 L396 164 L446 112 L428 62 L352 54 L274 88 L208 156 L142 208 Z" fill="rgba(20,43,74,0.45)" stroke="rgba(76,161,255,0.28)" stroke-width="1.5"/>' +
          '<!-- Connecting freight routes -->' +
          '<path d="M188 286 L236 250 L292 208 L368 176 L418 142 L404 92 L338 82" stroke="url(#routeGrad)" stroke-width="2.6" class="route-line-anim"/>' +
          '<path d="M188 286 L154 218 L292 208" stroke="rgba(25,167,161,0.55)" stroke-width="1.8" stroke-dasharray="4 5"/>' +
          '<path d="M368 176 L434 152 L404 92" stroke="rgba(37,137,255,0.6)" stroke-width="1.8" stroke-dasharray="4 5"/>' +
          '<!-- City nodes -->' +
          '<g fill="#ffffff" font-family="Poppins, sans-serif" font-size="11.5" font-weight="600">' +
            '<circle cx="188" cy="286" r="7" fill="#2589FF"/><circle cx="188" cy="286" r="13" fill="rgba(37,137,255,0.2)"/><text x="204" y="290">Karachi</text>' +
            '<circle cx="236" cy="250" r="4.5" fill="#19A7A1"/><text x="247" y="254" fill="#cdd7e6" font-size="10.5">Hyderabad</text>' +
            '<circle cx="154" cy="218" r="5" fill="#4CA1FF"/><text x="96" y="222" fill="#cdd7e6">Quetta</text>' +
            '<circle cx="292" cy="208" r="6" fill="#2589FF"/><text x="304" y="212">Multan</text>' +
            '<circle cx="368" cy="176" r="6" fill="#19A7A1"/><text x="380" y="180">Faisalabad</text>' +
            '<circle cx="434" cy="152" r="7" fill="#2589FF"/><circle cx="434" cy="152" r="13" fill="rgba(37,137,255,0.2)"/><text x="448" y="156">Lahore</text>' +
            '<circle cx="404" cy="92" r="6.5" fill="#19A7A1"/><circle cx="404" cy="92" r="12" fill="rgba(25,167,161,0.2)"/><text x="418" y="96">Islamabad</text>' +
            '<circle cx="338" cy="82" r="5.5" fill="#4CA1FF"/><text x="266" y="86">Peshawar</text>' +
          '</g>' +
          '<text x="24" y="318" fill="#667892" font-family="Poppins, sans-serif" font-size="10">Not live GPS telemetry — schematic overview of Pakistan B2B trade corridors.</text>' +
        '</svg>' +
      '</div>'
    );
  };

  var cityOptions = function (selected, includeAllLabel) {
    var html = includeAllLabel ? '<option value="">' + esc(includeAllLabel) + '</option>' : '';
    Machala.CITIES.forEach(function (city) {
      html += '<option value="' + esc(city) + '"' + (selected === city ? ' selected' : '') + '>' + esc(city) + '</option>';
    });
    return html;
  };

  var vehicleOptions = function (selected, includeAllLabel) {
    var html = includeAllLabel ? '<option value="">' + esc(includeAllLabel) + '</option>' : '';
    Machala.VEHICLE_TYPES.forEach(function (v) {
      html += '<option value="' + esc(v) + '"' + (selected === v ? ' selected' : '') + '>' + esc(v) + '</option>';
    });
    return html;
  };

  return {
    esc: esc,
    formatPkr: formatPkr,
    formatDate: formatDate,
    formatDateTime: formatDateTime,
    timeAgo: timeAgo,
    statusBadge: statusBadge,
    brandLogo: brandLogo,
    initials: initials,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    confirmDialog: confirmDialog,
    pakistanCorridorSvg: pakistanCorridorSvg,
    cityOptions: cityOptions,
    vehicleOptions: vehicleOptions
  };
})();
