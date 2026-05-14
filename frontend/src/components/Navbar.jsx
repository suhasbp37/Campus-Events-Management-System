import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const linkClasses = ({ isActive }) =>
  isActive ? "text-white font-semibold" : "text-white/90";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <AppBar position="sticky" color="primary">
      <Toolbar className="flex justify-between">
        <Typography variant="h6" className="font-semibold">
          CampusEvents
        </Typography>
        <Box className="flex gap-4 items-center">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/events" className={linkClasses}>
            Events
          </NavLink>
          {user && (
            <NavLink to="/my-registrations" className={linkClasses}>
              My Registrations
            </NavLink>
          )}
          {user?.role === "admin" && (
            <NavLink to="/admin" className={linkClasses}>
              Admin
            </NavLink>
          )}
          {!user ? (
            <>
              <NavLink to="/login" className={linkClasses}>
                Login
              </NavLink>
              <NavLink to="/admin-login" className={linkClasses}>
                Admin Login
              </NavLink>
              <NavLink to="/register" className={linkClasses}>
                Register
              </NavLink>
            </>
          ) : (
            <Button color="secondary" variant="contained" onClick={handleLogout}>
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
