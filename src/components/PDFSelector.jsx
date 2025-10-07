import React, { useRef } from 'react'

export default function PDFSelector({ uploads = [], onUploadSuccess, selected, onSelect }) {
  const fileRef = useRef()

  async function upload() {
    const f = fileRef.current.files[0]
    if (!f) return alert('Choose a PDF')
    const fd = new FormData()
    fd.append('pdf', f)
    const res = await fetch('http://localhost:4000/api/upload', { method: 'POST', body: fd })
    const j = await res.json()
    if (j.ok) {
      alert('Uploaded')
      onUploadSuccess()
    } else alert('Upload failed')
  }

  return (
    <div>
      <h2 className="font-medium">Source selector</h2>
      <div className="mt-2">
        <label className="block text-xs text-slate-600">Upload PDF</label>
        <input ref={fileRef} type="file" accept="application/pdf" className="mt-1" />
        <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded" onClick={upload}>Upload</button>
      </div>

      <div className="mt-4">
        <label className="block text-xs text-slate-600">Available PDFs</label>
        <ul className="mt-2 space-y-2 max-h-60 overflow-auto">
          {uploads.map(u => (
            <li key={u.id} className={`p-2 rounded cursor-pointer ${selected?.id === u.id ? 'bg-blue-50 border-l-4 border-blue-500' : 'bg-slate-50'}`} onClick={() => onSelect(u)}>
              <div className="font-medium text-sm">{u.originalName}</div>
              <div className="text-xs text-slate-500">{u.pagesCount || '-'} pages</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
