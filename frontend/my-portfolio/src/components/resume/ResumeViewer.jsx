import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import './ResumeViewer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

export default function ResumeViewer() {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <div className="resume-viewer">
      <Document file="/resume.pdf" onLoadSuccess={onDocumentLoadSuccess}>
        <Page pageNumber={pageNumber} />
      </Document>
      <div className="resume-controls">
        <button disabled={pageNumber <= 1} onClick={() => setPageNumber(p => p-1)}>Previous</button>
        <span>Page {pageNumber} of {numPages}</span>
        <button disabled={pageNumber >= numPages} onClick={() => setPageNumber(p => p+1)}>Next</button>
      </div>
    </div>
  );
}