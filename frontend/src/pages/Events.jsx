import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { fetchEvents } from "../services/eventService.js";
import EventCard from "../components/EventCard.jsx";
import Loader from "../components/Loader.jsx";
import AlertBanner from "../components/AlertBanner.jsx";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEvents = async () => {
      try {
        const { data } = await fetchEvents();
        setEvents(data.events);
      } catch (err) {
        setError("Failed to load events");
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  if (loading) return <Loader />;

  return (
    <Box>
      <Typography variant="h4" className="mb-6">
        Upcoming Events
      </Typography>
      <AlertBanner severity="error" message={error} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </Box>
  );
};

export default Events;
