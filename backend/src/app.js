import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import cors from "cors";
import morgan from "morgan";
import corsOptions from "./config/cors.js";
import authRoutes from "./routes/authRoutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";
import adminEventRoutes from "./routes/adminEventRoutes.js";
import adminRegistrationRoutes from "./routes/adminRegistrationRoutes.js";
import adminStatsRoutes from "./routes/adminStatsRoutes.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(morgan("dev"));
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({ message: "CampusEvents API" });
});

app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/admin/events", adminEventRoutes);
app.use("/api/admin/registrations", adminRegistrationRoutes);
app.use("/api/admin/stats", adminStatsRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
