import api from "./api.js";

export const fetchEvents = () => api.get("/api/events");
export const fetchEventById = (id) => api.get(`/api/events/${id}`);
