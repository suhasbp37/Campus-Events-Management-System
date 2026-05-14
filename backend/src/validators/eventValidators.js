import { body } from "express-validator";

export const eventValidator = [
  body("title").trim().notEmpty().withMessage("Title required"),
  body("description").trim().notEmpty().withMessage("Description required"),
  body("date").notEmpty().withMessage("Date required"),
  body("time").trim().notEmpty().withMessage("Time required"),
  body("location").trim().notEmpty().withMessage("Location required"),
  body("capacity").isInt({ min: 1 }).withMessage("Capacity must be >= 1"),
  body("category").trim().notEmpty().withMessage("Category required"),
  body("organizer").trim().notEmpty().withMessage("Organizer required"),
  body("bannerImage").optional().isString()
];
