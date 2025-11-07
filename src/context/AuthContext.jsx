import { createContext, useContext, useMemo, useState } from "react";
import axios from "axios";
import { api } from "../api/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("user");
    try { return raw ? JSON.parse(raw) : null; } catch { return null; }
  });

  const isAuthenticated = !!token;

  const login = async ({ email, password }) => {
    const backend = (import.meta.env.VITE_BACKEND_URL || "http://localhost:8080").replace(/\/+$/,"");
    const proxy    = `${(import.meta.env.VITE_API_URL || "/api").replace(/\/+$/,"")}/auth/login`; // /api/auth/login
    const absNoApi = `${backend}/auth/login`;                                                      // http://localhost:8080/auth/login
    const absApi   = `${backend}/api/auth/login`;                                                  // http://localhost:8080/api/auth/login

    // Evita el interceptor para /auth/*
    const doLogin = (url) =>
      axios.post(url, { email, password }, { headers: { "Content-Type": "application/json" }, timeout: 15000 });

    // Orden de intentos: el que más te funciona primero para no ver 403 “fantasma”
    let resp;
    try {
      resp = await doLogin(absNoApi);
    } catch (e1) {
      try {
        resp = await doLogin(absApi);
      } catch (e2) {
        // último intento vía proxy
        const r = await doLogin(proxy).catch((e3) => {
          const st = e3?.response?.status || e2?.response?.status || e1?.response?.status;
          const msg =
            st === 401 ? "Credenciales inválidas (401)." :
            st === 403 ? "Acceso denegado (403)." :
            e3?.response?.data?.message || e2?.response?.data?.message || e1?.response?.data?.message ||
            e3.message || e2.message || e1.message || "Error de autenticación";
          throw new Error(msg);
        });
        resp = r;
      }
    }

    const data = resp?.data || {};
    let tk = data.token || data.jwt || data.accessToken || data.access_token || data.id_token || "";
    if (typeof tk === "string" && tk.startsWith("Bearer ")) tk = tk.slice(7).trim();
    if (!tk) throw new Error("No se recibió token del servidor.");

    localStorage.setItem("token", tk);
    if (data.user) localStorage.setItem("user", JSON.stringify(data.user));
    setToken(tk);
    setUser(data.user ?? null);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ token, user, isAuthenticated, login, logout }), [token, user, isAuthenticated]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
