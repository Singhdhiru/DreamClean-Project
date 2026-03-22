/**
 * Maids API Tests
 * Tests for maid registration and management
 */

import { beforeAll, describe, expect, it } from "bun:test";
import request from "supertest";
import { app } from "../index";
import { setupTestDatabase } from "./helpers/testSetup";
import { generateUniqueMaid, validMaidStatuses, invalidObjectId } from "./helpers/testData";
import { expectSuccess, expectError, expectMaidStructure } from "./helpers/assertions";

let testMaidId: string;

describe("Maids API", () => {
  beforeAll(async () => {
    await setupTestDatabase();
  });

  describe("GET /api/maids", () => {
    it("should return a list of maids", async () => {
      const response = await request(app).get("/api/maids");
      
      expectSuccess(response, 200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it("should return maids with correct structure", async () => {
      const response = await request(app).get("/api/maids");
      
      if (response.body.length > 0) {
        expectMaidStructure(response.body[0]);
      }
    });

    it("should return maids sorted by creation date", async () => {
      const response = await request(app).get("/api/maids");
      
      if (response.body.length > 1) {
        const first = new Date(response.body[0].createdAt);
        const second = new Date(response.body[1].createdAt);
        expect(first >= second).toBe(true);
      }
    });
  });

  describe("POST /api/maids/register", () => {
    it("should register a new maid with valid data", async () => {
      const maidData = generateUniqueMaid();

      const response = await request(app)
        .post("/api/maids/register")
        .send(maidData);

      expectSuccess(response, 201);
      expect(response.body._id).toBeDefined();
      expect(response.body.name).toBe(maidData.name);
      expect(response.body.status).toBe("pending");
      expect(response.body.message).toContain("successful");
      
      testMaidId = response.body._id;
    });

    it("should reject registration without required fields", async () => {
      const response = await request(app)
        .post("/api/maids/register")
        .send({ name: "Incomplete Maid" });

      expectError(response, 400);
    });

    it("should reject registration without services", async () => {
      const maidData = generateUniqueMaid();
      maidData.services = [];

      const response = await request(app)
        .post("/api/maids/register")
        .send(maidData);

      expectError(response, 400);
      expect(response.body.message).toContain("service");
    });

    it("should reject registration with invalid email", async () => {
      const maidData = generateUniqueMaid();
      maidData.email = "invalid-email";

      const response = await request(app)
        .post("/api/maids/register")
        .send(maidData);

      expectError(response, 400);
    });

    it("should reject registration with invalid phone", async () => {
      const maidData = generateUniqueMaid();
      maidData.phone = "123"; // Too short

      const response = await request(app)
        .post("/api/maids/register")
        .send(maidData);

      expectError(response, 400);
    });

    it("should reject duplicate email", async () => {
      const maidData = generateUniqueMaid();
      
      // First registration
      await request(app)
        .post("/api/maids/register")
        .send(maidData);

      // Duplicate registration with same email
      const duplicateData = generateUniqueMaid();
      duplicateData.email = maidData.email;

      const response = await request(app)
        .post("/api/maids/register")
        .send(duplicateData);

      expectError(response, 400);
      expect(response.body.message).toContain("already registered");
    });

    it("should reject duplicate phone", async () => {
      const maidData = generateUniqueMaid();
      
      // First registration
      await request(app)
        .post("/api/maids/register")
        .send(maidData);

      // Duplicate registration with same phone
      const duplicateData = generateUniqueMaid();
      duplicateData.phone = maidData.phone;

      const response = await request(app)
        .post("/api/maids/register")
        .send(duplicateData);

      expectError(response, 400);
      expect(response.body.message).toContain("already registered");
    });

    it("should reject duplicate aadhar number", async () => {
      const maidData = generateUniqueMaid();
      
      // First registration
      await request(app)
        .post("/api/maids/register")
        .send(maidData);

      // Duplicate registration with same aadhar
      const duplicateData = generateUniqueMaid();
      duplicateData.aadharNumber = maidData.aadharNumber;

      const response = await request(app)
        .post("/api/maids/register")
        .send(duplicateData);

      expectError(response, 400);
      expect(response.body.message).toContain("already registered");
    });
  });

  describe("PUT /api/maids/:id", () => {
    it("should update maid status", async () => {
      if (!testMaidId) {
        console.log("⚠️  Skipping: No test maid ID available");
        return;
      }

      const response = await request(app)
        .put(`/api/maids/${testMaidId}`)
        .send({ status: "approved" });

      expectSuccess(response, 200);
      expect(response.body.status).toBe("approved");
    });

    it("should accept all valid status values", async () => {
      if (!testMaidId) {
        console.log("⚠️  Skipping: No test maid ID available");
        return;
      }

      for (const status of validMaidStatuses) {
        const response = await request(app)
          .put(`/api/maids/${testMaidId}`)
          .send({ status });

        expectSuccess(response, 200);
        expect(response.body.status).toBe(status);
      }
    });

    it("should reject invalid status", async () => {
      if (!testMaidId) {
        console.log("⚠️  Skipping: No test maid ID available");
        return;
      }

      const response = await request(app)
        .put(`/api/maids/${testMaidId}`)
        .send({ status: "invalid_status" });

      expectError(response, 400);
    });

    it("should return 404 for non-existent maid", async () => {
      const response = await request(app)
        .put(`/api/maids/${invalidObjectId}`)
        .send({ status: "approved" });

      expectError(response, 404);
    });

    it("should reject update without status", async () => {
      if (!testMaidId) {
        console.log("⚠️  Skipping: No test maid ID available");
        return;
      }

      const response = await request(app)
        .put(`/api/maids/${testMaidId}`)
        .send({});

      expectError(response, 400);
    });
  });
});
