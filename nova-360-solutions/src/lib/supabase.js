const URL = import.meta.env.VITE_SUPABASE_URL?.replace(/\/$/, '');
const KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;
const STORE = 'nova360-auth';

export const configured = Boolean(URL && KEY);
export const getSession = () => {
  try { return JSON.parse(localStorage.getItem(STORE) || 'null'); } catch { return null; }
};
const saveSession = session => {
  if (session) localStorage.setItem(STORE, JSON.stringify(session));
  else localStorage.removeItem(STORE);
  window.dispatchEvent(new Event('nova-auth-change'));
  return session;
};
async function authRequest(path, body) {
  const response = await fetch(`${URL}/auth/v1/${path}`, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await response.json();
  if (!response.ok) throw new Error(data.msg || data.message || data.error_description || 'Authentication failed.');
  return data;
}
export async function signIn(email, password) {
  const data = await authRequest('token?grant_type=password', { email, password });
  return saveSession({ access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Date.now() + data.expires_in * 1000, user: data.user });
}
export async function signUp(email, password, company) {
  const data = await authRequest('signup', { email, password, data: { company } });
  if (!data.access_token) return null;
  return saveSession({ access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Date.now() + data.expires_in * 1000, user: data.user });
}
export async function signOut() {
  const session = getSession();
  if (session?.access_token) await fetch(`${URL}/auth/v1/logout`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${session.access_token}` } });
  saveSession(null);
}
async function currentToken() {
  const session = getSession();
  if (!session) throw new Error('Sign in to continue.');
  if (session.expires_at > Date.now() + 30_000) return session.access_token;
  const data = await authRequest('token?grant_type=refresh_token', { refresh_token: session.refresh_token });
  saveSession({ access_token: data.access_token, refresh_token: data.refresh_token, expires_at: Date.now() + data.expires_in * 1000, user: data.user });
  return data.access_token;
}
export async function db(table, { method = 'GET', query = '', body, prefer = 'return=representation', public: publicRead = false } = {}) {
  if (!configured) throw new Error('Backend is not configured yet. Add the Supabase URL and publishable key in the deployment environment.');
  const token = publicRead ? null : await currentToken();
  const headers = { apikey: KEY, 'Content-Type': 'application/json', Prefer: prefer };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${URL}/rest/v1/${table}${query ? `?${query}` : ''}`, {
    method, headers,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  const responseText = await response.text();
  let data = null;
  if (responseText) {
    try { data = JSON.parse(responseText); }
    catch { if (!response.ok) throw new Error(responseText); }
  }
  if (!response.ok) throw new Error(data?.message || data?.details || data?.hint || 'Could not save or load data.');
  return data;
}

export async function uploadResume(file) {
  const token = await currentToken();
  const session = getSession();
  const safeName = file.name.normalize('NFKD').replace(/[^a-zA-Z0-9._-]/g, '_').slice(-100);
  const path = `${session.user.id}/${crypto.randomUUID()}-${safeName}`;
  const response = await fetch(`${URL}/storage/v1/object/resumes/${path}`, { method:'POST', headers:{ apikey:KEY, Authorization:`Bearer ${token}`, 'Content-Type':file.type || 'application/octet-stream', 'x-upsert':'false' }, body:file });
  if (!response.ok) { const data=await response.json().catch(()=>({})); throw new Error(data.message || data.error || 'Resume upload failed.'); }
  return path;
}
export async function resumeLink(path) {
  if (!path) return '';
  const token = await currentToken();
  const response = await fetch(`${URL}/storage/v1/object/sign/resumes/${path}`, { method:'POST', headers:{ apikey:KEY, Authorization:`Bearer ${token}`, 'Content-Type':'application/json' }, body:JSON.stringify({ expiresIn:3600 }) });
  if (!response.ok) throw new Error('Could not open the resume.');
  const data=await response.json(); return `${URL}/storage/v1${data.signedURL}`;
}
export async function deleteResume(path) {
  if (!path) return;
  const token=await currentToken();
  const response=await fetch(`${URL}/storage/v1/object/resumes/${path}`, { method:'DELETE', headers:{ apikey:KEY, Authorization:`Bearer ${token}` } });
  if (!response.ok) throw new Error('Could not remove the attached resume.');
}

export async function uploadJobImage(file) {
  const token=await currentToken();
  const ext=(file.name.split('.').pop() || 'img').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,8);
  const path=`${crypto.randomUUID()}.${ext}`;
  const response=await fetch(`${URL}/storage/v1/object/job-images/${path}`, { method:'POST', headers:{ apikey:KEY, Authorization:`Bearer ${token}`, 'Content-Type':file.type, 'x-upsert':'false' }, body:file });
  if(!response.ok){const data=await response.json().catch(()=>({}));throw new Error(data.message || data.error || 'Image upload failed.');}
  return `${URL}/storage/v1/object/public/job-images/${path}`;
}
