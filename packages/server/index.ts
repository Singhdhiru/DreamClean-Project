// *Express server implementation
import express, { json } from 'express'
import dotenv from 'dotenv'
import type { Request, Response } from 'express'
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.get('/', (req, res) => {
   res.send('Hello froM server!')
})
app.get('/test/hello', (req: Request, res: Response) => {
   res.json({ message: 'Hello from server!' })
})

app.listen(PORT, () => {
   console.log(`Express server running on http://localhost:${PORT}`)
})
