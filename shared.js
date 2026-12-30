/* Shared Dashboard Shell, Messaging, Booking Timeline & Review Components */
window.Machala = window.Machala || {};
Machala.Shared = (function () {
  var notifOpen = false;
  var sidebarOpen = false;
  var selectedThreadKey = null;

  function renderDashboardShell(opts) {
    var user = opts.user;
    var isCarrier = user.role === 'carrier';
    var state = Machala.Store.getState();
    var myNotifs = state.notifications.filter(function (n) { return n.userId === user.id; });
    var unreadCount = myNotifs.filter(function (n) { return !n.read; }).length;

    var navHtml = opts.navItems.map(function (item) {
      var active = opts.activeTab === item.id;
      return (
        '<button type="button" class="sidebar-link ' + (isCarrier ? 'carrier-active ' : '') + (active ? 'active' : '') + '" data-tab="' + item.id + '">' +
          '<span class="sidebar-link-left">' +
            item.icon +
            '<span>' + Machala.UI.esc(item.label) + '</span>' +
          '</span>' +
          (item.count ? '<span class="sidebar-count ' + (isCarrier ? 'teal' : '') + '">' + item.count + '</span>' : '') +
        '</button>'
      );
    }).join('');

    var notifsHtml = myNotifs.length
      ? myNotifs.slice(0, 12).map(function (n) {
          return (
            '<div class="notif-item ' + (n.read ? '' : 'unread') + '" data-notif-id="' + n.id + '" data-notif-target="' + (n.target || 'overview') + '">' +
              (n.read ? '<span style="width:8px;flex-shrink:0;"></span>' : '<span class="notif-unread-dot"></span>') +
              '<div>' +
                '<div class="text-sm fw-600 text-white">' + Machala.UI.esc(n.title) + '</div>' +
                '<div class="text-xs text-muted mt-1">' + Machala.UI.esc(n.body) + '</div>' +
                '<div class="text-xs text-muted mt-1" style="opacity:0.75;">' + Machala.UI.timeAgo(n.createdAt) + '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('')
      : '<div style="padding:24px;text-align:center;" class="text-sm text-muted">No notifications yet.</div>';

    return (
      '<div class="app-shell">' +
        '<div class="sidebar-overlay ' + (sidebarOpen ? 'open' : '') + '" id="sidebar-overlay"></div>' +
        '<aside class="app-sidebar ' + (sidebarOpen ? 'open' : '') + '" id="app-sidebar">' +
          '<div class="sidebar-brand">' +
            Machala.UI.brandLogo() +
            '<button type="button" class="modal-close" id="sidebar-close-btn" style="display:' + (sidebarOpen ? 'grid' : 'none') + ';" aria-label="Close menu">' +
              '<span style="width:16px;height:16px;display:block">' + Machala.Icons.x + '</span>' +
            '</button>' +
          '</div>' +
          '<div class="sidebar-role-pill">' +
            '<div class="sidebar-avatar ' + (isCarrier ? 'carrier' : '') + '">' + Machala.UI.initials(user.companyName) + '</div>' +
            '<div style="min-width:0;">' +
              '<div class="text-sm fw-600 text-white" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + Machala.UI.esc(user.companyName) + '</div>' +
              '<div class="text-xs ' + (isCarrier ? 'text-teal' : 'text-electric') + '" style="text-transform:uppercase;letter-spacing:0.06em;font-weight:600;">' + (isCarrier ? 'Carrier Portal' : 'Shipper Portal') + '</div>' +
            '</div>' +
          '</div>' +
          '<nav class="sidebar-nav" aria-label="Dashboard navigation">' + navHtml + '</nav>' +
          '<div class="sidebar-footer">' +
            '<button type="button" class="sidebar-link" id="btn-switch-role-demo">' +
              '<span class="sidebar-link-left">' + Machala.Icons.refresh + '<span>Switch to ' + (isCarrier ? 'Shipper' : 'Carrier') + ' Demo</span></span>' +
            '</button>' +
            '<button type="button" class="sidebar-link" id="btn-reset-demo-data">' +
              '<span class="sidebar-link-left">' + Machala.Icons.alert + '<span>Reset Sample Data</span></span>' +
            '</button>' +
            '<a href="#/" class="sidebar-link">' +
              '<span class="sidebar-link-left">' + Machala.Icons.arrowLeft + '<span>Back to Website</span></span>' +
            '</a>' +
            '<button type="button" class="sidebar-link" id="btn-logout">' +
              '<span class="sidebar-link-left">' + Machala.Icons.logout + '<span>Log Out</span></span>' +
            '</button>' +
          '</div>' +
        '</aside>' +

        '<div class="app-main">' +
          '<header class="app-topbar">' +
            '<div class="topbar-left">' +
              '<button type="button" class="sidebar-toggle-btn" id="sidebar-open-btn" aria-label="Open navigation">' +
                '<span style="width:19px;height:19px;display:block">' + Machala.Icons.menu + '</span>' +
              '</button>' +
              '<span class="topbar-title">' + Machala.UI.esc(opts.title) + '</span>' +
              '<span class="badge badge-demo" style="display:inline-flex;">Demo Mode</span>' +
            '</div>' +
            '<div class="topbar-right">' +
              (opts.topbarAction || '') +
              '<div class="notif-dropdown-wrap">' +
                '<button type="button" class="icon-btn" id="notif-bell-btn" aria-label="Notifications">' +
                  '<span style="width:18px;height:18px;display:block">' + Machala.Icons.bell + '</span>' +
                  (unreadCount ? '<span class="notif-badge">' + unreadCount + '</span>' : '') +
                '</button>' +
                (notifOpen
                  ? '<div class="notif-dropdown" id="notif-dropdown">' +
                      '<div class="notif-head">' +
                        '<strong class="text-sm text-white">Notifications (' + unreadCount + ' unread)</strong>' +
                        '<button type="button" class="text-xs text-electric fw-600" id="notif-mark-all">Mark all read</button>' +
                      '</div>' +
                      notifsHtml +
                    '</div>'
                  : '') +
              '</div>' +
            '</div>' +
          '</header>' +

          '<main class="app-content">' +
            opts.contentHtml +
          '</main>' +
        '</div>' +
      '</div>'
    );
  }

  function bindShellEvents(container, opts) {
    var user = opts.user;
    container.querySelectorAll('[data-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        sidebarOpen = false;
        notifOpen = false;
        opts.onTabChange(btn.getAttribute('data-tab'));
      });
    });

    var openBtn = document.getElementById('sidebar-open-btn');
    var closeBtn = document.getElementById('sidebar-close-btn');
    var overlay = document.getElementById('sidebar-overlay');
    if (openBtn) {
      openBtn.onclick = function () {
        sidebarOpen = true;
        document.getElementById('app-sidebar').classList.add('open');
        overlay.classList.add('open');
        if (closeBtn) closeBtn.style.display = 'grid';
      };
    }
    var closeSidebar = function () {
      sidebarOpen = false;
      var sb = document.getElementById('app-sidebar');
      if (sb) sb.classList.remove('open');
      if (overlay) overlay.classList.remove('open');
      if (closeBtn) closeBtn.style.display = 'none';
    };
    if (closeBtn) closeBtn.onclick = closeSidebar;
    if (overlay) overlay.onclick = closeSidebar;

    var bell = document.getElementById('notif-bell-btn');
    if (bell) {
      bell.onclick = function (e) {
        e.stopPropagation();
        notifOpen = !notifOpen;
        opts.rerender();
      };
    }
    var markAll = document.getElementById('notif-mark-all');
    if (markAll) {
      markAll.onclick = function (e) {
        e.stopPropagation();
        Machala.Store.markNotificationsRead(user.id);
        notifOpen = false;
        opts.rerender();
      };
    }
    container.querySelectorAll('[data-notif-id]').forEach(function (item) {
      item.addEventListener('click', function () {
        Machala.Store.markNotificationRead(item.getAttribute('data-notif-id'));
        var target = item.getAttribute('data-notif-target');
        notifOpen = false;
        opts.onTabChange(target || 'overview');
      });
    });

    var switchBtn = document.getElementById('btn-switch-role-demo');
    if (switchBtn) {
      switchBtn.onclick = function () {
        var nextRole = user.role === 'shipper' ? 'carrier' : 'shipper';
        var res = Machala.Store.loginAsDemo(nextRole);
        if (res.ok) {
          notifOpen = false;
          sidebarOpen = false;
          Machala.UI.toast('Switched Role (Demo)', 'Now viewing ' + res.user.companyName + ' (' + nextRole + ').', 'info');
          window.location.hash = '#/' + nextRole;
        }
      };
    }

    var resetBtn = document.getElementById('btn-reset-demo-data');
    if (resetBtn) {
      resetBtn.onclick = function () {
        Machala.UI.confirmDialog({
          title: 'Reset Sample Data?',
          message: 'This restores the initial Pakistan freight sample loads, offers, bookings, and demo messages stored in your browser. Any custom demo entries you created will be cleared.',
          confirmLabel: 'Reset Data',
          danger: true,
          onConfirm: function () {
            Machala.Store.resetDemoData();
            Machala.UI.toast('Demo Data Reset', 'Sample marketplace records have been restored.', 'info');
            opts.rerender();
          }
        });
      };
    }

    var logoutBtn = document.getElementById('btn-logout');
    if (logoutBtn) {
      logoutBtn.onclick = function () {
        Machala.Store.logout();
        notifOpen = false;
        sidebarOpen = false;
        Machala.UI.toast('Signed out', 'You have exited your demo session.', 'info');
        window.location.hash = '#/';
      };
    }
  }

  function renderBookingTimeline(currentStage) {
    var idx = Machala.BOOKING_STAGES.indexOf(currentStage);
    return (
      '<div class="timeline">' +
        Machala.BOOKING_STAGES.map(function (stage, i) {
          var cls = i < idx ? 'done' : (i === idx ? 'current' : '');
          return (
            '<div class="timeline-step ' + cls + '">' +
              '<div class="timeline-dot">' + (i < idx ? '&#10003;' : (i + 1)) + '</div>' +
              '<span class="timeline-label">' + stage + '</span>' +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function openBookingModal(bookingId, user, rerender) {
    var state = Machala.Store.getState();
    var booking = state.bookings.find(function (b) { return b.id === bookingId; });
    if (!booking) return;
    var load = state.loads.find(function (l) { return l.id === booking.loadId; });
    var shipper = Machala.Store.getUserById(booking.shipperId);
    var carrier = Machala.Store.getUserById(booking.carrierId);
    var isCarrier = user.role === 'carrier';
    var nextStages = Machala.BOOKING_STAGES.filter(function (s, i) {
      var curIdx = Machala.BOOKING_STAGES.indexOf(booking.status);
      if (i <= curIdx) return false;
      if (isCarrier && s === 'Completed') return false; // Shipper confirms final completion
      return true;
    });

    var docsHtml = (booking.documents && booking.documents.length)
      ? booking.documents.map(function (d) {
          return (
            '<div class="flex items-center justify-between gap-2" style="padding:9px 12px;border-radius:8px;background:rgba(8,17,31,0.7);border:1px solid var(--border-subtle);">' +
              '<div><div class="text-sm text-white fw-600">' + Machala.UI.esc(d.name) + '</div><div class="text-xs text-muted">Ref: ' + Machala.UI.esc(d.ref) + ' &bull; Added by ' + d.addedBy + '</div></div>' +
              '<span class="badge badge-demo">Metadata</span>' +
            '</div>'
          );
        }).join('')
      : '<p class="text-xs text-muted">No document references attached yet. Add a Bilty/POD reference note below (file storage requires a backend in production).</p>';

    var timelineLogHtml = booking.timeline.slice().reverse().map(function (t) {
      return (
        '<div style="padding:8px 0;border-bottom:1px solid rgba(148,179,219,0.08);font-size:0.83rem;">' +
          '<div class="flex items-center justify-between gap-2"><strong class="text-white">' + Machala.UI.esc(t.stage) + '</strong><span class="text-xs text-muted">' + Machala.UI.formatDateTime(t.at) + '</span></div>' +
          '<div class="text-muted mt-1">' + Machala.UI.esc(t.note) + '</div>' +
        '</div>'
      );
    }).join('');

    var myReview = state.reviews.find(function (r) { return r.bookingId === booking.id && r.reviewerId === user.id; });
    var otherReview = state.reviews.find(function (r) { return r.bookingId === booking.id && r.reviewerId !== user.id; });

    var reviewSectionHtml = '';
    if (booking.status === 'Completed') {
      var selectedRating = 5;
      reviewSectionHtml =
        '<div class="divider"></div>' +
        '<h4 class="text-white mb-2">Completed-Booking Review</h4>' +
        (myReview
          ? '<div class="card card-solid" style="padding:14px;"><div class="text-xs text-teal fw-600">Your Submitted Review</div><div class="mt-1" style="color:#f59e0b;">' + '&#9733;'.repeat(myReview.rating) + '&#9734;'.repeat(5 - myReview.rating) + '</div><p class="text-sm text-light mt-1">' + Machala.UI.esc(myReview.comment || 'No written comment.') + '</p></div>'
          : '<form id="bk-review-form" class="card card-solid" style="padding:14px;">' +
              '<div class="text-xs text-muted mb-2">Rate your counterparty for completed booking ' + booking.id + ':</div>' +
              '<div class="stars" id="bk-stars">' +
                [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="star-btn active" data-star="' + n + '">&#9733;</button>'; }).join('') +
              '</div>' +
              '<input type="hidden" id="bk-rating-val" value="' + selectedRating + '" />' +
              '<textarea id="bk-review-comment" class="form-control mt-2" placeholder="Share honest feedback on communication, readiness, or schedule..." style="min-height:70px;"></textarea>' +
              '<button type="submit" class="btn btn-primary btn-sm mt-2">Submit Review</button>' +
            '</form>') +
        (otherReview
          ? '<div class="card card-solid mt-2" style="padding:14px;"><div class="text-xs text-electric fw-600">Counterparty Review</div><div class="mt-1" style="color:#f59e0b;">' + '&#9733;'.repeat(otherReview.rating) + '&#9734;'.repeat(5 - otherReview.rating) + '</div><p class="text-sm text-light mt-1">' + Machala.UI.esc(otherReview.comment || 'No written comment.') + '</p></div>'
          : '');
    }

    Machala.UI.openModal({
      title: 'Booking ' + booking.id,
      subtitle: (load ? load.title : booking.loadId) + ' • ' + (load ? (load.pickupCity + ' → ' + load.deliveryCity) : ''),
      size: 'lg',
      bodyHtml:
        renderBookingTimeline(booking.status) +
        '<div class="form-grid mt-3">' +
          '<div class="spec-item"><span class="spec-label">Agreed Price</span><span class="spec-value text-teal fw-700" style="font-size:1.15rem;">' + Machala.UI.formatPkr(booking.agreedPricePkr) + '</span></div>' +
          '<div class="spec-item"><span class="spec-label">Vehicle Type</span><span class="spec-value">' + Machala.UI.esc(booking.vehicleType) + '</span></div>' +
          '<div class="spec-item"><span class="spec-label">Shipper</span><span class="spec-value">' + Machala.UI.esc(shipper ? shipper.companyName : '—') + '</span></div>' +
          '<div class="spec-item"><span class="spec-label">Carrier</span><span class="spec-value">' + Machala.UI.esc(carrier ? carrier.companyName : '—') + '</span></div>' +
        '</div>' +

        (nextStages.length
          ? '<div class="divider"></div>' +
            '<form id="bk-status-form">' +
              '<h4 class="text-white text-sm mb-2">Update Shipment Status (Manual Update — Not Live GPS)</h4>' +
              '<div class="form-grid">' +
                '<div class="form-group"><label class="form-label">Next Stage</label><select id="bk-next-stage" class="form-control">' + nextStages.map(function (s) { return '<option value="' + s + '">' + s + '</option>'; }).join('') + '</select></div>' +
                '<div class="form-group"><label class="form-label">Status Note</label><input id="bk-status-note" class="form-control" placeholder="e.g., Vehicle arrived at loading gate" /></div>' +
              '</div>' +
              '<button type="submit" class="btn btn-teal btn-sm mt-3">Save Status Update</button>' +
            '</form>'
          : '') +

        '<div class="divider"></div>' +
        '<h4 class="text-white text-sm mb-2">Booking Documents (Bilty / POD References)</h4>' +
        '<div class="flex-col gap-2 mb-3">' + docsHtml + '</div>' +
        '<form id="bk-doc-form" class="form-grid">' +
          '<input id="bk-doc-name" class="form-control" placeholder="Document name (e.g., Bilty Receipt)" required />' +
          '<div class="flex gap-2">' +
            '<input id="bk-doc-ref" class="form-control" placeholder="Ref # (e.g., BLT-2026-09)" />' +
            '<button type="submit" class="btn btn-secondary btn-sm">Add</button>' +
          '</div>' +
        '</form>' +

        '<div class="divider"></div>' +
        '<h4 class="text-white text-sm mb-2">Status History</h4>' +
        '<div>' + timelineLogHtml + '</div>' +
        reviewSectionHtml,
      footerHtml: '<button type="button" class="btn btn-secondary" onclick="Machala.UI.closeModal()">Close</button>',
      onMount: function () {
        var stForm = document.getElementById('bk-status-form');
        if (stForm) {
          stForm.onsubmit = function (e) {
            e.preventDefault();
            var stage = document.getElementById('bk-next-stage').value;
            var note = document.getElementById('bk-status-note').value;
            var res = Machala.Store.updateBookingStatus(booking.id, user.id, stage, note);
            if (res.ok) {
              Machala.UI.toast('Status Updated', booking.id + ' moved to ' + stage + '.', 'success');
              openBookingModal(booking.id, user, rerender);
              rerender();
            }
          };
        }
        var docForm = document.getElementById('bk-doc-form');
        if (docForm) {
          docForm.onsubmit = function (e) {
            e.preventDefault();
            Machala.Store.addBookingDocument(booking.id, user.role, document.getElementById('bk-doc-name').value, document.getElementById('bk-doc-ref').value);
            Machala.UI.toast('Document Reference Saved', 'Stored as demo metadata on ' + booking.id + '.', 'success');
            openBookingModal(booking.id, user, rerender);
            rerender();
          };
        }
        var starsBox = document.getElementById('bk-stars');
        if (starsBox) {
          starsBox.querySelectorAll('[data-star]').forEach(function (btn) {
            btn.onclick = function () {
              var val = Number(btn.getAttribute('data-star'));
              document.getElementById('bk-rating-val').value = val;
              starsBox.querySelectorAll('[data-star]').forEach(function (b) {
                b.classList.toggle('active', Number(b.getAttribute('data-star')) <= val);
              });
            };
          });
        }
        var revForm = document.getElementById('bk-review-form');
        if (revForm) {
          revForm.onsubmit = function (e) {
            e.preventDefault();
            var rating = document.getElementById('bk-rating-val').value;
            var comment = document.getElementById('bk-review-comment').value;
            var res = Machala.Store.submitReview(booking.id, user.id, rating, comment);
            if (res.ok) {
              Machala.UI.toast('Review Submitted', 'Linked to completed booking ' + booking.id + '.', 'success');
              openBookingModal(booking.id, user, rerender);
              rerender();
            } else {
              Machala.UI.toast('Error', res.error, 'error');
            }
          };
        }
      }
    });
  }

  function renderMessagesView(user, container, rerender) {
    var state = Machala.Store.getState();
    var myMsgs = state.messages.filter(function (m) {
      return m.shipperId === user.id || m.carrierId === user.id;
    });

    // Build thread list from existing messages + bookings + active offers
    var threadMap = {};
    var addThread = function (key, loadId, bookingId, shipperId, carrierId) {
      if (!threadMap[key]) {
        threadMap[key] = { key: key, loadId: loadId, bookingId: bookingId || null, shipperId: shipperId, carrierId: carrierId, msgs: [] };
      }
    };
    state.bookings.forEach(function (b) {
      if (b.shipperId === user.id || b.carrierId === user.id) {
        addThread(b.id + ':' + b.shipperId + ':' + b.carrierId, b.loadId, b.id, b.shipperId, b.carrierId);
      }
    });
    state.offers.forEach(function (o) {
      var l = state.loads.find(function (x) { return x.id === o.loadId; });
      if (!l) return;
      if (l.shipperId === user.id || o.carrierId === user.id) {
        addThread(l.id + ':' + l.shipperId + ':' + o.carrierId, l.id, null, l.shipperId, o.carrierId);
      }
    });
    myMsgs.forEach(function (m) {
      addThread(m.threadKey, m.loadId, m.bookingId, m.shipperId, m.carrierId);
      threadMap[m.threadKey].msgs.push(m);
    });

    var threads = Object.keys(threadMap).map(function (k) { return threadMap[k]; }).sort(function (a, b) {
      var aLast = a.msgs.length ? a.msgs[a.msgs.length - 1].createdAt : '';
      var bLast = b.msgs.length ? b.msgs[b.msgs.length - 1].createdAt : '';
      return bLast.localeCompare(aLast);
    });

    if (!selectedThreadKey || !threadMap[selectedThreadKey]) {
      selectedThreadKey = threads.length ? threads[0].key : null;
    }
    var active = selectedThreadKey ? threadMap[selectedThreadKey] : null;

    var html =
      '<div class="page-header">' +
        '<div><h2>Messages</h2><p>Load and booking conversations synced locally between Shipper and Carrier demo accounts.</p></div>' +
        '<span class="badge badge-demo">Demo Messaging — No Real Delivery</span>' +
      '</div>' +
      (threads.length
        ? '<div class="messaging-layout">' +
            '<div class="threads-panel">' +
              threads.map(function (t) {
                var otherId = user.id === t.shipperId ? t.carrierId : t.shipperId;
                var other = Machala.Store.getUserById(otherId);
                var load = state.loads.find(function (l) { return l.id === t.loadId; });
                var last = t.msgs.length ? t.msgs[t.msgs.length - 1] : null;
                return (
                  '<button type="button" class="thread-item ' + (t.key === selectedThreadKey ? 'active' : '') + '" data-thread="' + Machala.UI.esc(t.key) + '">' +
                    '<div class="flex items-center justify-between gap-2">' +
                      '<span class="text-sm fw-600 text-white">' + Machala.UI.esc(other ? other.companyName : 'Partner') + '</span>' +
                      '<span class="badge badge-slate" style="font-size:0.65rem;">' + (t.bookingId || t.loadId) + '</span>' +
                    '</div>' +
                    '<div class="text-xs text-muted mt-1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + Machala.UI.esc(load ? load.title : t.loadId) + '</div>' +
                    (last ? '<div class="text-xs text-slate-400 mt-1" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;opacity:0.8;">' + Machala.UI.esc(last.body) + '</div>' : '<div class="text-xs text-muted mt-1">Start a conversation…</div>') +
                  '</button>'
                );
              }).join('') +
            '</div>' +
            '<div class="chat-panel">' +
              (active
                ? (function () {
                    var otherId = user.id === active.shipperId ? active.carrierId : active.shipperId;
                    var other = Machala.Store.getUserById(otherId);
                    var load = state.loads.find(function (l) { return l.id === active.loadId; });
                    return (
                      '<div class="chat-header">' +
                        '<div>' +
                          '<div class="fw-700 text-white">' + Machala.UI.esc(other ? other.companyName : 'Counterparty') + '</div>' +
                          '<div class="text-xs text-muted">' + Machala.UI.esc((active.bookingId || active.loadId) + ' • ' + (load ? (load.pickupCity + ' → ' + load.deliveryCity) : '')) + '</div>' +
                        '</div>' +
                        '<span class="badge badge-blue">' + (active.bookingId ? 'Booking Thread' : 'Load / Offer Thread') + '</span>' +
                      '</div>' +
                      '<div class="chat-messages" id="chat-scroll-area">' +
                        (active.msgs.length
                          ? active.msgs.map(function (m) {
                              var mine = m.senderId === user.id;
                              var sender = Machala.Store.getUserById(m.senderId);
                              return (
                                '<div class="chat-bubble ' + (mine ? 'mine' : '') + '">' +
                                  '<div>' + Machala.UI.esc(m.body) + '</div>' +
                                  '<div class="chat-meta">' + (mine ? 'You' : Machala.UI.esc(sender ? sender.companyName : 'User')) + ' &bull; ' + Machala.UI.timeAgo(m.createdAt) + '</div>' +
                                '</div>'
                              );
                            }).join('')
                          : '<div class="empty-state" style="margin:auto;padding:28px;"><h3>No messages yet</h3><p>Send a message below — switch demo accounts to view and reply from the other side.</p></div>') +
                      '</div>' +
                      '<form class="chat-composer" id="chat-send-form">' +
                        '<input id="chat-input" class="form-control" placeholder="Write a message about pickup, documents, or timing..." required />' +
                        '<button type="submit" class="btn btn-primary">' + Machala.Icons.send + ' Send</button>' +
                      '</form>'
                    );
                  })()
                : '') +
            '</div>' +
          '</div>'
        : '<div class="empty-state"><h3>No conversation threads yet</h3><p>Conversations appear automatically once offers or bookings connect you with a counterparty.</p></div>');

    return {
      html: html,
      bind: function () {
        container.querySelectorAll('[data-thread]').forEach(function (btn) {
          btn.onclick = function () {
            selectedThreadKey = btn.getAttribute('data-thread');
            rerender();
          };
        });
        var scroller = document.getElementById('chat-scroll-area');
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
        var form = document.getElementById('chat-send-form');
        if (form && active) {
          form.onsubmit = function (e) {
            e.preventDefault();
            var inp = document.getElementById('chat-input');
            if (!inp.value.trim()) return;
            Machala.Store.sendMessage(user.id, active.loadId, active.bookingId, active.shipperId, active.carrierId, inp.value);
            inp.value = '';
            rerender();
          };
        }
      }
    };
  }

  return {
    renderDashboardShell: renderDashboardShell,
    bindShellEvents: bindShellEvents,
    renderBookingTimeline: renderBookingTimeline,
    openBookingModal: openBookingModal,
    renderMessagesView: renderMessagesView,
    openThread: function (key) { selectedThreadKey = key; }
  };
})();
