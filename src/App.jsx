import React, { useEffect, useState } from 'react'
import PDFSelector from './components/PDFSelector'
import PDFViewer from './components/PDFViewer'
import QuizGenerator from './components/QuizGenerator'
import ChatBox from './components/ChatBox'
import Dashboard from './components/Dashboard'

export default function App() {
  const [selected, setSelected] = useState(null)
  const [uploads, setUploads] = useState([])

  async function loadUploads() {
    try {
      const res = await fetch('http://localhost:4000/api/uploads')
      const j = await res.json()
      setUploads(j)
      if (!selected && j.length) setSelected(j[0])
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => { loadUploads() }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow p-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">RevisionBuddy</h1>
        <div className="text-sm text-slate-500">AI-powered revision assistant</div>
      </header>

      <main className="p-4 grid grid-cols-1 lg:grid-cols-4 gap-4">
        <aside className="lg:col-span-1 bg-white p-4 rounded shadow">
          <PDFSelector uploads={uploads} onUploadSuccess={loadUploads} selected={selected} onSelect={setSelected} />
          <div className="mt-6">
            <Dashboard />
          </div>
        </aside>

        <section className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded shadow p-4 flex gap-4">
            <div className="flex-1">
              <PDFViewer selected={selected} />
            </div>
            <div className="w-96">
              <QuizGenerator selected={selected} />
              <div className="mt-4">
                <ChatBox selected={selected} />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
