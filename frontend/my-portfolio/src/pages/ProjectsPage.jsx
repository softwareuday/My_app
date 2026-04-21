import { useState, useMemo } from 'react';
import projectsData from '../data/projects.json';
import ProjectGrid from '../components/projects/ProjectGrid';
import ProjectFilters from '../components/projects/ProjectFilters';
import ProjectSearch from '../components/projects/ProjectSearch';
import './ProjectsPage.css';

export default function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);

  const allTags = useMemo(() => [...new Set(projectsData.flatMap(p => p.techStack))], []);

  const filteredProjects = useMemo(() => {
    return projectsData.filter(project => {
      const matchesSearch = project.title.toLowerCase().includes(search.toLowerCase()) ||
                            project.description.toLowerCase().includes(search.toLowerCase());
      const matchesTags = selectedTags.length === 0 ||
                          selectedTags.some(tag => project.techStack.includes(tag));
      return matchesSearch && matchesTags;
    });
  }, [search, selectedTags]);

  return (
    <div className="container">
      <h1 className="projects-title">Projects</h1>
      <ProjectSearch search={search} setSearch={setSearch} />
      <ProjectFilters tags={allTags} selected={selectedTags} onChange={setSelectedTags} />
      <ProjectGrid projects={filteredProjects} />
    </div>
  );
}