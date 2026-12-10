import { useState } from 'react'
import { Link } from 'react-router-dom'
import { User } from 'lucide-react'

export default function ProfileLogin() {
  const [logged, setLogged] = useState(false)

  return <div className="container page auth">
    <div className="auth-card">
      {logged
        ? <>
          <User /><h1>Your profile</h1><p>Demo visitor account</p>
          <div className="profile-links">
            <Link className="primary" to="/register">Register a business</Link>
            <Link to="/saved">View saved businesses</Link>
          </div>
        </>
        : <>
          <p className="eyebrow brown">WELCOME</p>
          <h1>Sign in or create an account</h1>
          <form onSubmit={event => { event.preventDefault(); setLogged(true) }}>
            <label>Email<input type="email" required defaultValue="visitor@example.com" /></label>
            <label>Password<input type="password" required defaultValue="demo" /></label>
            <button className="primary">Continue</button>
          </form>
        </>}
    </div>
  </div>
}
