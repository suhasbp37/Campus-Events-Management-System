import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainLayout from "../layouts/MainLayout.jsx";
import AdminLayout from "../layouts/AdminLayout.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminRoute from "./AdminRoute.jsx";
import Home from "../pages/Home.jsx";
import Events from "../pages/Events.jsx";
import EventDetails from "../pages/EventDetails.jsx";
import Login from "../pages/Login.jsx";
import AdminLogin from "../pages/admin/AdminLogin.jsx";
import Register from "../pages/Register.jsx";
import MyRegistrations from "../pages/MyRegistrations.jsx";
import Profile from "../pages/Profile.jsx";
import AdminConsole from "../pages/admin/AdminConsole.jsx";

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="events" element={<Events />} />
        <Route path="events/:id" element={<EventDetails />} />
        <Route path="login" element={<Login />} />
        <Route path="admin-login" element={<AdminLogin />} />
        <Route path="register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="my-registrations" element={<MyRegistrations />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>

      <Route path="admin" element={<AdminRoute />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminConsole />} />
        </Route>
      </Route>
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
