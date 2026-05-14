import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import Loader from "../components/Loader.jsx";
import { ROLES } from "../utils/constants.js";

const AdminRoute = () => {
  const { user, loading } = useAuth();

  if (loading) return <Loader />;
  if (!user || user.role !== ROLES.ADMIN) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default AdminRoute;
