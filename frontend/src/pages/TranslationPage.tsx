import { useEffect, useRef, useState } from 'react'
import { Copy, Mic, MicOff } from 'lucide-react'
import { API_URL } from '../config'

const languages = ['Arabic', 'English', 'Chinese', 'Hindi', 'French', 'Russian', 'German', 'Spanish', 'Urdu']
const speechLocales: Record<string, string> = {
  Arabic: 'ar-SA',
  English: 'en-US',
  Chinese: 'zh-CN',
  Hindi: 'hi-IN',
  French: 'fr-FR',
  Russian: 'ru-RU',
  German: 'de-DE',
  Spanish: 'es-ES',
  Urdu: 'ur-PK',
}

type SpeechRecognitionResultLike = {
  readonly length: number
  readonly [index: number]: { readonly transcript: string }
}

type SpeechRecognitionEventLike = Event & {
  readonly results: {
    readonly length: number
    readonly [index: number]: SpeechRecognitionResultLike
  }
}

type SpeechRecognitionErrorEventLike = Event & { readonly error: string }

type SpeechRecognitionLike = {
  lang: string
  continuous: boolean
  interimResults: boolean
  onresult: ((event: SpeechRecognitionEventLike) => void) | null
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null
  onend: (() => void) | null
  start: () => void
  stop: () => void
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionLike

export default function TranslationPage() {
  const [from, setFrom] = useState('English')
  const [to, setTo] = useState('Arabic')
  const [text, setText] = useState('')
  const [result, setResult] = useState('')
  const [listening, setListening] = useState(false)
  const [speechError, setSpeechError] = useState('')
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null)

  useEffect(() => () => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
  }, [])

  const startVoiceInput = () => {
    setSpeechError('')
    const speechWindow = window as Window & {
      SpeechRecognition?: SpeechRecognitionConstructor
      webkitSpeechRecognition?: SpeechRecognitionConstructor
    }
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition

    if (!Recognition) {
      setSpeechError('Voice input is not supported in this browser. Try a recent version of Chrome or Edge.')
      return
    }

    const recognition = new Recognition()
    recognition.lang = speechLocales[from] || 'en-US'
    recognition.continuous = false
    recognition.interimResults = true
    recognition.onresult = event => {
      const transcripts: string[] = []
      for (let index = 0; index < event.results.length; index += 1) {
        transcripts.push(event.results[index][0]?.transcript ?? '')
      }
      setText(transcripts.join(''))
    }
    recognition.onerror = event => {
      const errors: Record<string, string> = {
        'not-allowed': 'Microphone access is blocked. Allow microphone access in your browser settings.',
        'service-not-allowed': 'The browser speech-recognition service is unavailable.',
        'no-speech': 'No speech was detected. Try again.',
        'audio-capture': 'No microphone was found. Check your microphone and try again.',
        network: 'Voice recognition needs an internet connection in this browser.',
      }
      if (event.error !== 'aborted') setSpeechError(errors[event.error] || 'Voice input failed. Please try again.')
      setListening(false)
    }
    recognition.onend = () => {
      setListening(false)
      if (recognitionRef.current === recognition) recognitionRef.current = null
    }

    recognitionRef.current = recognition
    try {
      recognition.start()
      setListening(true)
    } catch (error) {
      recognitionRef.current = null
      setSpeechError(error instanceof Error ? error.message : 'Could not start voice input. Check microphone permissions and try again.')
    }
  }

  const stopVoiceInput = () => {
    recognitionRef.current?.stop()
  }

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
        <div className="translation-input" dir={from === 'Arabic' ? 'rtl' : 'ltr'}>
          <textarea value={text} onChange={event => setText(event.target.value)} placeholder="Enter text..." />
          <button
            type="button"
            className={`voice-input${listening ? ' listening' : ''}`}
            onClick={listening ? stopVoiceInput : startVoiceInput}
            aria-label={listening ? 'Stop voice input' : 'Start voice input'}
            aria-pressed={listening}
          >
            {listening ? <MicOff size={17} /> : <Mic size={17} />}
            <span>{listening ? 'Listening…' : 'Speak'}</span>
          </button>
        </div>
        <div className="result" dir={to === 'Arabic' ? 'rtl' : 'ltr'}>
          {result || 'Translation will appear here'}
          {result && <button onClick={() => navigator.clipboard.writeText(result)}><Copy size={17} /> Copy</button>}
        </div>
      </div>
      {speechError && <p className="voice-input-error" role="alert">{speechError}</p>}
      <button className="primary" onClick={translate}>Translate</button>
    </div>
  </div>
}
