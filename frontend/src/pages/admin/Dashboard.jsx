import { useEffect, useState } from "react";
import { Card, CardContent, Typography } from "@mui/material";
import { fetchStats } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";
import AlertBanner from "../../components/AlertBanner.jsx";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadStats = async () => {
      try {
        const { data } = await fetchStats();
        setStats(data.stats);
      } catch (err) {
        setError("Failed to load stats");
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6">
      <Typography variant="h4">Admin Dashboard</Typography>
      <AlertBanner severity="error" message={error} />
      {stats && (
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { label: "Total Events", value: stats.totalEvents },
            { label: "Total Registrations", value: stats.totalRegistrations },
            { label: "Upcoming Events", value: stats.upcomingEvents }
          ].map((item) => (
            <Card key={item.label} className="bg-white/80">
              <CardContent>
                <Typography variant="subtitle2" className="text-slate-500">
                  {item.label}
                </Typography>
                <Typography variant="h5">{item.value}</Typography>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
