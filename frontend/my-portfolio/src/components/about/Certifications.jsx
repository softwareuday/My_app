import './Certifications.css';

const certs = [
  "Java (Basic) - HackerRank",
  "Python (Basic) - HackerRank",
  "MySQL (Basic) - HackerRank",
  "Certificate of Excellence - Employment Skills Level 1",
  "Hackathon Participant - TKR Hack Conquest 1.0"
];

export default function Certifications() {
  return (
    <ul className="certifications-list">
      {certs.map((cert, i) => <li key={i}>{cert}</li>)}
    </ul>
  );
}