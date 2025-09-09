import React from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHtml5,
  faCss3Alt,
  faJs,
  faReact,
  faNode,
  faPython,
  faGit,
  faDocker
} from '@fortawesome/free-brands-svg-icons';
import './Skills.css';

const skillsData = [
  { name: 'HTML5', icon: faHtml5, level: '95%' },
  { name: 'CSS3', icon: faCss3Alt, level: '90%' },
  { name: 'JavaScript', icon: faJs, level: '85%' },
  { name: 'React', icon: faReact, level: '88%' },
  { name: 'Node.js', icon: faNode, level: '82%' },
  { name: 'Python', icon: faPython, level: '80%' },
  { name: 'Git', icon: faGit, level: '85%' },
  { name: 'Docker', icon: faDocker, level: '75%' }
];

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <div className="skills-content glass-effect">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            {skillsData.map((skill, index) => (
              <motion.div
                className="skill-card"
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="skill-icon">
                  <FontAwesomeIcon icon={skill.icon} />
                </div>
                <h3>{skill.name}</h3>
                <div className="skill-bar-container">
                  <div 
                    className="skill-bar" 
                    style={{ width: skill.level }}
                  >
                    <span className="skill-percentage">{skill.level}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills; 