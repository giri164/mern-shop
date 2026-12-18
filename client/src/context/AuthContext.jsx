import { createContext, useContext, useEffect, useState } from "react";
import api, { preview } from "../api/axios";
const Auth = createContext(null);
export const useAuth = () => useContext(Auth);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("shopnest_user")) || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const token = localStorage.getItem("shopnest_token");
    if (!token || preview) return;

    let active = true;
    api.defaults.headers.common.Authorization = "Bearer " + token;
    api
      .get("/api/auth/me")
      .then(({ data }) => {
        if (!active) return;
        const nextUser = { ...data, token };
        setUser(nextUser);
        localStorage.setItem("shopnest_user", JSON.stringify(nextUser));
      })
      .catch((error) => {
        if (!active) return;
        if (error.response?.status === 401) {
          delete api.defaults.headers.common.Authorization;
          localStorage.removeItem("shopnest_token");
          localStorage.removeItem("shopnest_user");
          setUser(null);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function signIn(path, fields) {
    const { data } = await api.post("/api/auth/" + path, fields);
    if (!preview && !data.token) throw new Error("Missing session token");
    if (data.token) {
      api.defaults.headers.common.Authorization = "Bearer " + data.token;
      localStorage.setItem("shopnest_token", data.token);
    }
    setUser(data);
    localStorage.setItem("shopnest_user", JSON.stringify(data));
  }
  function logout() {
    delete api.defaults.headers.common.Authorization;
    localStorage.removeItem("shopnest_token");
    localStorage.removeItem("shopnest_user");
    setUser(null);
  }
  function updateUser(nextUser) {
    setUser(nextUser);
    localStorage.setItem("shopnest_user", JSON.stringify(nextUser));
  }
  const login = (email, password) => signIn("login", { email, password });
  const register = async (name, email, password) => {
    const { data } = await api.post("/api/auth/register", {
      name,
      email,
      password,
    });
    return data;
  };
  const forgotPassword = async (email) => {
    const { data } = await api.post("/api/auth/forgot-password", { email });
    return data;
  };
  const resendOtp = async (email, purpose = "reset") => {
    if (purpose !== "reset") throw new Error("Unsupported verification purpose");
    const { data } = await api.post("/api/auth/resend-otp", { email, purpose });
    return data;
  };
  const resetPassword = async (email, code, password) => {
    const { data } = await api.post("/api/auth/reset-password", { email, code, password });
    if (!preview && !data.token) throw new Error("Missing session token");
    if (data.token) {
      api.defaults.headers.common.Authorization = "Bearer " + data.token;
      localStorage.setItem("shopnest_token", data.token);
    }
    setUser(data);
    localStorage.setItem("shopnest_user", JSON.stringify(data));
    return data;
  };
  return (
    <Auth.Provider value={{ user, login, register, logout, updateUser, forgotPassword, resetPassword, resendOtp }}>
      {children}
    </Auth.Provider>
  );
}
