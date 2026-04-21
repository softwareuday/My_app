import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ProjectDetailModal.css';

export default function ProjectDetailModal({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-container"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>×</button>
          <img src={project.imageUrl || '/placeholder.jpg'} alt={project.title} className="modal-image" />
          <h2 className="modal-title">{project.title}</h2>
          <div className="modal-tags">
            {project.techStack.map(tech => <span key={tech}>{tech}</span>)}
          </div>
          <p className="modal-description">{project.description}</p>
          <div className="modal-links">
            {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>}
            {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}