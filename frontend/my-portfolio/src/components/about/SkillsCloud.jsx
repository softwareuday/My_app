import skillsData from '../../data/skills.json';
import './SkillsCloud.css';

export default function SkillsCloud() {
  return (
    <div className="skills-cloud">
      {Object.entries(skillsData).map(([category, skills]) => (
        <div key={category} className="skills-category">
          <h3>{category}</h3>
          <div className="skills-list">
            {skills.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}