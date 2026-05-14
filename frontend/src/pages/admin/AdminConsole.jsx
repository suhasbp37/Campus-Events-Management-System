import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography
} from "@mui/material";
import AlertBanner from "../../components/AlertBanner.jsx";
import Loader from "../../components/Loader.jsx";
import { fetchEvents, fetchEventById } from "../../services/eventService.js";
import {
  createEvent,
  deleteEvent,
  fetchRegistrationsByEvent,
  updateEvent
} from "../../services/adminService.js";
import { formatDate } from "../../utils/formatDate.js";

const initialForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  location: "",
  capacity: 1,
  category: "",
  organizer: "",
  bannerImage: ""
};

const AdminConsole = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [bannerFile, setBannerFile] = useState(null);
  const [editingId, setEditingId] = useState("");
  const [selectedEventId, setSelectedEventId] = useState("");
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const selectedEvent = useMemo(
    () => events.find((event) => event._id === selectedEventId),
    [events, selectedEventId]
  );

  const loadEvents = async () => {
    try {
      const { data } = await fetchEvents();
      setEvents(data.events);
      if (!selectedEventId && data.events.length) {
        setSelectedEventId(data.events[0]._id);
      }
    } catch (err) {
      setError("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const loadRegistrations = async (eventId) => {
    try {
      const { data } = await fetchRegistrationsByEvent(eventId);
      setRegistrations(data.registrations);
    } catch (err) {
      setError("Failed to load registrations");
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      loadRegistrations(selectedEventId);
    }
  }, [selectedEventId]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleFileChange = (event) => {
    setBannerFile(event.target.files?.[0] || null);
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId("");
    setBannerFile(null);
  };

  const handleEdit = async (eventId) => {
    setError("");
    try {
      const { data } = await fetchEventById(eventId);
      const event = data.event;
      setForm({
        ...event,
        date: event.date ? event.date.slice(0, 10) : ""
      });
      setEditingId(eventId);
      setBannerFile(null);
    } catch (err) {
      setError("Failed to load event details");
    }
  };

  const handleDelete = async (eventId) => {
    setError("");
    setSuccess("");
    try {
      await deleteEvent(eventId);
      setEvents((prev) => prev.filter((event) => event._id !== eventId));
      if (selectedEventId === eventId) {
        setSelectedEventId("");
        setRegistrations([]);
      }
      setSuccess("Event deleted");
    } catch (err) {
      setError("Delete failed");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });
    if (bannerFile) {
      formData.set("bannerImage", bannerFile);
    }

    try {
      if (editingId) {
        const { data } = await updateEvent(editingId, formData);
        setEvents((prev) =>
          prev.map((item) => (item._id === editingId ? data.event : item))
        );
        setSuccess("Event updated");
      } else {
        const { data } = await createEvent(formData);
        setEvents((prev) => [data.event, ...prev]);
        setSuccess("Event created");
      }
      resetForm();
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <Box className="space-y-8">
      <Typography variant="h4">Admin Panel</Typography>
      <AlertBanner severity="success" message={success} />
      <AlertBanner severity="error" message={error} />

      <Paper className="p-6">
        <Typography variant="h6" className="mb-4">
          {editingId ? "Update Event" : "Create Event"}
        </Typography>
        <form className="grid gap-4" onSubmit={handleSubmit}>
          <TextField name="title" label="Title" value={form.title} onChange={handleChange} required />
          <TextField
            name="description"
            label="Description"
            value={form.description}
            onChange={handleChange}
            multiline
            rows={3}
            required
          />
          <div className="grid md:grid-cols-2 gap-4">
            <TextField name="date" type="date" value={form.date} onChange={handleChange} required />
            <TextField name="time" label="Time" value={form.time} onChange={handleChange} required />
          </div>
          <TextField name="location" label="Location" value={form.location} onChange={handleChange} required />
          <div className="grid md:grid-cols-2 gap-4">
            <TextField
              name="capacity"
              label="Capacity"
              type="number"
              value={form.capacity}
              onChange={handleChange}
              required
            />
            <TextField name="category" label="Category" value={form.category} onChange={handleChange} required />
          </div>
          <TextField name="organizer" label="Organizer" value={form.organizer} onChange={handleChange} required />
          <div className="flex flex-col gap-2">
            <Typography variant="body2">Event Image</Typography>
            <Button component="label" variant="outlined">
              {bannerFile ? "Change Image" : "Upload Image"}
              <input type="file" accept="image/*" hidden onChange={handleFileChange} />
            </Button>
            {bannerFile && (
              <Typography variant="caption" className="text-slate-600">
                Selected: {bannerFile.name}
              </Typography>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="contained">
              {editingId ? "Update Event" : "Create Event"}
            </Button>
            {editingId && (
              <Button variant="outlined" onClick={resetForm}>
                Cancel Edit
              </Button>
            )}
          </div>
        </form>
      </Paper>

      <Paper className="p-6">
        <Typography variant="h6" className="mb-4">
          Events
        </Typography>
        <TableContainer>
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
                <TableRow key={event._id} selected={event._id === selectedEventId}>
                  <TableCell>{event.title}</TableCell>
                  <TableCell>{formatDate(event.date)}</TableCell>
                  <TableCell>{event.location}</TableCell>
                  <TableCell align="right" className="space-x-2">
                    <Button size="small" onClick={() => handleEdit(event._id)}>
                      Edit
                    </Button>
                    <Button size="small" color="secondary" onClick={() => handleDelete(event._id)}>
                      Delete
                    </Button>
                    <Button size="small" onClick={() => setSelectedEventId(event._id)}>
                      View Registrations
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      <Paper className="p-6">
        <Typography variant="h6" className="mb-4">
          Registrations {selectedEvent ? `for ${selectedEvent.title}` : ""}
        </Typography>
        {!selectedEventId ? (
          <Typography variant="body2">Select an event to view registrations.</Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Student</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {registrations.map((registration) => (
                  <TableRow key={registration._id}>
                    <TableCell>{registration.user?.name}</TableCell>
                    <TableCell>{registration.user?.email}</TableCell>
                    <TableCell>{registration.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
};

export default AdminConsole;
