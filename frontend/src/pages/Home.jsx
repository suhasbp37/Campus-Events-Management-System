import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth.js";

const Home = () => {
  const { user } = useAuth();

  return (
    <Box className="space-y-10">
      <section className="bg-white/70 rounded-3xl p-10 shadow-sm">
        <Typography variant="h3" className="mb-4">
          CampusEvents
        </Typography>
        <Typography variant="h6" className="text-slate-600 max-w-2xl">
          Discover, join, and manage campus events with a clean and modern experience.
        </Typography>
        <Box className="mt-6 flex flex-wrap gap-3">
          <Button variant="contained" component={Link} to="/events">
            Explore Events
          </Button>
          {!user && (
            <>
              <Button variant="outlined" component={Link} to="/register">
                Create an Account
              </Button>
              <Button variant="outlined" color="secondary" component={Link} to="/admin-login">
                Admin Login
              </Button>
            </>
          )}
          {user?.role === "admin" && (
            <Button variant="contained" color="secondary" component={Link} to="/admin">
              Admin Panel
            </Button>
          )}
        </Box>
      </section>

      {user?.role === "admin" && (
        <section className="bg-white/70 rounded-3xl p-6 shadow-sm">
          <Typography variant="h5" className="mb-2">
            Admin Control Center
          </Typography>
          <Typography variant="body2" className="text-slate-600">
            Add, edit, or delete events and review registrations from the admin panel.
          </Typography>
          <Box className="mt-4">
            <Button variant="contained" color="secondary" component={Link} to="/admin">
              Manage Events
            </Button>
          </Box>
        </section>
      )}

      <section className="grid md:grid-cols-3 gap-4">
        {[
          {
            title: "Browse Events",
            text: "View upcoming events with clear details and timelines."
          },
          {
            title: "Easy Registration",
            text: "Securely register with duplicate protection and capacity checks."
          },
          {
            title: "Admin Control",
            text: "Create and manage events with instant stats."
          }
        ].map((feature) => (
          <Card key={feature.title} className="bg-white/80">
            <CardContent>
              <Typography variant="h6" gutterBottom>
                {feature.title}
              </Typography>
              <Typography variant="body2" className="text-slate-600">
                {feature.text}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </section>
    </Box>
  );
};

export default Home;
