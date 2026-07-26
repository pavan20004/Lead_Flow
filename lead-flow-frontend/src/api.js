const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'https://lead-flow-e8v7.onrender.com').replace(/\/$/, '');

export const getStoredToken = () => sessionStorage.getItem('leadflow_token');

export const getStoredUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem('leadflow_user') || 'null');
  } catch {
    return null;
  }
};

export const setAuthSession = (token, user) => {
  if (token) {
    sessionStorage.setItem('leadflow_token', token);
  } else {
    sessionStorage.removeItem('leadflow_token');
  }

  if (user) {
    sessionStorage.setItem('leadflow_user', JSON.stringify(user));
  } else {
    sessionStorage.removeItem('leadflow_user');
  }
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

  const config = {
    method,
    headers
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (
      response.status === 401 &&
      !endpoint.includes('/api/auth/login')
    ) {
      clearAuthSession();
      window.dispatchEvent(new Event('auth-session-expired'));
    }

    throw new Error(
      data.message ||
        (response.status === 401
          ? 'Invalid email or password'
          : `API Error (${response.status})`)
    );
  }

  return data;
}