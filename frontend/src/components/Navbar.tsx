import { useState, type ChangeEvent } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { DollarSign, Home, Languages, Search, User } from 'lucide-react'
import Brand from './Brand'

export default function Navbar() {
  const [rtl, setRtl] = useState(document.documentElement.dir === 'rtl')

  const changeLanguage = (event: ChangeEvent<HTMLSelectElement>) => {
    const isArabic = event.currentTarget.value === 'العربية'
    setRtl(isArabic)
    document.documentElement.dir = isArabic ? 'rtl' : 'ltr'
    document.documentElement.lang = isArabic ? 'ar' : 'en'
  }

  return <>
    <header className="header">
      <div className="nav-inner">
        <Brand />
        <nav className="desktop-nav">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/explore">Explore</NavLink>
          <NavLink to="/map">Map</NavLink>
          <NavLink to="/translate">Translate</NavLink>
          <NavLink to="/currency">Currency</NavLink>
        </nav>
        <div className="nav-actions">
          <select aria-label="Interface language" onChange={changeLanguage} defaultValue={rtl ? 'العربية' : 'English'}>
            <option>English</option>
            <option>العربية</option>
          </select>
          <Link className="profile-button" to="/profile" aria-label="Open profile"><User size={20} /></Link>
        </div>
      </div>
    </header>
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <NavLink to="/"><Home /><span>Home</span></NavLink>
      <NavLink to="/explore"><Search /><span>Explore</span></NavLink>
      <NavLink to="/translate"><Languages /><span>Translate</span></NavLink>
      <NavLink to="/currency"><DollarSign /><span>Currency</span></NavLink>
      <NavLink to="/profile"><User /><span>Profile</span></NavLink>
    </nav>
  </>
}
