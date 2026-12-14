import axios from "axios";

// Ek hi jagah backend ka URL. Deploy ke baad sirf .env badalni hogi.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Har request bhejne se pehle: agar token saved hai to header mein laga do
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
