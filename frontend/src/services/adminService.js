import api from "./api.js";

export const createEvent = (payload) =>
  api.post("/api/admin/events", payload, {
    headers: { "Content-Type": "multipart/form-data" }
  });
export const updateEvent = (id, payload) =>
  api.put(`/api/admin/events/${id}`, payload, {
    headers: { "Content-Type": "multipart/form-data" }
  });
export const deleteEvent = (id) => api.delete(`/api/admin/events/${id}`);
export const fetchStats = () => api.get("/api/admin/stats");
export const fetchRegistrationsByEvent = (eventId) =>
  api.get(`/api/admin/registrations?eventId=${eventId}`);
