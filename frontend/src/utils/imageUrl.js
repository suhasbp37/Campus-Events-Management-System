const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const resolveImageUrl = (value) => {
  if (!value) return "";
  if (value.startsWith("http://") || value.startsWith("https://")) {
    return value;
  }
  if (value.startsWith("/")) {
    return `${API_URL}${value}`;
  }
  return `${API_URL}/${value}`;
};
