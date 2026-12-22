import { type Request, type Response } from "express";
import jwt from "jsonwebtoken";

interface AdminRequest extends Request {
  admin?: {
    adminId: string;
  };
}
//* Generate JWT Token
const generateToken = (adminId: string): string => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ adminId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

//* Register Admin (one-time)
export const registerAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (
      email !== process.env.ADMIN_CREDENTIALS_EMAIL ||
      password !== process.env.ADMIN_CREDENTIALS_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials",
      });
    }

    const adminId = process.env.ADMIN_ID as string;
    const token = generateToken(adminId);

    res.status(201).json({
      success: true,
      message: "Admin registered successfully",
      token,
      admin: {
        id: adminId,
        email: process.env.ADMIN_CREDENTIALS_EMAIL,
        role: process.env.ADMIN_ROLE,
      },
    });
  } catch (error) {
    console.error("Admin registration error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during registration",
    });
  }
};

//* Login Admin
export const loginAdmin = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    if (
      email !== process.env.ADMIN_CREDENTIALS_EMAIL ||
      password !== process.env.ADMIN_CREDENTIALS_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const adminId = process.env.ADMIN_ID as string;
    const token = generateToken(adminId);

    res.json({
      success: true,
      message: "Login successful",
      token,
      admin: {
        id: adminId,
        email: process.env.ADMIN_CREDENTIALS_EMAIL,
        role: process.env.ADMIN_ROLE,
        lastLogin: new Date(),
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during login",
    });
  }
};

//* Get Admin Profile
export const getAdminProfile = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      admin: {
        id: process.env.ADMIN_ID,
        email: process.env.ADMIN_CREDENTIALS_EMAIL,
        role: process.env.ADMIN_ROLE,
        lastLogin: new Date(),
        createdAt: new Date(),
      },
    });
  } catch (error) {
    console.error("Get admin profile error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

//* Verify Admin Token
export const verifyAdminToken = async (req: AdminRequest, res: Response) => {
  if (!req.admin) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  res.json({
    success: true,
    message: "Token is valid",
    admin: {
      id: req.admin.adminId,
    },
  });
};
