import { getIO } from "../config/socket.js";
import Booking from "../models/Booking.js";

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Public
export const createBooking = async (req, res) => {
  try {
    const { services, customerDetails, preferences } = req.body;

    // Validate required fields
    if (
      !services ||
      !Array.isArray(services) ||
      services.length === 0 ||
      !customerDetails ||
      !preferences
    ) {
      return res.status(400).json({
        message:
          "Services (at least one), customer details, and preferences are required",
      });
    }

    // Check for existing booking with same phone/email
    const existingBooking = await Booking.findOne({
      $or: [
        { "customerDetails.phone": customerDetails.phone },
        { "customerDetails.email": customerDetails.email },
      ],
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "A booking already exists with this phone number or email",
      });
    }

    // Create new booking
    const booking = await Booking.create({
      services,
      customerDetails,
      preferences,
      status: "pending",
    });

    if (booking) {
      //* Emit a WebSocket event
      getIO().emit("new_booking", booking);

      res.status(201).json({
        _id: booking._id,
        services: booking.services,
        status: booking.status,
        bookingDate: booking.bookingDate,
        message:
          "Booking request submitted successfully. Our team will contact you soon.",
      });
    } else {
      res.status(400).json({ message: "Invalid booking data" });
    }
  } catch (error) {
    // Only log errors in non-test environments
    if (process.env.NODE_ENV !== 'test') {
      console.error(`Error in booking creation: ${error.message}`);
    }

    // Handle validation errors
    if (error.name === "ValidationError") {
      const errors = Object.values(error.errors).map((err) => err.message);
      return res.status(400).json({
        message: "Validation error",
        errors,
      });
    }

    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .sort({ createdAt: -1 })
      .select("-__v");

    res.json(bookings);
  } catch (error) {
    if (process.env.NODE_ENV !== 'test') {
      console.error(`Error fetching bookings: ${error.message}`);
    }
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private/Admin
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id).select("-__v");

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    if (process.env.NODE_ENV !== 'test') {
      console.error(`Error fetching booking: ${error.message}`);
    }
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private/Admin
export const updateBookingStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;

    if (
      ![
        "pending",
        "confirmed",
        "in_progress",
        "completed",
        "cancelled",
      ].includes(status)
    ) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    booking.status = status;
    if (notes) {
      booking.notes = notes;
    }

    const updatedBooking = await booking.save();

    res.json({
      _id: updatedBooking._id,
      status: updatedBooking.status,
      notes: updatedBooking.notes,
      message: "Booking status updated successfully",
    });
  } catch (error) {
    if (process.env.NODE_ENV !== 'test') {
      console.error(`Error updating booking status: ${error.message}`);
    }
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private/Admin
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await Booking.findByIdAndDelete(req.params.id);

    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    if (process.env.NODE_ENV !== 'test') {
      console.error(`Error deleting booking: ${error.message}`);
    }
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
