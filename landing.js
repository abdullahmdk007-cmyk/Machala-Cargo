/* Public Landing Page & Public Available Loads Board */
window.Machala = window.Machala || {};
Machala.Pages = Machala.Pages || {};

Machala.Pages.Landing = (function () {
  var activeWorkflowTab = 'shipper';
  var mobileMenuOpen = false;

  function renderHeader(activePath) {
    var user = Machala.Store.getCurrentUser();
    var navItems = [
      { label: 'Overview', href: '#overview' },
      { label: 'How It Works', href: '#how-it-works' },
      { label: 'For Shippers', href: '#for-shippers' },
      { label: 'For Carriers', href: '#for-carriers' },
      { label: 'Available Loads', href: '#/loads', route: true },
      { label: 'About Us', href: '#about' },
      { label: 'Contact', href: '#contact' }
    ];

    var linksHtml = navItems.map(function (item) {
      var cls = 'nav-link' + (activePath === item.href ? ' active' : '');
      return '<a href="' + item.href + '" class="' + cls + '" data-nav-anchor="' + (item.route ? 'route' : 'scroll') + '">' + item.label + '</a>';
    }).join('');

    var actionsHtml = user
      ? '<a href="#/' + user.role + '" class="btn btn-primary btn-sm">' + Machala.Icons.dashboard + ' ' + (user.role === 'shipper' ? 'Shipper Dashboard' : 'Carrier Dashboard') + '</a>'
      : '<a href="#/login" class="btn btn-ghost btn-sm btn-login-desktop">Login</a>' +
        '<a href="#/register" class="btn btn-primary btn-sm btn-start-desktop">Get Started</a>';

    return (
      '<header class="site-header">' +
        '<div class="container site-nav">' +
          Machala.UI.brandLogo() +
          '<nav class="nav-links" aria-label="Main navigation">' + linksHtml + '</nav>' +
          '<div class="nav-actions">' +
            actionsHtml +
            '<button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-label="Toggle navigation menu">' +
              '<span style="width:20px;height:20px;display:block">' + (mobileMenuOpen ? Machala.Icons.x : Machala.Icons.menu) + '</span>' +
            '</button>' +
          '</div>' +
        '</div>' +
      '</header>' +
      '<div class="mobile-drawer ' + (mobileMenuOpen ? 'open' : '') + '" id="mobile-drawer">' +
        linksHtml +
        '<div class="mobile-drawer-actions">' +
          (user
            ? '<a href="#/' + user.role + '" class="btn btn-primary" style="grid-column:1/-1;">Go to Dashboard</a>'
            : '<a href="#/login" class="btn btn-secondary">Login</a><a href="#/register" class="btn btn-primary">Get Started</a>') +
        '</div>' +
      '</div>'
    );
  }

  function renderFooter() {
    return (
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div>' +
              Machala.UI.brandLogo() +
              '<p class="text-muted text-sm mt-3" style="max-width:310px;line-height:1.7;">' +
                'Machala Cargo is a B2B digital freight marketplace connecting shippers and cargo owners directly with carriers and transport companies across Pakistan. Machala Cargo does not own trucks.' +
              '</p>' +
              '<div class="footer-socials">' +
                '<a href="#contact" class="social-btn" aria-label="Email contact placeholder" title="Email (Placeholder)">' + '<span style="width:16px;height:16px;display:block">' + Machala.Icons.mail + '</span>' + '</a>' +
                '<a href="#contact" class="social-btn" aria-label="Phone contact placeholder" title="Phone (Placeholder)">' + '<span style="width:16px;height:16px;display:block">' + Machala.Icons.phone + '</span>' + '</a>' +
                '<a href="#about" class="social-btn" aria-label="Marketplace overview" title="Machala Cargo Network">' + '<span style="width:16px;height:16px;display:block">' + Machala.Icons.route + '</span>' + '</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Marketplace</h4>' +
              '<div class="footer-links">' +
                '<a href="#overview">Overview</a>' +
                '<a href="#how-it-works">How It Works</a>' +
                '<a href="#/loads">Available Loads</a>' +
                '<a href="#features">Features</a>' +
                '<a href="#future-ai">Future Roadmap</a>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Accounts</h4>' +
              '<div class="footer-links">' +
                '<a href="#/register?role=shipper">Register as Shipper</a>' +
                '<a href="#/register?role=carrier">Join as a Carrier</a>' +
                '<a href="#/login">Login</a>' +
                '<button type="button" data-demo-login="shipper">Try Shipper Demo</button>' +
                '<button type="button" data-demo-login="carrier">Try Carrier Demo</button>' +
              '</div>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Contact (Placeholders)</h4>' +
              '<div class="footer-links">' +
                '<span class="text-sm text-muted">info@machalacargo.example</span>' +
                '<span class="text-sm text-muted">+92 300 0000000 (Placeholder)</span>' +
                '<span class="text-sm text-muted">Lahore, Punjab, Pakistan</span>' +
                '<span class="badge badge-demo mt-2" style="width:fit-content;">Prototype Demo Mode</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>&copy; 2026 Machala Cargo. B2B Freight Marketplace Concept &amp; Interactive Prototype.</span>' +
            '<span>Sample data stored locally in your browser. Currency: PKR.</span>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
  }

  function renderWorkflowSteps() {
    var shipperSteps = [
      { n: '01', title: 'Create an account', desc: 'Register your business as a Shipper and add basic company and city details.' },
      { n: '02', title: 'Publish a shipment/load', desc: 'Enter pickup/delivery cities, weight, required vehicle, equipment, dates, and instructions.' },
      { n: '03', title: 'Receive carrier offers', desc: 'Interested transport companies review your load and submit structured price offers in PKR.' },
      { n: '04', title: 'Compare offers', desc: 'Review carrier pricing, vehicle capacity, pickup/delivery schedules, and company profiles side by side.' },
      { n: '05', title: 'Select a suitable carrier', desc: 'You retain full control over carrier selection. The platform never auto-selects the cheapest bid.' },
      { n: '06', title: 'Manage booking & updates', desc: 'Track booking records, status updates, documents, messages, and completed-booking reviews.' }
    ];
    var carrierSteps = [
      { n: '01', title: 'Register as a carrier', desc: 'Sign up as a Carrier / Transport Company with your contact and base city information.' },
      { n: '02', title: 'Complete company profile', desc: 'List available vehicle types, capacity, operating routes, and dispatch contact details.' },
      { n: '03', title: 'Browse available loads', desc: 'Filter open shipments by pickup/delivery city, vehicle type, cargo weight, and pickup date.' },
      { n: '04', title: 'Review shipment details', desc: 'Check cargo description, dimensions, required equipment, and special handling instructions.' },
      { n: '05', title: 'Submit a price offer', desc: 'Quote your competitive transport price in PKR along with vehicle availability and ETA estimates.' },
      { n: '06', title: 'Manage confirmed bookings', desc: 'When selected, update booking milestones, share document references, and communicate with the shipper.' }
    ];

    var list = activeWorkflowTab === 'shipper' ? shipperSteps : carrierSteps;
    var isTeal = activeWorkflowTab === 'carrier';
    return list.map(function (s) {
      return (
        '<div class="step-card ' + (isTeal ? 'teal' : '') + '">' +
          '<div class="step-num">' + s.n + '</div>' +
          '<h4>' + s.title + '</h4>' +
          '<p>' + s.desc + '</p>' +
        '</div>'
      );
    }).join('');
  }

  function renderLoadPreviewCard(load) {
    var offerCount = Machala.Store.getState().offers.filter(function (o) {
      return o.loadId === load.id && o.status === 'Pending';
    }).length;

    return (
      '<article class="load-card">' +
        '<div class="flex items-center justify-between gap-2">' +
          '<span class="text-xs text-muted" style="font-family:var(--font-mono);">' + Machala.UI.esc(load.id) + '</span>' +
          '<div class="flex gap-2 items-center">' +
            (load.isSample ? '<span class="badge badge-demo">Sample</span>' : '') +
            Machala.UI.statusBadge(load.status) +
          '</div>' +
        '</div>' +
        '<h3 style="font-size:1.05rem;">' + Machala.UI.esc(load.title) + '</h3>' +
        '<div class="load-route">' +
          '<span>' + Machala.UI.esc(load.pickupCity) + '</span>' +
          '<span class="load-route-arrow" aria-hidden="true"></span>' +
          '<span>' + Machala.UI.esc(load.deliveryCity) + '</span>' +
        '</div>' +
        '<div class="load-specs">' +
          '<div class="spec-item"><span class="spec-label">Cargo Weight</span><span class="spec-value">' + load.weightTons + ' Tons</span></div>' +
          '<div class="spec-item"><span class="spec-label">Vehicle Type</span><span class="spec-value">' + Machala.UI.esc(load.vehicleType) + '</span></div>' +
          '<div class="spec-item"><span class="spec-label">Pickup Date</span><span class="spec-value">' + Machala.UI.formatDate(load.pickupDate) + '</span></div>' +
          '<div class="spec-item"><span class="spec-label">Pending Offers</span><span class="spec-value">' + offerCount + '</span></div>' +
        '</div>' +
        '<div class="load-card-footer">' +
          '<span class="text-xs text-muted">Posted ' + Machala.UI.timeAgo(load.postedAt) + '</span>' +
          '<a href="#/loads" class="btn btn-secondary btn-sm">View Load ' + Machala.Icons.arrowRight + '</a>' +
        '</div>' +
      '</article>'
    );
  }

  function bindHeaderEvents(container) {
    var toggle = container.querySelector('#mobile-menu-toggle');
    var drawer = container.querySelector('#mobile-drawer');
    if (toggle && drawer) {
      toggle.onclick = function () {
        mobileMenuOpen = !mobileMenuOpen;
        drawer.classList.toggle('open', mobileMenuOpen);
        toggle.innerHTML = '<span style="width:20px;height:20px;display:block">' + (mobileMenuOpen ? Machala.Icons.x : Machala.Icons.menu) + '</span>';
      };
    }

    container.querySelectorAll('[data-nav-anchor="scroll"]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        var href = link.getAttribute('href');
        if (href && href.charAt(0) === '#' && href.charAt(1) !== '/') {
          mobileMenuOpen = false;
          if (drawer) drawer.classList.remove('open');
          var targetEl = document.getElementById(href.slice(1));
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            e.preventDefault();
            window.location.hash = '#/';
            setTimeout(function () {
              var el = document.getElementById(href.slice(1));
              if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 60);
          }
        }
      });
    });

    container.querySelectorAll('[data-demo-login]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var role = btn.getAttribute('data-demo-login');
        var res = Machala.Store.loginAsDemo(role);
        if (res.ok) {
          Machala.UI.toast('Signed in (Demo)', 'Viewing ' + res.user.companyName + ' as ' + role + '.', 'success');
          window.location.hash = '#/' + role;
        }
      });
    });
  }

  function render(container) {
    var openLoads = Machala.Store.getState().loads.filter(function (l) { return l.status === 'Open'; }).slice(0, 3);

    var features = [
      { icon: Machala.Icons.plus, title: 'Load Posting', status: 'Demo Active', badge: 'badge-teal', desc: 'Shippers publish structured cargo details, route, weight, vehicle type, equipment, and pickup schedules.' },
      { icon: Machala.Icons.search, title: 'Available Load Discovery', status: 'Demo Active', badge: 'badge-teal', desc: 'Carriers browse open shipments across Pakistani cities in clean card or table layouts.' },
      { icon: Machala.Icons.filter, title: 'Route & Vehicle Filters', status: 'Demo Active', badge: 'badge-teal', desc: 'Filter open loads by pickup city, delivery city, required vehicle type, weight, and pickup date.' },
      { icon: Machala.Icons.offer, title: 'Carrier Price Offers', status: 'Demo Active', badge: 'badge-teal', desc: 'Carriers submit PKR quotes with vehicle capacity, pickup/delivery estimates, and service details.' },
      { icon: Machala.Icons.scale, title: 'Offer Comparison', status: 'Demo Active', badge: 'badge-teal', desc: 'Side-by-side comparison matrix keeps carrier selection firmly in the shipper’s control.' },
      { icon: Machala.Icons.building, title: 'Company Profiles', status: 'Demo Active', badge: 'badge-teal', desc: 'Shipper and carrier business profiles with operating routes, vehicles, and contact info.' },
      { icon: Machala.Icons.clipboard, title: 'Booking Records', status: 'Demo Active', badge: 'badge-teal', desc: 'Consistent booking records linked across shipper and carrier dashboards with conflict prevention.' },
      { icon: Machala.Icons.route, title: 'Shipment Status Updates', status: 'Demo Active', badge: 'badge-teal', desc: 'Manual milestone updates from Confirmed through In Transit, Delivered, and Completed.' },
      { icon: Machala.Icons.fileText, title: 'Booking Documents', status: 'Planned (Meta)', badge: 'badge-amber', desc: 'Currently supports document reference notes (Bilty/POD). Secure cloud file storage is planned.' },
      { icon: Machala.Icons.star, title: 'Completed-Booking Reviews', status: 'Demo Active', badge: 'badge-teal', desc: 'Mutual reviews unlocked exclusively after a booking reaches Completed status.' }
    ];

    var trustItems = [
      { icon: Machala.Icons.building, title: 'Company Profile Information', desc: 'Shippers and carriers present business names, cities, vehicle details, and operating routes openly.' },
      { icon: Machala.Icons.shield, title: 'Manual Company Checks (Planned)', desc: 'We plan a manual onboarding review process for production accounts. Demo profiles are not verified.' },
      { icon: Machala.Icons.fileText, title: 'Clear Shipment Requirements', desc: 'Structured load forms reduce back-and-forth misunderstandings on cargo weight, dimensions, and equipment.' },
      { icon: Machala.Icons.scale, title: 'Transparent Carrier Offers', desc: 'Comparable PKR quotes let cargo owners weigh price alongside capacity, vehicle type, and timing.' },
      { icon: Machala.Icons.clipboard, title: 'Organized Booking Records', desc: 'Accepted offers become structured booking records preventing duplicate conflicting bookings per load.' },
      { icon: Machala.Icons.star, title: 'Booking-Linked Reviews', desc: 'Future reputation scores will tie strictly to genuinely completed bookings rather than anonymous posts.' }
    ];

    container.innerHTML =
      renderHeader('#overview') +
      '<main>' +
        '<!-- HERO -->' +
        '<section id="overview" class="hero network-grid-bg">' +
          '<div class="hero-orb-1"></div>' +
          '<div class="hero-orb-2"></div>' +
          '<div class="container hero-grid">' +
            '<div>' +
              '<div class="hero-eyebrow"><span class="dot"></span> Pakistan B2B Digital Freight Marketplace</div>' +
              '<h1 class="hero-title">SMARTER FREIGHT.<br/><span class="accent">BETTER CONNECTIONS.</span></h1>' +
              '<p class="hero-desc">Machala Cargo is a B2B digital freight marketplace connecting shippers and cargo owners directly with carriers and transport companies across Pakistan.</p>' +
              '<div class="hero-ctas">' +
                '<a href="#/register?role=shipper" class="btn btn-primary btn-lg">' + Machala.Icons.plus + ' Post a Load</a>' +
                '<a href="#/loads" class="btn btn-teal btn-lg">' + Machala.Icons.search + ' Find Loads</a>' +
              '</div>' +
              '<div class="hero-points">' +
                '<span class="hero-point">' + Machala.Icons.checkCircle + ' Marketplace model (no owned trucks)</span>' +
                '<span class="hero-point">' + Machala.Icons.checkCircle + ' Shipper-controlled selection</span>' +
                '<span class="hero-point">' + Machala.Icons.checkCircle + ' PKR quotes &amp; comparison</span>' +
              '</div>' +
              '<div class="demo-banner mt-6">' +
                '<span><strong>Interactive Prototype:</strong> Explore both dashboards with sample data stored in your browser.</span>' +
                '<div class="demo-banner-actions">' +
                  '<button type="button" class="btn btn-secondary btn-xs" data-demo-login="shipper">Demo Shipper</button>' +
                  '<button type="button" class="btn btn-teal btn-xs" data-demo-login="carrier">Demo Carrier</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="hero-visual">' +
              '<div class="hero-visual-frame">' +
                '<img src="assets/hero-truck.jpg" alt="Heavy commercial cargo truck traveling on a modern highway corridor at night" class="hero-image" />' +
                '<div class="hero-image-overlay"></div>' +
                '<div class="hero-float-card">' +
                  '<div class="hero-float-icon"><span style="width:18px;height:18px;display:block">' + Machala.Icons.route + '</span></div>' +
                  '<div>' +
                    '<div class="text-xs text-muted">Two-Sided Marketplace</div>' +
                    '<div class="text-sm fw-700 text-white">Shippers &harr; Carriers</div>' +
                  '</div>' +
                '</div>' +
                '<div class="hero-corridor-bar">' +
                  '<div>' +
                    '<div class="corridor-route-title">Key Freight Corridors</div>' +
                    '<div class="corridor-cities">' +
                      '<span>Karachi</span><span class="sep">&bull;</span>' +
                      '<span>Multan</span><span class="sep">&bull;</span>' +
                      '<span>Faisalabad</span><span class="sep">&bull;</span>' +
                      '<span>Lahore</span><span class="sep">&bull;</span>' +
                      '<span>Islamabad</span><span class="sep">&bull;</span>' +
                      '<span>Peshawar</span>' +
                    '</div>' +
                  '</div>' +
                  '<span class="badge badge-demo">Sample Prototype</span>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- BUSINESS OVERVIEW -->' +
        '<section id="for-shippers" class="section">' +
          '<div class="container">' +
            '<div class="section-header">' +
              '<span class="section-kicker">Business Overview</span>' +
              '<h2 class="section-title">BRIDGING TRANSPORT GAPS ACROSS PAKISTAN</h2>' +
              '<p class="section-desc">Many businesses need to transport goods from one location to another but do not have their own transportation departments or fleets. Machala Cargo provides a digital marketplace where shippers can publish their cargo requirements and carriers can submit suitable transport offers.</p>' +
            '</div>' +
            '<div class="dual-grid">' +
              '<div class="role-showcase-card shipper-card">' +
                '<div class="role-icon-box"><span style="width:26px;height:26px;display:block">' + Machala.Icons.box + '</span></div>' +
                '<div>' +
                  '<span class="badge badge-blue mb-2">For Shippers &amp; Cargo Owners</span>' +
                  '<h3>For Shippers — Find the Right Transport</h3>' +
                '</div>' +
                '<p class="text-muted text-sm">Publish shipment details, receive offers from interested carriers, compare prices, and select the most suitable transport provider. Built for manufacturers, wholesalers, distributors, exporters, and growing SMEs.</p>' +
                '<ul class="role-list">' +
                  '<li>' + Machala.Icons.check + ' Structured load posting with weight, vehicle, and equipment needs</li>' +
                  '<li>' + Machala.Icons.check + ' Side-by-side comparison of PKR carrier offers</li>' +
                  '<li>' + Machala.Icons.check + ' Full shipper control — never auto-booked on cheapest bid</li>' +
                  '<li>' + Machala.Icons.check + ' Organized booking history, document notes, and status updates</li>' +
                '</ul>' +
                '<div class="flex gap-3 mt-2 flex-wrap">' +
                  '<a href="#/register?role=shipper" class="btn btn-primary btn-sm">Create Shipper Account</a>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-demo-login="shipper">Explore Shipper Demo</button>' +
                '</div>' +
              '</div>' +

              '<div id="for-carriers" class="role-showcase-card carrier-card">' +
                '<div class="role-icon-box"><span style="width:26px;height:26px;display:block">' + Machala.Icons.truck + '</span></div>' +
                '<div>' +
                  '<span class="badge badge-teal mb-2">For Carriers &amp; Transport Companies</span>' +
                  '<h3>For Carriers — Discover Suitable Loads</h3>' +
                '</div>' +
                '<p class="text-muted text-sm">Browse available shipments, filter loads by route and vehicle requirements, and submit competitive transport offers. Built for individual truck owners, owner-operators, and transport companies.</p>' +
                '<ul class="role-list">' +
                  '<li>' + Machala.Icons.check + ' Searchable intercity load board across major Pakistani cities</li>' +
                  '<li>' + Machala.Icons.check + ' Filter by origin, destination, vehicle type, weight, and date</li>' +
                  '<li>' + Machala.Icons.check + ' Clear offer status tracking (Pending, Accepted, Rejected)</li>' +
                  '<li>' + Machala.Icons.check + ' Dedicated company profile and vehicle fleet listing</li>' +
                '</ul>' +
                '<div class="flex gap-3 mt-2 flex-wrap">' +
                  '<a href="#/register?role=carrier" class="btn btn-teal btn-sm">Join as a Carrier</a>' +
                  '<button type="button" class="btn btn-secondary btn-sm" data-demo-login="carrier">Explore Carrier Demo</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- HOW IT WORKS -->' +
        '<section id="how-it-works" class="section section-alt network-grid-bg">' +
          '<div class="container" style="position:relative;z-index:1;">' +
            '<div class="section-header">' +
              '<span class="section-kicker">Workflow</span>' +
              '<h2 class="section-title">HOW MACHALA CARGO WORKS</h2>' +
              '<p class="section-desc">A clear, step-by-step B2B workflow connecting published cargo requirements with transparent carrier price offers.</p>' +
              '<div class="mt-6">' +
                '<div class="workflow-tabs" role="tablist">' +
                  '<button type="button" role="tab" class="workflow-tab ' + (activeWorkflowTab === 'shipper' ? 'active' : '') + '" data-wf-tab="shipper">For Shippers</button>' +
                  '<button type="button" role="tab" class="workflow-tab ' + (activeWorkflowTab === 'carrier' ? 'active teal' : '') + '" data-wf-tab="carrier">For Carriers</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="steps-grid" id="workflow-steps-container">' + renderWorkflowSteps() + '</div>' +
          '</div>' +
        '</section>' +

        '<!-- LIVE DEMO LOADS PREVIEW -->' +
        '<section class="section">' +
          '<div class="container">' +
            '<div class="flex items-center justify-between gap-4 mb-4 flex-wrap">' +
              '<div>' +
                '<span class="section-kicker">Live Prototype Load Board</span>' +
                '<h2 class="section-title" style="margin-bottom:6px;">AVAILABLE SAMPLE LOADS</h2>' +
                '<p class="text-muted text-sm">Loads published in the Shipper Dashboard appear here immediately. All sample entries are clearly labeled.</p>' +
              '</div>' +
              '<a href="#/loads" class="btn btn-secondary">Browse All Available Loads ' + Machala.Icons.arrowRight + '</a>' +
            '</div>' +
            '<div class="loads-preview-grid">' +
              (openLoads.length ? openLoads.map(renderLoadPreviewCard).join('') : '<div class="empty-state" style="grid-column:1/-1;"><h3>No open sample loads right now</h3><p>Sign in as a shipper to publish a new load, or reset demo data from the dashboard.</p></div>') +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- MARKETPLACE FEATURES -->' +
        '<section id="features" class="section section-alt">' +
          '<div class="container">' +
            '<div class="section-header">' +
              '<span class="section-kicker">Platform Capabilities</span>' +
              '<h2 class="section-title">MARKETPLACE FEATURES</h2>' +
              '<p class="section-desc">Each feature below accurately reflects what works interactively in this browser prototype versus what requires backend infrastructure in production.</p>' +
            '</div>' +
            '<div class="features-grid">' +
              features.map(function (f) {
                return (
                  '<div class="feature-card">' +
                    '<div class="feature-card-top">' +
                      '<div class="feature-icon"><span style="width:20px;height:20px;display:block">' + f.icon + '</span></div>' +
                      '<span class="badge ' + f.badge + '" style="font-size:0.68rem;">' + f.status + '</span>' +
                    '</div>' +
                    '<h4>' + f.title + '</h4>' +
                    '<p>' + f.desc + '</p>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- TRUST & RELIABILITY -->' +
        '<section class="section">' +
          '<div class="container">' +
            '<div class="section-header">' +
              '<span class="section-kicker">Organized Freight Operations</span>' +
              '<h2 class="section-title">TRUST &amp; RELIABILITY BY DESIGN</h2>' +
              '<p class="section-desc">We focus on clarity, structured information, and documented records — without claiming users are verified or shipments are guaranteed before those backend processes are live.</p>' +
            '</div>' +
            '<div class="trust-grid">' +
              trustItems.map(function (t) {
                return (
                  '<div class="trust-item">' +
                    '<div class="trust-item-icon"><span style="width:19px;height:19px;display:block">' + t.icon + '</span></div>' +
                    '<div><h4>' + t.title + '</h4><p>' + t.desc + '</p></div>' +
                  '</div>'
                );
              }).join('') +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- AI & FUTURE DEVELOPMENT -->' +
        '<section id="future-ai" class="section section-alt">' +
          '<div class="container">' +
            '<div class="section-header">' +
              '<span class="section-kicker">Roadmap</span>' +
              '<h2 class="section-title">AI &amp; ADVANCED FEATURES — FUTURE DEVELOPMENT</h2>' +
              '<p class="section-desc">AI tools are planned strictly as decision-support assistants — never as automatic booking authorities. None of the items below are active in this prototype.</p>' +
            '</div>' +
            '<div class="future-grid">' +
              '<div class="future-card">' +
                '<div class="flex items-center justify-between"><span style="width:22px;height:22px;color:var(--electric-300);display:block">' + Machala.Icons.sparkle + '</span><span class="badge badge-slate">Coming Soon</span></div>' +
                '<h4>Carrier Load-Matching Assistant</h4>' +
                '<p class="text-sm text-muted">Future decision-support to highlight potentially suitable loads based on route, spare capacity, vehicle equipment, detour, and pickup date.</p>' +
              '</div>' +
              '<div class="future-card">' +
                '<div class="flex items-center justify-between"><span style="width:22px;height:22px;color:var(--teal-400);display:block">' + Machala.Icons.scale + '</span><span class="badge badge-slate">Coming Soon</span></div>' +
                '<h4>Shipper Bid Comparison Assistant</h4>' +
                '<p class="text-sm text-muted">Planned helper for structuring cargo descriptions and summarizing visible carrier bids. Shippers will always make the final acceptance decision.</p>' +
              '</div>' +
              '<div class="future-card">' +
                '<div class="flex items-center justify-between"><span style="width:22px;height:22px;color:var(--electric-300);display:block">' + Machala.Icons.mapPin + '</span><span class="badge badge-slate">Future Development</span></div>' +
                '<h4>Live GPS Tracking &amp; Real-Time ETA</h4>' +
                '<p class="text-sm text-muted">Live vehicle telemetry, route optimization, and automated ETA feeds require carrier device integrations and are not active in this demo.</p>' +
              '</div>' +
              '<div class="future-card">' +
                '<div class="flex items-center justify-between"><span style="width:22px;height:22px;color:var(--teal-400);display:block">' + Machala.Icons.shield + '</span><span class="badge badge-slate">Future Development</span></div>' +
                '<h4>Payments, Verification &amp; Forecasting</h4>' +
                '<p class="text-sm text-muted">Digital payment processing, manual company verification workflows, real-time notifications, cost forecasting, and advanced analytics are planned.</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- ABOUT US -->' +
        '<section id="about" class="section">' +
          '<div class="container">' +
            '<div class="split-grid">' +
              '<div>' +
                '<span class="section-kicker">About Machala Cargo</span>' +
                '<h2 class="section-title">A CLEAR, BUSINESS-FOCUSED FREIGHT MARKETPLACE</h2>' +
                '<p class="text-muted mt-3" style="line-height:1.75;">Pakistan’s commercial logistics sector includes established digital freight platforms as well as traditional brokers. Machala Cargo does not own trucks and does not aim to replace a shipper’s judgment with black-box automation.</p>' +
                '<p class="text-muted mt-3" style="line-height:1.75;">Our focus is straightforward: give small and mid-sized businesses organized load listings, give carriers direct visibility into real shipment requirements, present comparable PKR offers side by side, and keep booking records transparent for both sides.</p>' +
                '<div class="split-image-wrap mt-6">' +
                  '<img src="assets/warehouse-dock.jpg" alt="Modern commercial distribution warehouse loading dock with docked cargo trucks" />' +
                '</div>' +
              '</div>' +
              '<div>' +
                Machala.UI.pakistanCorridorSvg() +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- CONTACT -->' +
        '<section id="contact" class="section section-alt">' +
          '<div class="container">' +
            '<div class="contact-grid">' +
              '<div>' +
                '<span class="section-kicker">Contact Us</span>' +
                '<h2 class="section-title">GET IN TOUCH</h2>' +
                '<p class="text-muted mt-2">Have questions about partnering as a commercial shipper or transport provider in Pakistan? Send a message via this demo contact form (submissions are stored locally).</p>' +
                '<div class="contact-info-list">' +
                  '<div class="contact-info-item"><div class="contact-info-icon"><span style="width:18px;height:18px;display:block">' + Machala.Icons.mail + '</span></div><div><div class="text-sm fw-600 text-white">Email (Placeholder)</div><div class="text-sm text-muted">info@machalacargo.example</div></div></div>' +
                  '<div class="contact-info-item"><div class="contact-info-icon"><span style="width:18px;height:18px;display:block">' + Machala.Icons.phone + '</span></div><div><div class="text-sm fw-600 text-white">Phone / WhatsApp (Placeholder)</div><div class="text-sm text-muted">+92 300 0000000</div></div></div>' +
                  '<div class="contact-info-item"><div class="contact-info-icon"><span style="width:18px;height:18px;display:block">' + Machala.Icons.mapPin + '</span></div><div><div class="text-sm fw-600 text-white">Office Location (Placeholder)</div><div class="text-sm text-muted">Lahore, Punjab, Pakistan</div></div></div>' +
                '</div>' +
              '</div>' +
              '<form class="card card-solid" id="contact-form">' +
                '<div class="flex items-center justify-between mb-4"><h3 style="font-size:1.15rem;">Send an Inquiry</h3><span class="badge badge-demo">Demo Form</span></div>' +
                '<div class="form-grid">' +
                  '<div class="form-group"><label class="form-label" for="cnt-name">Full Name <span class="req">*</span></label><input id="cnt-name" class="form-control" required placeholder="e.g., Usman Raza" /></div>' +
                  '<div class="form-group"><label class="form-label" for="cnt-company">Company Name</label><input id="cnt-company" class="form-control" placeholder="e.g., Indus Traders" /></div>' +
                  '<div class="form-group"><label class="form-label" for="cnt-email">Email <span class="req">*</span></label><input id="cnt-email" type="email" class="form-control" required placeholder="you@company.pk" /></div>' +
                  '<div class="form-group"><label class="form-label" for="cnt-role">I am a</label><select id="cnt-role" class="form-control"><option value="shipper">Shipper / Cargo Owner</option><option value="carrier">Carrier / Transport Company</option><option value="other">Other Inquiry</option></select></div>' +
                  '<div class="form-group form-full"><label class="form-label" for="cnt-msg">Message <span class="req">*</span></label><textarea id="cnt-msg" class="form-control" required placeholder="Tell us about your typical freight routes or transport fleet..."></textarea></div>' +
                '</div>' +
                '<button type="submit" class="btn btn-primary mt-4">' + Machala.Icons.send + ' Submit Demo Inquiry</button>' +
              '</form>' +
            '</div>' +
          '</div>' +
        '</section>' +

        '<!-- FINAL CTA -->' +
        '<section class="section">' +
          '<div class="container">' +
            '<div class="final-cta">' +
              '<span class="section-kicker">Start Exploring</span>' +
              '<h2>READY TO MOVE YOUR FREIGHT SMARTER?</h2>' +
              '<p>Join a marketplace designed to connect businesses that need transportation with carriers looking for suitable loads.</p>' +
              '<div class="final-cta-btns">' +
                '<a href="#/register?role=shipper" class="btn btn-primary btn-lg">' + Machala.Icons.plus + ' Post Your First Load</a>' +
                '<a href="#/register?role=carrier" class="btn btn-teal btn-lg">' + Machala.Icons.truck + ' Join as a Carrier</a>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</section>' +
      '</main>' +
      renderFooter();

    bindHeaderEvents(container);

    // Workflow tab switching
    container.querySelectorAll('[data-wf-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        activeWorkflowTab = tab.getAttribute('data-wf-tab');
        container.querySelectorAll('[data-wf-tab]').forEach(function (t) {
          var isSel = t.getAttribute('data-wf-tab') === activeWorkflowTab;
          t.className = 'workflow-tab' + (isSel ? (' active' + (activeWorkflowTab === 'carrier' ? ' teal' : '')) : '');
        });
        document.getElementById('workflow-steps-container').innerHTML = renderWorkflowSteps();
      });
    });

    // Contact form
    var cForm = container.querySelector('#contact-form');
    if (cForm) {
      cForm.addEventListener('submit', function (e) {
        e.preventDefault();
        Machala.Store.submitContactForm({
          name: document.getElementById('cnt-name').value,
          company: document.getElementById('cnt-company').value,
          email: document.getElementById('cnt-email').value,
          role: document.getElementById('cnt-role').value,
          message: document.getElementById('cnt-msg').value
        });
        cForm.reset();
        Machala.UI.toast('Inquiry saved (Demo)', 'Stored locally — connect a backend or email service for real delivery.', 'success');
      });
    }
  }

  // Public Available Loads Board (/loads)
  var publicFilters = { search: '', pickup: '', delivery: '', vehicle: '', minWeight: '', date: '', sort: 'newest' };

  function renderPublicLoads(container) {
    var user = Machala.Store.getCurrentUser();
    var allLoads = Machala.Store.getState().loads.filter(function (l) { return l.status === 'Open'; });

    var filtered = allLoads.filter(function (l) {
      if (publicFilters.search) {
        var q = publicFilters.search.toLowerCase();
        var hay = (l.id + ' ' + l.title + ' ' + l.description + ' ' + l.pickupCity + ' ' + l.deliveryCity + ' ' + l.vehicleType).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      if (publicFilters.pickup && l.pickupCity !== publicFilters.pickup) return false;
      if (publicFilters.delivery && l.deliveryCity !== publicFilters.delivery) return false;
      if (publicFilters.vehicle && l.vehicleType !== publicFilters.vehicle) return false;
      if (publicFilters.minWeight && Number(l.weightTons) < Number(publicFilters.minWeight)) return false;
      if (publicFilters.date && l.pickupDate < publicFilters.date) return false;
      return true;
    });

    filtered.sort(function (a, b) {
      if (publicFilters.sort === 'pickup') return String(a.pickupDate).localeCompare(String(b.pickupDate));
      if (publicFilters.sort === 'weight_desc') return b.weightTons - a.weightTons;
      if (publicFilters.sort === 'weight_asc') return a.weightTons - b.weightTons;
      return String(b.postedAt).localeCompare(String(a.postedAt));
    });

    container.innerHTML =
      renderHeader('#/loads') +
      '<main class="section" style="padding-top:42px;">' +
        '<div class="container">' +
          '<div class="flex items-center justify-between gap-4 flex-wrap mb-4">' +
            '<div>' +
              '<a href="#/" class="text-sm text-electric" style="display:inline-flex;align-items:center;gap:6px;margin-bottom:8px;">' + '<span style="width:15px;height:15px;display:block">' + Machala.Icons.arrowLeft + '</span> Back to Home</a>' +
              '<h1 style="font-size:2rem;">Available Loads Marketplace</h1>' +
              '<p class="text-muted text-sm mt-1">Showing ' + filtered.length + ' open shipment' + (filtered.length === 1 ? '' : 's') + ' across Pakistan. Sign in as a Carrier to submit a transport price offer.</p>' +
            '</div>' +
            '<div class="flex gap-2 flex-wrap">' +
              (user
                ? '<a href="#/' + user.role + '" class="btn btn-primary btn-sm">Open ' + (user.role === 'shipper' ? 'Shipper' : 'Carrier') + ' Dashboard</a>'
                : '<button type="button" class="btn btn-teal btn-sm" data-demo-login="carrier">Login as Demo Carrier to Bid</button><a href="#/register?role=shipper" class="btn btn-primary btn-sm">Post a Load</a>') +
            '</div>' +
          '</div>' +

          '<div class="demo-banner mb-4">' +
            '<span><strong>Public Demo Board:</strong> Sample shipments are labeled clearly. Real-time updates sync locally with the Shipper Dashboard.</span>' +
            '<button type="button" class="btn btn-secondary btn-xs" id="pub-reset-filters">Clear Filters</button>' +
          '</div>' +

          '<div class="filters-bar mb-4">' +
            '<div class="form-group"><label class="form-label">Search</label><input id="pf-search" class="form-control" placeholder="Cargo, city, load ID..." value="' + Machala.UI.esc(publicFilters.search) + '" /></div>' +
            '<div class="form-group"><label class="form-label">Pickup City</label><select id="pf-pickup" class="form-control">' + Machala.UI.cityOptions(publicFilters.pickup, 'All Cities') + '</select></div>' +
            '<div class="form-group"><label class="form-label">Delivery City</label><select id="pf-delivery" class="form-control">' + Machala.UI.cityOptions(publicFilters.delivery, 'All Cities') + '</select></div>' +
            '<div class="form-group"><label class="form-label">Vehicle Type</label><select id="pf-vehicle" class="form-control">' + Machala.UI.vehicleOptions(publicFilters.vehicle, 'All Vehicles') + '</select></div>' +
            '<div class="form-group"><label class="form-label">Min Tons</label><input id="pf-weight" type="number" min="0" class="form-control" placeholder="0" value="' + Machala.UI.esc(publicFilters.minWeight) + '" /></div>' +
            '<div class="form-group"><label class="form-label">Pickup From</label><input id="pf-date" type="date" class="form-control" value="' + Machala.UI.esc(publicFilters.date) + '" /></div>' +
            '<div class="form-group"><label class="form-label">Sort By</label><select id="pf-sort" class="form-control">' +
              '<option value="newest"' + (publicFilters.sort === 'newest' ? ' selected' : '') + '>Newest Posted</option>' +
              '<option value="pickup"' + (publicFilters.sort === 'pickup' ? ' selected' : '') + '>Pickup Soonest</option>' +
              '<option value="weight_desc"' + (publicFilters.sort === 'weight_desc' ? ' selected' : '') + '>Weight High–Low</option>' +
              '<option value="weight_asc"' + (publicFilters.sort === 'weight_asc' ? ' selected' : '') + '>Weight Low–High</option>' +
            '</select></div>' +
          '</div>' +

          (filtered.length
            ? '<div class="load-cards-grid">' + filtered.map(function (load) {
                var shipper = Machala.Store.getUserById(load.shipperId);
                var offersCount = Machala.Store.getState().offers.filter(function (o) { return o.loadId === load.id && o.status === 'Pending'; }).length;
                return (
                  '<article class="load-card">' +
                    '<div class="flex items-center justify-between gap-2">' +
                      '<span class="text-xs text-muted" style="font-family:var(--font-mono);">' + Machala.UI.esc(load.id) + '</span>' +
                      '<div class="flex gap-2">' + (load.isSample ? '<span class="badge badge-demo">Sample</span>' : '') + Machala.UI.statusBadge(load.status) + '</div>' +
                    '</div>' +
                    '<div>' +
                      '<h3 style="font-size:1.08rem;">' + Machala.UI.esc(load.title) + '</h3>' +
                      '<p class="text-xs text-muted mt-1">' + Machala.UI.esc(shipper ? shipper.companyName : 'Shipper') + '</p>' +
                    '</div>' +
                    '<div class="load-route"><span>' + Machala.UI.esc(load.pickupCity) + '</span><span class="load-route-arrow"></span><span>' + Machala.UI.esc(load.deliveryCity) + '</span></div>' +
                    '<p class="text-sm text-muted">' + Machala.UI.esc(load.description.slice(0, 120)) + (load.description.length > 120 ? '…' : '') + '</p>' +
                    '<div class="load-specs">' +
                      '<div class="spec-item"><span class="spec-label">Weight</span><span class="spec-value">' + load.weightTons + ' Tons</span></div>' +
                      '<div class="spec-item"><span class="spec-label">Vehicle</span><span class="spec-value">' + Machala.UI.esc(load.vehicleType) + '</span></div>' +
                      '<div class="spec-item"><span class="spec-label">Pickup Date</span><span class="spec-value">' + Machala.UI.formatDate(load.pickupDate) + '</span></div>' +
                      '<div class="spec-item"><span class="spec-label">Offers</span><span class="spec-value">' + offersCount + ' pending</span></div>' +
                    '</div>' +
                    '<div class="load-card-footer">' +
                      '<span class="text-xs text-muted">Posted ' + Machala.UI.timeAgo(load.postedAt) + '</span>' +
                      '<button type="button" class="btn btn-teal btn-sm" data-pub-view="' + load.id + '">Details &amp; Offer</button>' +
                    '</div>' +
                  '</article>'
                );
              }).join('') + '</div>'
            : '<div class="empty-state"><h3>No matching loads found</h3><p>Try adjusting your city, vehicle, or search filters.</p></div>') +
        '</div>' +
      '</main>' +
      renderFooter();

    bindHeaderEvents(container);

    var rerender = function () { renderPublicLoads(container); };
    document.getElementById('pf-search').addEventListener('change', function (e) { publicFilters.search = e.target.value; rerender(); });
    document.getElementById('pf-pickup').addEventListener('change', function (e) { publicFilters.pickup = e.target.value; rerender(); });
    document.getElementById('pf-delivery').addEventListener('change', function (e) { publicFilters.delivery = e.target.value; rerender(); });
    document.getElementById('pf-vehicle').addEventListener('change', function (e) { publicFilters.vehicle = e.target.value; rerender(); });
    document.getElementById('pf-weight').addEventListener('change', function (e) { publicFilters.minWeight = e.target.value; rerender(); });
    document.getElementById('pf-date').addEventListener('change', function (e) { publicFilters.date = e.target.value; rerender(); });
    document.getElementById('pf-sort').addEventListener('change', function (e) { publicFilters.sort = e.target.value; rerender(); });
    document.getElementById('pub-reset-filters').addEventListener('click', function () {
      publicFilters = { search: '', pickup: '', delivery: '', vehicle: '', minWeight: '', date: '', sort: 'newest' };
      rerender();
    });

    container.querySelectorAll('[data-pub-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var loadId = btn.getAttribute('data-pub-view');
        if (user && user.role === 'carrier') {
          window.location.hash = '#/carrier?tab=loads&load=' + loadId;
          return;
        }
        var load = Machala.Store.getState().loads.find(function (l) { return l.id === loadId; });
        if (!load) return;
        Machala.UI.openModal({
          title: load.title,
          subtitle: load.id + ' • ' + load.pickupCity + ' → ' + load.deliveryCity,
          size: 'lg',
          bodyHtml:
            '<div class="form-grid">' +
              '<div class="spec-item"><span class="spec-label">Cargo Weight</span><span class="spec-value">' + load.weightTons + ' Tons</span></div>' +
              '<div class="spec-item"><span class="spec-label">Vehicle Type</span><span class="spec-value">' + Machala.UI.esc(load.vehicleType) + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Pickup Date</span><span class="spec-value">' + Machala.UI.formatDate(load.pickupDate) + '</span></div>' +
              '<div class="spec-item"><span class="spec-label">Equipment</span><span class="spec-value">' + Machala.UI.esc(load.equipment || 'Standard') + '</span></div>' +
              '<div class="form-full"><span class="spec-label">Cargo Description</span><p class="text-sm text-light mt-1">' + Machala.UI.esc(load.description) + '</p></div>' +
              '<div class="form-full"><span class="spec-label">Special Instructions</span><p class="text-sm text-muted mt-1">' + Machala.UI.esc(load.instructions || 'None listed.') + '</p></div>' +
            '</div>' +
            '<div class="demo-banner mt-4"><span>To submit a transport offer in PKR, sign in or register as a <strong>Carrier / Transport Company</strong>.</span></div>',
          footerHtml:
            '<button type="button" class="btn btn-secondary" onclick="Machala.UI.closeModal()">Close</button>' +
            '<button type="button" class="btn btn-teal" id="pub-modal-demo-car">Sign in as Demo Carrier</button>' +
            '<a href="#/register?role=carrier" class="btn btn-primary" onclick="Machala.UI.closeModal()">Register as Carrier</a>',
          onMount: function () {
            document.getElementById('pub-modal-demo-car').onclick = function () {
              Machala.UI.closeModal();
              Machala.Store.loginAsDemo('carrier');
              window.location.hash = '#/carrier?tab=loads&load=' + loadId;
            };
          }
        });
      });
    });
  }

  return {
    renderHeader: renderHeader,
    renderFooter: renderFooter,
    bindHeaderEvents: bindHeaderEvents,
    render: render,
    renderPublicLoads: renderPublicLoads
  };
})();
