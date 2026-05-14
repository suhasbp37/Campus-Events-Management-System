import Event from "../models/Event.js";
import Registration from "../models/Registration.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getStats = asyncHandler(async (req, res) => {
  const [totalEvents, totalRegistrations, upcomingEvents] = await Promise.all([
    Event.countDocuments(),
    Registration.countDocuments(),
    Event.countDocuments({ date: { $gte: new Date() } })
  ]);

  res.json({
    stats: {
      totalEvents,
      totalRegistrations,
      upcomingEvents
    }
  });
});
