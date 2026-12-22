import express from "express";

import {
  createBooking,
  deleteBooking,
  getBookingById,
  getBookings,
  updateBookingStatus,
} from "../controllers/bookingController.js";

const router = express.Router();

// Route for creating a new booking
router.post("/", createBooking);

// Route to get all bookings (admin access)
router.get("/", getBookings);

// Route to get booking by ID (admin access)
router.get("/:id", getBookingById);

// Route to update booking status (admin access)
router.put("/:id", updateBookingStatus);

// Route to delete booking (admin access)
router.delete("/:id", deleteBooking);

export default router;
