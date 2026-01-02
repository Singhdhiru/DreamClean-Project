import { beforeAll, afterAll } from 'bun:test'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

beforeAll(async () => {
    // Ensure we are in a test environment or using a test database if needed
    // For now, we rely on the running server or mock connection
})

afterAll(async () => {
    await mongoose.disconnect()
})
