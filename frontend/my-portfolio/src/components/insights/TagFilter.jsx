import './TagFilter.css';

export default function TagFilter({ tags, selected, onChange }) {
  const handleToggle = (tag) => {
    if (selected.includes(tag)) {
      onChange(selected.filter(t => t !== tag));
    } else {
      onChange([...selected, tag]);
    }
  };
  return (
    <div className="tag-filter">
      {tags.map(tag => (
        <button
          key={tag}
          className={`tag-filter-btn ${selected.includes(tag) ? 'active' : ''}`}
          onClick={() => handleToggle(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}