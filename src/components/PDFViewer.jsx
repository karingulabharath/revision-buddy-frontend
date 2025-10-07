import React from 'react'
import { Document, Page, pdfjs } from 'react-pdf'

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function PDFViewer({ selected }) {
  if (!selected) return <div className="p-4 text-slate-500">No PDF selected. Upload or choose one.</div>

  const fileUrl = `http://localhost:4000/api/file/${selected.id}`;

  return (
    <div className="h-[60vh] overflow-auto">
      <Document file={fileUrl}>
        <Page pageNumber={1} width={600} />
      </Document>
    </div>
  )
}
