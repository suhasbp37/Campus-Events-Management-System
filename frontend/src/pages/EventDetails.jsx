import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Box, Button, Chip, Typography } from "@mui/material";
import { fetchEventById } from "../services/eventService.js";
import { registerForEvent } from "../services/registrationService.js";
import Loader from "../components/Loader.jsx";
import AlertBanner from "../components/AlertBanner.jsx";
import useAuth from "../hooks/useAuth.js";
import { formatDate } from "../utils/formatDate.js";
import { resolveImageUrl } from "../utils/imageUrl.js";

const EventDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const { data } = await fetchEventById(id);
        setEvent(data.event);
      } catch (err) {
        setError("Unable to load event details");
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  const handleRegister = async () => {
    setError("");
    setMessage("");
    try {
      await registerForEvent(id);
      setMessage("Registration successful");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  if (loading) return <Loader />;
  if (!event) return <AlertBanner severity="error" message={error} />;

  return (
    <Box className="space-y-4">
      {event.bannerImage && (
        <img
          src={resolveImageUrl(event.bannerImage)}
          alt={event.title}
          className="w-full max-h-96 object-cover rounded-2xl"
        />
      )}
      <Typography variant="h4">{event.title}</Typography>
      <Typography variant="body1" className="text-slate-700">
        {event.description}
      </Typography>
      <div className="flex flex-wrap gap-2">
        <Chip label={event.category} color="primary" />
        <Chip label={event.organizer} />
      </div>
      <Typography variant="subtitle1">
        {formatDate(event.date)} • {event.time}
      </Typography>
      <Typography variant="subtitle2">{event.location}</Typography>
      <Typography variant="body2">
        Capacity: {event.capacity}
      </Typography>

      <AlertBanner severity="success" message={message} />
      <AlertBanner severity="error" message={error} />

      {user ? (
        <Button variant="contained" onClick={handleRegister}>
          Register for Event
        </Button>
      ) : (
        <Typography variant="body2">
          Login to register for this event.
        </Typography>
      )}
    </Box>
  );
};

export default EventDetails;
