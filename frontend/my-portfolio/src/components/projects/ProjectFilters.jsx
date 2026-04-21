import './ProjectFilters.css';

export default function ProjectFilters({ tags, selected, onChange }) {
  const handleToggle = (tag) => {
    if (selected.includes(tag)) {
      onChange(selected.filter(t => t !== tag));
    } else {
      onChange([...selected, tag]);
    }
  };
  return (
    <div className="project-filters">
      {tags.map(tag => (
        <button
          key={tag}
          className={`project-filter-tag ${selected.includes(tag) ? 'active' : ''}`}
          onClick={() => handleToggle(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}