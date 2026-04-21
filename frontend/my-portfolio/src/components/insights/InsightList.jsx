import InsightCard from './InsightCard';
import './InsightList.css';

export default function InsightList({ insights }) {
  if (!insights.length) return <p className="insight-list-empty">No insights found.</p>;
  return (
    <div className="insight-list">
      {insights.map(insight => (
        <InsightCard key={insight.id} insight={insight} />
      ))}
    </div>
  );
}