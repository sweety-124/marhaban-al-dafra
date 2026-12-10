import { Link } from 'react-router-dom'
import { Heart, MapPin, Star } from 'lucide-react'
import type { Business, ListingActions } from '../types'

type BusinessCardProps = ListingActions & {
  business: Business
}

export default function BusinessCard({ business, saved, toggle }: BusinessCardProps) {
  const isSaved = saved.includes(business.slug)

  return <article className="business-card">
    <Link className="card-image" to={`/business/${business.slug}`}><img src={business.image} alt={business.name} /></Link>
    <button className={`heart ${isSaved ? 'active' : ''}`} onClick={() => toggle(business.slug)} aria-label="Save to favourites">
      <Heart size={19} fill={isSaved ? 'currentColor' : 'none'} />
    </button>
    <div className="card-body">
      <div className="card-meta">
        <span>{business.category}</span>
        <span className="rating"><Star size={14} fill="currentColor" /><b>{business.rating}</b> ({business.reviews})</span>
      </div>
      <h3><Link to={`/business/${business.slug}`}>{business.name}</Link></h3>
      <p><MapPin size={14} />{business.location}</p>
      <Link className="details" to={`/business/${business.slug}`}>View Details <span>→</span></Link>
    </div>
  </article>
}
