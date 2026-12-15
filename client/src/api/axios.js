import axios from "axios";
import demo from "./demo";
export const preview = import.meta.env.MODE === "demo";
const url = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(
  /(\/api)?\/?$/,
  "",
);
const api = axios.create({
  baseURL: url,
  timeout: 10000,
  ...(preview ? { adapter: demo } : {}),
});
export default api;
