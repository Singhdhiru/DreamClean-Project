/**
 * Enquiries API Tests
 * Website contact-form enquiries: public create, admin-only management
 */
import { beforeAll, describe, expect, it } from "bun:test";
import jwt from "jsonwebtoken";
import request from "supertest";

import { app } from "../index";
import { expectError, expectSuccess } from "./helpers/assertions";
import { invalidObjectId } from "./helpers/testData";
import { createAuthHeader, setupTestDatabase } from "./helpers/testSetup";

const generateEnquiry = () => ({
  name: "Test Customer",
  phone: `9${Math.floor(100000000 + Math.random() * 899999999)}`,
  service: "Cook",
  locality: "Santacruz West",
  message: "Need a cook for lunch and dinner",
});

let adminToken: string;
let enquiryId: string;

describe("Enquiries API", () => {
  beforeAll(async () => {
    await setupTestDatabase();

    process.env.JWT_SECRET ||= "test-secret";
    adminToken = jwt.sign({ adminId: "test-admin" }, process.env.JWT_SECRET, {
      expiresIn: "5m",
    });
  });

  describe("POST /api/enquiries", () => {
    it("should create an enquiry with valid data", async () => {
      const response = await request(app)
        .post("/api/enquiries")
        .send(generateEnquiry());

      expectSuccess(response, 201);
      expect(response.body._id).toBeDefined();
      expect(response.body.status).toBe("new");
      enquiryId = response.body._id;
    });

    it("should accept a phone number with +91, spaces and dashes", async () => {
      const response = await request(app)
        .post("/api/enquiries")
        .send({ name: "Test Customer", phone: "+91 98765-43210" });

      expectSuccess(response, 201);
    });

    it("should reject a missing name", async () => {
      // JSON leaves out undefined fields, so no name is sent.
      const withoutName = { ...generateEnquiry(), name: undefined };
      const response = await request(app)
        .post("/api/enquiries")
        .send(withoutName);

      expectError(response, 400);
    });

    it("should reject an invalid phone number", async () => {
      const response = await request(app)
        .post("/api/enquiries")
        .send({ ...generateEnquiry(), phone: "12345" });

      expectError(response, 400);
    });

    it("should silently drop honeypot (bot) submissions", async () => {
      const response = await request(app)
        .post("/api/enquiries")
        .send({ ...generateEnquiry(), website: "http://spam.example" });

      expectSuccess(response, 201);
      expect(response.body._id).toBeUndefined();
    });
  });

  describe("Admin routes", () => {
    it("should require a token to list enquiries", async () => {
      const response = await request(app).get("/api/enquiries");
      expect(response.status).toBe(401);
    });

    it("should list enquiries for an admin", async () => {
      const response = await request(app)
        .get("/api/enquiries")
        .set(createAuthHeader(adminToken));

      expectSuccess(response, 200);
      expect(Array.isArray(response.body)).toBe(true);
      if (enquiryId) {
        expect(
          response.body.some((e: { _id: string }) => e._id === enquiryId)
        ).toBe(true);
      }
    });

    it("should update an enquiry's status", async () => {
      const response = await request(app)
        .put(`/api/enquiries/${enquiryId}`)
        .set(createAuthHeader(adminToken))
        .send({ status: "contacted" });

      expectSuccess(response, 200);
      expect(response.body.status).toBe("contacted");
    });

    it("should reject an unknown status", async () => {
      const response = await request(app)
        .put(`/api/enquiries/${enquiryId}`)
        .set(createAuthHeader(adminToken))
        .send({ status: "archived" });

      expectError(response, 400);
    });

    it("should return 404 for a missing enquiry", async () => {
      const response = await request(app)
        .put(`/api/enquiries/${invalidObjectId}`)
        .set(createAuthHeader(adminToken))
        .send({ status: "closed" });

      expectError(response, 404);
    });

    it("should require a token to delete", async () => {
      const response = await request(app).delete(`/api/enquiries/${enquiryId}`);
      expect(response.status).toBe(401);
    });

    it("should delete an enquiry", async () => {
      const response = await request(app)
        .delete(`/api/enquiries/${enquiryId}`)
        .set(createAuthHeader(adminToken));

      expectSuccess(response, 200);
    });
  });
});
