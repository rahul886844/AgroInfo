import axios from 'axios';
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
});

console.log('API baseURL ->', API.defaults.baseURL);

// attach token if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const fetchTopics = () =>
  API.get('/topics')
     .then((r) => {
        console.log("Getting topics:", r.data);
        return r.data;
     })
     .catch(err => {
        console.error('fetchTopics error', err);
        throw err;
     });

export const fetchTopicBySlug = (slug) => API.get(`/topics/${slug}`).then(r => r.data);

export const createTopic = (payload) => {
  const formData = new FormData();
  formData.append('title', payload.title);
  formData.append('shortDescription', payload.shortDescription);
  formData.append('content', payload.content);
  (payload.images || []).forEach((file) => formData.append('images', file));
  return API.post('/topics', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(r => r.data);
};

export const updateTopic = (slug, payload) => {
  const formData = new FormData();
  if (payload.title !== undefined) formData.append('title', payload.title);
  if (payload.shortDescription !== undefined) formData.append('shortDescription', payload.shortDescription);
  if (payload.content !== undefined) formData.append('content', payload.content);
  (payload.images || []).forEach((file) => formData.append('images', file));
  return API.put(`/topics/${slug}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(r => r.data);
};

export const deleteTopic = (slug) => API.delete(`/topics/${slug}`).then(r => r.data);