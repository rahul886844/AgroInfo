import axios from 'axios';
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

export const register = (payload) => API.post('/auth/register', payload).then(r => r.data);
export const login = (payload) => API.post('/auth/login', payload).then(r => r.data);


