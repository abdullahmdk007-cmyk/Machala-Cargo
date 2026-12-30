/* Shipper Dashboard (Role-Isolated) */
window.Machala = window.Machala || {};
Machala.Pages = Machala.Pages || {};

Machala.Pages.Shipper = (function () {
  var activeTab = 'overview';
  var loadFilter = 'All';
  var compareLoadId = null;

  function renderOverview(user) {
    var state = Machala.Store.getState();
    var myLoads = state.loads.filter(function (l) { return l.shipperId === user.id; });
    var myLoadIds = myLoads.map(function (l) { return l.id; });
    var pendingOffers = state.offers.filter(function (o) { return myLoadIds.indexOf(o.loadId) !== -1 && o.status === 'Pending'; });
    var activeBookings = state.bookings.filter(function (b) { return b.shipperId === user.id && b.status !== 'Completed'; });
    var completed = state.bookings.filter(function (b) { return b.shipperId === user.id && b.status === 'Completed'; });
    var openLoads = myLoads.filter(function (l) { return l.status === 'Open'; });

    return (
      '<div class="page-header">' +
        '<div>' +
          '<h2>Welcome, ' + Machala.UI.esc(user.fullName.replace(' (Demo)', '')) + '</h2>' +
          '<p>' + Machala.UI.esc(user.companyName) + ' &bull; ' + Machala.UI.esc(user.city) + ', Pakistan</p>' +
        '</div>' +
        '<button type="button" class="btn btn-primary" data-go-tab="post-load">' + Machala.Icons.plus + ' Post a New Load</button>' +
      '</div>' +

      '<div class="kpi-grid">' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Open Loads</span><div class="kpi-icon">' + Machala.Icons.box + '</div></div><div class="kpi-value">' + openLoads.length + '</div><div class="kpi-sub">' + myLoads.length + ' total posted</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Pending Offers</span><div class="kpi-icon teal">' + Machala.Icons.offer + '</div></div><div class="kpi-value">' + pendingOffers.length + '</div><div class="kpi-sub">Awaiting your review</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Active Bookings</span><div class="kpi-icon">' + Machala.Icons.truck + '</div></div><div class="kpi-value">' + activeBookings.length + '</div><div class="kpi-sub">Confirmed or in transit</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Completed Shipments</span><div class="kpi-icon teal">' + Machala.Icons.checkCircle + '</div></div><div class="kpi-value">' + completed.length + '</div><div class="kpi-sub">Eligible for reviews</div></div>' +
      '</div>' +

      '<div class="dual-grid">' +
        '<div class="card">' +
          '<div class="flex items-center justify-between mb-4"><h3 style="font-size:1.05rem;">Recent Pending Offers</h3><button type="button" class="text-xs text-electric fw-600" data-go-tab="offers">Compare All &rarr;</button></div>' +
          (pendingOffers.length
            ? '<div class="flex-col gap-3">' + pendingOffers.slice(0, 4).map(function (o) {
                var load = myLoads.find(function (l) { return l.id === o.loadId; });
                var carrier = Machala.Store.getUserById(o.carrierId);
                return (
                  '<div style="padding:12px 14px;border-radius:10px;background:rgba(8,17,31,0.68);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
                    '<div><div class="text-sm fw-600 text-white">' + Machala.UI.esc(carrier ? carrier.companyName : 'Carrier') + '</div><div class="text-xs text-muted mt-1">' + Machala.UI.esc(load ? (load.id + ' • ' + load.pickupCity + ' → ' + load.deliveryCity) : o.loadId) + '</div></div>' +
                    '<div style="text-align:right;"><div class="text-sm fw-700 text-teal">' + Machala.UI.formatPkr(o.pricePkr) + '</div><div class="text-xs text-muted">' + Machala.UI.esc(o.vehicleType) + '</div></div>' +
                  '</div>'
                );
              }).join('') + '</div>'
            : '<p class="text-sm text-muted">No pending offers right now. Publish a load or switch to the Demo Carrier account to submit a sample offer.</p>') +
        '</div>' +

        '<div class="card">' +
          '<div class="flex items-center justify-between mb-4"><h3 style="font-size:1.05rem;">Active Bookings</h3><button type="button" class="text-xs text-electric fw-600" data-go-tab="bookings">Manage &rarr;</button></div>' +
          (activeBookings.length
            ? '<div class="flex-col gap-3">' + activeBookings.map(function (b) {
                var load = state.loads.find(function (l) { return l.id === b.loadId; });
                return (
                  '<div style="padding:12px 14px;border-radius:10px;background:rgba(8,17,31,0.68);border:1px solid var(--border-subtle);">' +
                    '<div class="flex items-center justify-between gap-2"><strong class="text-sm text-white">' + b.id + ' • ' + Machala.UI.esc(load ? (load.pickupCity + ' → ' + load.deliveryCity) : b.loadId) + '</strong>' + Machala.UI.statusBadge(b.status) + '</div>' +
                    '<div class="flex items-center justify-between mt-2"><span class="text-xs text-muted">' + Machala.UI.formatPkr(b.agreedPricePkr) + '</span><button type="button" class="text-xs text-electric fw-600" data-open-booking="' + b.id + '">View Timeline &rarr;</button></div>' +
                  '</div>'
                );
              }).join('') + '</div>'
            : '<p class="text-sm text-muted">No active bookings yet. Accept a carrier offer to create a confirmed booking.</p>') +
        '</div>' +
      '</div>' +

      '<div class="card" style="border-style:dashed;border-color:rgba(76,161,255,0.28);">' +
        '<div class="flex items-center justify-between gap-3 flex-wrap">' +
          '<div class="flex items-center gap-3">' +
            '<div class="kpi-icon"><span style="width:18px;height:18px;display:block">' + Machala.Icons.sparkle + '</span></div>' +
            '<div><div class="text-sm fw-700 text-white">AI Bid Comparison Assistant <span class="badge badge-slate" style="margin-left:6px;">Coming Soon</span></div><p class="text-xs text-muted mt-1">Future decision-support to summarize visible carrier bids and cargo notes. You will always retain final carrier selection authority.</p></div>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderPostLoad() {
    var today = new Date().toISOString().slice(0, 10);
    var defaultDelivery = (function () { var d = new Date(); d.setDate(d.getDate() + 3); return d.toISOString().slice(0, 10); })();
    return (
      '<div class="page-header">' +
        '<div><h2>Post a New Load</h2><p>Published loads immediately appear in My Loads and in the Carrier Available Loads marketplace.</p></div>' +
      '</div>' +
      '<form class="card" id="post-load-form" novalidate>' +
        '<div id="post-load-err" style="display:none;margin-bottom:14px;"></div>' +
        '<div class="form-grid">' +
          '<div class="form-group form-full">' +
            '<label class="form-label" for="ld-title">Load Title <span class="req">*</span></label>' +
            '<input id="ld-title" class="form-control" required placeholder="e.g., Palletized Electronics Cartons — Warehouse Transfer" />' +
          '</div>' +
          '<div class="form-group form-full">' +
            '<label class="form-label" for="ld-desc">Cargo Description <span class="req">*</span></label>' +
            '<textarea id="ld-desc" class="form-control" required placeholder="Describe packaging, pallet count, fragility, loading dock availability..."></textarea>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-pickup-city">Pickup Location (City) <span class="req">*</span></label>' +
            '<select id="ld-pickup-city" class="form-control">' + Machala.UI.cityOptions('Lahore') + '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-delivery-city">Delivery Location (City) <span class="req">*</span></label>' +
            '<select id="ld-delivery-city" class="form-control">' + Machala.UI.cityOptions('Karachi') + '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-pickup-addr">Pickup Address / Zone</label>' +
            '<input id="ld-pickup-addr" class="form-control" placeholder="e.g., Sundar Industrial Estate, Gate 2" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-delivery-addr">Delivery Address / Zone</label>' +
            '<input id="ld-delivery-addr" class="form-control" placeholder="e.g., Korangi Industrial Area" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-weight">Cargo Weight (Metric Tons) <span class="req">*</span></label>' +
            '<input id="ld-weight" type="number" step="0.5" min="0.5" class="form-control" required placeholder="e.g., 16" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-dims">Cargo Dimensions (where applicable)</label>' +
            '<input id="ld-dims" class="form-control" placeholder="e.g., 16 pallets (1.2m × 1.0m) or 20ft FCL" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-vehicle">Required Vehicle Type <span class="req">*</span></label>' +
            '<select id="ld-vehicle" class="form-control">' + Machala.UI.vehicleOptions('20ft Container') + '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-equipment">Required Equipment</label>' +
            '<select id="ld-equipment" class="form-control">' +
              Machala.EQUIPMENT_OPTIONS.map(function (eq) { return '<option>' + eq + '</option>'; }).join('') +
            '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-pickup-date">Pickup Date <span class="req">*</span></label>' +
            '<input id="ld-pickup-date" type="date" class="form-control" required value="' + today + '" />' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="ld-delivery-date">Expected Delivery Date</label>' +
            '<input id="ld-delivery-date" type="date" class="form-control" value="' + defaultDelivery + '" />' +
          '</div>' +
          '<div class="form-group form-full">' +
            '<label class="form-label" for="ld-instructions">Special Instructions</label>' +
            '<textarea id="ld-instructions" class="form-control" placeholder="Entry gate notes, CNIC/registration docs, stacking restrictions, contact window..."></textarea>' +
          '</div>' +
          '<div class="form-group form-full">' +
            '<label class="form-label" for="ld-file">Optional Cargo Image or Document (Demo Metadata)</label>' +
            '<input id="ld-file" type="file" class="form-control" accept="image/*,.pdf,.doc,.docx" />' +
            '<span class="form-hint">In this prototype only the selected filename is stored locally. Cloud file uploads require backend storage.</span>' +
          '</div>' +
        '</div>' +
        '<div class="flex items-center justify-end gap-3 mt-6 flex-wrap">' +
          '<button type="button" class="btn btn-secondary" data-go-tab="my-loads">Cancel</button>' +
          '<button type="submit" class="btn btn-primary btn-lg">' + Machala.Icons.plus + ' Publish Load</button>' +
        '</div>' +
      '</form>'
    );
  }

  function renderMyLoads(user) {
    var state = Machala.Store.getState();
    var all = state.loads.filter(function (l) { return l.shipperId === user.id; });
    var filtered = loadFilter === 'All' ? all : all.filter(function (l) { return l.status === loadFilter; });

    return (
      '<div class="page-header">' +
        '<div><h2>My Loads</h2><p>Manage published shipments, inspect received offers, or cancel open loads.</p></div>' +
        '<button type="button" class="btn btn-primary btn-sm" data-go-tab="post-load">' + Machala.Icons.plus + ' Post New Load</button>' +
      '</div>' +
      '<div class="sub-tabs">' +
        ['All', 'Open', 'Booked', 'Completed', 'Cancelled'].map(function (st) {
          return '<button type="button" class="sub-tab ' + (loadFilter === st ? 'active' : '') + '" data-ld-filter="' + st + '">' + st + '</button>';
        }).join('') +
      '</div>' +
      (filtered.length
        ? '<div class="load-cards-grid">' + filtered.map(function (l) {
            var pendingCnt = state.offers.filter(function (o) { return o.loadId === l.id && o.status === 'Pending'; }).length;
            var totalCnt = state.offers.filter(function (o) { return o.loadId === l.id; }).length;
            return (
              '<article class="load-card">' +
                '<div class="flex items-center justify-between gap-2">' +
                  '<span class="text-xs text-muted" style="font-family:var(--font-mono);">' + l.id + '</span>' +
                  '<div class="flex gap-2">' + (l.isSample ? '<span class="badge badge-demo">Sample</span>' : '') + Machala.UI.statusBadge(l.status) + '</div>' +
                '</div>' +
                '<h3 style="font-size:1.06rem;">' + Machala.UI.esc(l.title) + '</h3>' +
                '<div class="load-route"><span>' + Machala.UI.esc(l.pickupCity) + '</span><span class="load-route-arrow"></span><span>' + Machala.UI.esc(l.deliveryCity) + '</span></div>' +
                '<div class="load-specs">' +
                  '<div class="spec-item"><span class="spec-label">Weight</span><span class="spec-value">' + l.weightTons + ' Tons</span></div>' +
                  '<div class="spec-item"><span class="spec-label">Vehicle</span><span class="spec-value">' + Machala.UI.esc(l.vehicleType) + '</span></div>' +
                  '<div class="spec-item"><span class="spec-label">Pickup</span><span class="spec-value">' + Machala.UI.formatDate(l.pickupDate) + '</span></div>' +
                  '<div class="spec-item"><span class="spec-label">Offers</span><span class="spec-value">' + pendingCnt + ' pending / ' + totalCnt + ' total</span></div>' +
                '</div>' +
                '<div class="load-card-footer">' +
                  '<div class="flex gap-2 flex-wrap">' +
                    (totalCnt ? '<button type="button" class="btn btn-teal btn-xs" data-view-offers-for="' + l.id + '">Offers (' + totalCnt + ')</button>' : '') +
                    (l.bookingId ? '<button type="button" class="btn btn-secondary btn-xs" data-open-booking="' + l.bookingId + '">Booking</button>' : '') +
                  '</div>' +
                  '<div class="flex gap-2">' +
                    (l.status === 'Open' ? '<button type="button" class="btn btn-danger btn-xs" data-cancel-load="' + l.id + '">Cancel</button>' : '') +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join('') + '</div>'
        : '<div class="empty-state"><h3>No loads in this view</h3><p>Post a new shipment requirement to start receiving transport offers from carriers.</p><button type="button" class="btn btn-primary btn-sm" data-go-tab="post-load">Post a Load</button></div>')
    );
  }

  function renderReceivedOffers(user) {
    var state = Machala.Store.getState();
    var myLoads = state.loads.filter(function (l) {
      return l.shipperId === user.id && state.offers.some(function (o) { return o.loadId === l.id; });
    });

    if (!myLoads.length) {
      return (
        '<div class="page-header"><div><h2>Received Offers</h2><p>Compare carrier quotes and retain full control over selection.</p></div></div>' +
        '<div class="empty-state"><h3>No carrier offers received yet</h3><p>Publish a load or switch to the Demo Carrier account to submit a sample PKR offer on your loads.</p></div>'
      );
    }

    if (!compareLoadId || !myLoads.some(function (l) { return l.id === compareLoadId; })) {
      compareLoadId = myLoads[0].id;
    }

    var selectedLoad = myLoads.find(function (l) { return l.id === compareLoadId; });
    var offers = state.offers.filter(function (o) { return o.loadId === selectedLoad.id; });

    return (
      '<div class="page-header">' +
        '<div><h2>Received Offers &amp; Comparison</h2><p>Review PKR quotes alongside vehicle, capacity, schedule, and carrier details. Selection is always manual.</p></div>' +
        '<button type="button" class="btn btn-secondary btn-sm" id="btn-compare-modal">' + Machala.Icons.scale + ' Side-by-Side Matrix</button>' +
      '</div>' +
      '<div class="sub-tabs">' +
        myLoads.map(function (l) {
          var pCount = state.offers.filter(function (o) { return o.loadId === l.id && o.status === 'Pending'; }).length;
          return '<button type="button" class="sub-tab ' + (l.id === compareLoadId ? 'active' : '') + '" data-cmp-load="' + l.id + '">' + l.id + ': ' + Machala.UI.esc(l.pickupCity) + ' → ' + Machala.UI.esc(l.deliveryCity) + (pCount ? ' (' + pCount + ')' : '') + '</button>';
        }).join('') +
      '</div>' +
      '<div class="card">' +
        '<div class="flex items-center justify-between gap-2 flex-wrap">' +
          '<div><h3 style="font-size:1.12rem;">' + Machala.UI.esc(selectedLoad.title) + '</h3><p class="text-xs text-muted mt-1">' + selectedLoad.id + ' &bull; ' + selectedLoad.weightTons + ' Tons &bull; Required: ' + Machala.UI.esc(selectedLoad.vehicleType) + ' &bull; Pickup: ' + Machala.UI.formatDate(selectedLoad.pickupDate) + '</p></div>' +
          Machala.UI.statusBadge(selectedLoad.status) +
        '</div>' +
        '<div class="table-wrap mt-4">' +
          '<table class="data-table">' +
            '<thead><tr><th>Carrier / Company</th><th>Offered Price</th><th>Vehicle / Capacity</th><th>Est. Pickup / Delivery</th><th>Status</th><th>Actions</th></tr></thead>' +
            '<tbody>' +
              offers.map(function (o) {
                var c = Machala.Store.getUserById(o.carrierId);
                return (
                  '<tr>' +
                    '<td><div class="fw-600 text-white">' + Machala.UI.esc(c ? c.companyName : 'Carrier') + '</div><div class="text-xs text-muted">' + Machala.UI.esc(c ? c.city : '') + '</div></td>' +
                    '<td><strong class="text-teal">' + Machala.UI.formatPkr(o.pricePkr) + '</strong></td>' +
                    '<td><div>' + Machala.UI.esc(o.vehicleType) + '</div><div class="text-xs text-muted">Cap: ' + Machala.UI.esc(o.availableCapacity) + '</div></td>' +
                    '<td><div class="text-xs">P: ' + Machala.UI.esc(o.estPickupTime) + '</div><div class="text-xs text-muted">D: ' + Machala.UI.esc(o.estDeliveryTime) + '</div></td>' +
                    '<td>' + Machala.UI.statusBadge(o.status) + '</td>' +
                    '<td><div class="flex gap-2 flex-wrap">' +
                      '<button type="button" class="btn btn-secondary btn-xs" data-view-offer="' + o.id + '">View</button>' +
                      (o.status === 'Pending' && selectedLoad.status === 'Open'
                        ? '<button type="button" class="btn btn-success btn-xs" data-accept-offer="' + o.id + '">Accept</button>' +
                          '<button type="button" class="btn btn-danger btn-xs" data-reject-offer="' + o.id + '">Reject</button>'
                        : '') +
                    '</div></td>' +
                  '</tr>'
                );
              }).join('') +
            '</tbody>' +
          '</table>' +
        '</div>' +
      '</div>'
    );
  }

  function openCompareMatrixModal(load, offers, user, rerender) {
    Machala.UI.openModal({
      title: 'Compare Carrier Offers — ' + load.id,
      subtitle: load.title + ' (' + load.pickupCity + ' → ' + load.deliveryCity + ') • Shipper selects manually',
      size: 'xl',
      bodyHtml:
        '<div class="compare-grid">' +
          offers.map(function (o) {
            var c = Machala.Store.getUserById(o.carrierId);
            return (
              '<div class="compare-col ' + (o.status === 'Accepted' ? 'accepted' : '') + '">' +
                '<div class="flex items-center justify-between gap-2"><strong class="text-white text-sm">' + Machala.UI.esc(c ? c.companyName : 'Carrier') + '</strong>' + Machala.UI.statusBadge(o.status) + '</div>' +
                '<div class="compare-price text-teal">' + Machala.UI.formatPkr(o.pricePkr) + '</div>' +
                '<div>' +
                  '<div class="compare-row"><span class="text-muted">Base City</span><span>' + Machala.UI.esc(c ? c.city : '—') + '</span></div>' +
                  '<div class="compare-row"><span class="text-muted">Vehicle</span><span>' + Machala.UI.esc(o.vehicleType) + '</span></div>' +
                  '<div class="compare-row"><span class="text-muted">Capacity</span><span>' + Machala.UI.esc(o.availableCapacity) + '</span></div>' +
                  '<div class="compare-row"><span class="text-muted">Est. Pickup</span><span>' + Machala.UI.esc(o.estPickupTime) + '</span></div>' +
                  '<div class="compare-row"><span class="text-muted">Est. Delivery</span><span>' + Machala.UI.esc(o.estDeliveryTime) + '</span></div>' +
                  '<div class="compare-row"><span class="text-muted">Routes</span><span style="text-align:right;max-width:55%;">' + Machala.UI.esc(c && c.operatingRoutes ? c.operatingRoutes : '—') + '</span></div>' +
                '</div>' +
                '<p class="text-xs text-muted">' + Machala.UI.esc(o.serviceDetails || 'No extra notes provided.') + '</p>' +
                (o.status === 'Pending' && load.status === 'Open'
                  ? '<button type="button" class="btn btn-success btn-sm btn-block mt-auto" data-modal-accept="' + o.id + '">Accept This Offer</button>'
                  : '') +
              '</div>'
            );
          }).join('') +
        '</div>',
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="Machala.UI.closeModal()">Close</button>',
      onMount: function (root) {
        root.querySelectorAll('[data-modal-accept]').forEach(function (btn) {
          btn.onclick = function () {
            var oid = btn.getAttribute('data-modal-accept');
            confirmAcceptOffer(oid, user, rerender);
          };
        });
      }
    });
  }

  function confirmAcceptOffer(offerId, user, rerender) {
    var offer = Machala.Store.getState().offers.find(function (o) { return o.id === offerId; });
    if (!offer) return;
    var carrier = Machala.Store.getUserById(offer.carrierId);
    Machala.UI.confirmDialog({
      title: 'Confirm Carrier Selection',
      subtitle: 'Offer ' + offer.id + ' on Load ' + offer.loadId,
      message: 'Accept ' + (carrier ? carrier.companyName : 'this carrier') + ' at ' + Machala.UI.formatPkr(offer.pricePkr) + '? This will create a confirmed booking and automatically close all other pending offers on this load to prevent conflicting bookings.',
      confirmLabel: 'Accept & Confirm Booking',
      onConfirm: function () {
        var res = Machala.Store.acceptOffer(offerId, user.id);
        if (res.ok) {
          Machala.UI.toast('Booking Confirmed', res.booking.id + ' created and synced with carrier dashboard.', 'success');
          activeTab = 'bookings';
          rerender();
        } else {
          Machala.UI.toast('Cannot Accept', res.error, 'error');
        }
      }
    });
  }

  function renderBookingsList(user, onlyCompleted) {
    var state = Machala.Store.getState();
    var list = state.bookings.filter(function (b) {
      return b.shipperId === user.id && (onlyCompleted ? b.status === 'Completed' : b.status !== 'Completed');
    });

    return (
      '<div class="page-header"><div><h2>' + (onlyCompleted ? 'Completed Shipments' : 'Active Bookings') + '</h2><p>' + (onlyCompleted ? 'Review completed booking records and submit mutual feedback.' : 'Track manual carrier status updates, documents, and confirm final completion.') + '</div></div>' +
      (list.length
        ? '<div class="flex-col gap-4">' + list.map(function (b) {
            var load = state.loads.find(function (l) { return l.id === b.loadId; });
            var carrier = Machala.Store.getUserById(b.carrierId);
            return (
              '<div class="card">' +
                '<div class="flex items-center justify-between gap-3 flex-wrap">' +
                  '<div>' +
                    '<div class="flex items-center gap-2"><strong class="text-white" style="font-size:1.05rem;">' + b.id + '</strong>' + Machala.UI.statusBadge(b.status) + '</div>' +
                    '<div class="text-sm text-light mt-1">' + Machala.UI.esc(load ? load.title : b.loadId) + '</div>' +
                    '<div class="text-xs text-muted mt-1">Carrier: ' + Machala.UI.esc(carrier ? carrier.companyName : '—') + ' &bull; Agreed: <strong class="text-teal">' + Machala.UI.formatPkr(b.agreedPricePkr) + '</strong></div>' +
                  '</div>' +
                  '<div class="flex gap-2 flex-wrap">' +
                    '<button type="button" class="btn btn-secondary btn-sm" data-msg-booking="' + b.id + ':' + b.shipperId + ':' + b.carrierId + '">' + Machala.Icons.message + ' Message</button>' +
                    '<button type="button" class="btn btn-primary btn-sm" data-open-booking="' + b.id + '">' + (onlyCompleted ? 'Details & Review' : 'Manage Booking') + '</button>' +
                  '</div>' +
                '</div>' +
                Machala.Shared.renderBookingTimeline(b.status) +
              '</div>'
            );
          }).join('') + '</div>'
        : '<div class="empty-state"><h3>No ' + (onlyCompleted ? 'completed shipments' : 'active bookings') + ' yet</h3><p>' + (onlyCompleted ? 'Completed bookings appear here once marked Completed.' : 'Accept a carrier offer to initiate a confirmed booking.') + '</div>')
    );
  }

  function renderProfile(user) {
    return (
      '<div class="page-header"><div><h2>Profile Settings</h2><p>Keep your business and dispatch contact details accurate for prospective carriers.</p></div></div>' +
      '<form class="card" id="shipper-profile-form">' +
        '<div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Full Name</label><input id="sp-name" class="form-control" value="' + Machala.UI.esc(user.fullName) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">Company Name</label><input id="sp-company" class="form-control" value="' + Machala.UI.esc(user.companyName) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">Email</label><input class="form-control" value="' + Machala.UI.esc(user.email) + '" disabled /></div>' +
          '<div class="form-group"><label class="form-label">Phone Number</label><input id="sp-phone" class="form-control" value="' + Machala.UI.esc(user.phone) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">City / Location</label><select id="sp-city" class="form-control">' + Machala.UI.cityOptions(user.city) + '</select></div>' +
          '<div class="form-group"><label class="form-label">Business Type</label><input id="sp-btype" class="form-control" value="' + Machala.UI.esc(user.businessType || '') + '" /></div>' +
          '<div class="form-group form-full"><label class="form-label">Warehouse / Office Address</label><input id="sp-addr" class="form-control" value="' + Machala.UI.esc(user.address || '') + '" /></div>' +
          '<div class="form-group form-full"><label class="form-label">Business Summary</label><textarea id="sp-bio" class="form-control">' + Machala.UI.esc(user.bio || '') + '</textarea></div>' +
        '</div>' +
        '<div class="flex items-center justify-between mt-4 flex-wrap gap-2">' +
          '<span class="badge badge-demo">' + Machala.UI.esc(user.profileStatus || 'Demo Account') + '</span>' +
          '<button type="submit" class="btn btn-primary">Save Profile</button>' +
        '</div>' +
      '</form>'
    );
  }

  function render(container, params) {
    var user = Machala.Store.getCurrentUser();
    if (!user || user.role !== 'shipper') {
      window.location.hash = '#/login';
      return;
    }
    if (params && params.get('tab')) {
      activeTab = params.get('tab');
    }

    var state = Machala.Store.getState();
    var myLoadIds = state.loads.filter(function (l) { return l.shipperId === user.id; }).map(function (l) { return l.id; });
    var pendingOffersCount = state.offers.filter(function (o) { return myLoadIds.indexOf(o.loadId) !== -1 && o.status === 'Pending'; }).length;
    var activeBkCount = state.bookings.filter(function (b) { return b.shipperId === user.id && b.status !== 'Completed'; }).length;

    var navItems = [
      { id: 'overview', label: 'Overview', icon: Machala.Icons.dashboard },
      { id: 'post-load', label: 'Post a New Load', icon: Machala.Icons.plus },
      { id: 'my-loads', label: 'My Loads', icon: Machala.Icons.box, count: myLoadIds.length || '' },
      { id: 'offers', label: 'Received Offers', icon: Machala.Icons.offer, count: pendingOffersCount || '' },
      { id: 'bookings', label: 'Active Bookings', icon: Machala.Icons.truck, count: activeBkCount || '' },
      { id: 'completed', label: 'Completed Shipments', icon: Machala.Icons.checkCircle },
      { id: 'messages', label: 'Messages', icon: Machala.Icons.message },
      { id: 'profile', label: 'Profile Settings', icon: Machala.Icons.user }
    ];

    var msgView = null;
    var contentHtml = '';
    if (activeTab === 'overview') contentHtml = renderOverview(user);
    else if (activeTab === 'post-load') contentHtml = renderPostLoad();
    else if (activeTab === 'my-loads') contentHtml = renderMyLoads(user);
    else if (activeTab === 'offers') contentHtml = renderReceivedOffers(user);
    else if (activeTab === 'bookings') contentHtml = renderBookingsList(user, false);
    else if (activeTab === 'completed') contentHtml = renderBookingsList(user, true);
    else if (activeTab === 'messages') { msgView = Machala.Shared.renderMessagesView(user, container, function () { render(container); }); contentHtml = msgView.html; }
    else if (activeTab === 'profile') contentHtml = renderProfile(user);

    var rerender = function () { render(container); };

    container.innerHTML = Machala.Shared.renderDashboardShell({
      user: user,
      title: (navItems.find(function (n) { return n.id === activeTab; }) || { label: 'Shipper Dashboard' }).label,
      navItems: navItems,
      activeTab: activeTab,
      topbarAction: activeTab !== 'post-load' ? '<button type="button" class="btn btn-primary btn-xs" id="tb-post-load">' + Machala.Icons.plus + ' Post Load</button>' : '',
      contentHtml: contentHtml
    });

    Machala.Shared.bindShellEvents(container, {
      user: user,
      onTabChange: function (t) { activeTab = t; rerender(); },
      rerender: rerender
    });

    var tbPost = document.getElementById('tb-post-load');
    if (tbPost) tbPost.onclick = function () { activeTab = 'post-load'; rerender(); };

    container.querySelectorAll('[data-go-tab]').forEach(function (el) {
      el.onclick = function () { activeTab = el.getAttribute('data-go-tab'); rerender(); };
    });

    container.querySelectorAll('[data-ld-filter]').forEach(function (el) {
      el.onclick = function () { loadFilter = el.getAttribute('data-ld-filter'); rerender(); };
    });

    container.querySelectorAll('[data-view-offers-for]').forEach(function (el) {
      el.onclick = function () { compareLoadId = el.getAttribute('data-view-offers-for'); activeTab = 'offers'; rerender(); };
    });

    container.querySelectorAll('[data-cmp-load]').forEach(function (el) {
      el.onclick = function () { compareLoadId = el.getAttribute('data-cmp-load'); rerender(); };
    });

    container.querySelectorAll('[data-cancel-load]').forEach(function (el) {
      el.onclick = function () {
        var id = el.getAttribute('data-cancel-load');
        Machala.UI.confirmDialog({
          title: 'Cancel Load ' + id + '?',
          message: 'Cancelling removes this shipment from the carrier marketplace and closes any pending offers.',
          confirmLabel: 'Cancel Load',
          danger: true,
          onConfirm: function () {
            var res = Machala.Store.cancelLoad(id, user.id);
            if (res.ok) {
              Machala.UI.toast('Load Cancelled', id + ' has been closed.', 'info');
              rerender();
            }
          }
        });
      };
    });

    container.querySelectorAll('[data-accept-offer]').forEach(function (el) {
      el.onclick = function () { confirmAcceptOffer(el.getAttribute('data-accept-offer'), user, rerender); };
    });

    container.querySelectorAll('[data-reject-offer]').forEach(function (el) {
      el.onclick = function () {
        var oid = el.getAttribute('data-reject-offer');
        Machala.UI.confirmDialog({
          title: 'Reject Carrier Offer?',
          message: 'The carrier will be notified that their offer was declined.',
          confirmLabel: 'Reject Offer',
          danger: true,
          onConfirm: function () {
            var res = Machala.Store.rejectOffer(oid, user.id);
            if (res.ok) {
              Machala.UI.toast('Offer Rejected', 'Carrier notified of your decision.', 'info');
              rerender();
            }
          }
        });
      };
    });

    container.querySelectorAll('[data-view-offer]').forEach(function (el) {
      el.onclick = function () {
        var oid = el.getAttribute('data-view-offer');
        var o = Machala.Store.getState().offers.find(function (x) { return x.id === oid; });
        var c = o ? Machala.Store.getUserById(o.carrierId) : null;
        var l = o ? Machala.Store.getState().loads.find(function (x) { return x.id === o.loadId; }) : null;
        if (!o) return;
        Machala.UI.openModal({
          title: 'Carrier Offer ' + o.id,
          subtitle: (c ? c.companyName : 'Carrier') + ' • Load ' + o.loadId,
          bodyHtml:
            '<div class="flex items-center justify-between mb-4"><div class="compare-price text-teal">' + Machala.UI.formatPkr(o.pricePkr) + '</div>' + Machala.UI.statusBadge(o.status) + '</div>' +
            '<div class="form-grid">' +
              '<div class="spec-item"><span class="spec-label">Vehicle Type</span><span class="spec-value">' + Machala.UI.esc(o.vehicleType) + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Available Capacity</span><span class="spec-value">' + Machala.UI.esc(o.availableCapacity) + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Est. Pickup Time</span><span class="spec-value">' + Machala.UI.esc(o.estPickupTime) + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Est. Delivery Time</span><span class="spec-value">' + Machala.UI.esc(o.estDeliveryTime) + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Operating Routes</span><span class="spec-value">' + Machala.UI.esc(c && c.operatingRoutes ? c.operatingRoutes : '—') + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Carrier Contact</span><span class="spec-value">' + Machala.UI.esc(c ? c.phone : '—') + '</span></div>' +
              '<div class="form-full"><span class="spec-label">Additional Service Details</span><p class="text-sm text-light mt-1">' + Machala.UI.esc(o.serviceDetails || 'None provided.') + '</p></div>' +
            '</div>',
          footerHtml:
            '<button type="button" class="btn btn-secondary" onclick="Machala.UI.closeModal()">Close</button>' +
            (o.status === 'Pending' && l && l.status === 'Open' ? '<button type="button" class="btn btn-success" id="vo-accept">Accept Offer</button>' : ''),
          onMount: function () {
            var acc = document.getElementById('vo-accept');
            if (acc) acc.onclick = function () { confirmAcceptOffer(o.id, user, rerender); };
          }
        });
      };
    });

    var cmpBtn = document.getElementById('btn-compare-modal');
    if (cmpBtn && compareLoadId) {
      cmpBtn.onclick = function () {
        var l = Machala.Store.getState().loads.find(function (x) { return x.id === compareLoadId; });
        var offs = Machala.Store.getState().offers.filter(function (o) { return o.loadId === compareLoadId; });
        if (l && offs.length) openCompareMatrixModal(l, offs, user, rerender);
      };
    }

    container.querySelectorAll('[data-open-booking]').forEach(function (el) {
      el.onclick = function () { Machala.Shared.openBookingModal(el.getAttribute('data-open-booking'), user, rerender); };
    });

    container.querySelectorAll('[data-msg-booking]').forEach(function (el) {
      el.onclick = function () {
        Machala.Shared.openThread(el.getAttribute('data-msg-booking'));
        activeTab = 'messages';
        rerender();
      };
    });

    // Post Load Form Submission
    var postForm = document.getElementById('post-load-form');
    if (postForm) {
      postForm.onsubmit = function (e) {
        e.preventDefault();
        var title = document.getElementById('ld-title').value.trim();
        var desc = document.getElementById('ld-desc').value.trim();
        var pickupCity = document.getElementById('ld-pickup-city').value;
        var deliveryCity = document.getElementById('ld-delivery-city').value;
        var weightTons = parseFloat(document.getElementById('ld-weight').value);
        var pickupDate = document.getElementById('ld-pickup-date').value;
        var errEl = document.getElementById('post-load-err');

        var showErr = function (msg) {
          errEl.style.display = 'block';
          errEl.innerHTML = '<div class="badge badge-red" style="width:100%;border-radius:10px;padding:10px 12px;white-space:normal;">' + Machala.UI.esc(msg) + '</div>';
        };

        if (!title || !desc || !pickupCity || !deliveryCity || !weightTons || weightTons <= 0 || !pickupDate) {
          showErr('Please fill in all required load fields including a valid positive cargo weight.');
          return;
        }
        if (pickupCity === deliveryCity) {
          showErr('Pickup city and delivery city should be different for intercity freight (or clarify inside address notes).');
          return;
        }

        var fileInp = document.getElementById('ld-file');
        var attachName = (fileInp && fileInp.files && fileInp.files[0]) ? fileInp.files[0].name + ' (Sample metadata)' : '';

        var res = Machala.Store.createLoad(user.id, {
          title: title,
          description: desc,
          pickupCity: pickupCity,
          pickupAddress: document.getElementById('ld-pickup-addr').value,
          deliveryCity: deliveryCity,
          deliveryAddress: document.getElementById('ld-delivery-addr').value,
          weightTons: weightTons,
          dimensions: document.getElementById('ld-dims').value,
          vehicleType: document.getElementById('ld-vehicle').value,
          equipment: document.getElementById('ld-equipment').value,
          pickupDate: pickupDate,
          expectedDeliveryDate: document.getElementById('ld-delivery-date').value,
          instructions: document.getElementById('ld-instructions').value,
          attachmentName: attachName
        });

        if (res.ok) {
          Machala.UI.toast('Load Published!', res.load.id + ' is now visible to carriers in the Available Loads marketplace.', 'success');
          activeTab = 'my-loads';
          loadFilter = 'Open';
          rerender();
        }
      };
    }

    var profForm = document.getElementById('shipper-profile-form');
    if (profForm) {
      profForm.onsubmit = function (e) {
        e.preventDefault();
        Machala.Store.updateProfile(user.id, {
          fullName: document.getElementById('sp-name').value.trim(),
          companyName: document.getElementById('sp-company').value.trim(),
          phone: document.getElementById('sp-phone').value.trim(),
          city: document.getElementById('sp-city').value,
          businessType: document.getElementById('sp-btype').value.trim(),
          address: document.getElementById('sp-addr').value.trim(),
          bio: document.getElementById('sp-bio').value.trim()
        });
        Machala.UI.toast('Profile Saved', 'Your shipper profile changes are stored locally.', 'success');
        rerender();
      };
    }

    if (msgView && msgView.bind) msgView.bind();
  }

  return { render: render };
})();
