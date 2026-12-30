/* Unified LocalStorage Marketplace Store (Consistent across Shipper & Carrier dashboards) */
window.Machala = window.Machala || {};

Machala.Store = (function () {
  var STORAGE_KEY = 'machala_cargo_state_v1';
  var listeners = [];
  var state = loadState();

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.version === 1 && Array.isArray(parsed.users)) {
          return parsed;
        }
      }
    } catch (e) {
      // ignore parse errors
    }
    var seed = Machala.getSeedState();
    saveRaw(seed);
    return seed;
  }

  function saveRaw(next) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      // ignore quota errors
    }
  }

  function commit() {
    saveRaw(state);
    listeners.forEach(function (fn) {
      try { fn(state); } catch (e) { console.error(e); }
    });
  }

  function uid(prefix) {
    return prefix + '-' + Math.random().toString(36).slice(2, 7) + Date.now().toString(36).slice(-4);
  }

  function notify(userId, title, body, type, target) {
    state.notifications.unshift({
      id: uid('ntf'),
      userId: userId,
      title: title,
      body: body,
      type: type || 'info',
      read: false,
      target: target || 'overview',
      createdAt: new Date().toISOString()
    });
  }

  return {
    subscribe: function (fn) {
      listeners.push(fn);
    },

    getState: function () {
      return state;
    },

    getCurrentUser: function () {
      if (!state.sessionUserId) return null;
      return state.users.find(function (u) { return u.id === state.sessionUserId; }) || null;
    },

    getUserById: function (id) {
      return state.users.find(function (u) { return u.id === id; }) || null;
    },

    resetDemoData: function () {
      var currentUser = this.getCurrentUser();
      var prevEmail = currentUser ? currentUser.email : null;
      state = Machala.getSeedState();
      if (prevEmail) {
        var matched = state.users.find(function (u) { return u.email === prevEmail; });
        state.sessionUserId = matched ? matched.id : null;
      }
      commit();
    },

    login: function (email, password) {
      var cleanEmail = String(email || '').trim().toLowerCase();
      var user = state.users.find(function (u) {
        return u.email.toLowerCase() === cleanEmail && u.password === password;
      });
      if (!user) {
        return { ok: false, error: 'Invalid email or password. You can use the demo accounts below or register a new account.' };
      }
      state.sessionUserId = user.id;
      commit();
      return { ok: true, user: user };
    },

    loginAsDemo: function (role) {
      var user = state.users.find(function (u) { return u.role === role; });
      if (!user) return { ok: false, error: 'Demo account not found.' };
      state.sessionUserId = user.id;
      commit();
      return { ok: true, user: user };
    },

    logout: function () {
      state.sessionUserId = null;
      commit();
    },

    register: function (payload) {
      var cleanEmail = String(payload.email || '').trim().toLowerCase();
      if (state.users.some(function (u) { return u.email.toLowerCase() === cleanEmail; })) {
        return { ok: false, error: 'An account with this email already exists in the demo store.' };
      }
      var newUser = {
        id: uid('usr'),
        role: payload.role === 'carrier' ? 'carrier' : 'shipper',
        fullName: payload.fullName.trim(),
        companyName: payload.companyName.trim(),
        email: cleanEmail,
        phone: payload.phone.trim(),
        password: payload.password,
        city: payload.city,
        businessType: payload.role === 'shipper' ? (payload.businessType || 'Commercial Shipper') : '',
        address: payload.address || '',
        bio: payload.bio || '',
        profileStatus: 'Demo Account (Manual check planned)',
        createdAt: new Date().toISOString()
      };
      if (newUser.role === 'carrier') {
        newUser.vehicleTypes = Array.isArray(payload.vehicleTypes) ? payload.vehicleTypes : (payload.vehicleTypes ? [payload.vehicleTypes] : ['20ft Container']);
        newUser.vehicleCapacity = payload.vehicleCapacity || '10–20 Tons';
        newUser.operatingRoutes = payload.operatingRoutes || (payload.city + '–Lahore');
        newUser.contactInfo = payload.contactInfo || payload.phone.trim();
        newUser.vehicles = [
          {
            id: uid('veh'),
            name: (newUser.vehicleTypes[0] || 'Standard Truck') + ' (Primary)',
            type: newUser.vehicleTypes[0] || '20ft Container',
            capacityTons: parseFloat(payload.vehicleCapacity) || 18,
            equipment: 'Standard Enclosed',
            regLabel: 'DEMO-REG'
          }
        ];
      }
      state.users.push(newUser);
      state.sessionUserId = newUser.id;
      notify(newUser.id, 'Welcome to Machala Cargo (Demo)', 'Your ' + newUser.role + ' dashboard is ready. All data is stored locally for demonstration.', 'info', 'overview');
      commit();
      return { ok: true, user: newUser };
    },

    updateProfile: function (userId, updates) {
      var user = state.users.find(function (u) { return u.id === userId; });
      if (!user) return { ok: false, error: 'User not found.' };
      Object.assign(user, updates);
      commit();
      return { ok: true, user: user };
    },

    addVehicle: function (userId, vehicle) {
      var user = state.users.find(function (u) { return u.id === userId; });
      if (!user || user.role !== 'carrier') return { ok: false };
      user.vehicles = user.vehicles || [];
      user.vehicles.push({
        id: uid('veh'),
        name: vehicle.name.trim(),
        type: vehicle.type,
        capacityTons: Number(vehicle.capacityTons) || 0,
        equipment: vehicle.equipment || 'Standard Enclosed',
        regLabel: vehicle.regLabel || 'UNLISTED'
      });
      if (user.vehicleTypes.indexOf(vehicle.type) === -1) {
        user.vehicleTypes.push(vehicle.type);
      }
      commit();
      return { ok: true };
    },

    removeVehicle: function (userId, vehicleId) {
      var user = state.users.find(function (u) { return u.id === userId; });
      if (!user || !user.vehicles) return;
      user.vehicles = user.vehicles.filter(function (v) { return v.id !== vehicleId; });
      commit();
    },

    createLoad: function (shipperId, data) {
      var nextNum = 1001 + state.loads.length + Math.floor(Math.random() * 4);
      var load = {
        id: 'LD-' + nextNum,
        shipperId: shipperId,
        title: data.title.trim(),
        description: data.description.trim(),
        pickupCity: data.pickupCity,
        pickupAddress: (data.pickupAddress || '').trim(),
        deliveryCity: data.deliveryCity,
        deliveryAddress: (data.deliveryAddress || '').trim(),
        weightTons: Number(data.weightTons),
        dimensions: (data.dimensions || '').trim(),
        vehicleType: data.vehicleType,
        equipment: (data.equipment || 'Standard Enclosed').trim(),
        pickupDate: data.pickupDate,
        expectedDeliveryDate: data.expectedDeliveryDate || '',
        instructions: (data.instructions || '').trim(),
        attachmentName: (data.attachmentName || '').trim(),
        status: 'Open',
        acceptedOfferId: null,
        bookingId: null,
        postedAt: new Date().toISOString(),
        isSample: false
      };
      state.loads.unshift(load);
      notify(shipperId, 'Load published (' + load.id + ')', load.title + ' is now visible in the carrier marketplace.', 'info', 'my-loads');
      commit();
      return { ok: true, load: load };
    },

    cancelLoad: function (loadId, shipperId) {
      var load = state.loads.find(function (l) { return l.id === loadId && l.shipperId === shipperId; });
      if (!load || load.status !== 'Open') return { ok: false, error: 'Only open loads can be cancelled.' };
      load.status = 'Cancelled';
      state.offers.forEach(function (of) {
        if (of.loadId === loadId && of.status === 'Pending') {
          of.status = 'Rejected';
          of.decisionNote = 'Load was cancelled by shipper.';
          notify(of.carrierId, 'Load cancelled (' + loadId + ')', 'Your pending offer on "' + load.title + '" was closed because the shipper cancelled the load.', 'warning', 'my-offers');
        }
      });
      commit();
      return { ok: true };
    },

    submitOffer: function (carrierId, loadId, data) {
      var load = state.loads.find(function (l) { return l.id === loadId; });
      if (!load || load.status !== 'Open') {
        return { ok: false, error: 'This load is no longer accepting offers.' };
      }
      var existing = state.offers.find(function (o) {
        return o.loadId === loadId && o.carrierId === carrierId && o.status === 'Pending';
      });
      if (existing) {
        existing.pricePkr = Number(data.pricePkr);
        existing.vehicleType = data.vehicleType;
        existing.availableCapacity = data.availableCapacity.trim();
        existing.estPickupTime = data.estPickupTime;
        existing.estDeliveryTime = data.estDeliveryTime;
        existing.serviceDetails = (data.serviceDetails || '').trim();
        existing.updatedAt = new Date().toISOString();
        notify(load.shipperId, 'Updated offer on ' + load.id, 'A carrier updated their offer to PKR ' + existing.pricePkr.toLocaleString('en-PK') + '.', 'offer', 'offers');
        commit();
        return { ok: true, offer: existing, updated: true };
      }
      var carrier = this.getUserById(carrierId);
      var offer = {
        id: 'OF-' + (2001 + state.offers.length + Math.floor(Math.random() * 5)),
        loadId: loadId,
        carrierId: carrierId,
        pricePkr: Number(data.pricePkr),
        vehicleType: data.vehicleType,
        availableCapacity: data.availableCapacity.trim(),
        estPickupTime: data.estPickupTime,
        estDeliveryTime: data.estDeliveryTime,
        serviceDetails: (data.serviceDetails || '').trim(),
        status: 'Pending',
        createdAt: new Date().toISOString()
      };
      state.offers.unshift(offer);
      notify(
        load.shipperId,
        'New offer received (' + load.id + ')',
        (carrier ? carrier.companyName : 'A carrier') + ' offered PKR ' + offer.pricePkr.toLocaleString('en-PK') + ' for ' + load.title + '.',
        'offer',
        'offers'
      );
      commit();
      return { ok: true, offer: offer, updated: false };
    },

    withdrawOffer: function (offerId, carrierId) {
      var offer = state.offers.find(function (o) { return o.id === offerId && o.carrierId === carrierId; });
      if (!offer || offer.status !== 'Pending') return { ok: false, error: 'Only pending offers can be withdrawn.' };
      offer.status = 'Withdrawn';
      commit();
      return { ok: true };
    },

    acceptOffer: function (offerId, shipperId) {
      var offer = state.offers.find(function (o) { return o.id === offerId; });
      if (!offer) return { ok: false, error: 'Offer not found.' };
      var load = state.loads.find(function (l) { return l.id === offer.loadId; });
      if (!load || load.shipperId !== shipperId) return { ok: false, error: 'Unauthorized action.' };
      if (load.status !== 'Open' || load.bookingId) {
        return { ok: false, error: 'This load already has a confirmed booking. Conflicting bookings are prevented.' };
      }

      var bookingId = 'BK-' + (3001 + state.bookings.length + Math.floor(Math.random() * 5));
      offer.status = 'Accepted';
      load.status = 'Booked';
      load.acceptedOfferId = offer.id;
      load.bookingId = bookingId;

      // Reject all other pending offers on the same load to prevent conflicting bookings
      state.offers.forEach(function (other) {
        if (other.loadId === load.id && other.id !== offer.id && other.status === 'Pending') {
          other.status = 'Rejected';
          other.decisionNote = 'Shipper selected another carrier offer.';
          notify(
            other.carrierId,
            'Offer not selected (' + load.id + ')',
            'The shipper selected another carrier for "' + load.title + '".',
            'warning',
            'my-offers'
          );
        }
      });

      var now = new Date().toISOString();
      var booking = {
        id: bookingId,
        loadId: load.id,
        offerId: offer.id,
        shipperId: shipperId,
        carrierId: offer.carrierId,
        agreedPricePkr: offer.pricePkr,
        vehicleType: offer.vehicleType,
        status: 'Confirmed',
        createdAt: now,
        updatedAt: now,
        documents: [],
        timeline: [
          { stage: 'Confirmed', at: now, note: 'Shipper manually reviewed and accepted offer ' + offer.id + '.' }
        ]
      };
      state.bookings.unshift(booking);

      var shipper = this.getUserById(shipperId);
      notify(
        offer.carrierId,
        'Offer accepted — Booking ' + bookingId,
        (shipper ? shipper.companyName : 'Shipper') + ' accepted PKR ' + offer.pricePkr.toLocaleString('en-PK') + ' for ' + load.title + '.',
        'booking',
        'bookings'
      );
      notify(
        shipperId,
        'Booking confirmed (' + bookingId + ')',
        'Load ' + load.id + ' is now booked. Competing pending offers were automatically closed.',
        'booking',
        'bookings'
      );

      commit();
      return { ok: true, booking: booking };
    },

    rejectOffer: function (offerId, shipperId) {
      var offer = state.offers.find(function (o) { return o.id === offerId; });
      if (!offer) return { ok: false, error: 'Offer not found.' };
      var load = state.loads.find(function (l) { return l.id === offer.loadId; });
      if (!load || load.shipperId !== shipperId) return { ok: false, error: 'Unauthorized action.' };
      if (offer.status !== 'Pending') return { ok: false, error: 'Offer is no longer pending.' };
      offer.status = 'Rejected';
      offer.decisionNote = 'Declined by shipper.';
      notify(
        offer.carrierId,
        'Offer declined (' + load.id + ')',
        'Your offer of PKR ' + offer.pricePkr.toLocaleString('en-PK') + ' on "' + load.title + '" was declined by the shipper.',
        'warning',
        'my-offers'
      );
      commit();
      return { ok: true };
    },

    updateBookingStatus: function (bookingId, actorId, nextStage, note) {
      var booking = state.bookings.find(function (b) { return b.id === bookingId; });
      if (!booking) return { ok: false, error: 'Booking not found.' };
      if (booking.shipperId !== actorId && booking.carrierId !== actorId) {
        return { ok: false, error: 'Unauthorized.' };
      }
      var load = state.loads.find(function (l) { return l.id === booking.loadId; });
      booking.status = nextStage;
      booking.updatedAt = new Date().toISOString();
      booking.timeline.push({
        stage: nextStage,
        at: booking.updatedAt,
        note: (note && note.trim()) || ('Status updated to ' + nextStage + '.')
      });
      if (nextStage === 'Completed' && load) {
        load.status = 'Completed';
      }
      var recipientId = actorId === booking.shipperId ? booking.carrierId : booking.shipperId;
      notify(
        recipientId,
        'Booking ' + booking.id + ' updated: ' + nextStage,
        (note && note.trim()) || ('Shipment status moved to ' + nextStage + '.'),
        'status',
        nextStage === 'Completed' ? 'completed' : 'bookings'
      );
      commit();
      return { ok: true, booking: booking };
    },

    addBookingDocument: function (bookingId, role, name, ref) {
      var booking = state.bookings.find(function (b) { return b.id === bookingId; });
      if (!booking) return { ok: false };
      booking.documents = booking.documents || [];
      booking.documents.push({
        id: uid('doc'),
        name: name.trim(),
        ref: (ref || 'DEMO-DOC').trim(),
        addedBy: role,
        addedAt: new Date().toISOString()
      });
      commit();
      return { ok: true };
    },

    sendMessage: function (senderId, loadId, bookingId, shipperId, carrierId, body) {
      var text = String(body || '').trim();
      if (!text) return { ok: false };
      var threadKey = bookingId
        ? (bookingId + ':' + shipperId + ':' + carrierId)
        : (loadId + ':' + shipperId + ':' + carrierId);
      var msg = {
        id: uid('msg'),
        threadKey: threadKey,
        loadId: loadId,
        bookingId: bookingId || null,
        shipperId: shipperId,
        carrierId: carrierId,
        senderId: senderId,
        body: text,
        createdAt: new Date().toISOString()
      };
      state.messages.push(msg);
      var recipientId = senderId === shipperId ? carrierId : shipperId;
      var sender = this.getUserById(senderId);
      notify(
        recipientId,
        'New demo message',
        (sender ? sender.companyName : 'Marketplace user') + ' sent a message regarding ' + (bookingId || loadId) + '.',
        'message',
        'messages'
      );
      commit();
      return { ok: true, message: msg };
    },

    submitReview: function (bookingId, reviewerId, rating, comment) {
      var booking = state.bookings.find(function (b) { return b.id === bookingId; });
      if (!booking || booking.status !== 'Completed') {
        return { ok: false, error: 'Reviews can only be submitted for completed bookings.' };
      }
      if (booking.shipperId !== reviewerId && booking.carrierId !== reviewerId) {
        return { ok: false, error: 'Unauthorized.' };
      }
      var existing = state.reviews.find(function (r) {
        return r.bookingId === bookingId && r.reviewerId === reviewerId;
      });
      if (existing) {
        return { ok: false, error: 'You have already submitted a review for this completed booking.' };
      }
      var revieweeId = reviewerId === booking.shipperId ? booking.carrierId : booking.shipperId;
      state.reviews.push({
        id: uid('rev'),
        bookingId: bookingId,
        reviewerId: reviewerId,
        revieweeId: revieweeId,
        rating: Number(rating),
        comment: (comment || '').trim(),
        createdAt: new Date().toISOString()
      });
      notify(revieweeId, 'Completed-booking review received', 'A review was submitted for completed booking ' + bookingId + '.', 'info', 'completed');
      commit();
      return { ok: true };
    },

    markNotificationsRead: function (userId) {
      state.notifications.forEach(function (n) {
        if (n.userId === userId) n.read = true;
      });
      commit();
    },

    markNotificationRead: function (notifId) {
      var n = state.notifications.find(function (x) { return x.id === notifId; });
      if (n) n.read = true;
      commit();
    },

    submitContactForm: function (data) {
      state.contactSubmissions.push({
        id: uid('cnt'),
        name: data.name.trim(),
        company: (data.company || '').trim(),
        email: data.email.trim(),
        role: data.role,
        message: data.message.trim(),
        createdAt: new Date().toISOString()
      });
      commit();
      return { ok: true };
    }
  };
})();
