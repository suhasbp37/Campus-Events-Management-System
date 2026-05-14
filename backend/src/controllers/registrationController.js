import Event from "../models/Event.js";
import Registration from "../models/Registration.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createRegistration = asyncHandler(async (req, res) => {
  const { eventId } = req.body;

  const event = await Event.findById(eventId);
  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  const existing = await Registration.findOne({
    user: req.user._id,
    event: eventId
  });

  if (existing) {
    res.status(400);
    throw new Error("Already registered for this event");
  }

  const currentCount = await Registration.countDocuments({
    event: eventId,
    status: "registered"
  });

  if (currentCount >= event.capacity) {
    res.status(400);
    throw new Error("Event is full");
  }

  const registration = await Registration.create({
    user: req.user._id,
    event: eventId
  });

  res.status(201).json({ registration });
});

export const getMyRegistrations = asyncHandler(async (req, res) => {
  const registrations = await Registration.find({ user: req.user._id })
    .populate("event")
    .sort({ createdAt: -1 });

  res.json({ registrations });
});
