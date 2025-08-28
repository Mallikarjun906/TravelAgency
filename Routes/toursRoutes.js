import express from "express";
import { verifyToken } from "../middlewares/verifytoken.js";
import {
  createBooking,
  getUserBookings,
} from "../Controllers/tourController.js";

const router = express.Router();

// router.get("/protected", protectedRoute); // test route
router.post("/create", createBooking); // booking route
router.get("/my-bookings", verifyToken, getUserBookings);
export default router;
