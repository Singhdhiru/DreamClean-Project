import { describe, expect, it } from "bun:test";
import request from "supertest";
import { app } from "../index";

describe("Maids API", () => {
  it("should return a list of maids", async () => {
    const response = await request(app).get("/api/maids");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
