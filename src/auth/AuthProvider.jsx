import React, { createContext, useState, useEffect } from "react";
import api from "../api";
import { connectSocket, disconnectSocket } from "../socket";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem("pegaucho_user");
    return raw ? JSON.parse(raw) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("pegaucho_token"));
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (token && user) {
      const s = connectSocket({ role: user.role, userId: user.id, token });
      s.on("inventory:low", (payload) => pushNotification("Inventario bajo", payload));
      s.on("production:readyForInspection", (payload) => pushNotification("Lote listo para inspección", payload));
      s.on("quality:inspection", (payload) => pushNotification("Inspección realizada", payload));
      s.on("maintenance:newOrder", (payload) => pushNotification("Nueva orden de mantenimiento", payload));
      s.on("maintenance:completed", (payload) => pushNotification("Mantenimiento completado", payload));
      return () => {
        disconnectSocket();
      };
    }
  }, [token, user]);

  function pushNotification(title, payload) {
    setNotifications((n) => [{ id: Date.now(), title, payload }, ...n]);
  }

  const login = async (username, password) => {
    try {
      console.log("AuthProvider.login payload:", { username, password });
      const res = await api.post("/auth/login", { username, password });
      const { token, user } = res.data;
      localStorage.setItem("pegaucho_token", token);
      localStorage.setItem("pegaucho_user", JSON.stringify(user));
      setToken(token);
      setUser(user);
      return user;
    } catch (err) {
      console.error("AuthProvider.login error:", err.response?.data || err.message || err);
      throw err;
    }
  };

  const logout = () => {
    localStorage.removeItem("pegaucho_token");
    localStorage.removeItem("pegaucho_user");
    disconnectSocket();
    setUser(null);
    setToken(null);
    setNotifications([]);
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, notifications, setNotifications }}>
      {children}
    </AuthContext.Provider>
  );
}
