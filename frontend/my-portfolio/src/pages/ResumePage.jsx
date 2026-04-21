import ResumeViewer from '../components/resume/ResumeViewer';
import DownloadButton from '../components/resume/DownloadButton';
import './ResumePage.css';

export default function ResumePage() {
  return (
    <div className="container">
      <h1 className="resume-title">Resume</h1>
      <div className="resume-actions">
        <DownloadButton />
      </div>
      <ResumeViewer />
    </div>
  );
}