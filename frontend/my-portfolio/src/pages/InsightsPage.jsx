import { useState, useMemo } from 'react';
import insightsData from '../data/insights.json';
import InsightList from '../components/insights/InsightList';
import TagFilter from '../components/insights/TagFilter';
import './InsightsPage.css';

export default function InsightsPage() {
  const [selectedTags, setSelectedTags] = useState([]);
  const allTags = useMemo(() => [...new Set(insightsData.flatMap(i => i.tags))], []);

  const filtered = useMemo(() => {
    if (!selectedTags.length) return insightsData;
    return insightsData.filter(insight => 
      selectedTags.some(tag => insight.tags.includes(tag))
    );
  }, [selectedTags]);

  return (
    <div className="container">
      <h1 className="insights-title">Daily Developer Insights</h1>
      <TagFilter tags={allTags} selected={selectedTags} onChange={setSelectedTags} />
      <InsightList insights={filtered} />
    </div>
  );
}