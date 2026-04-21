import { useParams } from 'react-router-dom';
import insightsData from '../data/insights.json';
import InsightDetail from '../components/insights/InsightDetail';
import './InsightDetailPage.css';

export default function InsightDetailPage() {
  const { slug } = useParams();
  const insight = insightsData.find(i => i.slug === slug);
  if (!insight) return <div className="container">Insight not found</div>;
  return (
    <div className="container">
      <InsightDetail insight={insight} />
    </div>
  );
}