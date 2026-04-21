import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} Uday Kothi. Built with ❤️</p>
      </div>
    </footer>
  );
}