import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../src/config/db.js";
import User from "../src/models/User.js";
import Event from "../src/models/Event.js";
import Registration from "../src/models/Registration.js";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    await Registration.deleteMany();
    await Event.deleteMany();
    await User.deleteMany();

    const admin = await User.create({
      name: "Admin User",
      email: "admin@campus.com",
      password: "Admin123!",
      role: "admin"
    });

    const events = await Event.insertMany([
      {
        title: "Tech Talk: Modern Web Apps",
        description: "Learn how modern web apps are built with the MERN stack.",
        date: new Date(new Date().setDate(new Date().getDate() + 7)),
        time: "10:00 AM",
        location: "Auditorium A",
        capacity: 120,
        category: "Tech",
        organizer: "CSE Department",
        bannerImage: ""
      },
      {
        title: "Startup Pitch Night",
        description: "Pitch your idea and get feedback from mentors.",
        date: new Date(new Date().setDate(new Date().getDate() + 14)),
        time: "04:00 PM",
        location: "Innovation Hub",
        capacity: 80,
        category: "Entrepreneurship",
        organizer: "E-Cell",
        bannerImage: ""
      }
    ]);

    console.log("Seed complete");
    console.log(`Admin created: ${admin.email}`);
    console.log(`Events created: ${events.length}`);
    await mongoose.connection.close();
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exit(1);
  }
};

seed();
