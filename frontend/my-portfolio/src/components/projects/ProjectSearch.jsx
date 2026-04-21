import './ProjectSearch.css';

export default function ProjectSearch({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search projects..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="project-search"
    />
  );
}