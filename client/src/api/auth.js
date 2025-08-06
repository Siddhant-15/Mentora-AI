import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const signupUser = async (userData) => {
  return axios.post(`${BASE_URL}/auth/signup`, userData);
};

export const loginUser = async (credentials) => {
  return axios.post(`${BASE_URL}/auth/login`, credentials);
};

export async function apiFetch(url, options = {}) {
  const token = localStorage.getItem('token');
  const headers = {
      ...options.headers,
      'Authorization': `Bearer ${token}`,
  };

  const response = await fetch(url, { ...options, headers });
  if (response.status === 401) {
      window.location.href = '/login';  // Redirect if token invalid/expired
  }
  return response.json();
}
