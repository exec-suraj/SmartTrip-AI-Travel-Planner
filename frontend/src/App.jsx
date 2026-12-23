import './App.css'

function App() {
  return (
    <div className="website">

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          🌍 SmartTrip
        </div>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Explore</a>
          <a href="#">My Trips</a>
          <a href="#">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="tagline">YOUR JOURNEY STARTS HERE</p>

          <h1>
            Explore the World.<br />
            Create Your Story.
          </h1>

          <p className="hero-description">
            Discover amazing destinations and create personalized
            travel plans with the power of AI.
          </p>

          <button className="explore-btn">
            Start Planning →
          </button>

        </div>
      </section>
      {/* Popular Destinations Section */}
      <section className="destinations-section">

        <div className="section-heading">
          <p>DISCOVER NEW PLACES</p>
          <h2>Popular Destinations</h2>
          <span>Find your next favourite destination.</span>
        </div>

        <div className="destination-container">

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600"
              alt="Switzerland"
            />
            <div className="destination-info">
              <h3>Switzerland</h3>
              <p>Explore beautiful mountains and peaceful lakes.</p>
              <button>Explore →</button>
            </div>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600"
              alt="Bali"
            />
            <div className="destination-info">
              <h3>Bali, Indonesia</h3>
              <p>Enjoy tropical beaches and amazing sunsets.</p>
              <button>Explore →</button>
            </div>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600"
              alt="Paris"
            />
            <div className="destination-info">
              <h3>Paris, France</h3>
              <p>Experience romance, art and beautiful streets.</p>
              <button>Explore →</button>
            </div>
          </div>

          <div className="destination-card">
            <img
              src="https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=600"
              alt="Goa"
            />
            <div className="destination-info">
              <h3>Goa, India</h3>
              <p>Relax on beaches and enjoy coastal adventures.</p>
              <button>Explore →</button>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

export default App