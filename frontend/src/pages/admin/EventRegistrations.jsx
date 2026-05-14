import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";
import { fetchRegistrationsByEvent } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";
import AlertBanner from "../../components/AlertBanner.jsx";

const EventRegistrations = () => {
  const { eventId } = useParams();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRegistrations = async () => {
      try {
        const { data } = await fetchRegistrationsByEvent(eventId);
        setRegistrations(data.registrations);
      } catch (err) {
        setError("Failed to load registrations");
      } finally {
        setLoading(false);
      }
    };

    if (eventId) loadRegistrations();
  }, [eventId]);

  if (loading) return <Loader />;

  return (
    <div className="space-y-4">
      <Typography variant="h4">Event Registrations</Typography>
      <AlertBanner severity="error" message={error} />
      <TableContainer component={Paper}>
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
    </div>
  );
};

export default EventRegistrations;
