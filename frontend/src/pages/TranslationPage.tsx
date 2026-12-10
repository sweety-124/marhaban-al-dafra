import { useState } from 'react'
import { Copy } from 'lucide-react'
import { API_URL } from '../config'

const languages = ['Arabic', 'English', 'Chinese', 'Hindi', 'French', 'Russian', 'German', 'Spanish', 'Urdu']

export default function TranslationPage() {
  const [from, setFrom] = useState('English')
  const [to, setTo] = useState('Arabic')
  const [text, setText] = useState('')
  const [result, setResult] = useState('')

  const translate = async () => {
    setResult('')
    try {
      const response = await fetch(`${API_URL}/api/translate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, source: from, target: to }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error)
      setResult(data.translatedText)
    } catch (error) {
      setResult(`Translation unavailable: ${error instanceof Error ? error.message : 'Unknown error'}`)
    }
  }

  return <div className="container page tool-page">
    <p className="eyebrow brown">COMMUNICATE</p>
    <h1>Translation tool</h1>
    <div className="translation-panel">
      <div className="translate-controls">
        <select value={from} onChange={event => setFrom(event.target.value)}>
          {languages.map(language => <option key={language}>{language}</option>)}
        </select>
        <button onClick={() => { setFrom(to); setTo(from) }}>⇄</button>
        <select value={to} onChange={event => setTo(event.target.value)}>
          {languages.map(language => <option key={language}>{language}</option>)}
        </select>
      </div>
      <div className="translate-columns">
        <textarea dir={from === 'Arabic' ? 'rtl' : 'ltr'} value={text} onChange={event => setText(event.target.value)} placeholder="Enter text..." />
        <div className="result" dir={to === 'Arabic' ? 'rtl' : 'ltr'}>
          {result || 'Translation will appear here'}
          {result && <button onClick={() => navigator.clipboard.writeText(result)}><Copy size={17} /> Copy</button>}
        </div>
      </div>
      <button className="primary" onClick={translate}>Translate</button>
    </div>
  </div>
}
