
import React, { useMemo, useState } from 'react';
import './Explore.css';

const destinations = [
  {
    id: 1,
    name: 'Bali',
    country: 'Indonesia',
    category: 'Beach',
    budget: 'Medium',
    price: 45000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900',
    description: 'Discover tropical beaches, temples and beautiful sunsets.'
  },
  {
    id: 2,
    name: 'Paris',
    country: 'France',
    category: 'City',
    budget: 'High',
    price: 85000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900',
    description: 'Experience romantic streets, art, culture and delicious food.'
  },
  {
    id: 3,
    name: 'Switzerland',
    country: 'Switzerland',
    category: 'Mountain',
    budget: 'High',
    price: 110000,
    rating: 5.0,
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900',
    description: 'Enjoy breathtaking mountains, lakes and scenic train rides.'
  },
  {
    id: 4,
    name: 'Goa',
    country: 'India',
    category: 'Beach',
    budget: 'Low',
    price: 15000,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900',
    description: 'Relax on sunny beaches and enjoy coastal adventures.'
  },
  {
    id: 5,
    name: 'Dubai',
    country: 'UAE',
    category: 'City',
    budget: 'High',
    price: 65000,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900',
    description: 'Explore modern architecture, shopping and desert safaris.'
  },
  {
    id: 6,
    name: 'Manali',
    country: 'India',
    category: 'Mountain',
    budget: 'Low',
    price: 12000,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900',
    description: 'Experience mountain views, adventure and peaceful valleys.'
  }
];

function Explore() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [budget, setBudget] = useState('All');

  const filteredDestinations = useMemo(() => {
    return destinations.filter((place) => {
      const matchesSearch =
        `${place.name} ${place.country}`.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === 'All' || place.category === category;

      const matchesBudget =
        budget === 'All' || place.budget === budget;

      return matchesSearch && matchesCategory && matchesBudget;
    });
  }, [search, category, budget]);

  const handleExplore = (place) => {
    alert(`You selected ${place.name}, ${place.country}! Trip planning will be available soon.`);
  };

  return (
    <div className="explore-page">

      <section className="explore-hero">
        <div className="explore-hero-content">
          <span className="explore-tag">DISCOVER THE WORLD</span>
          <h1>Find Your Next Adventure</h1>
          <p>
            Explore amazing destinations, discover new experiences
            and start planning your dream journey.
          </p>

          <div className="explore-search">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search destinations or countries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="explore-content">

        <div className="explore-heading">
          <div>
            <span className="explore-tag">YOUR NEXT JOURNEY</span>
            <h2>Popular Destinations</h2>
            <p>Choose a destination that matches your travel dreams.</p>
          </div>
          <span className="destination-count">
            {filteredDestinations.length} destinations
          </span>
        </div>

        <div className="explore-filters">
          <div className="filter-group">
            <label htmlFor="category-filter">Travel type</label>
            <select
              id="category-filter"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All types</option>
              <option value="Beach">Beach</option>
              <option value="Mountain">Mountain</option>
              <option value="City">City</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="budget-filter">Budget</label>
            <select
              id="budget-filter"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            >
              <option value="All">All budgets</option>
              <option value="Low">Low budget</option>
              <option value="Medium">Medium budget</option>
              <option value="High">High budget</option>
            </select>
          </div>

          <button
            className="reset-filter-btn"
            onClick={() => {
              setSearch('');
              setCategory('All');
              setBudget('All');
            }}
          >
            Reset filters
          </button>
        </div>

        <div className="explore-grid">
          {filteredDestinations.map((place) => (
            <article className="explore-card" key={place.id}>
              <div className="explore-image">
                <img src={place.image} alt={place.name} />
                <span className="category-badge">{place.category}</span>
                <span className="rating-badge">⭐ {place.rating}</span>
              </div>

              <div className="explore-card-info">
                <div className="place-title">
                  <h3>{place.name}</h3>
                  <span>📍 {place.country}</span>
                </div>

                <p>{place.description}</p>

                <div className="place-details">
                  <span>💰 From ₹{place.price.toLocaleString('en-IN')}</span>
                  <span>{place.budget} budget</span>
                </div>

                <button
                  className="explore-card-btn"
                  onClick={() => handleExplore(place)}
                >
                  Explore Destination →
                </button>
              </div>
            </article>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="no-destinations">
            <h3>No destinations found</h3>
            <p>Try another search or reset your filters.</p>
            <button
              onClick={() => {
                setSearch('');
                setCategory('All');
                setBudget('All');
              }}
            >
              Show all destinations
            </button>
          </div>
        )}

      </section>
    </div>
  );
}

export default Explore;
