import timelineData from '../../data/timeline.json';
import './Timeline.css';

export default function Timeline() {
  return (
    <div className="timeline">
      {timelineData.map((item, idx) => (
        <div key={idx} className="timeline-item">
          <div className="timeline-year">{item.year}</div>
          <div className="timeline-content">
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            {item.details && <small>{item.details}</small>}
          </div>
        </div>
      ))}
    </div>
  );
}