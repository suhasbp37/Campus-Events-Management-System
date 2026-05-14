import { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import { fetchMyRegistrations } from "../services/registrationService.js";
import Loader from "../components/Loader.jsx";
import AlertBanner from "../components/AlertBanner.jsx";
import { formatDate } from "../utils/formatDate.js";

const MyRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRegistrations = async () => {
      try {
        const { data } = await fetchMyRegistrations();
        setRegistrations(data.registrations);
      } catch (err) {
        setError("Failed to load registrations");
      } finally {
        setLoading(false);
      }
    };

    loadRegistrations();
  }, []);

  if (loading) return <Loader />;

  return (
    <Box>
      <Typography variant="h4" className="mb-6">
        My Registrations
      </Typography>
      <AlertBanner severity="error" message={error} />
      <div className="grid gap-4 md:grid-cols-2">
        {registrations.map((registration) => (
          <Card key={registration._id} className="bg-white/80">
            <CardContent>
              <Typography variant="h6">
                {registration.event?.title}
              </Typography>
              <Typography variant="body2" className="text-slate-600">
                {registration.event?.location}
              </Typography>
              <Typography variant="caption">
                {formatDate(registration.event?.date)} • {registration.event?.time}
              </Typography>
              <Typography variant="body2" className="mt-2">
                Status: {registration.status}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </div>
    </Box>
  );
};

export default MyRegistrations;
