/* Public user login: Supabase Auth with strict client-side validation. */
(function () {
  'use strict';
  var ANY_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PASSWORD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,72}$/;
  var $ = function (id) { return document.getElementById(id); };
  var mode = 'in', fails = 0, lockedUntil = 0, client = null;

  function t(text) { return (window.MeiktilaUI && MeiktilaUI.t) ? MeiktilaUI.t(text) : text; }
  function say(forId, text) {
    var box = forId === 'msg' ? $('auth-message') : forId === 'reset-msg' ? $('reset-request-message') : document.querySelector('[data-for="' + forId + '"]');
    if (box) box.textContent = text ? t(text) : '';
    var field = $(forId);
    if (field && field.matches('input')) {
      if (text) field.setAttribute('aria-invalid', 'true');
      else field.removeAttribute('aria-invalid');
    }
  }
  function logSignupFailure(err) {
    console.error('Account registration request failed.', {
      code: String(err && err.code || 'unknown'),
      status: Number(err && err.status) || null
    });
  }
  function accountCreationError(err) {
    var message = String(err && err.message || '').toLowerCase();
    var code = String(err && err.code || '').toLowerCase();
    if (Number(err && err.status) === 429 || /rate.?limit|too many requests/.test(message + ' ' + code)) {
      return 'Account registration is temporarily unavailable. Please try again later.';
    }
    if (/already registered|already been registered|user_already_exists|email_exists|duplicate key/.test(message + ' ' + code)) {
      return 'This email, username or phone is already registered. Use your existing account or different details.';
    }
    if (/signup.*disabled|signups not allowed|registration is disabled/.test(message + ' ' + code)) {
      return 'Account registration is temporarily unavailable. Please try again later.';
    }
    if (/weak_password|password.*(weak|short|at least)/.test(message + ' ' + code)) {
      return 'At least 8 characters with an uppercase letter, a lowercase letter and a number.';
    }
    if (/database error saving new user|handle_new_user|profiles_|profile trigger|violates check constraint/.test(message + ' ' + code)) {
      return 'Account registration is temporarily unavailable. Please try again later.';
    }
    if (Number(err && err.status) >= 500) {
      return 'Account registration is temporarily unavailable. Please try again later.';
    }
    return 'We couldn\'t create your account. Please check your details and try again.';
  }
  function clearErrors() {
    document.querySelectorAll('.field-error').forEach(function (e) {
      e.textContent = '';
      var field = $(e.getAttribute('data-for'));
      if (field) field.removeAttribute('aria-invalid');
    });
  }

  function setMode(next) {
    mode = next;
    $('auth-form').hidden = false;
    $('reset-request-form').hidden = true;
    $('reset-form').hidden = true;
    $('tab-in').classList.toggle('active', next === 'in');
    $('tab-up').classList.toggle('active', next === 'up');
    $('tab-in').setAttribute('aria-selected', String(next === 'in'));
    $('tab-up').setAttribute('aria-selected', String(next === 'up'));
    $('tab-in').tabIndex = next === 'in' ? 0 : -1;
    $('tab-up').tabIndex = next === 'up' ? 0 : -1;
    $('auth-form').setAttribute('aria-labelledby', next === 'in' ? 'tab-in' : 'tab-up');
    $('auth-title').textContent = next === 'in' ? 'Sign in' : 'Create account';
    $('auth-intro').textContent = next === 'in'
      ? 'Sign in with your username and password.'
      : 'Create an account to save favourite places and send feedback.';
    $('login-username-group').hidden = next !== 'in';
    $('auth-email-group').hidden = next !== 'up';
    $('user-group').hidden = $('phone-group').hidden = $('auth-username-hint').hidden = $('pw-hint').hidden = $('pw-strength').hidden = next !== 'up';
    $('login-username').required = next === 'in';
    $('auth-username').required = next === 'up';
    $('auth-phone').required = next === 'up';
    $('auth-email').required = next === 'up';
    $('forgot-link').parentElement.hidden = next === 'up';
    $('auth-submit').textContent = next === 'in' ? 'Sign in' : 'Create account';
    $('auth-password').autocomplete = next === 'in' ? 'current-password' : 'new-password';
    $('auth-password').minLength = next === 'up' ? 8 : 0;
    clearErrors();
  }

  async function showAccount(session, fresh) {
    $('auth-guest').hidden = true; $('auth-user').hidden = false;
    $('user-email').textContent = session.user.email;
    var admin = false;
    try {
      var r = await client.from('admin_users').select('user_id').eq('user_id', session.user.id).maybeSingle();
      admin = !!(r.data && r.data.user_id);
    } catch (e) { admin = false; }
    $('user-role').textContent = admin ? 'Administrator' : 'User';
    $('admin-link').hidden = !admin;
    if (!admin) await loadFavorites(session.user.id);
    var next = new URLSearchParams(location.search).get('next');
    var safe = next && /^[a-z\-]+\.html$/.test(next) ? next : '';
    if (safe === 'attraction-details.html') {
      var placeId = new URLSearchParams(location.search).get('place');
      if (placeId && /^\d+$/.test(placeId)) safe += '?id=' + placeId;
    }
    if (admin && (!safe || safe === 'admin.html')) { location.replace('admin.html'); return; }
    if (safe === 'admin.html' && !admin) { $('user-role').textContent = 'User'; say('msg', 'This account does not have administrator access.'); $('auth-message').hidden = false; return; }
    if (safe && safe !== 'admin.html') location.replace(safe);
    else if (fresh && !admin) location.replace('explore.html');
  }

  async function loadFavorites(userId) {
    var list = $('saved-favorites');
    try {
      var result = await client.from('user_favorites').select('attraction_id').eq('user_id', userId).order('created_at', { ascending: false });
      if (result.error) throw result.error;
      var places = new Map(MeiktilaData.getAttractions().map(function (place) { return [String(place.attraction_id), place]; }));
      var links = (result.data || []).map(function (favorite) {
        var place = places.get(String(favorite.attraction_id));
        if (!place) return '';
        var name = MeiktilaUI.getLanguage() === 'my' ? MeiktilaUI.localizedPlaceName(place) : MeiktilaUI.englishPlaceName(place.name);
        if (MeiktilaUI.getLanguage() === 'en' && /[\u1000-\u109f]/.test(name)) {
          name = String(place.source_key || 'saved-place').replace(/-+/g, ' ').replace(/\b\w/g, function (letter) { return letter.toUpperCase(); });
        }
        return '<li><a href="attraction-details.html?id=' + encodeURIComponent(place.attraction_id) + '">' + MeiktilaUI.escapeHtml(name) + '</a></li>';
      }).filter(Boolean);
      list.innerHTML = links.length ? '<ul>' + links.join('') + '</ul>' : '<p>No favourite places saved yet.</p>';
    } catch (err) {
      list.textContent = 'Saved places are unavailable. Apply the user favorites database migration to enable this feature.';
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    var cfg = window.MEIKTILA_SUPABASE_CONFIG;
    if (!cfg || !cfg.url || !window.supabase) { $('auth-message').textContent = 'Could not reach the login service.'; return; }
    client = window.supabase.createClient(cfg.url, cfg.anonKey);
    $('tab-in').onclick = function () { setMode('in'); };
    $('tab-up').onclick = function () { setMode('up'); };
    $('tab-in').onkeydown = $('tab-up').onkeydown = function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight' || event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        var target = event.key === 'Home'
          ? $('tab-in')
          : event.key === 'End'
            ? $('tab-up')
            : event.currentTarget.id === 'tab-in' ? $('tab-up') : $('tab-in');
        target.focus();
        target.click();
      }
    };
    $('signout').onclick = async function () { await client.auth.signOut(); location.href = 'login.html'; };

    $('show-pw').onchange = function () {
      ['auth-password', 'new-password'].forEach(function (id) { $(id).type = $('show-pw').checked ? 'text' : 'password'; });
    };
    $('auth-password').addEventListener('input', function () {
      var v = this.value, score = (v.length >= 8) + /[a-z]/.test(v) + /[A-Z]/.test(v) + /\d/.test(v) + /[^A-Za-z0-9]/.test(v) + (v.length >= 12);
      $('pw-strength').textContent = 'Strength: ' + (score <= 3 ? 'Weak' : score <= 5 ? 'Medium' : 'Strong');
    });
    $('forgot-link').onclick = function (e) {
      e.preventDefault(); clearErrors();
      $('auth-form').hidden = true;
      $('reset-request-form').hidden = false;
      $('reset-email').focus();
    };
    client.auth.onAuthStateChange(function (event) {
      if (event === 'PASSWORD_RECOVERY') {
        $('auth-guest').hidden = false;
        $('auth-user').hidden = true;
        $('auth-form').hidden = true;
        $('reset-request-form').hidden = true;
        $('reset-form').hidden = false;
      }
    });
    $('reset-request-back').onclick = function () { setMode('in'); };
    $('reset-request-form').addEventListener('submit', async function (e) {
      e.preventDefault(); clearErrors();
      var email = $('reset-email').value.trim();
      if (!ANY_EMAIL.test(email)) { say('reset-email', 'Please enter a valid email address.'); return; }
      var result = await client.auth.resetPasswordForEmail(email.toLowerCase(), { redirectTo: location.origin + location.pathname + '?lang=' + MeiktilaUI.getLanguage() });
      if (result.error) { say('reset-msg', 'Could not send the password reset link.'); return; }
      say('reset-msg', 'If this email has an account, a password reset link has been sent.');
    });
    $('reset-form').addEventListener('submit', async function (e) {
      e.preventDefault(); clearErrors();
      var pw = $('new-password').value;
      if (!PASSWORD.test(pw)) { say('new-password', 'At least 8 characters with an uppercase letter, a lowercase letter and a number.'); return; }
      var r = await client.auth.updateUser({ password: pw });
      if (r.error) { say('new-password', 'Could not update the password. Please try again.'); return; }
      location.href = 'login.html?lang=' + MeiktilaUI.getLanguage();
    });

    var s = await client.auth.getSession();
    if (s.data && s.data.session) { showAccount(s.data.session); return; }

    $('auth-form').addEventListener('submit', async function (e) {
      e.preventDefault(); clearErrors();
      if (Date.now() < lockedUntil) { say('msg', 'Too many failed attempts. Please wait 30 seconds.'); return; }
      var email = $('auth-email').value.trim(), username = $('login-username').value.trim(), pw = $('auth-password').value, ok = true;
      if (mode === 'up') {
        if (!ANY_EMAIL.test(email)) { say('auth-email', 'Please enter a valid email address.'); ok = false; }
        var uname = $('auth-username').value.trim(), phone = $('auth-phone').value.replace(/[ -]/g, '');
        if (!/^[A-Za-z0-9_]{3,20}$/.test(uname)) { say('auth-username', 'Use 3-20 letters, numbers or underscores.'); ok = false; }
        if (!/^\+?[0-9]{7,15}$/.test(phone)) { say('auth-phone', 'Enter a phone number with 7-15 digits.'); ok = false; }
        if (ok) {
          var ua = await client.rpc('username_available', { u: uname }), pa = await client.rpc('phone_available', { p: phone });
          if (ua.error || pa.error) {
            logSignupFailure(ua.error || pa.error);
            say('msg', 'Account registration is temporarily unavailable. Please try again later.');
            return;
          }
          if (ua.data === false) { say('auth-username', 'This username is already taken.'); ok = false; }
          if (pa.data === false) { say('auth-phone', 'This phone number is already registered.'); ok = false; }
        }
        if (!PASSWORD.test(pw)) { say('auth-password', 'At least 8 characters with an uppercase letter, a lowercase letter and a number.'); ok = false; }
      } else {
        if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) { say('login-username', 'Enter the username you registered with.'); ok = false; }
        if (!pw) { say('auth-password', 'Incorrect username or password.'); ok = false; }
      }
      if (!ok) return;

      $('auth-submit').disabled = true;
      try {
        if (mode === 'up') {
          var up = await client.auth.signUp({ email: email.toLowerCase(), password: pw, options: { data: { full_name: $('auth-username').value.trim(), username: $('auth-username').value.trim(), phone: $('auth-phone').value.replace(/[ -]/g, '') } } });
          if (up.error) throw up.error;
          setMode('in');
          say('msg', 'Account created. Check your email inbox to confirm your address, then sign in.');
       
        } else {
          var loginFunction = username.toLowerCase() === 'admin' ? 'admin-login' : 'user-login';
          var auth = await client.functions.invoke('user-login', { body: { username: username, password: pw } });
          var auth = await client.functions.invoke(loginFunction, { body: { username: username, password: pw } });
          if (auth.error || !auth.data || !auth.data.access_token || !auth.data.refresh_token) throw new Error('Incorrect username or password.');
          var session = await client.auth.setSession({ access_token: auth.data.access_token, refresh_token: auth.data.refresh_token });
          if (session.error || !session.data.session) throw session.error || new Error('Incorrect username or password.');
          fails = 0; showAccount(session.data.session, true);
        }
      } catch (err) {
        if (mode === 'in') {
          fails += 1;
          if (fails >= 5) { lockedUntil = Date.now() + 30000; fails = 0; say('msg', 'Too many failed attempts. Please wait 30 seconds.'); }
          else say('msg', 'Incorrect username or password.');
        } else {
          logSignupFailure(err);
          say('msg', accountCreationError(err));
        }
      } finally { $('auth-submit').disabled = false; }
    });
  });
})();
