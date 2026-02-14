import axios from 'axios';

// In dev, use proxy (relative URL). In prod, use VITE_API_URL or localhost for testing
const API_BASE = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '' : 'http://localhost:8000');

const api = axios.create({
  baseURL: API_BASE,
  // Don't set Content-Type for FormData - browser sets it with boundary automatically
});

export const analyzeXray = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const { data } = await api.post('/api/analyze', formData);
  return data;
};

