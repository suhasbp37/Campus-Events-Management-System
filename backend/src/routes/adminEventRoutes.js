import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import requireRole from "../middleware/requireRole.js";
import validateRequest from "../validators/validateRequest.js";
import { eventValidator } from "../validators/eventValidators.js";
import { createEvent, updateEvent, deleteEvent } from "../controllers/adminEventController.js";
import upload from "../config/upload.js";

const router = express.Router();

router.use(authMiddleware, requireRole("admin"));

router.post("/", upload.single("bannerImage"), eventValidator, validateRequest, createEvent);
router.put("/:id", upload.single("bannerImage"), eventValidator, validateRequest, updateEvent);
router.delete("/:id", deleteEvent);

export default router;
