/**
 * Test Data Generators
 * Provides unique test data to avoid conflicts
 */

export const generateUniqueMaid = () => ({
  name: `Test Maid ${Date.now()}`,
  phone: `98765${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
  email: `test.maid.${Date.now()}@example.com`,
  aadharNumber: `${Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0')}`,
  pincode: "400001",
  locality: "Andheri East (400069)",
  services: ["Full-Time Maid", "Cook"],
});

export const generateUniqueBooking = () => ({
  services: ["Full-Time Maid", "Cook"],
  customerDetails: {
    name: `Test Customer ${Date.now()}`,
    phone: `98765${Math.floor(Math.random() * 100000).toString().padStart(5, '0')}`,
    email: `test.booking.${Date.now()}@example.com`,
    city: "Mumbai",
    locality: "Andheri East",
  },
  preferences: {
    timing: "8",
    minSalary: 15000,
  },
});

export const adminCredentials = {
  email: process.env.ADMIN_CREDENTIALS_EMAIL || "dhiraj@heirmaids.com",
  password: process.env.ADMIN_CREDENTIALS_PASSWORD || "DhirajMaids@2024",
};

export const invalidCredentials = {
  email: "wrong@email.com",
  password: "wrongpassword",
};

export const validMaidStatuses = ["pending", "approved", "rejected", "active"];
export const validBookingStatuses = ["pending", "confirmed", "in_progress", "completed", "cancelled"];

export const invalidObjectId = "000000000000000000000000";
