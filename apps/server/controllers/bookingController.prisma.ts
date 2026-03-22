import { type Request, type Response } from "express";
import { getIO } from "../config/socket.js";
import { prisma } from "../lib/prisma.js";

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Public
export const createBooking = async (req: Request, res: Response) => {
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

    //* Check for existing booking with same phone/email
    const existingBooking = await prisma.booking.findFirst({
      where: {
        OR: [
          { customerDetails: { path: ["phone"], equals: customerDetails.phone } },
          { customerDetails: { path: ["email"], equals: customerDetails.email } },
        ],
      },
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "A booking already exists with this phone number or email",
      });
    }

    //* Create new booking
    const booking = await prisma.booking.create({
      data: {
        services,
        customerDetails,
        preferences,
        status: "pending",
      },
    });

    if (booking) {
      //* Emit a WebSocket event
      getIO().emit("new_booking", booking);

      res.status(201).json({
        _id: booking.id,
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
    console.error(`Error in booking creation: ${error.message}`);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Get all bookings
// @route   GET /api/bookings
// @access  Private/Admin
export const getBookings = async (req: Request, res: Response) => {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    });

    res.json(bookings);
  } catch (error) {
    console.error(`Error fetching bookings: ${error.message}`);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private/Admin
export const getBookingById = async (req: Request, res: Response) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    res.json(booking);
  } catch (error) {
    console.error(`Error fetching booking: ${error.message}`);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private/Admin
export const updateBookingStatus = async (req: Request, res: Response) => {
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

    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    const updatedBooking = await prisma.booking.update({
      where: { id: req.params.id },
      data: {
        status,
        ...(notes && { notes }),
      },
    });

    res.json({
      _id: updatedBooking.id,
      status: updatedBooking.status,
      notes: updatedBooking.notes,
      message: "Booking status updated successfully",
    });
  } catch (error) {
    console.error(`Error updating booking status: ${error.message}`);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

// @desc    Delete booking
// @route   DELETE /api/bookings/:id
// @access  Private/Admin
export const deleteBooking = async (req: Request, res: Response) => {
  try {
    const booking = await prisma.booking.findUnique({
      where: { id: req.params.id },
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    await prisma.booking.delete({
      where: { id: req.params.id },
    });

    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error(`Error deleting booking: ${error.message}`);
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};
