import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import requireRole from "../middleware/requireRole.js";
import { getStats } from "../controllers/adminStatsController.js";

const router = express.Router();

router.use(authMiddleware, requireRole("admin"));
router.get("/", getStats);

export default router;
