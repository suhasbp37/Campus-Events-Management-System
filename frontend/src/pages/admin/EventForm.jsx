import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Paper, TextField, Typography } from "@mui/material";
import { fetchEventById } from "../../services/eventService.js";
import { createEvent, updateEvent } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";
import AlertBanner from "../../components/AlertBanner.jsx";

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

const EventForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(Boolean(id));
  const [error, setError] = useState("");

  useEffect(() => {
    const loadEvent = async () => {
      try {
        const { data } = await fetchEventById(id);
        const event = data.event;
        setForm({
          ...event,
          date: event.date ? event.date.slice(0, 10) : ""
        });
      } catch (err) {
        setError("Failed to load event");
      } finally {
        setLoading(false);
      }
    };

    if (id) loadEvent();
  }, [id]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (id) {
        await updateEvent(id, form);
      } else {
        await createEvent(form);
      }
      navigate("/admin/events");
    } catch (err) {
      setError(err.response?.data?.message || "Save failed");
    }
  };

  if (loading) return <Loader />;

  return (
    <Paper className="max-w-2xl p-6">
      <Typography variant="h5" className="mb-4">
        {id ? "Edit Event" : "Create Event"}
      </Typography>
      <AlertBanner severity="error" message={error} />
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
        <TextField
          name="bannerImage"
          label="Banner Image URL"
          value={form.bannerImage}
          onChange={handleChange}
        />
        <Button type="submit" variant="contained">
          Save Event
        </Button>
      </form>
    </Paper>
  );
};

export default EventForm;
