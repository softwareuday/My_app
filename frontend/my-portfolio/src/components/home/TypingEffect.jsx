import { useState, useEffect } from 'react';
import './TypingEffect.css';

const roles = [
  'Custom Software Engineer',
  'Backend Architect',
  'Spring Boot Specialist',
  'Cloud Enthusiast',
];

export default function TypingEffect() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === roles[index].length + 1 && !reverse) {
      setReverse(true);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % roles.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, 100);
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  return (
    <h2 className="typing-effect">
      {roles[index].substring(0, subIndex)}
      <span className="typing-cursor">|</span>
    </h2>
  );
}