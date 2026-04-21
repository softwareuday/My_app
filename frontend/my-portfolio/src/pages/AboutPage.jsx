import Timeline from '../components/about/Timeline';
import SkillsCloud from '../components/about/SkillsCloud';
import Certifications from '../components/about/Certifications';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="container">
      <h1 className="about-title">About Me</h1>
      <p className="about-intro">
        Software Engineer with strong expertise in designing high-performance backend systems and REST APIs. Capable of developing scalable custom software solutions using Microsoft ASP.NET Core and modern engineering practices.
      </p>
      <section className="about-section">
        <h2>Education & Experience</h2>
        <Timeline />
      </section>
      <section className="about-section">
        <h2>Technical Skills</h2>
        <SkillsCloud />
      </section>
      <section className="about-section">
        <h2>Certifications & Achievements</h2>
        <Certifications />
      </section>
    </div>
  );
}