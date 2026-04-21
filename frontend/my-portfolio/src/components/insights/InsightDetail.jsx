import MarkdownRenderer from './MarkdownRenderer';
import LikeButton from './LikeButton';
import BookmarkButton from './BookmarkButton';
import './InsightDetail.css';

export default function InsightDetail({ insight }) {
  return (
    <article className="insight-detail">
      <h1>{insight.title}</h1>
      <div className="insight-meta">
        <span>{insight.publishedAt}</span>
        <div className="insight-actions">
          <LikeButton insightId={insight.id} initialLikes={insight.likes} />
          <BookmarkButton insightId={insight.id} />
        </div>
      </div>
      <div className="insight-tags">
        {insight.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>
      <MarkdownRenderer content={insight.contentMarkdown} />
    </article>
  );
}