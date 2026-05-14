import { body } from "express-validator";

export const registrationValidator = [
  body("eventId").isMongoId().withMessage("Valid eventId required")
];
