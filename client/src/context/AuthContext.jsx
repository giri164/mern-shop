import { createContext, useContext, useState } from "react";
import api, { preview } from "../api/axios";
const Auth = createContext(null);
export const useAuth = () => useContext(Auth);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  async function signIn(path, fields) {
    const { data } = await api.post("/api/auth/" + path, fields);
    if (!preview && !data.token) throw new Error("Missing session token");
    if (data.token)
      api.defaults.headers.common.Authorization = "Bearer " + data.token;
    setUser(data);
  }
  function logout() {
    delete api.defaults.headers.common.Authorization;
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
