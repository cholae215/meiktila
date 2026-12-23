const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Content-Type': 'application/json'
};

const failedAttempts = new Map<string, number[]>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 6;

Deno.serve(async (request: Request) => {
  if (request.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (request.method !== 'POST') return reply(405, { error: 'Method not allowed.' });

  const projectUrl = Deno.env.get('SUPABASE_URL');
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  if (!projectUrl || !serviceKey || !anonKey) return reply(500, { error: 'Login service is not configured.' });

  let body: { username?: unknown; password?: unknown };
  try { body = await request.json(); } catch { return reply(400, { error: 'Invalid login request.' }); }
  const username = String(body.username || '').trim();
  const password = String(body.password || '');
  if (!/^[A-Za-z0-9_]{3,20}$/.test(username) || password.length < 1 || password.length > 72) {
    return reply(401, { error: 'Invalid administrator username or password.' });
  }

  const forwarded = request.headers.get('x-forwarded-for') || 'unknown';
  const ip = forwarded.split(',')[0].trim();
  const now = Date.now();
  const recent = (failedAttempts.get(ip) || []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_ATTEMPTS) return reply(429, { error: 'Too many attempts. Try again later.' });

  try {
    const profileUrl = new URL('/rest/v1/profiles', projectUrl);
    profileUrl.search = new URLSearchParams({ username: `eq.${username}`, select: 'user_id,email', limit: '1' }).toString();
    const profileResponse = await fetch(profileUrl, { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } });
    if (!profileResponse.ok) throw new Error('Profile lookup failed.');
    const profiles = await profileResponse.json();
    const profile = profiles[0];

    if (profile) {
      const adminUrl = new URL('/rest/v1/admin_users', projectUrl);
      adminUrl.search = new URLSearchParams({ user_id: `eq.${profile.user_id}`, select: 'user_id', limit: '1' }).toString();
      const adminResponse = await fetch(adminUrl, { headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` } });
      if (!adminResponse.ok) throw new Error('Admin lookup failed.');
      const admins = await adminResponse.json();

      if (admins.length && profile.email) {
        const authResponse = await fetch(new URL('/auth/v1/token?grant_type=password', projectUrl), {
          method: 'POST',
          headers: { apikey: anonKey, 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: profile.email, password })
        });
        if (authResponse.ok) {
          const session = await authResponse.json();
          failedAttempts.delete(ip);
          return reply(200, { access_token: session.access_token, refresh_token: session.refresh_token });
        }
      }
    }

    recent.push(now);
    failedAttempts.set(ip, recent);
    return reply(401, { error: 'Invalid administrator username or password.' });
  } catch {
    return reply(503, { error: 'Could not reach the login service.' });
  }
});

function reply(status: number, data: Record<string, string>) {
  return new Response(JSON.stringify(data), { status, headers: corsHeaders });
}
