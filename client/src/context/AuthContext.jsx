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
  const login = (email, password) => signIn("login", { email, password });
  const register = async (name, email, password) => {
    const { data } = await api.post("/api/auth/register", {
      name,
      email,
      password,
    });
    return data;
  };
  return (
    <Auth.Provider value={{ user, login, register, logout }}>
      {children}
    </Auth.Provider>
  );
}
