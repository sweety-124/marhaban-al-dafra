import { Link } from 'react-router-dom'

export default function Brand({ footer = false }: { footer?: boolean }) {
  return <Link className={`brand ${footer ? 'footer-brand' : ''}`} to="/">
    <span className="brand-mark">م</span><span><b>Marhaban Dhafra</b><small>مرحباً بالظفرة</small></span>
  </Link>
}
