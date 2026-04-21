import ProjectCard from './ProjectCard';
import './ProjectGrid.css';

export default function ProjectGrid({ projects }) {
  if (!projects.length) return <p className="project-grid-empty">No projects found.</p>;
  return (
    <div className="project-grid">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}