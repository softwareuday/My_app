import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import './LikeButton.css';

export default function LikeButton({ insightId, initialLikes }) {
  const [likedIds, setLikedIds] = useLocalStorage('likedInsights', []);
  const [likes, setLikes] = useState(initialLikes);
  const isLiked = likedIds.includes(insightId);

  const handleLike = () => {
    if (isLiked) {
      setLikedIds(likedIds.filter(id => id !== insightId));
      setLikes(l => l - 1);
    } else {
      setLikedIds([...likedIds, insightId]);
      setLikes(l => l + 1);
    }
  };

  return (
    <button onClick={handleLike} className="like-button">
      {isLiked ? '❤️' : '🤍'} {likes}
    </button>
  );
}