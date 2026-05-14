import { useState } from "react";
import { Button, Paper, TextField, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";
import AlertBanner from "../components/AlertBanner.jsx";

const Login = () => {
  const { login } = useAuth();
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
      await login(form);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <Paper className="max-w-md mx-auto p-6">
      <Typography variant="h5" className="mb-4">
        Login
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
          Login
        </Button>
      </form>
    </Paper>
  );
};

export default Login;
