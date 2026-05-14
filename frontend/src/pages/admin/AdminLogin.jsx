import { useState } from "react";
import { Button, Paper, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import AlertBanner from "../../components/AlertBanner.jsx";
import useAuth from "../../hooks/useAuth.js";

const AdminLogin = () => {
  const { login, logout } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    try {
      const user = await login(form);
      if (user?.role !== "admin") {
        await logout();
        setError("Admin access only. Use an admin account.");
        return;
      }
      navigate("/admin");
    } catch (err) {
      setError(err.response?.data?.message || "Admin login failed");
    }
  };

  return (
    <Paper className="max-w-md mx-auto p-6">
      <Typography variant="h5" className="mb-4">
        Admin Login
      </Typography>
      <Typography variant="body2" className="text-slate-600 mb-4">
        Use an admin account to manage events and view registrations.
      </Typography>
      <AlertBanner severity="error" message={error} />
      <form className="space-y-4" onSubmit={handleSubmit}>
        <TextField
          label="Email"
          name="email"
          type="email"
          fullWidth
          required
          value={form.email}
          onChange={handleChange}
        />
        <TextField
          label="Password"
          name="password"
          type="password"
          fullWidth
          required
          value={form.password}
          onChange={handleChange}
        />
        <Button type="submit" variant="contained" fullWidth>
          Login as Admin
        </Button>
      </form>
      <div className="mt-4 text-center">
        <Typography variant="body2" className="text-slate-600">
          Need an account?{" "}
          <Button component={Link} to="/register" size="small">
            Register
          </Button>
        </Typography>
      </div>
    </Paper>
  );
};

export default AdminLogin;
