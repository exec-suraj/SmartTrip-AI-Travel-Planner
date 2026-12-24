import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './TripPlanner.css'

// Backend URL
// Frontend and backend are running on the same ASUS laptop.
const API_URL = 'http://localhost:5000'

// Get today's date in local time
function getTodayDate() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

// Calculate trip duration using calendar dates
function calculateDays(startDate, endDate) {
  const [startYear, startMonth, startDay] = startDate.split('-').map(Number)
  const [endYear, endMonth, endDay] = endDate.split('-').map(Number)

  const start = Date.UTC(startYear, startMonth - 1, startDay)
  const end = Date.UTC(endYear, endMonth - 1, endDay)

  return Math.round((end - start) / 86400000) + 1
}

// Format date without timezone problems
function formatDate(date) {
  if (!date) return ''

  const [year, month, day] = date.split('-').map(Number)

  return new Date(year, month - 1, day).toLocaleDateString(
    'en-IN',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
  )
}

// Main Trip Planner Component
function TripPlanner() {
  const navigate = useNavigate()

  // Travel form state
  const [form, setForm] = useState({
    destination: '',
    startingCity: '',
    startDate: '',
    endDate: '',
    travelers: '2',
    budget: '',
    preference: 'Sightseeing'
  })

  // AI itinerary state
  const [itinerary, setItinerary] = useState(null)

  // Messages
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  // Loading state
  const [loading, setLoading] = useState(false)

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value
    }))

    setError('')
    setMessage('')
    setItinerary(null)
  }

  // Reset form
  const resetForm = () => {
    setForm({
      destination: '',
      startingCity: '',
      startDate: '',
      endDate: '',
      travelers: '2',
      budget: '',
      preference: 'Sightseeing'
    })

    setItinerary(null)
    setMessage('')
    setError('')
  }

  // Generate AI itinerary and save trip
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')
    setItinerary(null)

    // Validate destination
    if (!form.destination.trim()) {
      setError('Please enter your destination.')
      return
    }

    // Validate starting city
    if (!form.startingCity.trim()) {
      setError('Please enter your starting city.')
      return
    }

    // Validate travel dates
    if (!form.startDate || !form.endDate) {
      setError('Please select your travel dates.')
      return
    }

    if (form.startDate < getTodayDate()) {
      setError('Travel start date cannot be in the past.')
      return
    }

    if (form.endDate <= form.startDate) {
      setError('Travel end date must be after the start date.')
      return
    }

    // Validate budget
    const budget = Number(form.budget)

    if (
      !Number.isFinite(budget) ||
      budget <= 0 ||
      budget > 100000000
    ) {
      setError('Please enter a valid travel budget.')
      return
    }

    // Validate travellers
    const travelers = Number(form.travelers)

    if (
      !Number.isInteger(travelers) ||
      travelers < 1 ||
      travelers > 20
    ) {
      setError('Please select a valid number of travellers.')
      return
    }

    // Calculate trip duration
    const days = calculateDays(
      form.startDate,
      form.endDate
    )

    if (days < 2 || days > 30) {
      setError('Trip duration must be between 2 and 30 days.')
      return
    }

    // Start AI generation
    setLoading(true)

    try {

      // Send travel details to Express backend
      const response = await fetch(
        `${API_URL}/api/trips/generate`,
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify({
            destination: form.destination.trim(),
            startingCity: form.startingCity.trim(),
            startDate: form.startDate,
            endDate: form.endDate,
            travelers,
            budget,
            preference: form.preference
          })
        }
      )

      // Read backend response
      const data = await response.json()

      // Check response status
      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
          'Unable to generate your AI itinerary.'
        )
      }

      // Verify AI response
      if (
        typeof data.itinerary !== 'string' ||
        !data.itinerary.trim()
      ) {
        throw new Error(
          'Gemini returned an empty itinerary. Please try again.'
        )
      }

      // Create saved trip object
      const newTrip = {
        id: Date.now().toString(),

        destination: form.destination.trim(),
        startingCity: form.startingCity.trim(),

        startDate: form.startDate,
        endDate: form.endDate,

        travelers: String(travelers),
        budget,

        preference: form.preference,

        days: data.days || days,

        // Actual Gemini-generated itinerary
        aiItinerary: data.itinerary,

        createdAt: new Date().toISOString()
      }

      // Read existing saved trips
      let existingTrips = []

      try {
        existingTrips = JSON.parse(
          localStorage.getItem('smarttrip_trips') || '[]'
        )
      } catch {
        throw new Error(
          'Unable to read saved trips. Please check browser storage.'
        )
      }

      if (!Array.isArray(existingTrips)) {
        throw new Error('Saved trips data is invalid.')
      }

      // Save new trip and its AI itinerary
      localStorage.setItem(
        'smarttrip_trips',
        JSON.stringify([
          newTrip,
          ...existingTrips
        ])
      )

      // Display AI result
      setItinerary(newTrip)

      setMessage(
        'Your AI travel itinerary was generated and saved successfully! 🎉'
      )

    } catch (err) {

      console.error('Trip generation error:', err)

      if (err instanceof TypeError) {
        setError(
          'Cannot connect to SmartTrip backend. Please make sure the ASUS backend is running at http://localhost:5000.'
        )
      } else {
        setError(
          err.message || 'Something went wrong. Please try again.'
        )
      }

    } finally {

      setLoading(false)

    }
  }

  return (
    <div className="planner-page">

      {/* ==============================
          NAVIGATION BAR
      ============================== */}

      <nav className="planner-navbar">

        <button
          type="button"
          onClick={() => navigate('/')}
        >
          🌍 SmartTrip
        </button>

        <div>

          <button
            type="button"
            onClick={() => navigate('/')}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => navigate('/explore')}
          >
            Explore
          </button>

          <button
            type="button"
            onClick={() => navigate('/my-trips')}
          >
            My Trips
          </button>

          <button
            type="button"
            onClick={() => navigate('/login')}
          >
            Login
          </button>

        </div>

      </nav>

      {/* ==============================
          HERO SECTION
      ============================== */}

      <section className="planner-hero">

        <span>
          YOUR NEXT ADVENTURE STARTS HERE
        </span>

        <h1>
          Plan Your Dream Trip ✈️
        </h1>

        <p>
          Tell us what you love. Let's plan your perfect journey.
        </p>

      </section>

      {/* ==============================
          MAIN PLANNER SECTION
      ============================== */}

      <section className="planner-container">

        <form
          className="planner-form"
          onSubmit={handleSubmit}
        >

          <h2>
            Travel Details
          </h2>

          <p>
            Enter your travel information and let Gemini AI
            create your personalized travel itinerary.
          </p>

          <div className="planner-grid">

            {/* Destination */}

            <div className="planner-field">

              <label htmlFor="destination">
                Destination
              </label>

              <input
                type="text"
                id="destination"
                name="destination"
                placeholder="e.g. Goa, Paris, Bali"
                value={form.destination}
                onChange={handleChange}
                maxLength={100}
                required
              />

            </div>

            {/* Starting City */}

            <div className="planner-field">

              <label htmlFor="startingCity">
                Starting City
              </label>

              <input
                type="text"
                id="startingCity"
                name="startingCity"
                placeholder="e.g. Pune, Mumbai"
                value={form.startingCity}
                onChange={handleChange}
                maxLength={100}
                required
              />

            </div>

            {/* Start Date */}

            <div className="planner-field">

              <label htmlFor="startDate">
                Travel Start Date
              </label>

              <input
                type="date"
                id="startDate"
                name="startDate"
                value={form.startDate}
                min={getTodayDate()}
                onChange={handleChange}
                required
              />

            </div>

            {/* End Date */}

            <div className="planner-field">

              <label htmlFor="endDate">
                Travel End Date
              </label>

              <input
                type="date"
                id="endDate"
                name="endDate"
                value={form.endDate}
                min={form.startDate || getTodayDate()}
                onChange={handleChange}
                required
              />

            </div>

            {/* Travellers */}

            <div className="planner-field">

              <label htmlFor="travelers">
                Number of Travellers
              </label>

              <select
                id="travelers"
                name="travelers"
                value={form.travelers}
                onChange={handleChange}
              >

                <option value="1">
                  1 Traveller
                </option>

                <option value="2">
                  2 Travellers
                </option>

                <option value="3">
                  3 Travellers
                </option>

                <option value="4">
                  4 Travellers
                </option>

                <option value="5">
                  5 Travellers
                </option>

                <option value="6">
                  6+ Travellers
                </option>

              </select>

            </div>

            {/* Budget */}

            <div className="planner-field">

              <label htmlFor="budget">
                Total Budget (₹)
              </label>

              <input
                type="number"
                id="budget"
                name="budget"
                placeholder="e.g. 30000"
                min="1"
                max="100000000"
                value={form.budget}
                onChange={handleChange}
                required
              />

            </div>

            {/* Travel Preference */}

            <div className="planner-field full-width">

              <label htmlFor="preference">
                Travel Preference
              </label>

              <select
                id="preference"
                name="preference"
                value={form.preference}
                onChange={handleChange}
              >

                <option value="Sightseeing">
                  Sightseeing
                </option>

                <option value="Adventure">
                  Adventure
                </option>

                <option value="Relaxation">
                  Relaxation
                </option>

                <option value="Food and Culture">
                  Food and Culture
                </option>

                <option value="Nature">
                  Nature
                </option>

                <option value="Shopping">
                  Shopping
                </option>

              </select>

            </div>

          </div>

          {/* Error Message */}

          {error && (

            <div
              className="planner-error"
              role="alert"
            >
              <strong>Something went wrong:</strong>
              <p>{error}</p>
            </div>

          )}

          {/* Success Message */}

          {message && (

            <div
              className="planner-success"
              role="status"
            >
              {message}
            </div>

          )}

          {/* Generate AI Button */}

          <button
            className="generate-trip-btn"
            type="submit"
            disabled={loading}
          >

            {loading
              ? '✨ Gemini AI is planning your trip...'
              : 'Generate My AI Trip ✨'
            }

          </button>

        </form>

        {/* ==============================
            AI ITINERARY RESULT
        ============================== */}

        {itinerary && (

          <section className="itinerary-result">

            <span>
              YOUR PERSONALIZED TRAVEL PLAN
            </span>

            <h2>
              Your AI Trip Is Ready! 🎉
            </h2>

            <p>
              Gemini AI has generated your travel itinerary.
              Your trip and itinerary have also been saved in My Trips.
            </p>

            {/* Trip Summary */}

            <div className="itinerary-summary">

              <p>
                <strong>Destination:</strong>{' '}
                {itinerary.destination}
              </p>

              <p>
                <strong>Starting City:</strong>{' '}
                {itinerary.startingCity}
              </p>

              <p>
                <strong>Start Date:</strong>{' '}
                {formatDate(itinerary.startDate)}
              </p>

              <p>
                <strong>End Date:</strong>{' '}
                {formatDate(itinerary.endDate)}
              </p>

              <p>
                <strong>Duration:</strong>{' '}
                {itinerary.days} days
              </p>

              <p>
                <strong>Travellers:</strong>{' '}
                {itinerary.travelers}
              </p>

              <p>
                <strong>Total Budget:</strong>{' '}
                ₹{Number(itinerary.budget).toLocaleString('en-IN')}
              </p>

              <p>
                <strong>Preference:</strong>{' '}
                {itinerary.preference}
              </p>

            </div>

            {/* Actual Gemini Itinerary */}

            <div className="generated-itinerary">

              <h3>
                ✨ Your AI-Generated Daily Itinerary
              </h3>

              <pre>
                {itinerary.aiItinerary}
              </pre>

            </div>

            {/* Result Actions */}

            <div className="planner-result-actions">

              <button
                type="button"
                onClick={() => navigate('/my-trips')}
              >
                View My Trips →
              </button>

              <button
                type="button"
                onClick={resetForm}
              >
                Plan Another Trip
              </button>

              <Link
                to="/"
                className="planner-home-link"
              >
                Back to Home
              </Link>

            </div>

            <p className="planner-ai-notice">
              Travel prices, transport schedules and opening hours
              are estimates or recommendations and should be verified
              before travelling. No booking has been made.
            </p>

          </section>

        )}

      </section>

    </div>
  )
}

export default TripPlanner