import Event from "../models/Event.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createEvent = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (req.file) {
    payload.bannerImage = `/uploads/${req.file.filename}`;
  }

  const event = await Event.create(payload);
  res.status(201).json({ event });
});

export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  const updates = { ...req.body };
  if (req.file) {
    updates.bannerImage = `/uploads/${req.file.filename}`;
  }

  Object.assign(event, updates);
  await event.save();

  res.json({ event });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id);

  if (!event) {
    res.status(404);
    throw new Error("Event not found");
  }

  res.json({ message: "Event removed" });
});
