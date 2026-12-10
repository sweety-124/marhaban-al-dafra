import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'

type SearchBoxProps = {
  initial?: string
  category?: string
}

export default function SearchBox({ initial = '', category = '' }: SearchBoxProps) {
  const [query, setQuery] = useState(initial)
  const navigate = useNavigate()

  const search = () => navigate(`/explore?q=${encodeURIComponent(query)}&cat=${encodeURIComponent(category)}`)

  return <form className="search-box" onSubmit={event => { event.preventDefault(); search() }}>
    <Search size={20} />
    <input value={query} onChange={event => setQuery(event.target.value)} placeholder="What would you like to discover?" aria-label="Search businesses" />
    <button type="button" onClick={search}>Search</button>
  </form>
}
