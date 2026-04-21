import { useState } from 'react';
import GlassCard from '../common/GlassCard';
import ProjectDetailModal from './ProjectDetailModal';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <>
      <GlassCard className="project-card" onClick={() => setModalOpen(true)}>
        <img src={project.imageUrl || '/placeholder.jpg'} alt={project.title} className="project-card-image" />
        <h3 className="project-card-title">{project.title}</h3>
        <div className="project-card-tags">
          {project.techStack.map(tech => <span key={tech}>{tech}</span>)}
        </div>
        <p className="project-card-desc">{project.description}</p>
        <div className="project-card-actions">
          <button onClick={(e) => { e.stopPropagation(); setModalOpen(true); }}>Details →</button>
          {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}>GitHub</a>}
        </div>
      </GlassCard>
      {modalOpen && <ProjectDetailModal project={project} onClose={() => setModalOpen(false)} />}
    </>
  );
}