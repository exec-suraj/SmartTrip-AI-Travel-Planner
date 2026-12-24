
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import './TripPlanner.css'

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

// Main Trip Planner Component
function TripPlanner() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    destination: '',
    startingCity: '',
    startDate: '',
    endDate: '',
    travelers: '2',
    budget: '',
    preference: 'Sightseeing'
  })

  const [itinerary, setItinerary] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const [saving, setSaving] = useState(false)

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

  // Generate and save trip
  const handleSubmit = (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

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

    if (!Number.isFinite(budget) || budget <= 0) {
      setError('Please enter a valid travel budget.')
      return
    }

    // Calculate number of days
    const days = calculateDays(form.startDate, form.endDate)

    // Create trip object
    const newTrip = {
      id: Date.now().toString(),
      destination: form.destination.trim(),
      startingCity: form.startingCity.trim(),
      startDate: form.startDate,
      endDate: form.endDate,
      travelers: form.travelers,
      budget,
      preference: form.preference,
      days,
      createdAt: new Date().toISOString()
    }

    // Save to browser storage
    try {
      setSaving(true)

      const existingTrips = JSON.parse(
        localStorage.getItem('smarttrip_trips') || '[]'
      )

      if (!Array.isArray(existingTrips)) {
        throw new Error('Saved trips data is invalid.')
      }

      const updatedTrips = [newTrip, ...existingTrips]

      localStorage.setItem(
        'smarttrip_trips',
        JSON.stringify(updatedTrips)
      )

      // Display saved trip
      setItinerary(newTrip)

      setMessage(
        'Your trip has been successfully saved! 🎉'
      )

    } catch (err) {
      console.error('Trip saving error:', err)

      setError(
        'Unable to save your trip. Please check your browser storage and try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Format date
  const formatDate = (date) => {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
      'en-IN',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }
    )
  }

  return (
    <div className="planner-page">

      {/* Navigation Bar */}
      <nav className="planner-navbar">

        <button onClick={() => navigate('/')}>
          🌍 SmartTrip
        </button>

        <div>
          <button onClick={() => navigate('/')}>
            Home
          </button>

          <button onClick={() => navigate('/explore')}>
            Explore
          </button>

          <button onClick={() => navigate('/my-trips')}>
            My Trips
          </button>

          <button onClick={() => navigate('/login')}>
            Login
          </button>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="planner-hero">

        <span>YOUR NEXT ADVENTURE STARTS HERE</span>

        <h1>Plan Your Dream Trip ✈️</h1>

        <p>
          Tell us what you love. Let's plan your perfect journey.
        </p>

      </section>

      {/* Main Planner Section */}
      <section className="planner-container">

        <form
          className="planner-form"
          onSubmit={handleSubmit}
        >

          <h2>Travel Details</h2>

          <p>
            Enter your travel information below.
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
                <option value="1">1 Traveller</option>
                <option value="2">2 Travellers</option>
                <option value="3">3 Travellers</option>
                <option value="4">4 Travellers</option>
                <option value="5">5 Travellers</option>
                <option value="6">6+ Travellers</option>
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
            <div className="planner-error" role="alert">
              {error}
            </div>
          )}

          {/* Success Message */}
          {message && (
            <div className="planner-success" role="status">
              {message}
            </div>
          )}

          {/* Submit Button */}
          <button
            className="generate-trip-btn"
            type="submit"
            disabled={saving}
          >
            {saving
              ? 'Saving Your Trip...'
              : 'Generate My Trip ✨'}
          </button>

        </form>

        {/* Saved Trip Result */}
        {itinerary && (

          <section className="itinerary-result">

            <span>YOUR TRAVEL PLAN</span>

            <h2>Your Trip Is Saved! 🎉</h2>

            <p>
              Your travel details have been successfully saved
              in your SmartTrip browser storage.
            </p>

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
                ₹{itinerary.budget.toLocaleString('en-IN')}
              </p>

              <p>
                <strong>Preference:</strong>{' '}
                {itinerary.preference}
              </p>

            </div>

            <div className="planner-result-actions">

              <button
                onClick={() => navigate('/my-trips')}
              >
                View My Trips →
              </button>

              <button
                onClick={resetForm}
              >
                Plan Another Trip
              </button>

              <Link to="/" className="planner-home-link">
                Back to Home
              </Link>

            </div>

            <p className="planner-ai-notice">
              AI-generated daily itineraries will be added
              in our upcoming development stage.
            </p>

          </section>

        )}

      </section>

    </div>
  )
}

export default TripPlanner
