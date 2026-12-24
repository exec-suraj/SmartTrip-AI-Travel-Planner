
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

// Import all pages
import Login from './pages/Login'
import Register from './pages/Register'
import MyTrips from './pages/MyTrips'
import Explore from './pages/Explore'
import TripPlanner from './pages/TripPlanner'

// HOME PAGE
function Home() {
  return (
    <div className="website">

      {/* NAVIGATION BAR */}
      <nav className="navbar">
        <Link to="/" className="logo">
          🌍 SmartTrip
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/planner">Plan a Trip</Link>
          <Link to="/my-trips">My Trips</Link>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <Link to="/login" className="login-btn">
            Login
          </Link>

          <Link to="/register" className="signup-btn">
            Sign Up
          </Link>
        </div>
      </nav>

      {/* HOME HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Explore the World with SmartTrip</h1>

          <p>
            Discover amazing destinations, plan your perfect journey,
            and create unforgettable travel memories.
          </p>

          <Link to="/explore" className="explore-btn">
            Explore Destinations →
          </Link>

          <Link to="/planner" className="explore-btn">
            Start Planning →
          </Link>
        </div>
      </section>

      {/* FEATURED DESTINATIONS */}
      <section className="destinations-section" id="destinations">
        <h2>Popular Destinations</h2>

        <p>
          Find inspiration for your next adventure.
        </p>

        <div className="destination-container">

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800"
              alt="Bali"
            />
            <h3>Bali, Indonesia</h3>
            <p>Enjoy beautiful beaches and tropical landscapes.</p>
            <Link to="/explore">Explore More</Link>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800"
              alt="Paris"
            />
            <h3>Paris, France</h3>
            <p>Discover romantic streets and iconic landmarks.</p>
            <Link to="/explore">Explore More</Link>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800"
              alt="Switzerland"
            />
            <h3>Switzerland</h3>
            <p>Experience stunning mountains and peaceful scenery.</p>
            <Link to="/explore">Explore More</Link>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800"
              alt="Goa"
            />
            <h3>Goa, India</h3>
            <p>Relax on sunny beaches and enjoy coastal views.</p>
            <Link to="/explore">Explore More</Link>
          </div>

        </div>

        <Link to="/explore" className="explore-btn">
          View All Destinations →
        </Link>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about-section">
        <h2>About SmartTrip</h2>

        <p>
          SmartTrip helps travelers discover destinations and organize
          their travel plans in one place. Explore destinations, create
          your trips, and make your next journey memorable.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 SmartTrip. All rights reserved.</p>
      </footer>

    </div>
  )
}

// MAIN APP
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* EXPLORE DESTINATIONS */}
        <Route path="/explore" element={<Explore />} />

        {/* TRIP PLANNER */}
        <Route path="/planner" element={<TripPlanner />} />

        {/* LOGIN */}
        <Route path="/login" element={<Login />} />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />

        {/* MY TRIPS */}
        <Route path="/my-trips" element={<MyTrips />} />

        {/* UNKNOWN URL */}
        <Route path="*" element={<Home />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App
