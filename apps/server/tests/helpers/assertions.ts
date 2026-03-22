/**
 * Custom Assertions
 * Reusable assertion helpers for common test patterns
 */

import { expect } from "bun:test";
import type { Response } from "supertest";

export function expectSuccess(response: Response, expectedStatus = 200) {
  expect(response.status).toBe(expectedStatus);
  expect(response.body).toBeDefined();
}

export function expectError(response: Response, expectedStatus: number) {
  expect(response.status).toBe(expectedStatus);
  expect(response.body.message).toBeDefined();
}

export function expectMaidStructure(maid: Record<string, unknown>) {
  expect(maid).toHaveProperty("_id");
  expect(maid).toHaveProperty("name");
  expect(maid).toHaveProperty("email");
  expect(maid).toHaveProperty("phone");
  expect(maid).toHaveProperty("services");
  expect(maid).toHaveProperty("status");
  expect(Array.isArray(maid.services)).toBe(true);
}

export function expectBookingStructure(booking: Record<string, unknown>) {
  expect(booking).toHaveProperty("_id");
  expect(booking).toHaveProperty("services");
  expect(booking).toHaveProperty("customerDetails");
  expect(booking).toHaveProperty("preferences");
  expect(booking).toHaveProperty("status");
  expect(Array.isArray(booking.services)).toBe(true);
}

export function expectAdminStructure(admin: Record<string, unknown>) {
  expect(admin).toHaveProperty("id");
  expect(admin).toHaveProperty("email");
  expect(admin).toHaveProperty("role");
}

export function expectAuthResponse(response: Response) {
  expect(response.status).toBe(200);
  expect(response.body.success).toBe(true);
  expect(response.body.token).toBeDefined();
  expect(response.body.admin).toBeDefined();
}
