// src/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000",  // your backend server URL
  withCredentials: true,             // to handle cookies (if needed)
});

export default api;
