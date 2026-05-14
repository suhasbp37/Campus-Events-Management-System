import { Outlet } from "react-router-dom";
import { Container } from "@mui/material";
import Navbar from "../components/Navbar.jsx";

const MainLayout = () => (
  <div className="min-h-screen">
    <Navbar />
    <Container className="py-8">
      <Outlet />
    </Container>
  </div>
);

export default MainLayout;
