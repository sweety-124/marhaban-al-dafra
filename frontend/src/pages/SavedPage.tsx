import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import BusinessCard from '../components/BusinessCard'
import { businesses } from '../data/mockData'
import type { ListingActions } from '../types'

export default function SavedPage({ saved, toggle }: ListingActions) {
  const items = businesses.filter(business => saved.includes(business.slug))

  return <div className="container page">
    <p className="eyebrow brown">YOUR COLLECTION</p>
    <h1>Saved businesses</h1>
    {items.length
      ? <div className="business-grid">{items.map(business => <BusinessCard key={business.id} business={business} saved={saved} toggle={toggle} />)}</div>
      : <div className="empty"><Heart /><h2>No saved businesses yet</h2><p>Tap the heart on any listing to save it.</p><Link className="primary" to="/explore">Explore businesses</Link></div>}
  </div>
}
