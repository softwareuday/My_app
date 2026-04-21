import './AnimatedButton.css';

export default function AnimatedButton({ children, href, outline = false, onClick }) {
  const className = `btn ${outline ? 'btn-outline' : 'btn-primary'}`;
  if (href) return <a href={href} className={className}>{children}</a>;
  return <button onClick={onClick} className={className}>{children}</button>;
}