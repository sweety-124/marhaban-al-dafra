import { useState } from 'react'
import { API_URL } from '../config'

export default function CurrencyPage() {
  const [amount, setAmount] = useState('100')
  const [currency, setCurrency] = useState('USD')
  const [result, setResult] = useState<number | null>(null)
  const [status, setStatus] = useState('Enter an amount to convert')

  const convert = async () => {
    try {
      const response = await fetch(`${API_URL}/api/currency?amount=${amount}&from=${currency}`)
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      setResult(data.result)
      setStatus(data.updated)
    } catch (error) {
      setStatus(`Live rates unavailable: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return <div className="container page tool-page">
    <p className="eyebrow brown">PLAN WITH CONFIDENCE</p>
    <h1>Currency converter</h1>
    <div className="currency-card">
      <label>Amount<input type="number" min="0" value={amount} onChange={event => setAmount(event.target.value)} /></label>
      <label>From<select value={currency} onChange={event => setCurrency(event.target.value)}>
        {['USD', 'EUR', 'GBP', 'INR', 'CNY', 'RUB'].map(code => <option key={code}>{code}</option>)}
      </select></label>
      <div className="to-aed"><span>To</span><b>AED</b></div>
      <button className="primary" onClick={convert}>Convert</button>
      {result !== null && <div className="conversion">{amount} {currency} = <b>{result.toFixed(2)} AED</b></div>}
      <p className="rate-note">{status}. Rates are indicative and may differ from actual payment rates. <a href="https://www.exchangerate-api.com" target="_blank" rel="noreferrer">Rates by Exchange Rate API</a>.</p>
    </div>
  </div>
}
