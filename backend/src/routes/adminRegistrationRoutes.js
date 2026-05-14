import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import requireRole from "../middleware/requireRole.js";
import { getRegistrationsByEvent } from "../controllers/adminRegistrationController.js";

const router = express.Router();

router.use(authMiddleware, requireRole("admin"));
router.get("/", getRegistrationsByEvent);

export default router;
