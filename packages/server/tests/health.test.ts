import { describe, it, expect } from 'bun:test'
import request from 'supertest'
import express from 'express'

// We need to import the app, but since index.ts starts the server, 
// we might need to refactor index.ts to export the app.
// For this sample, we will assume we can hit the running server or 
// we will create a simple mock app to demonstrate the test structure.

const baseUrl = 'http://localhost:3000'

describe('Health Check API', () => {
    it('should return 200 OK', async () => {
        const response = await request(baseUrl).get('/test/hello')
        expect(response.status).toBe(200)
        expect(response.body).toEqual({ message: 'Hello from server!' })
    })
})
