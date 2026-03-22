import { type Request, type Response } from "express";
import { getIO } from "../config/socket.js";
import { prisma } from "../lib/prisma.js";

// @desc    Register a new maid
// @route   POST /api/maids/register
// @access  Public
export const registerMaid = async (req: Request, res: Response) => {
  try {
    const { name, phone, email, aadharNumber, pincode, locality, services } =
      req.body;

    // Validate services
    if (!services || !Array.isArray(services) || services.length === 0) {
      return res
        .status(400)
        .json({ message: "At least one service must be selected" });
    }

    // Check if maid already exists with the same email, phone or aadhar
    const existingMaid = await prisma.maidReg.findFirst({
      where: {
        OR: [{ email }, { phone }, { aadharNumber }],
      },
    });

    if (existingMaid) {
      if (existingMaid.email === email) {
        return res.status(400).json({ message: "Email already registered" });
      }
      if (existingMaid.phone === phone) {
        return res
          .status(400)
          .json({ message: "Phone number already registered" });
      }
      if (existingMaid.aadharNumber === aadharNumber) {
        return res
          .status(400)
          .json({ message: "Aadhar number already registered" });
      }
    }

    // Create new maid registration
    const maid = await prisma.maidReg.create({
      data: {
        name,
        phone,
        email,
        aadharNumber,
        pincode,
        locality,
        services,
        status: "pending",
      },
    });

    if (maid) {
      // Emit a WebSocket event
      getIO().emit("new_maid_registration", maid);

      res.status(201).json({
        _id: maid.id,
        name: maid.name,
        services: maid.services,
        status: maid.status,
        message: "Registration successful. Our team will contact you soon.",
      });
    } else {
      res.status(400).json({ message: "Invalid maid data" });
    }
  } catch (error) {
    console.error(`Error in maid registration: ${error.message}`);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Get all maid registrations
// @route   GET /api/maids
// @access  Private/Admin
export const getMaids = async (req: Request, res: Response) => {
  try {
    const maids = await prisma.maidReg.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json(maids);
  } catch (error) {
    console.error(`Error fetching maids: ${error.message}`);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// @desc    Update maid status
// @route   PUT /api/maids/:id
// @access  Private/Admin
export const updateMaidStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "rejected", "active"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const maid = await prisma.maidReg.findUnique({
      where: { id: req.params.id },
    });

    if (!maid) {
      return res.status(404).json({ message: "Maid not found" });
    }

    const updatedMaid = await prisma.maidReg.update({
      where: { id: req.params.id },
      data: { status },
    });

    res.json(updatedMaid);
  } catch (error) {
    console.error(`Error updating maid status: ${error.message}`);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
