import { API_BASE } from './api.js';

let session = null;

function removeLegacyStorage() {
  try {
    localStorage.removeItem('heavixtech-admin-token');
    localStorage.removeItem('heavixtech-admin-email');
  } catch {
    // Auth does not require browser storage.
  }
}

export function getAdminSession() {
  removeLegacyStorage();
  if (session && session.expiresAt <= Date.now()) session = null;
  return session;
}

export function setAdminSession(data) {
  if (typeof data?.token !== 'string'
      || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(data.token)
      || !Number.isSafeInteger(data.expiresAt)
      || data.expiresAt <= Date.now()
      || typeof data.user?.email !== 'string') return false;
  removeLegacyStorage();
  session = { token: data.token, expiresAt: data.expiresAt, email: data.user.email };
  return true;
}

export function clearAdminSession() {
  session = null;
  removeLegacyStorage();
}

function endExpiredSession(expected) {
  if (session && session !== expected) return;
  clearAdminSession();
  window.location.replace('/admin/login');
}

export async function adminFetch(input, options = {}) {
  const base = new URL(API_BASE);
  const url = new URL(input, base);
  if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname.replace(/\/$/, '') + '/')
      || url.username || url.password) throw new Error('Unexpected admin API destination.');
  const current = getAdminSession();
  if (!current) {
    endExpiredSession(null);
    throw new Error('Administrator sign-in required.');
  }
  const headers = new Headers(options.headers);
  headers.set('Authorization', `Bearer ${current.token}`);
  const response = await fetch(url, {
    ...options,
    headers,
    credentials: 'omit',
    cache: 'no-store',
    redirect: 'error',
  });
  if (response.status === 401) endExpiredSession(current);
  return response;
}
