// src/services/api.ts
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/auth",
  withCredentials: true, // ✅ allows sending cookies (for refresh token if stored in httpOnly cookie)
});

// ✅ Request interceptor – add accessToken to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Response interceptor – auto refresh accessToken on 401
API.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Call backend refresh endpoint
        const refreshRes = await API.post("/refresh", {}, { withCredentials: true });

        // Save new access token
        localStorage.setItem("accessToken", refreshRes.data.accessToken);

        // Retry original request with new token
        originalRequest.headers["Authorization"] = `Bearer ${refreshRes.data.accessToken}`;
        return API(originalRequest);
      } catch (refreshError) {
        // If refresh fails, logout user
        localStorage.clear();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(err);
  }
);

export default API;
