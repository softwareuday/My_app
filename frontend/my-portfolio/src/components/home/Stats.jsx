import { useEffect, useState } from 'react';
import statsData from '../../data/stats.json';
import './Stats.css';

export default function Stats() {
  const [counts, setCounts] = useState({
    projectsCompleted: 0,
    technologiesMastered: 0,
    yearsExperience: 0,
    certifications: 0,
  });

  useEffect(() => {
    const targets = statsData;
    const duration = 2000;
    const stepTime = 20;
    const steps = duration / stepTime;
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      setCounts({
        projectsCompleted: Math.floor(targets.projectsCompleted * progress),
        technologiesMastered: Math.floor(targets.technologiesMastered * progress),
        yearsExperience: Math.floor(targets.yearsExperience * progress),
        certifications: Math.floor(targets.certifications * progress),
      });
      if (step >= steps) clearInterval(interval);
    }, stepTime);
  }, []);

  return (
    <div className="stats-section">
      <div className="container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">{counts.projectsCompleted}+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{counts.technologiesMastered}+</div>
            <div className="stat-label">Technologies</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{counts.yearsExperience}+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{counts.certifications}+</div>
            <div className="stat-label">Certifications</div>
          </div>
        </div>
      </div>
    </div>
  );
}