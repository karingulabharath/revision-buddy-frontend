import React, { useState } from 'react'

export default function ChatBox({ selected }) {
  const [q, setQ] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  async function send() {
    if (!q.trim()) return
    const userMsg = { from: 'user', text: q }
    setMessages(m => [...m, userMsg])
    setLoading(true)
    try {
      const res = await fetch('http://localhost:4000/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: selected?.id, question: q }) })
      const j = await res.json()
      setLoading(false)
      if (j.ok) setMessages(m => [...m, { from: 'bot', text: j.answer }])
      else setMessages(m => [...m, { from: 'bot', text: 'Sorry, failed to fetch answer.' }])
    } catch (e) {
      setLoading(false)
      setMessages(m => [...m, { from: 'bot', text: 'Error contacting server.' }])
    }
    setQ('')
  }

  return (
    <div className="mt-4 bg-white p-3 rounded">
      <h4 className="font-medium">Ask (virtual teacher)</h4>
      <div className="mt-2 h-40 overflow-auto p-2 border rounded bg-slate-50">
        {messages.map((m, i) => (
          <div key={i} className={`mb-2 ${m.from === 'user' ? 'text-right' : 'text-left'}`}>
            <div className={`inline-block p-2 rounded ${m.from === 'user' ? 'bg-blue-600 text-white' : 'bg-white text-slate-800'}`}>{m.text}</div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex gap-2">
        <input value={q} onChange={e => setQ(e.target.value)} className="flex-1 p-2 border rounded" placeholder={selected ? 'Ask a question related to the selected PDF' : 'Select a PDF first'} />
        <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={send} disabled={!selected || loading}>{loading ? '...' : 'Send'}</button>
      </div>
    </div>
  )
}
