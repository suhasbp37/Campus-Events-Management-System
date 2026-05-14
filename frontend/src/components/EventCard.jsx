import { Card, CardActions, CardContent, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { formatDate } from "../utils/formatDate.js";
import { resolveImageUrl } from "../utils/imageUrl.js";

const EventCard = ({ event }) => (
  <Card className="h-full flex flex-col">
    {event.bannerImage && (
      <img
        src={resolveImageUrl(event.bannerImage)}
        alt={event.title}
        className="h-40 w-full object-cover"
      />
    )}
    <CardContent className="flex-1">
      <Typography variant="h6" gutterBottom>
        {event.title}
      </Typography>
      <Typography variant="body2" className="text-slate-600">
        {event.description}
      </Typography>
      <Typography variant="subtitle2" className="mt-3">
        {formatDate(event.date)} • {event.time}
      </Typography>
      <Typography variant="caption" className="text-slate-500">
        {event.location}
      </Typography>
    </CardContent>
    <CardActions>
      <Button component={Link} to={`/events/${event._id}`} variant="contained">
        View Details
      </Button>
    </CardActions>
  </Card>
);

export default EventCard;
