import React, { useEffect, useState } from 'react'

export default function Dashboard() {
  const [attempts, setAttempts] = useState([])

  useEffect(() => { fetchProgress() }, [])
  async function fetchProgress() {
    try {
      const res = await fetch('http://localhost:4000/api/progress')
      const j = await res.json()
      setAttempts(j.attempts || [])
    } catch (e) {
      console.error(e)
    }
  }

  const grouped = attempts.reduce((acc, a) => {
    acc[a.pdfId] ||= { attempts: 0, totalScore: 0 }
    acc[a.pdfId].attempts++
    acc[a.pdfId].totalScore += a.score || 0
    return acc
  }, {})

  return (
    <div>
      <h3 className="text-sm font-medium">Progress</h3>
      <div className="mt-2 space-y-2 text-xs">
        {Object.keys(grouped).length === 0 && <div className="text-slate-500">No attempts yet.</div>}
        {Object.entries(grouped).map(([pdfId, meta]) => (
          <div key={pdfId} className="p-2 bg-white rounded shadow-sm">
            <div className="font-medium">{pdfId}</div>
            <div className="text-slate-500">Attempts: {meta.attempts} • Avg score: {Math.round((meta.totalScore / meta.attempts) * 100) / 100 || 0}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
