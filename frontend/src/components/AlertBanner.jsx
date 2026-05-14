import { Alert } from "@mui/material";

const AlertBanner = ({ severity = "info", message }) => {
  if (!message) return null;
  return <Alert severity={severity} className="mb-4">{message}</Alert>;
};

export default AlertBanner;
