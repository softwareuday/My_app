import { useLocalStorage } from '../../hooks/useLocalStorage';
import './BookmarkButton.css';

export default function BookmarkButton({ insightId }) {
  const [bookmarkedIds, setBookmarkedIds] = useLocalStorage('bookmarkedInsights', []);
  const isBookmarked = bookmarkedIds.includes(insightId);

  const toggle = () => {
    if (isBookmarked) {
      setBookmarkedIds(bookmarkedIds.filter(id => id !== insightId));
    } else {
      setBookmarkedIds([...bookmarkedIds, insightId]);
    }
  };

  return (
    <button onClick={toggle} className="bookmark-button">
      {isBookmarked ? '🔖' : '📑'}
    </button>
  );
}