import React, { useState } from 'react'

export default function QuizGenerator({ selected }) {
  const [quiz, setQuiz] = useState(null)
  const [answers, setAnswers] = useState({})
  const [score, setScore] = useState(null)
  const [loading, setLoading] = useState(false)

  async function generate() {
    if (!selected) return alert('Select a PDF')
    setLoading(true)
    const res = await fetch('http://localhost:4000/api/generate-quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: selected.id }) })
    const j = await res.json()
    setLoading(false)
    if (j.ok) {
      setQuiz(j.quiz)
      setAnswers({})
      setScore(null)
    } else {
      alert('Quiz generation failed: ' + (j.error || ''))
    }
  }

  function selectAnswer(i, val) {
    setAnswers(prev => ({ ...prev, [i]: val }))
  }

  function submit() {
    if (!quiz) return
    const mcqs = quiz.mcqs || []
    let correct = 0
    for (let i = 0; i < mcqs.length; i++) {
      const ans = answers[i]
      if (ans != null && parseInt(ans) === mcqs[i].answerIndex) correct++
    }
    const total = mcqs.length
    setScore({ correct, total })
    fetch('http://localhost:4000/api/attempt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pdfId: selected.id, type: 'mcq', score: correct, total, details: { answers }, timestamp: Date.now() }) })
  }

  return (
    <div className="bg-slate-50 p-3 rounded">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Quiz</h3>
        <div>
          <button className="px-3 py-1 mr-2 bg-white border rounded" onClick={generate}>{loading ? 'Generating...' : 'Generate'}</button>
          <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={() => { setQuiz(null); setScore(null); setAnswers({}) }}>Clear</button>
        </div>
      </div>

      <div className="mt-3 space-y-3 max-h-[45vh] overflow-auto">
        {!quiz && <div className="text-sm text-slate-500">No quiz. Click Generate to create questions from the selected PDF.</div>}

        {quiz?.mcqs?.map((m, idx) => (
          <div key={idx} className="p-2 bg-white rounded shadow-sm">
            <div className="font-medium">Q{idx+1}. {m.question}</div>
            <div className="mt-2 space-y-1">
              {m.options.map((opt, j) => (
                <label key={j} className="flex items-center gap-2">
                  <input type="radio" name={`q${idx}`} checked={answers[idx] == j} onChange={() => selectAnswer(idx, j)} />
                  <span className="text-sm">{opt}</span>
                </label>
              ))}
            </div>
            {score && <div className="mt-2 text-xs text-slate-600">Explanation: {m.explanation}</div>}
          </div>
        ))}

        {quiz && (
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-green-600 text-white rounded" onClick={submit}>Submit</button>
            <button className="px-3 py-1 bg-gray-200 rounded" onClick={() => setQuiz(null)}>New set</button>
          </div>
        )}

        {score && (
          <div className="mt-2 p-2 bg-white rounded shadow">
            <div className="font-medium">Score: {score.correct} / {score.total}</div>
            <div className="text-xs text-slate-600">Attempt saved to progress.</div>
          </div>
        )}

      </div>
    </div>
  )
}
