import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import validateRequest from "../validators/validateRequest.js";
import { registrationValidator } from "../validators/registrationValidators.js";
import { createRegistration, getMyRegistrations } from "../controllers/registrationController.js";

const router = express.Router();

router.post("/", authMiddleware, registrationValidator, validateRequest, createRegistration);
router.get("/my", authMiddleware, getMyRegistrations);

export default router;
