/* Admin user management (uses admin-only SQL functions from migration_v2.sql). */
(async function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cfg = window.MEIKTILA_SUPABASE_CONFIG, client = window.supabase.createClient(cfg.url, cfg.anonKey);
  const s = await client.auth.getSession();
  if (!s.data.session) { location.replace('login.html?next=users.html'); return; }
  async function load() {
    const r = await client.rpc('admin_list_users');
    if (r.error) { $('u-msg').textContent = 'Administrator access is required to view users.'; return; }
    $('u-msg').textContent = r.data.length ? '' : 'No registered users yet.';
    $('u-table').hidden = !r.data.length;
    $('u-table').querySelector('tbody').innerHTML = r.data.map((u) => `<tr><td>${esc(u.full_name)}</td><td>${esc(u.username)}</td><td>${esc(u.email)}</td><td>${esc(u.phone)}</td>
      <td>${u.is_admin ? 'Admin' : 'User'}</td><td>${u.is_active ? 'Active' : 'Disabled'}</td>
      <td><button class="btn btn-teal btn-sm" data-a="${u.user_id}" data-v="${!u.is_active}">${u.is_active ? 'Disable' : 'Enable'}</button>
      <button class="btn btn-gold btn-sm" data-r="${u.user_id}" data-v="${!u.is_admin}">${u.is_admin ? 'Make user' : 'Make admin'}</button></td></tr>`).join('');
  }
  $('u-table').onclick = async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    const r = b.dataset.a ? await client.rpc('admin_set_user_active', { uid: b.dataset.a, active: b.dataset.v === 'true' })
                          : await client.rpc('admin_set_user_role', { uid: b.dataset.r, make_admin: b.dataset.v === 'true' });
    $('u-msg').textContent = r.error ? r.error.message : ''; load();
  };
  load();
})();
