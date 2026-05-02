// src/services/api.js
// Central API service — all calls go through here

const BASE_URL = "http://localhost:5000/api";

async function request(method, path, body = null) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" },
    credentials: "include",          // send session cookies cross-origin
  };
  if (body) opts.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, opts);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw { status: res.status, ...data };
  return data;
}

// ── Auth ──────────────────────────────────────
export const authAPI = {
  register: (form) => request("POST", "/auth/register", form),
  login: (email, password) => request("POST", "/auth/login", { email, password }),
  logout: () => request("POST", "/auth/logout"),
  me: () => request("GET", "/auth/me"),
};

// ── Profile ───────────────────────────────────
export const profileAPI = {
  update: (data) => request("PUT", "/profile", data),
};

// ── Diagnosis ─────────────────────────────────
export const diagnosisAPI = {
  getSymptoms: () => request("GET", "/diagnosis/symptoms"),
  diagnose: (symptoms, additional_symptoms = "") =>
    request("POST", "/diagnosis", { symptoms, additional_symptoms }),
  history: () => request("GET", "/diagnosis/history"),
};

// ── Medicines ─────────────────────────────────
export const medicinesAPI = {
  search: (q) => request("GET", `/medicines/search?q=${encodeURIComponent(q)}`),
};

// ── Hospitals ─────────────────────────────────
export const hospitalsAPI = {
  all: () => request("GET", "/hospitals"),
  nearby: (lat, lon) => request("GET", `/hospitals?lat=${lat}&lon=${lon}`),
  search: (city, state) =>
    request("GET", `/hospitals?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}`),
};

// ── Chat ──────────────────────────────────────
export const chatAPI = {
  send: (message) => request("POST", "/chat", { message }),
  history: () => request("GET", "/chat/history"),
};
