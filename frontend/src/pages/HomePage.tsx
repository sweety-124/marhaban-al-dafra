import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import BusinessCard from '../components/BusinessCard'
import SearchBox from '../components/SearchBox'
import { businesses, categories } from '../data/mockData'
import type { ListingActions } from '../types'

export default function HomePage({ saved, toggle }: ListingActions) {
  return <>
    <section className="hero-section">
      <img src="https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1800&q=85" alt="Golden dunes of the Liwa desert at sunset" />
      <div className="hero-overlay">
        <p className="eyebrow"><MapPin size={15} /> Al Dhafra, Abu Dhabi</p>
        <h1>Welcome to Al Dhafra!</h1>
        <h2>Discover the Hidden<br />Treasures of Dhafra.</h2>
        <p>Explore local shops, traditional products and unforgettable experiences.</p>
        <Link className="primary" to="/explore">Explore Now <span>→</span></Link>
      </div>
    </section>
    <div className="container">
      <SearchBox />
      <section>
        <div className="section-heading">
          <div><p>Find your favourite</p><h2>Explore by Category</h2></div>
          <Link to="/explore">View all →</Link>
        </div>
        <div className="category-grid">
          {categories.map(category => <Link className="category-card" to={`/explore?cat=${encodeURIComponent(category.name)}`} key={category.name}>
            <img src={category.image} alt={category.name} />
            <span>{category.name}</span>
          </Link>)}
        </div>
      </section>
      <section>
        <div className="section-heading">
          <div><p>Local favourites</p><h2>Popular Businesses</h2></div>
          <Link to="/explore">See all businesses →</Link>
        </div>
        <div className="business-grid">
          {businesses.slice(0, 3).map(business => <BusinessCard key={business.id} business={business} saved={saved} toggle={toggle} />)}
        </div>
      </section>
      <section className="story-grid">
        <Link to="/business/oasis-farm-experiences">
          <img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80" />
          <div><small>LOCAL EXPERIENCE</small><b>Take a walk through a date palm oasis</b></div>
        </Link>
        <Link to="/business/emirati-craft-corner">
          <img src="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=900&q=80" />
          <div><small>TRADITIONAL PRODUCTS</small><b>Discover Emirati palm weaving</b></div>
        </Link>
      </section>
    </div>
    <section className="cta">
      <h2>Support Local. Discover Something Special.</h2>
      <p>Find the people, flavours and traditions that make Dhafra unique.</p>
      <Link to="/explore">Explore Businesses <span>→</span></Link>
    </section>
  </>
}
