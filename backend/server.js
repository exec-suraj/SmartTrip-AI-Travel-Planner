import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { GoogleGenAI } from '@google/genai'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Initialize Gemini AI securely on the backend
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    })
  : null

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173'
}))

app.use(express.json({ limit: '1mb' }))

// Welcome route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to SmartTrip Backend!'
  })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SmartTrip backend is running successfully!'
  })
})

// Generate AI Travel Itinerary
app.post('/api/trips/generate', async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        success: false,
        message: 'Gemini API key is not configured.'
      })
    }

    const {
      destination,
      startingCity,
      startDate,
      endDate,
      travelers,
      budget,
      preference
    } = req.body || {}

    // Validate travel details
    if (
      typeof destination !== 'string' ||
      typeof startingCity !== 'string' ||
      typeof preference !== 'string' ||
      !destination.trim() ||
      !startingCity.trim() ||
      !preference.trim() ||
      destination.length > 100 ||
      startingCity.length > 100 ||
      preference.length > 60
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid travel details.'
      })
    }

    // Validate dates
    const datePattern = /^\d{4}-\d{2}-\d{2}$/

    if (
      typeof startDate !== 'string' ||
      typeof endDate !== 'string' ||
      !datePattern.test(startDate) ||
      !datePattern.test(endDate)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid travel dates.'
      })
    }

    const start = new Date(`${startDate}T00:00:00Z`)
    const end = new Date(`${endDate}T00:00:00Z`)
    const today = new Date()
    today.setUTCHours(0, 0, 0, 0)

    if (
      Number.isNaN(start.getTime()) ||
      Number.isNaN(end.getTime()) ||
      start.toISOString().slice(0, 10) !== startDate ||
      end.toISOString().slice(0, 10) !== endDate ||
      start < today ||
      end <= start
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter valid future travel dates.'
      })
    }

    const days = Math.round(
      (end.getTime() - start.getTime()) / 86400000
    ) + 1

    if (days > 30) {
      return res.status(400).json({
        success: false,
        message: 'Maximum trip duration is 30 days.'
      })
    }

    // Validate travellers and budget
    const travelerCount = Number(travelers)
    const budgetAmount = Number(budget)

    if (
      !Number.isInteger(travelerCount) ||
      travelerCount < 1 ||
      travelerCount > 20 ||
      !Number.isFinite(budgetAmount) ||
      budgetAmount <= 0 ||
      budgetAmount > 100000000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid budget and traveller count.'
      })
    }

    // Prepare AI prompt
    const prompt = `
You are SmartTrip, an intelligent AI travel planner.

Create a personalized travel itinerary using these details:

Destination: ${destination}
Starting City: ${startingCity}
Start Date: ${startDate}
End Date: ${endDate}
Duration: ${days} days
Travellers: ${travelerCount}
Total Budget: INR ${budgetAmount}
Travel Preference: ${preference}

Requirements:

1. Create a day-by-day travel itinerary.
2. Divide each day into morning, afternoon and evening.
3. Recommend tourist attractions.
4. Suggest local food and cultural experiences.
5. Recommend accommodation areas.
6. Estimate transportation expenses.
7. Estimate food and activity expenses.
8. Try to keep total costs within the given budget.
9. Include practical travel tips.
10. Clearly label prices as estimates.
11. Do not claim that bookings have been made.
12. Do not invent live prices or opening hours.

Use Indian Rupees (INR).
Make the itinerary detailed and easy to read.
Finish with an estimated budget breakdown.
`

    // Generate itinerary using Gemini
   const interaction = await ai.interactions.create({
  model: 'gemini-helium',
  input: prompt,
  store: false
})

const itinerary = interaction.output_text

    if (!itinerary) {
      throw new Error('Gemini returned an empty response.')
    }

    return res.status(200).json({
      success: true,
      destination,
      days,
      itinerary
    })

 } catch (error) {
  const status = Number(error.status ?? error.error?.code)

  console.error('Gemini API error status:', status)
  console.error('Gemini API error message:', error.message)

  if (status === 503) {
    return res.status(503).json({
      success: false,
      code: 503,
      message: 'Gemini is temporarily overloaded. Please try again later.'
    })
  }

  if (status === 429) {
    return res.status(429).json({
      success: false,
      code: 429,
      message: 'Gemini API quota or rate limit reached.'
    })
  }

  return res.status(502).json({
    success: false,
    code: status || 502,
    message: 'AI itinerary generation failed. Check backend logs.'
  })
}
})

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'API route not found.'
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
    message: 'Internal server error.'
  })
})

// Start server
app.listen(PORT, () => {
  console.log(
    `SmartTrip backend running at http://localhost:${PORT}`
  )
})