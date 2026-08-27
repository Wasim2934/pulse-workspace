import axios from "axios";

export const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10_000,
});

api.interceptors.request.use((config) => {
  const saved = JSON.parse(localStorage.getItem("pulseboard-auth") || "null");
  if (saved?.token) config.headers.Authorization = `Bearer ${saved.token}`;
  return config;
});
