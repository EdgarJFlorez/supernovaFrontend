import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
});

// No adjuntar Authorization en endpoints de auth
const isAuthEndpoint = (url = "") =>
  url?.includes("/auth/login") ||
  url?.includes("/auth/register") ||
  url?.includes("/auth/refresh");

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (!isAuthEndpoint(cfg.url) && token && token !== "undefined" && token !== "null" && token.trim() !== "") {
    cfg.headers.Authorization = `Bearer ${token}`;
  }
  return cfg;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const st = err?.response?.status;
    if (st === 401 || st === 403) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") window.location.replace("/login");
    }
    return Promise.reject(err);
  }
);

export { api };
export default api;
