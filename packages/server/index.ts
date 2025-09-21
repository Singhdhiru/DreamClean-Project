// *Express server implementation
import express from 'express'
import dotenv from 'dotenv'
import type { Request, Response } from 'express'
import connectDB from './config/Db.js'
import cors from 'cors'
import maidRoutes from './routes/maidRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
dotenv.config()

const app = express()
const PORT = Number(process.env.PORT) || 3000

// Connect to MongoDB
connectDB()

// Middleware
app.use(
   cors({
      origin: '*',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization'],
   })
)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
   res.send('Hello from Heir-Maids API server!')
})
app.get('/test/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello from server!' })
})

// API Routes
app.use('/api/maids', maidRoutes)
app.use('/api/bookings', bookingRoutes)

app.listen(PORT, '0.0.0.0', () => {
   console.log(`Server listening on port ${PORT}`)
})
