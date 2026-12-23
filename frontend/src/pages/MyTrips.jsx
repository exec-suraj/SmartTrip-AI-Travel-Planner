import './MyTrips.css'

function MyTrips() {
  const trips = [
    {
      destination: 'Goa, India',
      date: '15 January 2027',
      duration: '4 Days',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800'
    },
    {
      destination: 'Paris, France',
      date: '10 February 2027',
      duration: '5 Days',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800'
    },
    {
      destination: 'Bali, Indonesia',
      date: '20 March 2027',
      duration: '6 Days',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800'
    }
  ]

  return (
    <div className="mytrips-page">
      <header className="mytrips-header">
        <h1>My Trips ✈️</h1>
        <p>All your travel plans in one place.</p>
      </header>

      <section className="mytrips-container">
        {trips.map((trip, index) => (
          <div className="mytrip-card" key={index}>
            <img src={trip.image} alt={trip.destination} />

            <div className="mytrip-info">
              <h2>{trip.destination}</h2>
              <p>📅 {trip.date}</p>
              <p>🕒 {trip.duration}</p>
              <button>View Trip</button>
            </div>
          </div>
        ))}
      </section>

      <div className="mytrips-empty">
        <p>Want to plan another adventure?</p>
        <a href="/">Explore destinations</a>
      </div>
    </div>
  )
}

export default MyTrips