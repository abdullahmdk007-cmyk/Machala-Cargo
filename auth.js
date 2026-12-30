/* Login & Role-Based Registration Pages */
window.Machala = window.Machala || {};
Machala.Pages = Machala.Pages || {};

Machala.Pages.Auth = (function () {
  function renderLogin(container) {
    container.innerHTML =
      Machala.Pages.Landing.renderHeader('#/login') +
      '<main class="auth-page network-grid-bg">' +
        '<div class="auth-card" style="position:relative;z-index:1;">' +
          '<div class="flex items-center justify-between gap-2 mb-2">' +
            '<span class="badge badge-blue">Account Access</span>' +
            '<span class="badge badge-demo">Local Demo Auth</span>' +
          '</div>' +
          '<h1 style="font-size:1.7rem;">Sign in to Machala Cargo</h1>' +
          '<p class="text-sm text-muted mt-1">Access your role-specific Shipper or Carrier dashboard.</p>' +
          '<div id="login-error" class="mt-3" style="display:none;"></div>' +
          '<form id="login-form" class="mt-4 flex-col gap-3" novalidate>' +
            '<div class="form-group">' +
              '<label class="form-label" for="login-email">Email Address <span class="req">*</span></label>' +
              '<input id="login-email" type="email" class="form-control" required placeholder="you@company.pk" />' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="login-password">Password <span class="req">*</span></label>' +
              '<input id="login-password" type="password" class="form-control" required placeholder="Enter password" />' +
            '</div>' +
            '<button type="submit" class="btn btn-primary btn-block mt-2">Sign In</button>' +
          '</form>' +
          '<div class="demo-accounts-box">' +
            '<div class="text-xs fw-600 text-light mb-2" style="letter-spacing:0.04em;text-transform:uppercase;">Quick Demo Accounts (One-Click)</div>' +
            '<p class="text-xs text-muted mb-3">No backend is connected in this prototype. Use these sample accounts to test the complete two-sided workflow:</p>' +
            '<div class="form-grid" style="gap:10px;">' +
              '<button type="button" class="btn btn-secondary btn-sm btn-block" id="btn-demo-shipper">' + Machala.Icons.box + ' Demo Shipper</button>' +
              '<button type="button" class="btn btn-teal btn-sm btn-block" id="btn-demo-carrier">' + Machala.Icons.truck + ' Demo Carrier</button>' +
            '</div>' +
            '<div class="text-xs text-muted mt-3" style="line-height:1.6;">' +
              'Shipper: <code>shipper@machalacargo.demo</code> / <code>demo</code><br/>' +
              'Carrier: <code>carrier@machalacargo.demo</code> / <code>demo</code>' +
            '</div>' +
          '</div>' +
          '<p class="text-sm text-muted mt-4" style="text-align:center;">Don’t have an account? <a href="#/register" class="text-electric fw-600">Get Started &rarr;</a></p>' +
        '</div>' +
      '</main>';

    Machala.Pages.Landing.bindHeaderEvents(container);

    var errEl = document.getElementById('login-error');
    var showErr = function (msg) {
      errEl.style.display = 'block';
      errEl.innerHTML = '<div class="badge badge-red" style="width:100%;border-radius:10px;padding:10px 12px;white-space:normal;">' + Machala.UI.esc(msg) + '</div>';
    };

    document.getElementById('login-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var email = document.getElementById('login-email').value.trim();
      var password = document.getElementById('login-password').value;
      if (!email || !password) {
        showErr('Please enter both your email address and password.');
        return;
      }
      var res = Machala.Store.login(email, password);
      if (!res.ok) {
        showErr(res.error);
        return;
      }
      Machala.UI.toast('Welcome back', 'Signed in as ' + res.user.companyName + ' (' + res.user.role + ').', 'success');
      window.location.hash = '#/' + res.user.role;
    });

    document.getElementById('btn-demo-shipper').onclick = function () {
      var res = Machala.Store.loginAsDemo('shipper');
      if (res.ok) {
        Machala.UI.toast('Demo Shipper Active', 'Signed in as ' + res.user.companyName, 'success');
        window.location.hash = '#/shipper';
      }
    };
    document.getElementById('btn-demo-carrier').onclick = function () {
      var res = Machala.Store.loginAsDemo('carrier');
      if (res.ok) {
        Machala.UI.toast('Demo Carrier Active', 'Signed in as ' + res.user.companyName, 'success');
        window.location.hash = '#/carrier';
      }
    };
  }

  function renderRegister(container, params) {
    var selectedRole = (params && params.get('role') === 'carrier') ? 'carrier' : 'shipper';

    var draw = function () {
      container.innerHTML =
        Machala.Pages.Landing.renderHeader('#/register') +
        '<main class="auth-page network-grid-bg">' +
          '<div class="auth-card auth-card-wide" style="position:relative;z-index:1;">' +
            '<div class="flex items-center justify-between gap-2 mb-2 flex-wrap">' +
              '<span class="badge badge-teal">Create Marketplace Account</span>' +
              '<span class="badge badge-demo">Stored Locally (Demo)</span>' +
            '</div>' +
            '<h1 style="font-size:1.75rem;">Get Started with Machala Cargo</h1>' +
            '<p class="text-sm text-muted mt-1">Select your account type below. Shippers and Carriers have separate dashboards and workflows.</p>' +

            '<div class="mt-4">' +
              '<label class="form-label mb-2">Account Type <span class="req">*</span></label>' +
              '<div class="role-picker">' +
                '<button type="button" class="role-option ' + (selectedRole === 'shipper' ? 'selected' : '') + '" data-role-pick="shipper">' +
                  '<div class="kpi-icon"><span style="width:19px;height:19px;display:block">' + Machala.Icons.box + '</span></div>' +
                  '<div><div class="fw-700 text-white text-sm">Shipper / Cargo Owner</div><div class="text-xs text-muted mt-1">Post loads, receive PKR offers, compare bids &amp; select carriers.</div></div>' +
                '</button>' +
                '<button type="button" class="role-option carrier ' + (selectedRole === 'carrier' ? 'selected' : '') + '" data-role-pick="carrier">' +
                  '<div class="kpi-icon teal"><span style="width:19px;height:19px;display:block">' + Machala.Icons.truck + '</span></div>' +
                  '<div><div class="fw-700 text-white text-sm">Carrier / Transport Company</div><div class="text-xs text-muted mt-1">Find available loads, submit offers &amp; manage confirmed trips.</div></div>' +
                '</button>' +
              '</div>' +
            '</div>' +

            '<div id="reg-error" style="display:none;margin-bottom:14px;"></div>' +

            '<form id="register-form" novalidate>' +
              '<div class="form-grid">' +
                '<div class="form-group"><label class="form-label" for="reg-name">Full Name <span class="req">*</span></label><input id="reg-name" class="form-control" required placeholder="e.g., Adeel Khan" /></div>' +
                '<div class="form-group"><label class="form-label" for="reg-company">Business / Company Name <span class="req">*</span></label><input id="reg-company" class="form-control" required placeholder="e.g., Ravi Packaging Pvt Ltd" /></div>' +
                '<div class="form-group"><label class="form-label" for="reg-email">Email Address <span class="req">*</span></label><input id="reg-email" type="email" class="form-control" required placeholder="dispatch@company.pk" /></div>' +
                '<div class="form-group"><label class="form-label" for="reg-phone">Phone Number <span class="req">*</span></label><input id="reg-phone" type="tel" class="form-control" required placeholder="+92 300 1234567" /></div>' +
                '<div class="form-group"><label class="form-label" for="reg-password">Password <span class="req">*</span></label><input id="reg-password" type="password" class="form-control" required placeholder="Min. 4 characters" /></div>' +
                '<div class="form-group"><label class="form-label" for="reg-city">City / Location <span class="req">*</span></label><select id="reg-city" class="form-control">' + Machala.UI.cityOptions('Lahore') + '</select></div>' +

                (selectedRole === 'carrier'
                  ? '<div class="form-full divider" style="margin:6px 0;"></div>' +
                    '<div class="form-full"><h4 class="text-teal text-sm" style="text-transform:uppercase;letter-spacing:0.06em;">Carrier Operational Details</h4></div>' +
                    '<div class="form-group"><label class="form-label" for="reg-veh-type">Primary Vehicle Type <span class="req">*</span></label><select id="reg-veh-type" class="form-control">' + Machala.UI.vehicleOptions('20ft Container') + '</select></div>' +
                    '<div class="form-group"><label class="form-label" for="reg-veh-cap">Vehicle Capacity <span class="req">*</span></label><input id="reg-veh-cap" class="form-control" placeholder="e.g., 18 Tons or 10–25 Tons" /></div>' +
                    '<div class="form-group"><label class="form-label" for="reg-routes">Operating Routes <span class="req">*</span></label><input id="reg-routes" class="form-control" placeholder="e.g., Lahore–Karachi, Faisalabad–Multan" /></div>' +
                    '<div class="form-group"><label class="form-label" for="reg-contact-info">Dispatch Contact Info</label><input id="reg-contact-info" class="form-control" placeholder="e.g., Office desk phone or hours" /></div>'
                  : '<div class="form-group form-full"><label class="form-label" for="reg-btype">Business Category</label><select id="reg-btype" class="form-control">' +
                      '<option>Manufacturer</option><option>Wholesaler / Distributor</option><option>Import / Export Business</option><option>Small &amp; Medium Business (SME)</option><option>Commercial Cargo Owner</option>' +
                    '</select></div>') +
              '</div>' +

              '<p class="form-hint mt-3">Note: This prototype stores registration data in browser <code>localStorage</code>. For production, configure Supabase Authentication and database-level role-based access control (RLS). Do not enter sensitive real-world passwords.</p>' +

              '<button type="submit" class="btn ' + (selectedRole === 'carrier' ? 'btn-teal' : 'btn-primary') + ' btn-block btn-lg mt-4">' +
                'Create ' + (selectedRole === 'carrier' ? 'Carrier' : 'Shipper') + ' Account' +
              '</button>' +
            '</form>' +
            '<p class="text-sm text-muted mt-4" style="text-align:center;">Already registered? <a href="#/login" class="text-electric fw-600">Sign In &rarr;</a></p>' +
          '</div>' +
        '</main>';

      Machala.Pages.Landing.bindHeaderEvents(container);

      container.querySelectorAll('[data-role-pick]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          selectedRole = btn.getAttribute('data-role-pick');
          draw();
        });
      });

      document.getElementById('register-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var payload = {
          role: selectedRole,
          fullName: document.getElementById('reg-name').value.trim(),
          companyName: document.getElementById('reg-company').value.trim(),
          email: document.getElementById('reg-email').value.trim(),
          phone: document.getElementById('reg-phone').value.trim(),
          password: document.getElementById('reg-password').value,
          city: document.getElementById('reg-city').value
        };
        if (selectedRole === 'carrier') {
          payload.vehicleTypes = [document.getElementById('reg-veh-type').value];
          payload.vehicleCapacity = document.getElementById('reg-veh-cap').value.trim();
          payload.operatingRoutes = document.getElementById('reg-routes').value.trim();
          payload.contactInfo = document.getElementById('reg-contact-info').value.trim();
        } else {
          payload.businessType = document.getElementById('reg-btype').value;
        }

        var showErr = function (msg) {
          var box = document.getElementById('reg-error');
          box.style.display = 'block';
          box.innerHTML = '<div class="badge badge-red" style="width:100%;border-radius:10px;padding:10px 12px;white-space:normal;">' + Machala.UI.esc(msg) + '</div>';
        };

        if (!payload.fullName || !payload.companyName || !payload.email || !payload.phone || !payload.password) {
          showErr('Please fill in all required fields.');
          return;
        }
        if (payload.password.length < 4) {
          showErr('Please enter a password of at least 4 characters.');
          return;
        }
        if (selectedRole === 'carrier' && (!payload.vehicleCapacity || !payload.operatingRoutes)) {
          showErr('Please specify your vehicle capacity and operating routes.');
          return;
        }

        var res = Machala.Store.register(payload);
        if (!res.ok) {
          showErr(res.error);
          return;
        }
        Machala.UI.toast('Account created (Demo)', 'Welcome to your ' + selectedRole + ' dashboard, ' + res.user.companyName + '!', 'success');
        window.location.hash = '#/' + selectedRole;
      });
    };

    draw();
  }

  return {
    renderLogin: renderLogin,
    renderRegister: renderRegister
  };
})();
