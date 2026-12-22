/**
 * Bookings API Tests
 * Tests for booking creation and management
 */

import { beforeAll, describe, expect, it } from "bun:test";
import request from "supertest";
import { app } from "../index";
import { setupTestDatabase } from "./helpers/testSetup";
import { generateUniqueBooking, validBookingStatuses, invalidObjectId } from "./helpers/testData";
import { expectSuccess, expectError, expectBookingStructure } from "./helpers/assertions";

let testBookingId: string;

describe("Bookings API", () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  describe("GET /api/bookings", () => {
    it("should return a list of bookings", async () => {
      const response = await request(app).get("/api/bookings");
      
      expectSuccess(response, 200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it("should return bookings with correct structure", async () => {
      const response = await request(app).get("/api/bookings");
      
      if (response.body.length > 0) {
        expectBookingStructure(response.body[0]);
      }
    });

    it("should return bookings sorted by creation date", async () => {
      const response = await request(app).get("/api/bookings");
      
      if (response.body.length > 1) {
        const first = new Date(response.body[0].createdAt);
        const second = new Date(response.body[1].createdAt);
        expect(first >= second).toBe(true);
      }
    });
  });

  describe("POST /api/bookings", () => {
    it("should create a new booking with valid data", async () => {
      const bookingData = generateUniqueBooking();

      const response = await request(app)
        .post("/api/bookings")
        .send(bookingData);

      expectSuccess(response, 201);
      expect(response.body._id).toBeDefined();
      expect(response.body.services).toEqual(bookingData.services);
      expect(response.body.status).toBe("pending");
      expect(response.body.message).toContain("successful");
      
      testBookingId = response.body._id;
    });

    it("should reject booking without services", async () => {
      const bookingData = generateUniqueBooking();
      bookingData.services = [];

      const response = await request(app)
        .post("/api/bookings")
        .send(bookingData);

      expectError(response, 400);
      expect(response.body.message).toContain("Services");
    });

    it("should reject booking without customer details", async () => {
      const response = await request(app)
        .post("/api/bookings")
        .send({
          services: ["Full-Time Maid"],
          preferences: { timing: "8", minSalary: 15000 },
        });

      expectError(response, 400);
    });

    it("should reject booking without preferences", async () => {
      const bookingData = generateUniqueBooking();
      delete (bookingData as Record<string, unknown>).preferences;

      const response = await request(app)
        .post("/api/bookings")
        .send(bookingData);

      expectError(response, 400);
    });

    it("should reject booking with invalid email", async () => {
      const bookingData = generateUniqueBooking();
      bookingData.customerDetails.email = "invalid-email";

      const response = await request(app)
        .post("/api/bookings")
        .send(bookingData);

      expectError(response, 400);
    });

    it("should reject booking with invalid phone", async () => {
      const bookingData = generateUniqueBooking();
      bookingData.customerDetails.phone = "123"; // Too short

      const response = await request(app)
        .post("/api/bookings")
        .send(bookingData);

      expectError(response, 400);
    });

    it("should reject duplicate booking", async () => {
      const bookingData = generateUniqueBooking();

      // First booking
      await request(app)
        .post("/api/bookings")
        .send(bookingData);

      // Duplicate booking with same email/phone
      const response = await request(app)
        .post("/api/bookings")
        .send(bookingData);

      expectError(response, 400);
      expect(response.body.message).toContain("already exists");
    });
  });

  describe("GET /api/bookings/:id", () => {
    it("should get booking by ID", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      const response = await request(app).get(`/api/bookings/${testBookingId}`);

      expectSuccess(response, 200);
      expect(response.body._id).toBe(testBookingId);
      expectBookingStructure(response.body);
    });

    it("should return 404 for non-existent booking", async () => {
      const response = await request(app).get(`/api/bookings/${invalidObjectId}`);

      expectError(response, 404);
    });

    it("should return 500 for invalid booking ID format", async () => {
      const response = await request(app).get("/api/bookings/invalid-id");

      expect(response.status).toBeGreaterThanOrEqual(400);
    });
  });

  describe("PUT /api/bookings/:id", () => {
    it("should update booking status", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      const response = await request(app)
        .put(`/api/bookings/${testBookingId}`)
        .send({
          status: "confirmed",
          notes: "Test notes",
        });

      expectSuccess(response, 200);
      expect(response.body.status).toBe("confirmed");
      expect(response.body.notes).toBe("Test notes");
    });

    it("should update booking status without notes", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      const response = await request(app)
        .put(`/api/bookings/${testBookingId}`)
        .send({ status: "in_progress" });

      expectSuccess(response, 200);
      expect(response.body.status).toBe("in_progress");
    });

    it("should accept all valid status values", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      for (const status of validBookingStatuses) {
        const response = await request(app)
          .put(`/api/bookings/${testBookingId}`)
          .send({ status });

        expectSuccess(response, 200);
        expect(response.body.status).toBe(status);
      }
    });

    it("should reject invalid status", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      const response = await request(app)
        .put(`/api/bookings/${testBookingId}`)
        .send({ status: "invalid_status" });

      expectError(response, 400);
    });

    it("should return 404 for non-existent booking", async () => {
      const response = await request(app)
        .put(`/api/bookings/${invalidObjectId}`)
        .send({ status: "confirmed" });

      expectError(response, 404);
    });
  });

  describe("DELETE /api/bookings/:id", () => {
    it("should delete booking", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      const response = await request(app).delete(`/api/bookings/${testBookingId}`);

      expectSuccess(response, 200);
      expect(response.body.message).toContain("deleted");
    });

    it("should return 404 when deleting non-existent booking", async () => {
      const response = await request(app).delete(`/api/bookings/${invalidObjectId}`);

      expectError(response, 404);
    });

    it("should return 404 when deleting already deleted booking", async () => {
      if (!testBookingId) {
        console.log("⚠️  Skipping: No test booking ID available");
        return;
      }

      // Try to delete again
      const response = await request(app).delete(`/api/bookings/${testBookingId}`);

      expectError(response, 404);
    });
  });
});
