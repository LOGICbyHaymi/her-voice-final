import axios from 'axios';
import seedData from '../../db.json';

const STORAGE_KEY = 'hervoice-lite-data';

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : structuredClone(seedData);
  } catch {
    return structuredClone(seedData);
  }
}

let data = loadData();

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function normalize(value) {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}

function localAdapter(config) {
  return new Promise((resolve) => {
    const [pathname, query = ''] = (config.url || '/').split('?');
    const segments = pathname.replace(/^\/+|\/+$/g, '').split('/');
    const collection = segments[0];
    const id = segments[1];
    const params = new URLSearchParams(query);
    Object.entries(config.params || {}).forEach(([key, value]) => params.set(key, String(value)));

    let result;
    let status = 200;

    if (config.method === 'get') {
      if (id !== undefined) {
        result = (data[collection] || []).find((item) => String(item.id) === String(id));
      } else {
        result = (data[collection] || []).filter((item) =>
          [...params.entries()].every(([key, value]) =>
            String(item[key]) === String(normalize(value))))
      }
    } else if (config.method === 'post') {
      const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
      result = { ...body };
      if (result.id === undefined) result.id = `${collection}-${Date.now()}`;
      data[collection] = data[collection] || [];
      data[collection].push(result);
      saveData();
      status = 201;
    } else if (config.method === 'patch') {
      const body = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
      const index = (data[collection] || []).findIndex((item) => String(item.id) === String(id));
      if (index >= 0) {
        data[collection][index] = { ...data[collection][index], ...body };
        result = data[collection][index];
        saveData();
      }
    }

    resolve({
      data: result,
      status,
      statusText: status === 200 || status === 201 ? 'OK' : 'Not Found',
      headers: {},
      config,
      request: {},
    });
  });
}

const api = axios.create({ adapter: localAdapter });

// ── Users ──────────────────────────────────────────────────────────────────
export const usersAPI = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  create: (data) => api.post('/users', data),
  getByRole: (role) => api.get('/users', { params: { role } }),
  findByEmail: (email) => api.get('/users', { params: { email } }),
};

// ── Complaints ─────────────────────────────────────────────────────────────
export const complaintsAPI = {
  getAll: () => api.get('/complaints'),
  getById: (id) => api.get(`/complaints/${id}`),
  getByReporter: (reporterId) => api.get('/complaints', { params: { reporterId } }),
  getByInvestigator: (id) => api.get('/complaints', { params: { assignedInvestigatorId: id } }),
  getForwardedToPresident: () => api.get('/complaints', { params: { forwardedToPresident: true } }),
  create: (data) => api.post('/complaints', data),
  update: (id, data) => api.patch(`/complaints/${id}`, data),
};

// ── Investigation Reports ──────────────────────────────────────────────────
export const reportsAPI = {
  getAll: () => api.get('/investigationReports'),
  getByComplaint: (complaintId) => api.get('/investigationReports', { params: { complaintId } }),
  getByInvestigator: (id) => api.get('/investigationReports', { params: { investigatorId: id } }),
  create: (data) => api.post('/investigationReports', data),
  update: (id, data) => api.patch(`/investigationReports/${id}`, data),
};

// ── Activity Logs ─────────────────────────────────────────────────────────
export const logsAPI = {
  getByComplaint: (complaintId) => api.get('/activityLogs', { params: { complaintId } }),
  create: (data) => api.post('/activityLogs', data),
};

export function generateRefNumber(count) {
  const year = new Date().getFullYear();
  const num = String(count + 1).padStart(4, '0');
  return `HVL-${year}-${num}`;
}

export function genId(prefix = '') {
  return `${prefix}${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
}
