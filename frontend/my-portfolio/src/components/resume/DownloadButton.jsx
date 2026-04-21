import './DownloadButton.css';

export default function DownloadButton() {
  return (
    <a href="/resume.pdf" download="Uday_Kothi_Resume.pdf" className="download-button">
      Download Resume (PDF)
    </a>
  );
}