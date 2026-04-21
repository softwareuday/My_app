import { Link } from 'react-router-dom';
import GlassCard from '../common/GlassCard';
import LikeButton from './LikeButton';
import BookmarkButton from './BookmarkButton';
import './InsightCard.css';

export default function InsightCard({ insight }) {
  return (
    <GlassCard className="insight-card">
      <h3 className="insight-card-title">{insight.title}</h3>
      <div className="insight-card-tags">
        {insight.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <p className="insight-card-excerpt">{insight.excerpt}</p>
      <div className="insight-card-footer">
        <Link to={`/insights/${insight.slug}`} className="insight-read-more">Read More →</Link>
        <div className="insight-card-actions">
          <LikeButton insightId={insight.id} initialLikes={insight.likes} />
          <BookmarkButton insightId={insight.id} />
        </div>
      </div>
    </GlassCard>
  );
}