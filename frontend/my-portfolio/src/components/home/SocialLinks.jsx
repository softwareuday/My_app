import './SocialLinks.css';

export default function SocialLinks() {
  return (
    <div className="social-links">
      <a href="https://github.com/softwareuday" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/github.jpg" alt="GitHub" />
      </a>
      <a href="https://linkedin.com/in/uday-kothi-a91a27283" target="_blank" rel="noopener noreferrer">
        <img src="../../../public/linkedin.jpg" alt="LinkedIn" />
      </a>
      <a href="mailto:kothiuday34@gmail.com">
        <img src="../../../public/gmail.jpg" alt="Email" />
      </a>
    </div>
  );
}