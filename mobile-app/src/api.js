// One small helper that every screen uses to talk to the Express server.
import { API_URL } from './config';

let authToken = null; // set by AuthContext after login, sent as the x-auth-token header
export function setAuthToken(token) {
  authToken = token;
}

// api('/api/shop/home')
// api('/api/shop/login', { method: 'POST', body: { email, password } })
// api('/api/products', { method: 'POST', form: formData })   <- file upload
export async function api(path, { method = 'GET', body, form } = {}) {
  const headers = {};
  if (authToken) headers['x-auth-token'] = authToken;

  let payload;
  if (form) {
    payload = form; // fetch sets the multipart Content-Type for us
  } else if (body) {
    headers['Content-Type'] = 'application/json';
    payload = JSON.stringify(body);
  }

  // give up after 15 seconds instead of spinning forever
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  let response;
  try {
    response = await fetch(API_URL + path, { method, headers, body: payload, signal: controller.signal });
  } catch (err) {
    throw new Error('Cannot reach the server. Check your internet connection and try again.');
  } finally {
    clearTimeout(timer);
  }

  const text = await response.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (e) {
    data = text; // some routes answer with plain text
  }

  if (!response.ok) {
    const message = (data && data.msg) || (typeof data === 'string' && data) || `Request failed (${response.status})`;
    throw new Error(message);
  }
  return data;
}

// Product images are stored as paths like "/images/seed/teddy.png" - make them full URLs.
export function imageUrl(path) {
  if (!path) return null;
  return path.startsWith('http') ? path : API_URL + path;
}

export const money = (n) => '$' + Number(n || 0).toFixed(2);
