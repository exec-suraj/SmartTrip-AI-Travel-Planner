
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))

app.use(express.json({ limit: '1mb' }))

// Welcome route
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to SmartTrip Backend!'
  })
})

// Backend health check
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'SmartTrip backend is running successfully!'
  })
})

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found'
  })
})

// Error handling
app.use((err, req, res, next) => {
  console.error('Server error:', err)

  if (res.headersSent) {
    return next(err)
  }

  res.status(500).json({
    success: false,
    message: 'Internal server error'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(`SmartTrip backend running at http://localhost:${PORT}`)
})
