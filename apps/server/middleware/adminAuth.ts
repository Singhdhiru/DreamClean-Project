import { type NextFunction, type Request, type Response } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
  adminId: string;
}

interface AdminRequest extends Request {
  admin?: {
    adminId: string;
  };
}

export const adminAuth = async (
  req: AdminRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    // Get token from header
    const authHeader = req.header("Authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "No token provided or invalid format",
      });
    }

    const token = authHeader.substring(7);

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined");
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET) as JwtPayload;

    // Attach admin info to request
    req.admin = {
      adminId: decoded.adminId as string,
    };

    next();
  } catch (error: any) {
    // Only log unexpected errors, not token expiration
    if (error.name !== "TokenExpiredError" && error.name !== "JsonWebTokenError") {
      console.error("Admin auth middleware error:", error);
    }

    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({
        success: false,
        message: "Invalid token",
      });
    }

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired",
        expired: true,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error in authentication",
    });
  }
};
