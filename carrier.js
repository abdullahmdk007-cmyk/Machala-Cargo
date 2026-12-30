/* Carrier Dashboard (Role-Isolated) */
window.Machala = window.Machala || {};
Machala.Pages = Machala.Pages || {};

Machala.Pages.Carrier = (function () {
  var activeTab = 'overview';
  var viewMode = 'cards';
  var filters = { search: '', pickup: '', delivery: '', vehicle: '', minWeight: '', date: '', sort: 'newest' };

  function renderOverview(user) {
    var state = Machala.Store.getState();
    var openLoads = state.loads.filter(function (l) { return l.status === 'Open'; });
    var myOffers = state.offers.filter(function (o) { return o.carrierId === user.id; });
    var pendingOffers = myOffers.filter(function (o) { return o.status === 'Pending'; });
    var activeBookings = state.bookings.filter(function (b) { return b.carrierId === user.id && b.status !== 'Completed'; });
    var completed = state.bookings.filter(function (b) { return b.carrierId === user.id && b.status === 'Completed'; });

    return (
      '<div class="page-header">' +
        '<div>' +
          '<h2>Welcome, ' + Machala.UI.esc(user.fullName.replace(' (Demo)', '')) + '</h2>' +
          '<p>' + Machala.UI.esc(user.companyName) + ' &bull; ' + Machala.UI.esc(user.city) + ', Pakistan</p>' +
        '</div>' +
        '<button type="button" class="btn btn-teal" data-go-tab="loads">' + Machala.Icons.search + ' Browse Available Loads</button>' +
      '</div>' +

      '<div class="kpi-grid">' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Available Loads</span><div class="kpi-icon teal">' + Machala.Icons.box + '</div></div><div class="kpi-value">' + openLoads.length + '</div><div class="kpi-sub">Open across Pakistan</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Pending Offers</span><div class="kpi-icon">' + Machala.Icons.offer + '</div></div><div class="kpi-value">' + pendingOffers.length + '</div><div class="kpi-sub">' + myOffers.length + ' total submitted</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Active Bookings</span><div class="kpi-icon teal">' + Machala.Icons.truck + '</div></div><div class="kpi-value">' + activeBookings.length + '</div><div class="kpi-sub">In progress</div></div>' +
        '<div class="kpi-card"><div class="kpi-top"><span class="kpi-label">Completed Deliveries</span><div class="kpi-icon">' + Machala.Icons.checkCircle + '</div></div><div class="kpi-value">' + completed.length + '</div><div class="kpi-sub">Completed records</div></div>' +
      '</div>' +

      '<div class="dual-grid">' +
        '<div class="card">' +
          '<div class="flex items-center justify-between mb-4"><h3 style="font-size:1.05rem;">Latest Open Loads</h3><button type="button" class="text-xs text-teal fw-600" data-go-tab="loads">See Marketplace &rarr;</button></div>' +
          (openLoads.length
            ? '<div class="flex-col gap-3">' + openLoads.slice(0, 4).map(function (l) {
                return (
                  '<div style="padding:12px 14px;border-radius:10px;background:rgba(8,17,31,0.68);border:1px solid var(--border-subtle);display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">' +
                    '<div><div class="text-sm fw-600 text-white">' + Machala.UI.esc(l.pickupCity + ' → ' + l.deliveryCity) + '</div><div class="text-xs text-muted mt-1">' + l.weightTons + ' Tons &bull; ' + Machala.UI.esc(l.vehicleType) + '</div></div>' +
                    '<button type="button" class="btn btn-teal btn-xs" data-open-load="' + l.id + '">Review &amp; Bid</button>' +
                  '</div>'
                );
              }).join('') + '</div>'
            : '<p class="text-sm text-muted">No open loads right now.</p>') +
        '</div>' +

        '<div class="card">' +
          '<div class="flex items-center justify-between mb-4"><h3 style="font-size:1.05rem;">Active Trips / Bookings</h3><button type="button" class="text-xs text-teal fw-600" data-go-tab="bookings">Update Status &rarr;</button></div>' +
          (activeBookings.length
            ? '<div class="flex-col gap-3">' + activeBookings.map(function (b) {
                var load = state.loads.find(function (l) { return l.id === b.loadId; });
                return (
                  '<div style="padding:12px 14px;border-radius:10px;background:rgba(8,17,31,0.68);border:1px solid var(--border-subtle);">' +
                    '<div class="flex items-center justify-between gap-2"><strong class="text-sm text-white">' + b.id + ' • ' + Machala.UI.esc(load ? (load.pickupCity + ' → ' + load.deliveryCity) : b.loadId) + '</strong>' + Machala.UI.statusBadge(b.status) + '</div>' +
                    '<div class="flex items-center justify-between mt-2"><span class="text-xs text-teal fw-600">' + Machala.UI.formatPkr(b.agreedPricePkr) + '</span><button type="button" class="text-xs text-electric fw-600" data-open-booking="' + b.id + '">Manage &rarr;</button></div>' +
                  '</div>'
                );
              }).join('') + '</div>'
            : '<p class="text-sm text-muted">No confirmed bookings yet. Submit offers on available loads to win shipments.</p>') +
        '</div>' +
      '</div>' +

      '<div class="card" style="border-style:dashed;border-color:rgba(25,167,161,0.34);">' +
        '<div class="flex items-center gap-3">' +
          '<div class="kpi-icon teal"><span style="width:18px;height:18px;display:block">' + Machala.Icons.sparkle + '</span></div>' +
          '<div><div class="text-sm fw-700 text-white">AI Load-Matching Assistant <span class="badge badge-slate" style="margin-left:6px;">Coming Soon</span></div><p class="text-xs text-muted mt-1">Future decision-support will suggest suitable loads based on route, spare capacity, vehicle equipment, detour, and pickup date. Never auto-books.</p></div>' +
        '</div>' +
      '</div>'
    );
  }

  function renderMarketplace(user) {
    var state = Machala.Store.getState();
    var openLoads = state.loads.filter(function (l) { return l.status === 'Open'; });

    var filtered = openLoads.filter(function (l) {
      if (filters.search) {
        var q = filters.search.toLowerCase();
        var hay = (l.id + ' ' + l.title + ' ' + l.description + ' ' + l.pickupCity + ' ' + l.deliveryCity + ' ' + l.vehicleType).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (filters.pickup && l.pickupCity !== filters.pickup) return false;
      if (filters.delivery && l.deliveryCity !== filters.delivery) return false;
      if (filters.vehicle && l.vehicleType !== filters.vehicle) return false;
      if (filters.minWeight && Number(l.weightTons) < Number(filters.minWeight)) return false;
      if (filters.date && l.pickupDate < filters.date) return false;
      return true;
    });

    filtered.sort(function (a, b) {
      if (filters.sort === 'pickup') return String(a.pickupDate).localeCompare(String(b.pickupDate));
      if (filters.sort === 'weight_desc') return b.weightTons - a.weightTons;
      if (filters.sort === 'weight_asc') return a.weightTons - b.weightTons;
      return String(b.postedAt).localeCompare(String(a.postedAt));
    });

    var hasMyOffer = function (loadId) {
      return state.offers.find(function (o) { return o.loadId === loadId && o.carrierId === user.id && o.status === 'Pending'; });
    };

    return (
      '<div class="page-header">' +
        '<div><h2>Available Loads Marketplace</h2><p>Showing ' + filtered.length + ' open shipment' + (filtered.length === 1 ? '' : 's') + '. Review requirements and submit competitive PKR offers.</p></div>' +
        '<div class="flex gap-2 items-center">' +
          '<div class="view-toggle">' +
            '<button type="button" class="' + (viewMode === 'cards' ? 'active' : '') + '" data-view-mode="cards">' + '<span style="width:14px;height:14px;display:block">' + Machala.Icons.grid + '</span> Cards</button>' +
            '<button type="button" class="' + (viewMode === 'table' ? 'active' : '') + '" data-view-mode="table">' + '<span style="width:14px;height:14px;display:block">' + Machala.Icons.list + '</span> Table</button>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="filters-bar">' +
        '<div class="form-group"><label class="form-label">Search</label><input id="cf-search" class="form-control" placeholder="Cargo, city, ID..." value="' + Machala.UI.esc(filters.search) + '" /></div>' +
        '<div class="form-group"><label class="form-label">Pickup</label><select id="cf-pickup" class="form-control">' + Machala.UI.cityOptions(filters.pickup, 'Any') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Delivery</label><select id="cf-delivery" class="form-control">' + Machala.UI.cityOptions(filters.delivery, 'Any') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Vehicle</label><select id="cf-vehicle" class="form-control">' + Machala.UI.vehicleOptions(filters.vehicle, 'Any') + '</select></div>' +
        '<div class="form-group"><label class="form-label">Min Tons</label><input id="cf-weight" type="number" min="0" class="form-control" placeholder="0" value="' + Machala.UI.esc(filters.minWeight) + '" /></div>' +
        '<div class="form-group"><label class="form-label">Pickup From</label><input id="cf-date" type="date" class="form-control" value="' + Machala.UI.esc(filters.date) + '" /></div>' +
        '<div class="form-group"><label class="form-label">Sort</label><select id="cf-sort" class="form-control">' +
          '<option value="newest"' + (filters.sort === 'newest' ? ' selected' : '') + '>Newest</option>' +
          '<option value="pickup"' + (filters.sort === 'pickup' ? ' selected' : '') + '>Pickup Date</option>' +
          '<option value="weight_desc"' + (filters.sort === 'weight_desc' ? ' selected' : '') + '>Heaviest</option>' +
          '<option value="weight_asc"' + (filters.sort === 'weight_asc' ? ' selected' : '') + '>Lightest</option>' +
        '</select></div>' +
      '</div>' +

      (filtered.length
        ? (viewMode === 'cards'
            ? '<div class="load-cards-grid">' + filtered.map(function (l) {
                var myOff = hasMyOffer(l.id);
                return (
                  '<article class="load-card">' +
                    '<div class="flex items-center justify-between gap-2">' +
                      '<span class="text-xs text-muted" style="font-family:var(--font-mono);">' + l.id + '</span>' +
                      '<div class="flex gap-2">' + (l.isSample ? '<span class="badge badge-demo">Sample</span>' : '') + (myOff ? '<span class="badge badge-amber">Offer Sent</span>' : Machala.UI.statusBadge(l.status)) + '</div>' +
                    '</div>' +
                    '<h3 style="font-size:1.06rem;">' + Machala.UI.esc(l.title) + '</h3>' +
                    '<div class="load-route"><span>' + Machala.UI.esc(l.pickupCity) + '</span><span class="load-route-arrow"></span><span>' + Machala.UI.esc(l.deliveryCity) + '</span></div>' +
                    '<p class="text-sm text-muted">' + Machala.UI.esc(l.description.slice(0, 105)) + (l.description.length > 105 ? '…' : '') + '</p>' +
                    '<div class="load-specs">' +
                      '<div class="spec-item"><span class="spec-label">Weight</span><span class="spec-value">' + l.weightTons + ' Tons</span></div>' +
                      '<div class="spec-item"><span class="spec-label">Vehicle</span><span class="spec-value">' + Machala.UI.esc(l.vehicleType) + '</span></div>' +
                      '<div class="spec-item"><span class="spec-label">Pickup Date</span><span class="spec-value">' + Machala.UI.formatDate(l.pickupDate) + '</span></div>' +
                      '<div class="spec-item"><span class="spec-label">Posted</span><span class="spec-value">' + Machala.UI.timeAgo(l.postedAt) + '</span></div>' +
                    '</div>' +
                    '<div class="load-card-footer">' +
                      (myOff ? '<span class="text-xs text-teal fw-600">Your quote: ' + Machala.UI.formatPkr(myOff.pricePkr) + '</span>' : '<span class="text-xs text-muted">Open for PKR bids</span>') +
                      '<button type="button" class="btn btn-teal btn-sm" data-open-load="' + l.id + '">' + (myOff ? 'View / Update' : 'Submit Offer') + '</button>' +
                    '</div>' +
                  '</article>'
                );
              }).join('') + '</div>'
            : '<div class="table-wrap"><table class="data-table"><thead><tr><th>Load</th><th>Route</th><th>Weight</th><th>Vehicle</th><th>Pickup Date</th><th>Status</th><th>Action</th></tr></thead><tbody>' +
              filtered.map(function (l) {
                var myOff = hasMyOffer(l.id);
                return (
                  '<tr>' +
                    '<td><div class="fw-600 text-white">' + Machala.UI.esc(l.title) + '</div><div class="text-xs text-muted">' + l.id + '</div></td>' +
                    '<td>' + Machala.UI.esc(l.pickupCity + ' → ' + l.deliveryCity) + '</td>' +
                    '<td>' + l.weightTons + ' Tons</td>' +
                    '<td>' + Machala.UI.esc(l.vehicleType) + '</td>' +
                    '<td>' + Machala.UI.formatDate(l.pickupDate) + '</td>' +
                    '<td>' + (myOff ? '<span class="badge badge-amber">Bid: ' + Machala.UI.formatPkr(myOff.pricePkr) + '</span>' : Machala.UI.statusBadge(l.status)) + '</td>' +
                    '<td><button type="button" class="btn btn-teal btn-xs" data-open-load="' + l.id + '">' + (myOff ? 'Update' : 'Offer') + '</button></td>' +
                  '</tr>'
                );
              }).join('') + '</tbody></table></div>')
        : '<div class="empty-state"><h3>No matching open loads</h3><p>Try widening your search or city/vehicle filters.</p><button type="button" class="btn btn-secondary btn-sm" id="cf-clear">Reset Filters</button></div>')
    );
  }

  function openLoadOfferModal(loadId, user, rerender) {
    var state = Machala.Store.getState();
    var load = state.loads.find(function (l) { return l.id === loadId; });
    if (!load) return;
    var shipper = Machala.Store.getUserById(load.shipperId);
    var existing = state.offers.find(function (o) {
      return o.loadId === loadId && o.carrierId === user.id && o.status === 'Pending';
    });

    Machala.UI.openModal({
      title: load.title,
      subtitle: load.id + ' • ' + load.pickupCity + ' → ' + load.deliveryCity,
      size: 'lg',
      bodyHtml:
        '<div class="card card-solid mb-4" style="padding:16px;">' +
          '<div class="form-grid">' +
            '<div class="spec-item"><span class="spec-label">Shipper</span><span class="spec-value">' + Machala.UI.esc(shipper ? shipper.companyName : '—') + '</span></div>' +
            '<div class="spec-item"><span class="spec-label">Cargo Weight</span><span class="spec-value">' + load.weightTons + ' Tons</span></div>' +
            '<div class="spec-item"><span class="spec-label">Required Vehicle</span><span class="spec-value">' + Machala.UI.esc(load.vehicleType) + '</span></div>' +
            '<div class="spec-item"><span class="spec-label">Equipment</span><span class="spec-value">' + Machala.UI.esc(load.equipment || 'Standard') + '</span></div>' +
            '<div class="spec-item"><span class="spec-label">Pickup Date</span><span class="spec-value">' + Machala.UI.formatDate(load.pickupDate) + '</span></div>' +
            '<div class="spec-item"><span class="spec-label">Dimensions</span><span class="spec-value">' + Machala.UI.esc(load.dimensions || 'Not specified') + '</span></div>' +
            '<div class="form-full"><span class="spec-label">Cargo Description</span><p class="text-sm text-light mt-1">' + Machala.UI.esc(load.description) + '</p></div>' +
            '<div class="form-full"><span class="spec-label">Special Instructions</span><p class="text-sm text-muted mt-1">' + Machala.UI.esc(load.instructions || 'None') + '</p></div>' +
          '</div>' +
        '</div>' +
        '<form id="submit-offer-form">' +
          '<h4 class="text-white mb-2">' + (existing ? 'Update Your Pending Offer' : 'Submit Transport Offer (PKR)') + '</h4>' +
          '<div class="form-grid">' +
            '<div class="form-group"><label class="form-label">Offered Price (PKR) <span class="req">*</span></label><input id="of-price" type="number" min="1000" step="500" class="form-control" required placeholder="e.g., 165000" value="' + (existing ? existing.pricePkr : '') + '" /></div>' +
            '<div class="form-group"><label class="form-label">Available Vehicle <span class="req">*</span></label><select id="of-vehicle" class="form-control">' + Machala.UI.vehicleOptions(existing ? existing.vehicleType : load.vehicleType) + '</select></div>' +
            '<div class="form-group"><label class="form-label">Vehicle Capacity <span class="req">*</span></label><input id="of-cap" class="form-control" required placeholder="e.g., 24 Tons" value="' + Machala.UI.esc(existing ? existing.availableCapacity : (load.weightTons + ' Tons')) + '" /></div>' +
            '<div class="form-group"><label class="form-label">Expected Pickup Time <span class="req">*</span></label><input id="of-pickup" class="form-control" required placeholder="e.g., ' + load.pickupDate + ' 09:00" value="' + Machala.UI.esc(existing ? existing.estPickupTime : (load.pickupDate + ' 09:00')) + '" /></div>' +
            '<div class="form-group form-full"><label class="form-label">Estimated Delivery Time <span class="req">*</span></label><input id="of-delivery" class="form-control" required placeholder="e.g., ' + (load.expectedDeliveryDate || load.pickupDate) + ' 17:00" value="' + Machala.UI.esc(existing ? existing.estDeliveryTime : ((load.expectedDeliveryDate || load.pickupDate) + ' 17:00')) + '" /></div>' +
            '<div class="form-group form-full"><label class="form-label">Additional Service Details</label><textarea id="of-details" class="form-control" placeholder="Tarpaulin, securing straps, direct motorway haul, driver details...">' + Machala.UI.esc(existing ? existing.serviceDetails : '') + '</textarea></div>' +
          '</div>' +
          '<div class="flex justify-between items-center mt-4 gap-2 flex-wrap">' +
            '<button type="button" class="btn btn-secondary" onclick="Machala.UI.closeModal()">Close</button>' +
            '<button type="submit" class="btn btn-teal">' + (existing ? 'Update Offer' : 'Submit Offer') + '</button>' +
          '</div>' +
        '</form>',
      onMount: function () {
        document.getElementById('submit-offer-form').onsubmit = function (e) {
          e.preventDefault();
          var price = parseFloat(document.getElementById('of-price').value);
          if (!price || price <= 0) {
            Machala.UI.toast('Invalid Price', 'Enter a valid transport price in PKR.', 'error');
            return;
          }
          var res = Machala.Store.submitOffer(user.id, load.id, {
            pricePkr: price,
            vehicleType: document.getElementById('of-vehicle').value,
            availableCapacity: document.getElementById('of-cap').value,
            estPickupTime: document.getElementById('of-pickup').value,
            estDeliveryTime: document.getElementById('of-delivery').value,
            serviceDetails: document.getElementById('of-details').value
          });
          if (res.ok) {
            Machala.UI.closeModal();
            Machala.UI.toast(res.updated ? 'Offer Updated' : 'Offer Submitted!', 'Your quote of ' + Machala.UI.formatPkr(price) + ' is now visible to the shipper.', 'success');
            activeTab = 'my-offers';
            rerender();
          } else {
            Machala.UI.toast('Submission Failed', res.error, 'error');
          }
        };
      }
    });
  }

  function renderMyOffers(user) {
    var state = Machala.Store.getState();
    var offers = state.offers.filter(function (o) { return o.carrierId === user.id; });
    return (
      '<div class="page-header"><div><h2>My Offers</h2><p>Track all submitted PKR price quotes and their current shipper decisions.</p></div><button type="button" class="btn btn-teal btn-sm" data-go-tab="loads">Find More Loads</button></div>' +
      (offers.length
        ? '<div class="table-wrap"><table class="data-table"><thead><tr><th>Offer</th><th>Load / Route</th><th>Your Price</th><th>Vehicle / Cap</th><th>Status</th><th>Actions</th></tr></thead><tbody>' +
          offers.map(function (o) {
            var load = state.loads.find(function (l) { return l.id === o.loadId; });
            return (
              '<tr>' +
                '<td style="font-family:var(--font-mono);" class="text-xs">' + o.id + '</td>' +
                '<td><div class="fw-600 text-white">' + Machala.UI.esc(load ? load.title : o.loadId) + '</div><div class="text-xs text-muted">' + Machala.UI.esc(load ? (load.pickupCity + ' → ' + load.deliveryCity) : '') + '</div></td>' +
                '<td><strong class="text-teal">' + Machala.UI.formatPkr(o.pricePkr) + '</strong></td>' +
                '<td><div>' + Machala.UI.esc(o.vehicleType) + '</div><div class="text-xs text-muted">' + Machala.UI.esc(o.availableCapacity) + '</div></td>' +
                '<td>' + Machala.UI.statusBadge(o.status) + (o.decisionNote ? '<div class="text-xs text-muted mt-1">' + Machala.UI.esc(o.decisionNote) + '</div>' : '') + '</td>' +
                '<td><div class="flex gap-2">' +
                  (o.status === 'Pending'
                    ? '<button type="button" class="btn btn-secondary btn-xs" data-open-load="' + o.loadId + '">Edit</button>' +
                      '<button type="button" class="btn btn-danger btn-xs" data-withdraw-offer="' + o.id + '">Withdraw</button>'
                    : (o.status === 'Accepted' && load && load.bookingId ? '<button type="button" class="btn btn-teal btn-xs" data-open-booking="' + load.bookingId + '">Booking</button>' : '<span class="text-xs text-muted">—</span>')) +
                '</div></td>' +
              '</tr>'
            );
          }).join('') + '</tbody></table></div>'
        : '<div class="empty-state"><h3>No offers submitted yet</h3><p>Browse the Available Loads marketplace to submit your first transport price offer.</p><button type="button" class="btn btn-teal btn-sm" data-go-tab="loads">Browse Loads</button></div>')
    );
  }

  function renderBookingsList(user, onlyCompleted) {
    var state = Machala.Store.getState();
    var list = state.bookings.filter(function (b) {
      return b.carrierId === user.id && (onlyCompleted ? b.status === 'Completed' : b.status !== 'Completed');
    });

    return (
      '<div class="page-header"><div><h2>' + (onlyCompleted ? 'Completed Deliveries' : 'Active Bookings') + '</h2><p>' + (onlyCompleted ? 'Completed trip records and mutual reviews.' : 'Update manual shipment status milestones and attach Bilty/POD reference notes.') + '</div></div>' +
      (list.length
        ? '<div class="flex-col gap-4">' + list.map(function (b) {
            var load = state.loads.find(function (l) { return l.id === b.loadId; });
            var shipper = Machala.Store.getUserById(b.shipperId);
            return (
              '<div class="card">' +
                '<div class="flex items-center justify-between gap-3 flex-wrap">' +
                  '<div>' +
                    '<div class="flex items-center gap-2"><strong class="text-white" style="font-size:1.05rem;">' + b.id + '</strong>' + Machala.UI.statusBadge(b.status) + '</div>' +
                    '<div class="text-sm text-light mt-1">' + Machala.UI.esc(load ? load.title : b.loadId) + '</div>' +
                    '<div class="text-xs text-muted mt-1">Shipper: ' + Machala.UI.esc(shipper ? shipper.companyName : '—') + ' &bull; Agreed: <strong class="text-teal">' + Machala.UI.formatPkr(b.agreedPricePkr) + '</strong></div>' +
                  '</div>' +
                  '<div class="flex gap-2 flex-wrap">' +
                    '<button type="button" class="btn btn-secondary btn-sm" data-msg-booking="' + b.id + ':' + b.shipperId + ':' + b.carrierId + '">' + Machala.Icons.message + ' Message</button>' +
                    '<button type="button" class="btn btn-teal btn-sm" data-open-booking="' + b.id + '">' + (onlyCompleted ? 'Details & Review' : 'Update Status') + '</button>' +
                  '</div>' +
                '</div>' +
                Machala.Shared.renderBookingTimeline(b.status) +
              '</div>'
            );
          }).join('') + '</div>'
        : '<div class="empty-state"><h3>No ' + (onlyCompleted ? 'completed deliveries' : 'active bookings') + ' yet</h3><p>When a shipper accepts one of your offers, the booking appears here automatically.</p></div>')
    );
  }

  function renderProfile(user) {
    return (
      '<div class="page-header"><div><h2>Company Profile</h2><p>Presented to shippers when they compare your transport offers.</p></div></div>' +
      '<form class="card" id="carrier-profile-form">' +
        '<div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Contact Person</label><input id="cp-name" class="form-control" value="' + Machala.UI.esc(user.fullName) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">Transport Company Name</label><input id="cp-company" class="form-control" value="' + Machala.UI.esc(user.companyName) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">Email</label><input class="form-control" value="' + Machala.UI.esc(user.email) + '" disabled /></div>' +
          '<div class="form-group"><label class="form-label">Phone Number</label><input id="cp-phone" class="form-control" value="' + Machala.UI.esc(user.phone) + '" required /></div>' +
          '<div class="form-group"><label class="form-label">Base City</label><select id="cp-city" class="form-control">' + Machala.UI.cityOptions(user.city) + '</select></div>' +
          '<div class="form-group"><label class="form-label">Overall Capacity Range</label><input id="cp-cap" class="form-control" value="' + Machala.UI.esc(user.vehicleCapacity || '') + '" /></div>' +
          '<div class="form-group form-full"><label class="form-label">Operating Routes</label><input id="cp-routes" class="form-control" value="' + Machala.UI.esc(user.operatingRoutes || '') + '" placeholder="e.g., Lahore–Karachi, Faisalabad–Multan" /></div>' +
          '<div class="form-group form-full"><label class="form-label">Dispatch Contact Information</label><input id="cp-contact" class="form-control" value="' + Machala.UI.esc(user.contactInfo || '') + '" /></div>' +
          '<div class="form-group form-full"><label class="form-label">Company Overview</label><textarea id="cp-bio" class="form-control">' + Machala.UI.esc(user.bio || '') + '</textarea></div>' +
        '</div>' +
        '<div class="flex items-center justify-between mt-4 flex-wrap gap-2">' +
          '<span class="badge badge-demo">' + Machala.UI.esc(user.profileStatus || 'Demo Account') + '</span>' +
          '<button type="submit" class="btn btn-teal">Save Company Profile</button>' +
        '</div>' +
      '</form>'
    );
  }

  function renderVehicles(user) {
    var vehicles = user.vehicles || [];
    return (
      '<div class="page-header"><div><h2>Vehicle Information</h2><p>List the vehicle types and capacities your company operates for shipper visibility.</p></div></div>' +
      '<div class="load-cards-grid">' +
        vehicles.map(function (v) {
          return (
            '<div class="card">' +
              '<div class="flex items-center justify-between gap-2">' +
                '<div class="kpi-icon teal">' + Machala.Icons.truck + '</div>' +
                '<button type="button" class="btn btn-danger btn-xs" data-del-veh="' + v.id + '">' + Machala.Icons.trash + ' Remove</button>' +
              '</div>' +
              '<h3 class="mt-3" style="font-size:1.05rem;">' + Machala.UI.esc(v.name) + '</h3>' +
              '<div class="load-specs mt-2">' +
                '<div class="spec-item"><span class="spec-label">Type</span><span class="spec-value">' + Machala.UI.esc(v.type) + '</span></div>' +
                '<div class="spec-item"><span class="spec-label">Capacity</span><span class="spec-value">' + v.capacityTons + ' Tons</span></div>' +
                '<div class="spec-item"><span class="spec-label">Ref Label</span><span class="spec-value">' + Machala.UI.esc(v.regLabel || '—') + '</span></div>' +
                '<div class="spec-item"><span class="spec-label">Equipment</span><span class="spec-value">' + Machala.UI.esc(v.equipment || 'Standard') + '</span></div>' +
              '</div>' +
            '</div>'
          );
        }).join('') +
      '</div>' +
      '<form class="card" id="add-vehicle-form">' +
        '<h3 class="mb-3" style="font-size:1.08rem;">Add Vehicle Entry</h3>' +
        '<div class="form-grid">' +
          '<div class="form-group"><label class="form-label">Vehicle Label <span class="req">*</span></label><input id="vh-name" class="form-control" required placeholder="e.g., 40ft High-Cube Container" /></div>' +
          '<div class="form-group"><label class="form-label">Vehicle Type <span class="req">*</span></label><select id="vh-type" class="form-control">' + Machala.UI.vehicleOptions('20ft Container') + '</select></div>' +
          '<div class="form-group"><label class="form-label">Capacity (Tons) <span class="req">*</span></label><input id="vh-cap" type="number" step="0.5" min="1" class="form-control" required placeholder="e.g., 22" /></div>' +
          '<div class="form-group"><label class="form-label">Registration / Fleet Ref</label><input id="vh-reg" class="form-control" placeholder="e.g., DEMO-LHR-909" /></div>' +
          '<div class="form-group form-full"><label class="form-label">Available Equipment</label><input id="vh-eq" class="form-control" placeholder="e.g., Tarpaulin Cover, Straps & Securing Chains" /></div>' +
        '</div>' +
        '<button type="submit" class="btn btn-teal mt-4">' + Machala.Icons.plus + ' Add Vehicle</button>' +
      '</form>'
    );
  }

  function render(container, params) {
    var user = Machala.Store.getCurrentUser();
    if (!user || user.role !== 'carrier') {
      window.location.hash = '#/login';
      return;
    }
    if (params && params.get('tab')) {
      activeTab = params.get('tab');
    }

    var state = Machala.Store.getState();
    var openCount = state.loads.filter(function (l) { return l.status === 'Open'; }).length;
    var myPendingCount = state.offers.filter(function (o) { return o.carrierId === user.id && o.status === 'Pending'; }).length;
    var activeBkCount = state.bookings.filter(function (b) { return b.carrierId === user.id && b.status !== 'Completed'; }).length;

    var navItems = [
      { id: 'overview', label: 'Overview', icon: Machala.Icons.dashboard },
      { id: 'loads', label: 'Available Loads', icon: Machala.Icons.search, count: openCount || '' },
      { id: 'my-offers', label: 'My Offers', icon: Machala.Icons.offer, count: myPendingCount || '' },
      { id: 'bookings', label: 'Active Bookings', icon: Machala.Icons.truck, count: activeBkCount || '' },
      { id: 'completed', label: 'Completed Deliveries', icon: Machala.Icons.checkCircle },
      { id: 'messages', label: 'Messages', icon: Machala.Icons.message },
      { id: 'profile', label: 'Company Profile', icon: Machala.Icons.building },
      { id: 'vehicles', label: 'Vehicle Information', icon: Machala.Icons.clipboard }
    ];

    var msgView = null;
    var contentHtml = '';
    if (activeTab === 'overview') contentHtml = renderOverview(user);
    else if (activeTab === 'loads') contentHtml = renderMarketplace(user);
    else if (activeTab === 'my-offers') contentHtml = renderMyOffers(user);
    else if (activeTab === 'bookings') contentHtml = renderBookingsList(user, false);
    else if (activeTab === 'completed') contentHtml = renderBookingsList(user, true);
    else if (activeTab === 'messages') { msgView = Machala.Shared.renderMessagesView(user, container, function () { render(container); }); contentHtml = msgView.html; }
    else if (activeTab === 'profile') contentHtml = renderProfile(user);
    else if (activeTab === 'vehicles') contentHtml = renderVehicles(user);

    var rerender = function () { render(container); };

    container.innerHTML = Machala.Shared.renderDashboardShell({
      user: user,
      title: (navItems.find(function (n) { return n.id === activeTab; }) || { label: 'Carrier Dashboard' }).label,
      navItems: navItems,
      activeTab: activeTab,
      topbarAction: activeTab !== 'loads' ? '<button type="button" class="btn btn-teal btn-xs" id="tb-find-loads">' + Machala.Icons.search + ' Find Loads</button>' : '',
      contentHtml: contentHtml
    });

    Machala.Shared.bindShellEvents(container, {
      user: user,
      onTabChange: function (t) { activeTab = t; rerender(); },
      rerender: rerender
    });

    var tbFind = document.getElementById('tb-find-loads');
    if (tbFind) tbFind.onclick = function () { activeTab = 'loads'; rerender(); };

    container.querySelectorAll('[data-go-tab]').forEach(function (el) {
      el.onclick = function () { activeTab = el.getAttribute('data-go-tab'); rerender(); };
    });

    container.querySelectorAll('[data-view-mode]').forEach(function (el) {
      el.onclick = function () { viewMode = el.getAttribute('data-view-mode'); rerender(); };
    });

    container.querySelectorAll('[data-open-load]').forEach(function (el) {
      el.onclick = function () { openLoadOfferModal(el.getAttribute('data-open-load'), user, rerender); };
    });

    container.querySelectorAll('[data-withdraw-offer]').forEach(function (el) {
      el.onclick = function () {
        var oid = el.getAttribute('data-withdraw-offer');
        Machala.UI.confirmDialog({
          title: 'Withdraw Offer?',
          message: 'Withdrawing removes your quote from the shipper’s comparison view.',
          confirmLabel: 'Withdraw',
          danger: true,
          onConfirm: function () {
            var res = Machala.Store.withdrawOffer(oid, user.id);
            if (res.ok) {
              Machala.UI.toast('Offer Withdrawn', oid + ' has been withdrawn.', 'info');
              rerender();
            }
          }
        });
      };
    });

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

    // Marketplace Filters
    var bindF = function (id, key) {
      var el = document.getElementById(id);
      if (el) el.onchange = function (e) { filters[key] = e.target.value; rerender(); };
    };
    bindF('cf-search', 'search');
    bindF('cf-pickup', 'pickup');
    bindF('cf-delivery', 'delivery');
    bindF('cf-vehicle', 'vehicle');
    bindF('cf-weight', 'minWeight');
    bindF('cf-date', 'date');
    bindF('cf-sort', 'sort');

    var clearBtn = document.getElementById('cf-clear');
    if (clearBtn) {
      clearBtn.onclick = function () {
        filters = { search: '', pickup: '', delivery: '', vehicle: '', minWeight: '', date: '', sort: 'newest' };
        rerender();
      };
    }

    var profForm = document.getElementById('carrier-profile-form');
    if (profForm) {
      profForm.onsubmit = function (e) {
        e.preventDefault();
        Machala.Store.updateProfile(user.id, {
          fullName: document.getElementById('cp-name').value.trim(),
          companyName: document.getElementById('cp-company').value.trim(),
          phone: document.getElementById('cp-phone').value.trim(),
          city: document.getElementById('cp-city').value,
          vehicleCapacity: document.getElementById('cp-cap').value.trim(),
          operatingRoutes: document.getElementById('cp-routes').value.trim(),
          contactInfo: document.getElementById('cp-contact').value.trim(),
          bio: document.getElementById('cp-bio').value.trim()
        });
        Machala.UI.toast('Company Profile Saved', 'Changes stored locally in demo mode.', 'success');
        rerender();
      };
    }

    var vhForm = document.getElementById('add-vehicle-form');
    if (vhForm) {
      vhForm.onsubmit = function (e) {
        e.preventDefault();
        Machala.Store.addVehicle(user.id, {
          name: document.getElementById('vh-name').value,
          type: document.getElementById('vh-type').value,
          capacityTons: document.getElementById('vh-cap').value,
          regLabel: document.getElementById('vh-reg').value,
          equipment: document.getElementById('vh-eq').value
        });
        Machala.UI.toast('Vehicle Added', 'Your vehicle list has been updated.', 'success');
        rerender();
      };
    }

    container.querySelectorAll('[data-del-veh]').forEach(function (el) {
      el.onclick = function () {
        Machala.Store.removeVehicle(user.id, el.getAttribute('data-del-veh'));
        Machala.UI.toast('Vehicle Removed', 'Updated carrier vehicle listing.', 'info');
        rerender();
      };
    });

    if (msgView && msgView.bind) msgView.bind();

    // Auto-open a specific load modal if linked via query param (?load=LD-1001)
    if (params && params.get('load')) {
      var targetLoad = params.get('load');
      window.history.replaceState(null, '', '#/carrier?tab=loads');
      setTimeout(function () { openLoadOfferModal(targetLoad, user, rerender); }, 40);
    }
  }

  return { render: render };
})();
