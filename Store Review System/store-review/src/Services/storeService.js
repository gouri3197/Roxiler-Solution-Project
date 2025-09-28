    import axios from 'axios';
import { getToken } from './UserService';

const API_URL = "http://localhost:5000/api";

// Helper to add Authorization header
const axiosWithAuth = () => {
  const token = getToken();
  return axios.create({
    baseURL: API_URL,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
};

// ================== ADMIN STORE SERVICES ==================
export const createStore = (storeData) => {
  return axiosWithAuth().post(`/admin/stores`, storeData);
};

export const getAllStoresAdmin = (filters = {}) => {
  return axiosWithAuth().get(`/admin/stores`, { params: filters });
};

// ================== NORMAL USER STORE SERVICES ==================
export const getAllStores = (filters = {}) => {
  return axiosWithAuth().get(`/stores`, { params: filters });
};

export const getStoreById = (storeId) => {
  return axiosWithAuth().get(`/stores/${storeId}`);
};

export const submitRating = (storeId, rating) => {
  return axiosWithAuth().post(`/stores/${storeId}/ratings`, { rating });
};

export const updateRating = (storeId, rating) => {
  return axiosWithAuth().put(`/stores/${storeId}/ratings`, { rating });
};

// ================== STORE OWNER SERVICES ==================
export const getOwnerDashboard = () => {
  return axiosWithAuth().get(`/owner/dashboard`);
};

export const getStoreRatings = (storeId) => {
  return axiosWithAuth().get(`/owner/stores/${storeId}/ratings`);
};
