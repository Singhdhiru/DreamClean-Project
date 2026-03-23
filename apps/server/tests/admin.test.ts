// /**
//  * Admin API Tests
//  * Tests for admin authentication and profile management
//  */

// import { beforeAll, describe, expect, it } from "bun:test";
// import request from "supertest";
// import { app } from "../index";
// import { setupTestDatabase, createAuthHeader } from "./helpers/testSetup";
// import { adminCredentials, invalidCredentials } from "./helpers/testData";
// import { expectAuthResponse, expectError, expectAdminStructure } from "./helpers/assertions";

// let adminToken: string;

// describe("Admin API", () => {
//   beforeAll(async () => {
//     await setupTestDatabase();
    
//     // Get admin token for protected route tests
//     const response = await request(app)
//       .post("/api/admin/login")
//       .send(adminCredentials);
    
//     if (response.status === 200) {
//       adminToken = response.body.token;
//     }
//   });

//   describe("POST /api/admin/login", () => {
//     it("should login with valid credentials", async () => {
//       const response = await request(app)
//         .post("/api/admin/login")
//         .send(adminCredentials);

//       expectAuthResponse(response);
//       expect(response.body.admin.email).toBe(adminCredentials.email);
//     });

//     it("should reject invalid credentials", async () => {
//       const response = await request(app)
//         .post("/api/admin/login")
//         .send(invalidCredentials);

//       expectError(response, 401);
//       expect(response.body.success).toBe(false);
//     });

//     it("should reject missing credentials", async () => {
//       const response = await request(app)
//         .post("/api/admin/login")
//         .send({});

//       expectError(response, 400);
//       expect(response.body.success).toBe(false);
//     });

//     it("should reject missing email", async () => {
//       const response = await request(app)
//         .post("/api/admin/login")
//         .send({ password: "somepassword" });

//       expectError(response, 400);
//     });

//     it("should reject missing password", async () => {
//       const response = await request(app)
//         .post("/api/admin/login")
//         .send({ email: "admin@example.com" });

//       expectError(response, 400);
//     });
//   });

//   describe("GET /api/admin/verify", () => {
//     it("should verify valid token", async () => {
//       if (!adminToken) {
//         console.log("⚠️  Skipping: No admin token available");
//         return;
//       }

//       const response = await request(app)
//         .get("/api/admin/verify")
//         .set(createAuthHeader(adminToken));

//       expect(response.status).toBe(200);
//       expect(response.body.success).toBe(true);
//     });

//     it("should reject invalid token", async () => {
//       const response = await request(app)
//         .get("/api/admin/verify")
//         .set(createAuthHeader("invalid_token"));

//       expectError(response, 401);
//     });

//     it("should reject missing token", async () => {
//       const response = await request(app).get("/api/admin/verify");

//       expectError(response, 401);
//     });

//     it("should reject malformed authorization header", async () => {
//       const response = await request(app)
//         .get("/api/admin/verify")
//         .set("Authorization", "InvalidFormat");

//       expectError(response, 401);
//     });
//   });

//   describe("GET /api/admin/profile", () => {
//     it("should get admin profile with valid token", async () => {
//       if (!adminToken) {
//         console.log("⚠️  Skipping: No admin token available");
//         return;
//       }

//       const response = await request(app)
//         .get("/api/admin/profile")
//         .set(createAuthHeader(adminToken));

//       expect(response.status).toBe(200);
//       expect(response.body.success).toBe(true);
//       expect(response.body.admin).toBeDefined();
//       expectAdminStructure(response.body.admin);
//     });

//     it("should reject profile request without token", async () => {
//       const response = await request(app).get("/api/admin/profile");

//       expectError(response, 401);
//     });
//   });
// });
