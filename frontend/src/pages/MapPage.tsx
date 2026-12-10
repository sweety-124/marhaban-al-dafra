import { Link } from 'react-router-dom'
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet'
import { businesses } from '../data/mockData'
import type { Business } from '../types'

type LocatedBusiness = Business & { lat: number; lng: number }

const locatedBusinesses = businesses.filter((business): business is LocatedBusiness =>
  business.lat !== undefined && business.lng !== undefined
)

export default function MapPage() {
  const mapProps = { center: [23.45, 53.7] as [number, number], zoom: 8, scrollWheelZoom: true, style: { height: '520px', width: '100%' } }

  return <div className="map-page">
    <div className="map-heading">
      <p className="eyebrow brown">FIND US</p>
      <h1>Explore Al Dhafra</h1>
      <p>Fictional demonstration listings only; coordinates are illustrative.</p>
    </div>
    <MapContainer {...(mapProps as any)}>
      <TileLayer {...({ url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', attribution: '&copy; OpenStreetMap contributors' } as any)} />
      {locatedBusinesses.map(business => <Marker key={business.id} position={[business.lat, business.lng]}>
        <Popup>
          <b>{business.name}</b><br />
          <span>Fictional listing</span><br />
          <Link to={`/business/${business.slug}`}>View profile</Link>
        </Popup>
      </Marker>)}
    </MapContainer>
  </div>
}
