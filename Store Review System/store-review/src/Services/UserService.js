  import axios from 'axios';

const API_URL = "http://localhost:5000/api";

// ================== AUTH ==================
export function registerUser(formData) {
  return axios.post(`${API_URL}/auth/signup`, formData);
}

export function loginUser(formData) {
  return axios.post(`${API_URL}/auth/signin`, formData);
}

// ================== TOKEN & ROLE ==================
export function storeToken(token) {
  localStorage.setItem("token", token);
}

export function getToken() {
  return localStorage.getItem("token");
}

export function removeToken() {
  return localStorage.removeItem("token");
}

export const storeUserRole = (role) => {
  localStorage.setItem("role", role);
};

export const getUserRole = () => {
  return localStorage.getItem("role");
};

// Attach token for protected routes
export const axiosWithAuth = () => {
  const token = getToken();
  return axios.create({
    headers: { Authorization: `Bearer ${token}` }
  });
};

// ================== ADMIN SERVICES ==================
export function createUserByAdmin(userData) {
  return axiosWithAuth().post(`${API_URL}/admin/users`, userData);
}

export function getAllUsers(filters = {}) {
  return axiosWithAuth().get(`${API_URL}/admin/users`, { params: filters });
}

export function getAllStores(filters = {}) {
  return axiosWithAuth().get(`${API_URL}/admin/stores`, { params: filters });
}

export function getAdminDashboard() {
  return axiosWithAuth().get(`${API_URL}/admin/dashboard`);
}

// ================== NORMAL USER SERVICES ==================
export function updatePasswordUser(data) {
  return axiosWithAuth().put(`${API_URL}/user/update-password`, data);
}

export function getAllStoresForUser(filters = {}) {
  return axiosWithAuth().get(`${API_URL}/stores`, { params: filters });
}

export function submitRating(storeId, rating) {
  return axiosWithAuth().post(`${API_URL}/stores/${storeId}/ratings`, { rating });
}

export function updateRating(storeId, rating) {
  return axiosWithAuth().put(`${API_URL}/stores/${storeId}/ratings`, { rating });
}

// ================== STORE OWNER SERVICES ==================
export function updatePasswordOwner(data) {
  return axiosWithAuth().put(`${API_URL}/owner/update-password`, data);
}

export function getOwnerDashboard() {
  return axiosWithAuth().get(`${API_URL}/owner/dashboard`);
}

export function getStoreRatings(storeId) {
  return axiosWithAuth().get(`${API_URL}/owner/stores/${storeId}/ratings`);
}
