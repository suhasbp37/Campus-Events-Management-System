import { Card, CardContent, Typography } from "@mui/material";
import useAuth from "../hooks/useAuth.js";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <Card className="max-w-md">
      <CardContent>
        <Typography variant="h5" className="mb-2">
          Profile
        </Typography>
        <Typography>Name: {user.name}</Typography>
        <Typography>Email: {user.email}</Typography>
        <Typography>Role: {user.role}</Typography>
      </CardContent>
    </Card>
  );
};

export default Profile;
