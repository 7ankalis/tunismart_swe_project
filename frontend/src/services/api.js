import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/**
 * Login and get JWT
 */
export const login = async (email, password) => {
  const response = await apiClient.post('/auth/login', { email, password });
  return response.data;
};

export const registerCitizen = async (email, password) => {
  const response = await apiClient.post('/auth/register', { email, password });
  return response.data;
};

/**
 * Fetch all incidents from the backend
 */
export const fetchIncidents = async () => {
  try {
    const response = await apiClient.get('/incidents');
    return response.data.data || [];
  } catch (error) {
    console.error('Error fetching incidents:', error);
    throw error;
  }
};

/**
 * Create a new incident
 */
export const createIncident = async (incidentData) => {
  try {
    const response = await apiClient.post('/incidents', incidentData);
    return response.data.data;
  } catch (error) {
    console.error('Error creating incident:', error);
    throw error;
  }
};

/**
 * Update an incident's status
 */
export const updateIncident = async (incidentId, updateData) => {
  try {
    const response = await apiClient.patch(`/incidents/${incidentId}`, updateData);
    return response.data.data;
  } catch (error) {
    console.error('Error updating incident:', error);
    throw error;
  }
};

export const fetchAdminNotifications = async () => {
  const response = await apiClient.get('/admin/notifications');
  return response.data;
};

export const markAdminNotificationsSeen = async () => {
  const response = await apiClient.post('/admin/notifications/seen');
  return response.data;
};

export default apiClient;
