import api from './axios';

export const authApi = {
  login: (email, password) => api.post('/api/auth/login', { email, password }),
  verifyOtp: (otp) => api.post('/api/auth/verify-otp', { otp }),
  logout: () => api.post('/api/auth/logout'),
  getMe: () => api.get('/api/auth/me')
};

export const publicApi = {
  getProjects: () => api.get('/api/public/projects'),
  getExperience: () => api.get('/api/public/experience'),
  getLeadership: () => api.get('/api/public/leadership'),
  getSkills: () => api.get('/api/public/skills')
};

export const contactApi = {
  sendMessage: (name, email, message) => api.post('/api/contact', { name, email, message })
};

export const adminProjectsApi = {
  list: () => api.get('/api/admin/projects'),
  getById: (id) => api.get(`/api/admin/projects/${id}`),
  create: (data) => api.post('/api/admin/projects', data),
  update: (id, data) => api.put(`/api/admin/projects/${id}`, data),
  delete: (id) => api.delete(`/api/admin/projects/${id}`)
};

export const adminExperienceApi = {
  list: () => api.get('/api/admin/experience'),
  getById: (id) => api.get(`/api/admin/experience/${id}`),
  create: (data) => api.post('/api/admin/experience', data),
  update: (id, data) => api.put(`/api/admin/experience/${id}`, data),
  delete: (id) => api.delete(`/api/admin/experience/${id}`)
};

export const adminLeadershipApi = {
  list: () => api.get('/api/admin/leadership'),
  getById: (id) => api.get(`/api/admin/leadership/${id}`),
  create: (data) => api.post('/api/admin/leadership', data),
  update: (id, data) => api.put(`/api/admin/leadership/${id}`, data),
  delete: (id) => api.delete(`/api/admin/leadership/${id}`)
};

export const adminSkillsApi = {
  list: () => api.get('/api/admin/skills'),
  getById: (id) => api.get(`/api/admin/skills/${id}`),
  create: (data) => api.post('/api/admin/skills', data),
  update: (id, data) => api.put(`/api/admin/skills/${id}`, data),
  delete: (id) => api.delete(`/api/admin/skills/${id}`)
};

export const adminAnalyticsApi = {
  getVisitors: () => api.get('/api/admin/analytics/visitors')
};

export const adminSettingsApi = {
  getResumeUrl: () => api.get('/api/admin/settings/resume-url'),
  updateResumeUrl: (url) => api.put('/api/admin/settings/resume-url', { url })
};
