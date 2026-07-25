// API Client Service for LeadFlow React App

export const getStoredToken = () => sessionStorage.getItem('leadflow_token');
export const getStoredUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem('leadflow_user') || 'null');
  } catch {
    return null;
  }
};

export const setAuthSession = (token, user) => {
  if (token) sessionStorage.setItem('leadflow_token', token);
  else sessionStorage.removeItem('leadflow_token');

  if (user) sessionStorage.setItem('leadflow_user', JSON.stringify(user));
  else sessionStorage.removeItem('leadflow_user');
};

export const clearAuthSession = () => {
  sessionStorage.removeItem('leadflow_token');
  sessionStorage.removeItem('leadflow_user');
};

export async function apiFetch(endpoint, method = 'GET', body = null) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json'
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = { method, headers };
  if (body) {
    config.body = JSON.stringify(body);
  }

  const res = await fetch(endpoint, config);
  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    // Only dispatch auth-session-expired for protected API endpoints, NOT during login attempts
    if (res.status === 401 && !endpoint.includes('/api/auth/login')) {
      clearAuthSession();
      window.dispatchEvent(new Event('auth-session-expired'));
    }
    throw new Error(data.message || (res.status === 401 ? 'Invalid email or password' : `API error (${res.status})`));
  }
  return data;
}
