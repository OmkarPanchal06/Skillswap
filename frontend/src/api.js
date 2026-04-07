import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: { "Content-Type": "application/json" },
});

/* ── Users ─────────────────────────────────────────────────────── */
export const getUsers     = ()       => API.get("/users");
export const getUserById  = (id)     => API.get(`/users/${id}`);
export const registerUser = (data)   => API.post("/register", data);
export const updateUser   = (id, data) => API.put(`/users/${id}`, data);
export const deleteUser   = (id)     => API.delete(`/users/${id}`);

/* ── Matches ────────────────────────────────────────────────────── */
export const getMatches   = (id)     => API.get(`/matches/${id}`);

/* ── Health ─────────────────────────────────────────────────────── */
export const healthCheck  = ()       => API.get("/health");

export default API;
