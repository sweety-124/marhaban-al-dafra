import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Brand from './Brand'
import Navbar from './Navbar'

export default function Layout({ children }: { children: ReactNode }) {
  return <div className="app-shell">
    <Navbar />
    <main>{children}</main>
    <footer>
      <div className="footer-inner">
        <div><Brand footer /><p>Discover Local. Connect Across Languages. Experience Dhafra.</p></div>
        <div className="footer-links">
          <Link to="/currency">Currency Converter</Link>
          <Link to="/welcome">Welcome to Al Dhafra</Link>
          <Link to="/register">Register a business</Link>
        </div>
      </div>
    </footer>
  </div>
}
