import Axios, { InternalAxiosRequestConfig } from "axios";
import { API_URL } from "./config";

const axios = Axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  paramsSerializer: (params) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params || {})) {
      if (value === undefined || value === null || value === "") continue;
      search.set(key, String(value));
    }
    return search.toString();
  },
});

axios.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const method = (config.method || "get").toLowerCase();
  if (method === "get" || method === "head") {
    config.headers.delete("Content-Type");
  }
  return config;
});

export default axios;
