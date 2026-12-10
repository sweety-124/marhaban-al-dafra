import { Link, useParams } from 'react-router-dom'
import { Heart, MapPin, Share2, Star } from 'lucide-react'
import { QRCodeSVG } from 'qrcode.react'
import { businesses } from '../data/mockData'
import type { ListingActions } from '../types'

export default function ProfilePage({ saved, toggle }: ListingActions) {
  const { slug } = useParams()
  const business = businesses.find(item => item.slug === slug)

  if (!business) return <div className="container page empty"><h1>Business not found</h1><Link to="/explore">Return to Explore</Link></div>

  return <div className="container page profile">
    <div className="profile-hero">
      <img src={business.image} alt={business.name} />
      <div>
        <span className="tag">{business.category}</span>
        <h1>{business.name}</h1>
        <p className="arabic">{business.nameAr}</p>
        <p><Star size={16} fill="currentColor" /> {business.rating} ({business.reviews} reviews)</p>
      </div>
    </div>
    <div className="profile-layout">
      <section>
        <h2>About</h2><p>{business.description}</p>
        <h2>Opening hours</h2><p>{business.hours || 'Not provided'}</p>
        <h2>Location</h2><p><MapPin size={16} />{business.location}</p>
        {business.lat && <a className="primary" target="_blank" href={`https://www.google.com/maps/dir/?api=1&destination=${business.lat},${business.lng}`}>Get directions</a>}
      </section>
      <aside>
        <button className="outline" onClick={() => toggle(business.slug)}>
          <Heart size={18} fill={saved.includes(business.slug) ? 'currentColor' : 'none'} />
          {saved.includes(business.slug) ? 'Saved' : 'Save business'}
        </button>
        <button className="outline" onClick={async () => {
          if (navigator.share) await navigator.share({ title: business.name, url: window.location.href })
          else await navigator.clipboard.writeText(window.location.href)
        }}><Share2 size={18} />Share</button>
        <div className="qr"><QRCodeSVG value={window.location.href} size={130} /><span>Scan profile QR</span></div>
        {business.phones && <a className="whatsapp" href={`https://wa.me/${business.phones[0]}`}>Contact on WhatsApp</a>}
      </aside>
    </div>
  </div>
}
