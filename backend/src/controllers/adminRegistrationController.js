import Registration from "../models/Registration.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getRegistrationsByEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.query;

  if (!eventId) {
    res.status(400);
    throw new Error("eventId query param required");
  }

  const registrations = await Registration.find({ event: eventId })
    .populate("user", "name email")
    .populate("event", "title date time");

  res.json({ registrations });
});
