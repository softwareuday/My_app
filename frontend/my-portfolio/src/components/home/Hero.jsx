import { motion } from 'framer-motion';
import TypingEffect from './TypingEffect';
import SocialLinks from './SocialLinks';
import AnimatedButton from '../common/AnimatedButton';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="hero-content"
      >
        <img src="../../../public/Uday_Kothi.png" alt="Uday Kothi" className="hero-avatar" />
        <h1 className="hero-name">Uday Kothi</h1>
        <TypingEffect />
        <p className="hero-bio">
          Building high-performance backend systems and REST APIs with Spring Boot, ASP.NET Core, and modern cloud practices.
        </p>
        <div className="hero-buttons">
          <AnimatedButton href="#projects">View Projects</AnimatedButton>
          <AnimatedButton href="/contact" outline>Contact Me</AnimatedButton>
        </div>
        <SocialLinks />
      </motion.div>
    </section>
  );
}