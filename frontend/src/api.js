// =========================================================
// api.js
// Every network call to our backend goes through this file.
// The base URL comes from an environment variable, so when
// you deploy to your real domain, you change ONE line in
// ".env" (VITE_API_URL) -- never this file.
// =========================================================

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Small helper to avoid repeating fetch + error-handling logic everywhere
async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(errorBody.error || `Request failed: ${res.status}`);
  }

  return res.json();
}

// ---- Karigars ----
export const getKarigars = (profession) =>
  request(profession ? `/karigars?profession=${profession}` : "/karigars");

export const getKarigarById = (id) => request(`/karigars/${id}`);

// ---- Services / categories ----
export const getServices = () => request("/services");

// ---- Bookings ----
export const createBooking = (bookingData) =>
  request("/bookings", {
    method: "POST",
    body: JSON.stringify(bookingData),
  });

// ---- Chat messages ----
export const sendMessage = (karigarId, text) =>
  request("/messages", {
    method: "POST",
    body: JSON.stringify({ karigar_id: karigarId, sender: "customer", text }),
  });
