import { apiFetch, getStoredToken, setAuthSession, clearAuthSession } from '../api';

export const authService = {
  login: async (email, password) => {
    const res = await apiFetch('/api/auth/login', 'POST', { email, password });
    setAuthSession(res.token, res.user);
    return res.user;
  },
  getMe: async () => {
    return await apiFetch('/api/auth/me');
  },
  logout: () => {
    clearAuthSession();
  }
};

export const leadService = {
  getLeads: async ({ page = 0, size = 10, status, assignedTo, search, sortBy = 'updatedAt', sortDir = 'desc' } = {}) => {
    const params = new URLSearchParams({ page, size, sortBy, sortDir });
    if (status) params.append('status', status);
    if (assignedTo) params.append('assignedTo', assignedTo);
    if (search) params.append('search', search);
    return await apiFetch(`/api/leads?${params.toString()}`);
  },
  getLeadById: async (id) => {
    return await apiFetch(`/api/leads/${id}`);
  },
  createLead: async (leadData) => {
    return await apiFetch('/api/leads', 'POST', leadData);
  },
  updateStatus: async (id, status, comment = '') => {
    return await apiFetch(`/api/leads/${id}/status`, 'PATCH', { status, comment });
  },
  assignLead: async (id, assignedToUserId) => {
    return await apiFetch(`/api/leads/${id}/assign`, 'PATCH', { assignedToUserId });
  },
  addNote: async (id, content) => {
    return await apiFetch(`/api/leads/${id}/notes`, 'POST', { content });
  },
  deleteLead: async (id) => {
    return await apiFetch(`/api/leads/${id}`, 'DELETE');
  }
};

export const userService = {
  getAllUsers: async () => {
    return await apiFetch('/api/users');
  },
  createMember: async (userData) => {
    return await apiFetch('/api/users', 'POST', userData);
  }
};

export const activityService = {
  getAllActivities: async (page = 0, size = 20) => {
    return await apiFetch(`/api/activities?page=${page}&size=${size}`);
  }
};

export const dashboardService = {
  getStats: async () => {
    return await apiFetch('/api/dashboard/stats');
  }
};

export const notificationService = {
  getNotifications: async (page = 0, size = 15) => {
    return await apiFetch(`/api/notifications?page=${page}&size=${size}`);
  },
  getUnreadCount: async () => {
    return await apiFetch('/api/notifications/unread-count');
  },
  markAsRead: async (id) => {
    return await apiFetch(`/api/notifications/${id}/read`, 'PUT');
  },
  markAllAsRead: async () => {
    return await apiFetch('/api/notifications/read-all', 'PUT');
  }
};
