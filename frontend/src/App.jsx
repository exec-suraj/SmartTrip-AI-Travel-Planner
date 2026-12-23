import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'

import Login from './pages/Login'
import Register from './pages/Register'
import MyTrips from './pages/MyTrips'

function Home() {
  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <Link to="/" className="logo">
          🌍 SmartTrip
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#destinations">Explore</a>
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

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="tagline">
            YOUR JOURNEY STARTS HERE
          </p>

          <h1>
            Explore the World.<br />
            Create Your Story.
          </h1>

          <p className="hero-description">
            Discover amazing destinations and create personalized
            travel plans with the power of AI.
          </p>

          <Link to="/register" className="explore-btn">
            Start Planning →
          </Link>

        </div>
      </section>

      {/* Popular Destinations */}
      <section className="destinations-section" id="destinations">

        <div className="section-heading">
          <p>DISCOVER NEW PLACES</p>
          <h2>Popular Destinations</h2>
          <span>Find your next favourite destination.</span>
        </div>

        <div className="destination-container">

          {/* Switzerland */}
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600"
              alt="Switzerland"
            />

            <div className="destination-info">
              <h3>Switzerland</h3>
              <p>Explore beautiful mountains and peaceful lakes.</p>
              <Link to="/register">Explore →</Link>
            </div>
          </div>

          {/* Bali */}
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
              alt="Bali"
            />

            <div className="destination-info">
              <h3>Bali, Indonesia</h3>
              <p>Enjoy tropical beaches and amazing sunsets.</p>
              <Link to="/register">Explore →</Link>
            </div>
          </div>

          {/* Paris */}
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
              alt="Paris"
            />

            <div className="destination-info">
              <h3>Paris, France</h3>
              <p>Experience romance, art and beautiful streets.</p>
              <Link to="/register">Explore →</Link>
            </div>
          </div>

          {/* Goa */}
          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
              alt="Goa"
            />

            <div className="destination-info">
              <h3>Goa, India</h3>
              <p>Relax on beaches and enjoy coastal adventures.</p>
              <Link to="/register">Explore →</Link>
            </div>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <h2>About SmartTrip</h2>
        <p>
          Your journey, planned smarter with AI.
        </p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 SmartTrip. Explore the world smarter.</p>
      </footer>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/my-trips" element={<MyTrips />} />

      </Routes>
    </BrowserRouter>
  )
}

export default App