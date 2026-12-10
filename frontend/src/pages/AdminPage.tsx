import { useState } from 'react'
import { businesses } from '../data/mockData'

export default function AdminPage() {
  const [filter, setFilter] = useState('Pending')

  return <div className="container page">
    <p className="eyebrow brown">PROTECTED AREA</p>
    <h1>Administrator dashboard</h1>
    <div className="admin-stats">
      <div><b>5</b><span>Total listings</span></div>
      <div><b>3</b><span>Pending</span></div>
      <div><b>2</b><span>Approved</span></div>
    </div>
    <div className="filters">
      <select value={filter} onChange={event => setFilter(event.target.value)}>
        <option>Pending</option><option>Approved</option><option>Rejected</option>
      </select>
    </div>
    <div className="admin-list">
      {businesses.slice(0, 3).map(business => <article key={business.id}>
        <img src={business.image} />
        <div><b>{business.name}</b><span>{business.category} · {business.location}</span></div>
        <button onClick={() => alert('Listing approved (demo)')}>Approve</button>
        <button className="reject" onClick={() => alert('Listing rejected (demo)')}>Reject</button>
      </article>)}
    </div>
  </div>
}
