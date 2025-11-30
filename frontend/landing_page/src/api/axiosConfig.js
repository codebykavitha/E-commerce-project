import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000", // ALWAYS point to backend
});

export default api;
