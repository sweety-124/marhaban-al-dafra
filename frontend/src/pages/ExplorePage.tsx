import { useMemo, useState } from 'react'
import { Search, ShoppingBag } from 'lucide-react'
import BusinessCard from '../components/BusinessCard'
import { businesses, categories } from '../data/mockData'
import type { ListingActions } from '../types'

export default function ExplorePage({ saved, toggle }: ListingActions) {
  const params = new URLSearchParams(location.search)
  const [query, setQuery] = useState(params.get('q') || '')
  const [category, setCategory] = useState(params.get('cat') || '')
  const filtered = useMemo(() => businesses.filter(business =>
    (!category || business.category === category) &&
    (!query || `${business.name} ${business.category} ${business.location}`.toLowerCase().includes(query.toLowerCase()))
  ), [query, category])

  return <div className="container page">
    <p className="eyebrow brown">DISCOVER AL DHAFRA</p>
    <h1>Explore local businesses</h1>
    <div className="filters">
      <label><Search size={18} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search name, product or keyword" /></label>
      <select value={category} onChange={event => setCategory(event.target.value)}>
        <option value="">All categories</option>
        {categories.map(item => <option key={item.name}>{item.name}</option>)}
      </select>
    </div>
    {filtered.length
      ? <div className="business-grid">{filtered.map(business => <BusinessCard key={business.id} business={business} saved={saved} toggle={toggle} />)}</div>
      : <div className="empty"><ShoppingBag /><h2>No businesses found</h2><p>Try another category or search term.</p></div>}
  </div>
}
