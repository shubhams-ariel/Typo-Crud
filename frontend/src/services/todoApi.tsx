// services/todoApi.ts
import axios from "axios";

const todoAPI = axios.create({
  baseURL: "http://localhost:5000/todos",
});

todoAPI.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken"); // ✅ make sure you use accessToken
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default todoAPI;
