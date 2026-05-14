import { useEffect, useState } from "react";
import {
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { Link } from "react-router-dom";
import { fetchEvents } from "../../services/eventService.js";
import { deleteEvent } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";
import AlertBanner from "../../components/AlertBanner.jsx";
import { formatDate } from "../../utils/formatDate.js";

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  useEffect(() => {
    loadEvents();
  }, []);

  const handleDelete = async (id) => {
    setError("");
    try {
      await deleteEvent(id);
      setEvents((prev) => prev.filter((event) => event._id !== id));
    } catch (err) {
      setError("Delete failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Typography variant="h4">Manage Events</Typography>
        <Button variant="contained" component={Link} to="/admin/events/new">
          Create Event
        </Button>
      </div>
      <AlertBanner severity="error" message={error} />
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Location</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {events.map((event) => (
              <TableRow key={event._id}>
                <TableCell>{event.title}</TableCell>
                <TableCell>{formatDate(event.date)}</TableCell>
                <TableCell>{event.location}</TableCell>
                <TableCell align="right" className="space-x-2">
                  <Button size="small" component={Link} to={`/admin/events/${event._id}`}>
                    Edit
                  </Button>
                  <Button
                    size="small"
                    color="secondary"
                    onClick={() => handleDelete(event._id)}
                  >
                    Delete
                  </Button>
                  <Button
                    size="small"
                    component={Link}
                    to={`/admin/registrations/${event._id}`}
                  >
                    Registrations
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ManageEvents;
