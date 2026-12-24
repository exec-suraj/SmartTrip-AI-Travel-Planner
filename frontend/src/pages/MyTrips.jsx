import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './MyTrips.css'

// Format date safely
function formatDate(date) {
  if (!date) return 'Not available'

  const [year, month, day] = date.split('-').map(Number)

  if (!year || !month || !day) return date

  return new Date(year, month - 1, day).toLocaleDateString(
    'en-IN',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }
  )
}

// Format budget
function formatBudget(budget) {
  return Number(budget || 0).toLocaleString('en-IN')
}

// Main My Trips component
function MyTrips() {

  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load trips from localStorage
  useEffect(() => {
    try {
      const savedTrips = JSON.parse(
        localStorage.getItem('smarttrip_trips') || '[]'
      )

      if (!Array.isArray(savedTrips)) {
        throw new Error('Invalid saved trips data.')
      }

      setTrips(savedTrips)

    } catch (err) {
      console.error('Unable to load trips:', err)

      setError(
        'Unable to load your saved trips. Please check your browser storage.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  // Delete a saved trip
  const deleteTrip = (tripId) => {

    const confirmed = window.confirm(
      'Are you sure you want to delete this trip?'
    )

    if (!confirmed) return

    try {
      const updatedTrips = trips.filter(
        (trip) => trip.id !== tripId
      )

      localStorage.setItem(
        'smarttrip_trips',
        JSON.stringify(updatedTrips)
      )

      setTrips(updatedTrips)
      setError('')

    } catch (err) {
      console.error('Unable to delete trip:', err)

      setError(
        'Unable to delete this trip. Please try again.'
      )
    }
  }

  // Loading screen
  if (loading) {
    return (
      <div className="mytrips-page">
        <div className="mytrips-empty">
          <h2>Loading your trips...</h2>
        </div>
      </div>
    )
  }

  return (

    <div className="mytrips-page">

      {/* NAVIGATION BAR */}
      <nav className="mytrips-navbar">

        <Link to="/" className="mytrips-logo">
          🌍 SmartTrip
        </Link>

        <div className="mytrips-navlinks">

          <Link to="/">
            Home
          </Link>

          <Link to="/explore">
            Explore
          </Link>

          <Link to="/planner">
            Plan a Trip
          </Link>

        </div>

      </nav>

      {/* HEADER */}
      <header className="mytrips-header">

        <span>YOUR PERSONAL TRAVEL SPACE</span>

        <h1>
          My Trips ✈️
        </h1>

        <p>
          All your travel plans and AI-generated itineraries in one place.
        </p>

      </header>

      {/* MAIN CONTENT */}
      <section className="mytrips-container">

        {/* Error message */}
        {error && (
          <div className="planner-error" role="alert">
            {error}
          </div>
        )}

        {/* No trips found */}
        {trips.length === 0 ? (

          <div className="mytrips-empty">

            <div className="empty-icon">
              🧳
            </div>

            <h2>
              No trips planned yet!
            </h2>

            <p>
              Your next adventure is waiting.
              Start creating your personalized travel plan with SmartTrip AI.
            </p>

            <Link
              to="/planner"
              className="create-trip-btn"
            >
              Plan My First Trip →
            </Link>

          </div>

        ) : (

          <>

            {/* TRIP SUMMARY */}
            <div className="mytrips-summary">

              <h2>
                Your Saved Adventures 🌎
              </h2>

              <p>
                {trips.length} saved {trips.length === 1 ? 'trip' : 'trips'}
              </p>

            </div>

            {/* SAVED TRIP CARDS */}
            <div className="mytrips-grid">

              {trips.map((trip, index) => (

                <article
                  className="mytrip-card"
                  key={trip.id || index}
                >

                  <div className="mytrip-info">

                    <span className="saved-label">
                      {trip.aiItinerary
                        ? '✨ AI-GENERATED TRIP'
                        : 'SAVED TRIP'}
                    </span>

                    <h2>
                      📍 {trip.destination}
                    </h2>

                    <p>
                      <strong>Starting City:</strong>{' '}
                      {trip.startingCity || 'Not specified'}
                    </p>

                    <p>
                      <strong>Start Date:</strong>{' '}
                      {formatDate(trip.startDate)}
                    </p>

                    <p>
                      <strong>End Date:</strong>{' '}
                      {formatDate(trip.endDate)}
                    </p>

                    <p>
                      <strong>Duration:</strong>{' '}
                      {trip.days || 'N/A'} days
                    </p>

                    <p>
                      <strong>Travellers:</strong>{' '}
                      {trip.travelers || 'N/A'}
                    </p>

                    <p>
                      <strong>Total Budget:</strong>{' '}
                      ₹{formatBudget(trip.budget)}
                    </p>

                    <p>
                      <strong>Travel Preference:</strong>{' '}
                      {trip.preference || 'Not specified'}
                    </p>

                    {/* AI ITINERARY */}
                    {trip.aiItinerary && (

                      <details className="saved-itinerary">

                        <summary>
                          View AI-Generated Itinerary ✨
                        </summary>

                        <pre>
                          {trip.aiItinerary}
                        </pre>

                      </details>

                    )}

                    {/* Delete Button */}
                    <button
                      type="button"
                      className="delete-trip-btn"
                      onClick={() => deleteTrip(trip.id)}
                    >
                      Delete Trip
                    </button>

                  </div>

                </article>

              ))}

            </div>

            {/* ADD MORE TRIPS */}
            <div className="add-more-trips">

              <Link
                to="/planner"
                className="create-trip-btn"
              >
                + Plan Another Trip
              </Link>

            </div>

          </>

        )}

      </section>

      {/* FOOTER */}
      <footer className="trips-footer">
        <p>
          © 2026 SmartTrip. Explore the world smarter.
        </p>
      </footer>

    </div>

  )
}

export default MyTrips