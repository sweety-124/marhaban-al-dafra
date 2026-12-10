import { useState } from 'react'
import { ShoppingBag } from 'lucide-react'
import { categories } from '../data/mockData'

export default function RegistrationPage() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) return <div className="container page empty"><ShoppingBag /><h1>Submission received</h1><p>Your fictional listing is pending administrator approval.</p></div>

  return <div className="container page registration">
    <p className="eyebrow brown">GROW WITH DHAFRA</p>
    <h1>Register your business</h1>
    <form onSubmit={event => { event.preventDefault(); setSubmitted(true) }}>
      <label>Business name *<input required /></label>
      <label>Business name in Arabic<input dir="rtl" /></label>
      <label>Category<select required><option value="">Select category</option>{categories.map(category => <option key={category.name}>{category.name}</option>)}</select></label>
      <label>Description<textarea required minLength={20} /></label>
      <div className="form-row">
        <label>Contact phone<input type="tel" /></label>
        <label>WhatsApp number<input type="tel" /></label>
      </div>
      <label>Location description *<input required placeholder="Area, landmark or coordinates" /></label>
      <label>Upload photographs<input type="file" accept="image/*" multiple /></label>
      <button className="primary">Submit for approval</button>
    </form>
  </div>
}
