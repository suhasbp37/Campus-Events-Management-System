import api from "./api.js";

export const registerForEvent = (eventId) =>
  api.post("/api/registrations", { eventId });

export const fetchMyRegistrations = () => api.get("/api/registrations/my");
