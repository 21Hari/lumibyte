import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchSession, sendMessageToSession } from '../services/api.js'
import AnswerBlock from '../components/AnswerBlock.jsx'

const ChatPage = () => {
  const { sessionId } = useParams()
  const [loading, setLoading] = useState(true)
  const [history, setHistory] = useState([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    if (!sessionId) return
    setLoading(true)
    fetchSession(sessionId)
      .then(json => setHistory(Array.isArray(json.history) ? json.history : []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false))
  }, [sessionId])

  const handleSend = async () => {
    if (!input.trim()) return
    const q = input
    setInput('')
    setSending(true)
    setHistory(prev => [...prev, { sender: 'user', text: q }])
    try {
      const res = await sendMessageToSession(sessionId, q)
      setHistory(prev => [...prev, { sender: 'assistant', text: res.text, answer: res.answer }])
    } catch (err) {
      setHistory(prev => [...prev, { sender: 'system', text: 'Error sending message.' }])
    }
    setSending(false)
  }

  return (
    <div className="max-w-4xl mx-auto h-full flex flex-col">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">Chat Session</h1>
        <p className="text-sm text-muted">Session ID: {sessionId}</p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto pr-2">
        {loading ? <div>Loading...</div> : history.length === 0 ? <div className="text-muted">No messages yet — ask a question below.</div> : history.map((m, i) => (
          <div key={i}>{m.sender === 'user' ? (
            <div className="p-3 bg-accent text-white rounded w-fit max-w-[80%]"><div className="text-xs opacity-80 mb-1">You</div><div>{m.text}</div></div>
          ) : m.sender === 'assistant' ? (
            <div className="p-3"><AnswerBlock answer={m.answer} /></div>
          ) : (
            <div className="p-3 text-muted">{m.text}</div>
          )}</div>
        ))}
      </div>

      <div className="mt-4 border-t border-border pt-4 flex gap-3">
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask something..." className="flex-1 p-3 rounded border border-border bg-surface" />
        <button onClick={handleSend} disabled={!input.trim() || sending} className="px-4 py-2 rounded btn-primary">{sending ? '...' : 'Send'}</button>
      </div>
    </div>
  )
}

export default ChatPage
